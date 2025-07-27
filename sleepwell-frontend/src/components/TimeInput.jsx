import React from 'react';

/*
Module for creating input fields for time-based data collection from user. 
Currently:
    - Time they got in bed
    - Time they fell asleep
    - Time they woke up

Updates state variable upon onChange firing. 


*/

const TimeInput = ({ label, value, onChange }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type="time"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
        required
      />
    </div>
  );
};

export default TimeInput;