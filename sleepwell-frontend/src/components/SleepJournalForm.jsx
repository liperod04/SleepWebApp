import React, { useState, useEffect } from 'react';
import TimeInput from './TimeInput';
import SleepQualitySlider from './SleepQualitySlider';
import StressLevelSlider from './StressLevelSlider';
import BehaviorCheckboxGroup from './BehaviorCheckboxGroup';
import LightingNoiseSelect from './LightingNoiseSelect';
import NotesTextarea from './NotesTextarea';

const SleepJournalForm = ({ initialEntry, date, onSubmit }) => {
  const [entry, setEntry] = useState(initialEntry);
  const userId = "test1"; // TEMP: Replace with actual user session data in future

  // Load new entry when initialEntry changes (due to date switch)
  useEffect(() => {
    setEntry(initialEntry);
  }, [initialEntry]);

  const updateEntry = (field, value) => {
    setEntry(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await fetch("https://9krlwv96u8.execute-api.us-east-1.amazonaws.com/dev/saveEntry", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        userId,
        date,
        timeInBed: entry.timeInBed,
        wakeUpTime: entry.wakeUpTime,
        sleepQuality: entry.sleepQuality,
        stressLevel: entry.stressLevel,
        usedScreensBeforeBed: entry.usedScreensBeforeBed,
        exercisedToday: entry.exercisedToday,
        caffeineAfter6pm: entry.caffeineAfter6pm,
        lighting: entry.lighting,
        noise: entry.noise,
        notes: entry.notes
      })
    });

    const result = await response.json();
    console.log("Save response:", result);
    onSubmit(entry);
  };

  if (!entry) return null;

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <h3 className="text-lg font-semibold mb-4">Journal Entry for {date}</h3>

      <TimeInput
        label="Time in Bed"
        value={entry.timeInBed}
        onChange={val => updateEntry('timeInBed', val)}
      />
      <TimeInput
        label="Wake Up Time"
        value={entry.wakeUpTime}
        onChange={val => updateEntry('wakeUpTime', val)}
      />

      <SleepQualitySlider
        value={entry.sleepQuality}
        onChange={val => updateEntry('sleepQuality', val)}
      />
      <StressLevelSlider
        value={entry.stressLevel}
        onChange={val => updateEntry('stressLevel', val)}
      />

      <BehaviorCheckboxGroup
        entry={entry}
        onChange={updateEntry}
      />
      <LightingNoiseSelect
        lighting={entry.lighting}
        noise={entry.noise}
        onChange={updateEntry}
      />
      <NotesTextarea
        value={entry.notes}
        onChange={val => updateEntry('notes', val)}
      />

      <button
        type="submit"
        className="mt-6 w-full bg-[#876093] hover:bg-[#55385f] text-white py-2 px-4 rounded-xl font-semibold"
      >
        Save Entry
      </button>
    </form>
  );
};

export default SleepJournalForm;
