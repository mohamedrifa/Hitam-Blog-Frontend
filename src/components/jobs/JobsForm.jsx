import React, { useEffect, useState } from "react";

const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"];
const SALARY_BANDS = ["Below 20k", "20k-50k", "50k-80k", "80k-1L", "1L+"];
const EXPERIENCE_LEVELS = ["Fresher", "1-3 years", "3-5 years", "5+ years"];
const COMPANIES = ["Hitam New Gen", "Hitam Vidhya", "Hitam Digital", "Hitam Edge Labs", "Hitam Astro Path", "Hitam Astro Peeth", "Hitam Fabulous", "Hitam EcoBliss", "Hitam Nidhisaar"];

const EMPTY = {
  jobTitle: "",
  company: "Hitam New Gen",
  location: "",
  jobDescription: "",
  jobType: "Full-time",
  salary: "Below 20k",
  experience: "Fresher",
};

export default function JobForm({ initial = null, onCancel, onSubmit, loading }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    // Map any legacy keys if they come from older data (title/description/type)
    const mapped = initial
      ? {
          ...EMPTY,
          ...initial,
          jobTitle: initial.jobTitle ?? initial.title ?? "",
          jobDescription: initial.jobDescription ?? initial.description ?? "",
          jobType: initial.jobType ?? initial.type ?? "Full-time",
        }
      : EMPTY;

    setForm(mapped);
    setErrors({});
  }, [initial]);

  const handleChange = (e) =>
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    const errs = {};
    if (!form.jobTitle?.trim()) errs.jobTitle = "Job title is required";
    if (!form.location?.trim()) errs.location = "Location is required";
    if (!form.jobDescription?.trim()) errs.jobDescription = "Description is required";

    if (!COMPANIES.includes(form.company)) errs.company = "Select a valid company";
    if (!JOB_TYPES.includes(form.jobType)) errs.jobType = "Select a valid job type";
    if (!SALARY_BANDS.includes(form.salary)) errs.salary = "Select a valid salary band";
    if (!EXPERIENCE_LEVELS.includes(form.experience)) errs.experience = "Select a valid experience level";

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(form); // sends schema-aligned payload
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Job Title */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Job Title</label>
          <input
            name="jobTitle"
            value={form.jobTitle}
            onChange={handleChange}
            className={`mt-1 w-full rounded-md border ${errors.jobTitle ? "border-red-500" : "border-gray-300"} p-2 focus:outline-none focus:ring-2 focus:ring-emerald-600`}
            placeholder="e.g., React Developer"
          />
          {errors.jobTitle && <p className="text-xs text-red-600 mt-1">{errors.jobTitle}</p>}
        </div>

        {/* Company */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Company</label>
          <select
            name="company"
            value={form.company}
            onChange={handleChange}
            className={`mt-1 w-full rounded-md border ${errors.company ? "border-red-500" : "border-gray-300"} p-2 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600`}
          >
            {COMPANIES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.company && <p className="text-xs text-red-600 mt-1">{errors.company}</p>}
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Location</label>
          <input
            name="location"
            value={form.location}
            onChange={handleChange}
            className={`mt-1 w-full rounded-md border ${errors.location ? "border-red-500" : "border-gray-300"} p-2 focus:outline-none focus:ring-2 focus:ring-emerald-600`}
            placeholder="e.g., Chennai / Remote"
          />
          {errors.location && <p className="text-xs text-red-600 mt-1">{errors.location}</p>}
        </div>

        {/* Job Type */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Job Type</label>
          <select
            name="jobType"
            value={form.jobType}
            onChange={handleChange}
            className={`mt-1 w-full rounded-md border ${errors.jobType ? "border-red-500" : "border-gray-300"} p-2 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600`}
          >
            {JOB_TYPES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
          {errors.jobType && <p className="text-xs text-red-600 mt-1">{errors.jobType}</p>}
        </div>

        {/* Salary Band */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Salary</label>
          <select
            name="salary"
            value={form.salary}
            onChange={handleChange}
            className={`mt-1 w-full rounded-md border ${errors.salary ? "border-red-500" : "border-gray-300"} p-2 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600`}
          >
            {SALARY_BANDS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          {errors.salary && <p className="text-xs text-red-600 mt-1">{errors.salary}</p>}
        </div>

        {/* Experience */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Experience</label>
          <select
            name="experience"
            value={form.experience}
            onChange={handleChange}
            className={`mt-1 w-full rounded-md border ${errors.experience ? "border-red-500" : "border-gray-300"} p-2 bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600`}
          >
            {EXPERIENCE_LEVELS.map((x) => (
              <option key={x} value={x}>{x}</option>
            ))}
          </select>
          {errors.experience && <p className="text-xs text-red-600 mt-1">{errors.experience}</p>}
        </div>

        {/* Description */}
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700">Description</label>
          <textarea
            name="jobDescription"
            value={form.jobDescription}
            onChange={handleChange}
            rows={5}
            className={`mt-1 w-full rounded-md border ${errors.jobDescription ? "border-red-500" : "border-gray-300"} p-2 focus:outline-none focus:ring-2 focus:ring-emerald-600`}
            placeholder="Role overview, responsibilities, requirements…"
          />
          {errors.jobDescription && <p className="text-xs text-red-600 mt-1">{errors.jobDescription}</p>}
        </div>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center rounded-md bg-emerald-700 px-4 py-2 text-white hover:bg-emerald-800 disabled:opacity-60"
        >
          {loading ? "Saving..." : initial ? "Update Job" : "Create Job"}
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-md border border-gray-300 px-4 py-2 hover:bg-gray-50"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
