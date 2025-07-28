import React from 'react';

const SleepQualitySlider = ({ value, onChange }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Sleep Quality: <span className="font-semibold">{value}</span>/10
      </label>
      <input
        type="range"
        min="1"
        max="10"
        step="1"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-green-600"
      />
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        <span>Very Poor</span>
        <span>Excellent</span>
      </div>
    </div>
  );
};

export default SleepQualitySlider;
