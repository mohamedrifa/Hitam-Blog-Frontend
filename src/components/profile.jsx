import React, { useEffect, useState } from 'react';
import { UserCircle } from 'lucide-react';
import axios from 'axios';
import { useBlog } from '../context/BlogContext';
import Loading from '../components/loading';

const ProfilePage = () => {
  const [password, setPassword] = useState({ currentPassword: "", newPassword: "" });
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState('');
  const { user, loading, setLoading,fetchData } = useBlog();



  useEffect(()=>{
    fetchData()
  },[])

  const handleChange = (e) => {
    setPassword({ ...password, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const api_url = process.env.REACT_APP_API_URL;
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

  if (loading) return <Loading />;

  const { newPassword, currentPassword } = password;

  return (
    <div className="font-sans bg-gray-100 min-h-screen p-6">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row items-center bg-[#018002] text-white p-6 rounded-xl shadow-md gap-4">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-[#018002]">
          <UserCircle size={64} />
        </div>
        <div className="text-center sm:text-left">
          <div className="text-2xl font-bold">{user.name}</div>
          <div className="text-sm opacity-90">{user.email}</div>
        </div>
      </div>

      {/* Form Section */}
      <div className="flex flex-col lg:flex-row gap-6 mt-10">
        <Card title="Account Settings">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <p className="text-red-600">{error}</p>}
            {success && <p className="text-[#018002]">{success}</p>}

            {/* Current Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Current Password
              </label>
              <input
                type="password"
                name="currentPassword"
                value={currentPassword}
                onChange={handleChange}
                required
                placeholder="Enter current password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f5c600] transition"
              />
            </div>

            {/* New Password */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                New Password
              </label>
              <input
                type="password"
                name="newPassword"
                value={newPassword}
                onChange={handleChange}
                required
                placeholder="Enter new password"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#f5c600] transition"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#f5c600] hover:bg-[#018002] text-black hover:text-white font-semibold py-3 rounded-lg transition duration-300"
            >
              Update Password
            </button>
          </form>
        </Card>
      </div>
    </div>
  );
};

// Card Wrapper
const Card = ({ title, children }) => (
  <div className="flex-1 bg-white p-6 rounded-xl shadow-md">
    <div className="border-b pb-3 mb-4 font-semibold text-[#018002] text-lg">{title}</div>
    {children}
  </div>
);

export default ProfilePage;
