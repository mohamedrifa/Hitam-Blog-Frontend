import React, { useEffect, useState } from 'react';
import { UserCircle } from 'lucide-react';
import axios from 'axios';
import { ActionButton, LabeledInput } from './Button';

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [password, setPassword] = useState({ currentPassword: "", newPassword: "" });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const api_url = "http://localhost:5000/api";
      const id = localStorage.getItem("userId");
      const response = await axios.get(`${api_url}/auth/user/${id}`);
      setUser(response.data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  const handleChange = (e) => {
    setPassword({ ...password, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const api_url = "http://localhost:5000/api";
    setError(null);
    setSuccess('');

    try {
      const formdata = {
        currentPassword: password.currentPassword,
        newPassword: password.newPassword,
        userId: user._id
      };

      setLoading(true);

      const response = await axios.post(`${api_url}/auth/change-password`, formdata);
      setSuccess("Password updated successfully!");
      setPassword({ currentPassword: '', newPassword: '' });

    } catch (err) {
      console.error(err);
      setError(err?.response?.data?.error || err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  const { newPassword, currentPassword } = password;

  return (
    <div className="font-sans bg-gray-100 min-h-screen p-6">
      <div className="flex flex-col sm:flex-row items-center bg-blue-600 text-white p-6 rounded-xl shadow-md gap-4">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-blue-600">
          <UserCircle size={64} />
        </div>
        <div className="text-center sm:text-left">
          <div className="text-2xl font-bold">{user.name}</div>
          <div className="text-sm opacity-90">{user.email}</div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 mt-10">
        <Card title="Account Settings">
          <form onSubmit={handleSubmit}>
            {error && <p className="text-red-600">{error}</p>}
            {success && <p className="text-green-600">{success}</p>}

            <LabeledInput
              label="Current Password"
              placeholder="Enter current password"
              name="currentPassword"
              value={currentPassword}
              type="password"
              handleChange={handleChange}
            />
            <LabeledInput
              label="New Password"
              placeholder="Enter new password"
              name="newPassword"
              value={newPassword}
              type="password"
              handleChange={handleChange}
            />
            <ActionButton text="Update Password" type="submit" />
          </form>
        </Card>
      </div>
    </div>
  );
};

const Card = ({ title, children }) => (
  <div className="flex-1 bg-white p-6 rounded-xl shadow-md">
    <div className="border-b pb-3 mb-4 font-semibold text-gray-800 text-lg">{title}</div>
    {children}
  </div>
);

export default ProfilePage;
