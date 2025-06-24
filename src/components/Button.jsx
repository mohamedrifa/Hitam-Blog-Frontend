import React from "react";

export const ActionButton = ({ text,type }) => {
  return <button className="w-full mt-2 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition" type={type}>
    {text}
  </button>}






export const LabeledInput = ({
  label,
  placeholder,
  type = "text",
  value,
  name,
  handleChange
}) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="block w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
        value={value}
        name={name}
        onChange={handleChange} 
      />
    </div>
  );
};
