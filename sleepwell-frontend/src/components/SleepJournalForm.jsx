import React, { useState, useEffect } from 'react';
import TimeInput from './TimeInput';
import SleepQualitySlider from './SleepQualitySlider';
import StressLevelSlider from './StressLevelSlider';
import BehaviorCheckboxGroup from './BehaviorCheckboxGroup';
import LightingNoiseSelect from './LightingNoiseSelect';
import NotesTextarea from './NotesTextarea';

const SleepJournalForm = ({ initialEntry, date, onSubmit }) => {
  const [entry, setEntry] = useState(initialEntry);

  // Load new entry whenever the date changes
  useEffect(() => {
    setEntry(initialEntry);
  }, [initialEntry]);

  const updateEntry = (field, value) => {
    setEntry(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Submitting entry:', entry);
    onSubmit(entry);
  };

  if (!entry) return null;

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <h3 className="text-lg font-semibold mb-4">Journal Entry for {date}</h3>

      <TimeInput label="Time in Bed" value={entry.timeInBed} onChange={val => updateEntry('timeInBed', val)} />
      <TimeInput label="Wake Up Time" value={entry.wakeUpTime} onChange={val => updateEntry('wakeUpTime', val)} />

      <SleepQualitySlider value={entry.sleepQuality} onChange={val => updateEntry('sleepQuality', val)} />
      <StressLevelSlider value={entry.stressLevel} onChange={val => updateEntry('stressLevel', val)} />

      <BehaviorCheckboxGroup entry={entry} onChange={updateEntry} />
      <LightingNoiseSelect lighting={entry.lighting} noise={entry.noise} onChange={updateEntry} />
      <NotesTextarea value={entry.notes} onChange={val => updateEntry('notes', val)} />

      <button type="submit" className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-xl font-semibold">
        Save Entry
      </button>
    </form>
  );
};

export default SleepJournalForm;
