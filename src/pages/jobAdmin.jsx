// src/pages/jobAdmin.jsx
import React, { useEffect, useMemo, useState } from "react";
import JobForm from "../components/jobs/JobsForm.jsx";   // <-- adjust path/name if needed
import JobRow  from "../components/jobs/JobRows.jsx";    // <-- adjust path/name if needed

/* ========= Backend config =========
 * .env.development -> VITE_API_URL=http://localhost:5000/api
 * .env.production  -> VITE_API_URL=https://api.hitamgroups.com/api
 * Restart Vite after editing env files.
 * ================================== */
const API = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const JOBS_BASE = `${API}/jobs`; // -> /api/jobs
// console.log("API base:", API);

/* Small fetch helper (JSON + optional JWT) */
async function api(path, { method = "GET", body, headers } = {}) {
  const token = localStorage.getItem("token"); // remove if not using JWT
  const res = await fetch(path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(headers || {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const msg = await res.text().catch(() => "");
    throw new Error(msg || `Request failed: ${res.status}`);
  }
  const text = await res.text();
  return text ? JSON.parse(text) : {};
}

/* Normalize job objects so we always have a flat shape and usable id */
const normalizeJob = (j) => {
  const src = j?.job || j?.data || j; // handle {job:{...}} or {data:{...}} responses
  return {
    _id: src?._id || src?.id || undefined,
    jobTitle: src?.jobTitle ?? src?.title ?? "",
    company: src?.company ?? "",
    location: src?.location ?? "",
    jobType: src?.jobType ?? src?.type ?? "",
    salary: src?.salary ?? "",
    experience: src?.experience ?? "",
    jobDescription: src?.jobDescription ?? src?.description ?? "",
  };
};

export default function JobsAdmin() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [query, setQuery] = useState("");
  const [editing, setEditing] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [error, setError] = useState("");

  /* ===== CRUD wired to your routes ===== */

  // GET /api/jobs/all
  async function fetchJobs() {
    setLoading(true);
    setError("");
    try {
      const data = await api(`${JOBS_BASE}/all`);
      const arr = Array.isArray(data) ? data : data.jobs || data.data || [];
      setJobs(arr.map(normalizeJob));
    } catch (e) {
      setError(e.message || "Failed to load jobs");
    } finally {
      setLoading(false);
    }
  }

  // POST /api/jobs/upload
  async function createJob(payload) {
    const res = await api(`${JOBS_BASE}/upload`, { method: "POST", body: payload });
    return normalizeJob(res);
  }

  // PUT /api/jobs/update/:id
  async function updateJobInline(id, payload) {
    const res = await api(`${JOBS_BASE}/update/${id}`, { method: "PUT", body: payload });
    return normalizeJob(res);
  }

  // DELETE /api/jobs/delete/:id
  async function deleteJobInline(id) {
    return api(`${JOBS_BASE}/delete/${id}`, { method: "DELETE" });
  }

  useEffect(() => {
    fetchJobs();
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return jobs;
    return jobs.filter((j) =>
      [j.jobTitle, j.company, j.location, j.jobType, j.salary, j.experience, j.jobDescription]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [jobs, query]);

  const startCreate = () => { setEditing(null); setShowForm(true); };
  const startEdit = (job) => { setEditing(job); setShowForm(true); };

  const handleSubmit = async (form) => {
    setSaving(true);
    setError("");
    try {
      if (editing) {
        const id = editing._id || editing.id;
        if (!id) throw new Error("Missing job id");
        const updated = await updateJobInline(id, form);
        setJobs((prev) => prev.map((j) => ((j._id || j.id) === id ? updated : j)));
      } else {
        const created = await createJob(form);
        setJobs((prev) => [created, ...prev]);
      }
      setShowForm(false);
      setEditing(null);
    } catch (e) {
      setError(e.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirmDelete) return;
    setSaving(true);
    setError("");
    try {
      const id =
        confirmDelete._id ||
        confirmDelete.id ||
        confirmDelete?.job?._id ||
        confirmDelete?.job?.id;
      if (!id) throw new Error("Missing job id");
      await deleteJobInline(id);
      setJobs((prev) => prev.filter((j) => (j._id || j.id) !== id));
      setConfirmDelete(null);
    } catch (e) {
      setError(e.message || "Delete failed");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl p-4 sm:p-6">
      {/* Header */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">Jobs Admin</h1>
          <p className="text-sm text-gray-600">Create, update, and delete job postings.</p>
        </div>
        <div className="flex items-center gap-2">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search jobs…"
            className="w-64 rounded-md border border-gray-300 p-2 focus:outline-none focus:ring-2 focus:ring-emerald-600"
          />
          <button
            onClick={startCreate}
            className="rounded-md bg-emerald-700 px-4 py-2 text-white hover:bg-emerald-800"
          >
            + New Job
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">
          {error}
        </div>
      )}

      {/* List */}
      <div className="space-y-3">
        {loading ? (
          <div className="text-gray-500">Loading jobs…</div>
        ) : filtered.length ? (
          filtered.map((job) => (
            <JobRow
              key={job._id || job.id}
              job={job}
              onEdit={startEdit}
              onDelete={setConfirmDelete}
            />
          ))
        ) : (
          <div className="rounded-md border border-gray-200 bg-white p-6 text-center text-gray-500">
            No jobs found.
          </div>
        )}
      </div>

      {/* Form modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-3xl rounded-2xl bg-white p-6 shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold">{editing ? "Edit Job" : "Create Job"}</h2>
              <button
                onClick={() => { setShowForm(false); setEditing(null); }}
                className="rounded-md px-2 py-1 text-sm text-gray-500 hover:bg-gray-100"
              >
                Close
              </button>
            </div>
            <JobForm
              initial={editing}
              onCancel={() => { setShowForm(false); setEditing(null); }}
              onSubmit={handleSubmit}
              loading={saving}
            />
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {confirmDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-lg">
            <h3 className="text-lg font-semibold">Delete job?</h3>
            <p className="mt-1 text-sm text-gray-600">
              This action cannot be undone. You are deleting{" "}
              <span className="font-medium">{confirmDelete.jobTitle || confirmDelete.title}</span>.
            </p>
            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                onClick={() => setConfirmDelete(null)}
                className="rounded-md border border-gray-300 px-4 py-2 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="rounded-md bg-red-600 px-4 py-2 text-white hover:bg-red-700"
              >
                {saving ? "Deleting…" : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
