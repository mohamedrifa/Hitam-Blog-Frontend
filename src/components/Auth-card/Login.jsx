import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // ✅ import this

const Login = () => {
  const navigate = useNavigate(); // ✅
  const [showPassword, setShowPassword] = useState(false);
  const [form, setForm] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your real login logic here

    // Simulate login success
    alert(`Logging in with Email: ${form.email}`);
    navigate('/app'); // ✅ Navigate to Layout after login
  };

  return (
    <div className="min-h-screen flex items-center justify-center font-quicksand">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-sm">
        <h2 className="text-2xl font-semibold text-center mb-6">Login</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <span
              className="absolute right-3 top-2.5 cursor-pointer text-gray-600"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? '🙈' : '👁️'}
            </span>
          </div>
          <div className="text-right text-sm">
            <a href="#" className="text-blue-600 hover:underline">
              Forgot password?
            </a>
          </div>
          {/* <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
          >
            Login
          </button> */}
          <button
  type="submit"
  className="w-full bg-gradient-to-r from-cyan-500 to-teal-500 text-white py-2 rounded-md hover:from-cyan-600 hover:to-teal-600 transition"
>
  Login
</button>
        </form>
        
      </div>
    </div>
  );
};

export default Login;
