import React from 'react';

const StressLevelSlider = ({ value, onChange }) => {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Stress Level Before Bed: <span className="font-semibold">{value}</span>/10
      </label>
      <input
        type="range"
        min="1"
        max="10"
        step="1"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-red-500"
      />
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        <span>Relaxed</span>
        <span>Very Stressed</span>
      </div>
    </div>
  );
};

export default StressLevelSlider;
