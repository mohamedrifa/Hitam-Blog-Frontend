import React from 'react';
import { UserCircle } from 'lucide-react';

const ProfilePage = () => {
  return (
    <div className="font-sans bg-gray-100 min-h-screen p-6">
      {/* Profile Header */}
      <div className="flex flex-col sm:flex-row items-center bg-blue-600 text-white p-6 rounded-xl shadow-md gap-4">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center text-blue-600">
          <UserCircle size={64} />
        </div>
        <div className="text-center sm:text-left">
          <div className="text-2xl font-bold">John Doe</div>
          <div className="text-sm opacity-90">john.doe@example.com</div>
          <button className="mt-3 px-4 py-2 bg-white text-blue-600 font-semibold rounded hover:bg-blue-100 transition">
            Upload Avatar
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex flex-col lg:flex-row gap-6 mt-10">
        {/* General Info */}
        <Card title="General Info">
          <LabeledInput label="First Name" placeholder="Enter your first name" />
          <LabeledInput label="Last Name" placeholder="Enter your last name" />
          <LabeledInput label="Email" placeholder="Enter your email" type="email" />
          <ActionButton text="Save Info" />
        </Card>

        {/* Account Settings */}
        <Card title="Account Settings">
          <LabeledInput label="New Password" placeholder="Enter new password" type="password" />
          <LabeledInput label="Confirm Password" placeholder="Confirm new password" type="password" />
          <ActionButton text="Update Password" />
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

const LabeledInput = ({ label, placeholder, type = "text" }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
    <input
      type={type}
      placeholder={placeholder}
      className="block w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>
);

const ActionButton = ({ text }) => (
  <button className="w-full mt-2 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition">
    {text}
  </button>
);

export default ProfilePage;
