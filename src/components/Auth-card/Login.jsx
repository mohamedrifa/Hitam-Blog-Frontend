import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Eye, EyeOff } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const api_url = 'http://localhost:5000/api';

    const response = await axios.post(`${api_url}/auth/login`, form);
    const data = await response.data;

    localStorage.setItem('userId', data.user_id);
    navigate('/app');
  };

  return (
    <>
      <h2 className="text-2xl font-semibold text-center mb-6 text-gray-800">Login</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 transition"
        />

        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400 pr-12 transition appearance-none [&::-ms-reveal]:hidden [&::-ms-clear]:hidden"
          />
          <div
            className="absolute inset-y-0 right-3 flex items-center cursor-pointer text-gray-500"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
          </div>
        </div>

        {/* Forgot Password */}
        <div className="text-right text-sm">
          <a href="#" className="text-cyan-600 hover:underline">
            Forgot password?
          </a>
        </div>
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 text-white py-3 rounded-lg hover:from-cyan-600 hover:to-teal-600 transition font-medium"
        >
          Login
        </button>
      </form>
    </>
  );
};

export default Login;
