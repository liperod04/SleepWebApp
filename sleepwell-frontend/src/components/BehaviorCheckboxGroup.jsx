import React from 'react';

const BehaviorCheckboxGroup = ({ entry, onChange }) => {
  const checkboxes = [
    {
      label: 'Used screens before bed',
      field: 'usedScreensBeforeBed',
    },
    {
      label: 'Exercised today',
      field: 'exercisedToday',
    },
    {
      label: 'Had caffeine after 6pm',
      field: 'caffeineAfter6pm',
    },
  ];

  return (
    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Behaviors
      </label>
      <div className="flex flex-col gap-2">
        {checkboxes.map(({ label, field }) => (
          <label key={field} className="inline-flex items-center gap-2 text-sm text-gray-800">
            <input
              type="checkbox"
              checked={entry[field]}
              onChange={(e) => onChange(field, e.target.checked)}
              className="accent-green-600"
            />
            {label}
          </label>
        ))}
      </div>
    </div>
  );
};

export default BehaviorCheckboxGroup;
