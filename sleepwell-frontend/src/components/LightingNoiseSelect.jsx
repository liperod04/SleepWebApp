import React from 'react';

const LightingNoiseSelect = ({ lighting, noise, onChange }) => {
  const lightingOptions = ['Dark', 'Dim', 'Bright'];
  const noiseOptions = ['Silent', 'Fan', 'Traffic', 'Outside Noise'];

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Sleep Environment
      </label>

      <div className="mb-2">
        <label className="block text-xs text-gray-500 mb-1">Lighting</label>
        <select
          value={lighting}
          onChange={(e) => onChange('lighting', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          required
        >
          <option value="" disabled>Select lighting</option>
          {lightingOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs text-gray-500 mb-1">Noise</label>
        <select
          value={noise}
          onChange={(e) => onChange('noise', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
          required
        >
          <option value="" disabled>Select noise</option>
          {noiseOptions.map((opt) => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      </div>
    </div>
  );
};

export default LightingNoiseSelect;
