import React, { useState, useEffect } from 'react';
import SleepJournalForm from '../components/SleepJournalForm';

// Utility functions
const todayString = () => new Date().toISOString().split('T')[0];

const shiftDate = (dateStr, offsetDays) => {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

// Simulated entry storage (replace with backend later)
const mockEntries = {
  '2025-07-26': {
    timeInBed: '22:30',
    timeToSleep: '23:00',
    wakeUpTime: '07:00',
    sleepQuality: 8,
    stressLevel: 4,
    usedScreensBeforeBed: false,
    exercisedToday: true,
    caffeineAfter6pm: false,
    lighting: 'Dim',
    noise: 'Fan',
    notes: 'Felt well-rested.',
  },
};

const Journal = () => {
  const [currentDate, setCurrentDate] = useState(todayString());
  const [entry, setEntry] = useState(null);

  // Simulate fetching entry for a given date
  useEffect(() => {
    const saved = mockEntries[currentDate];
    setEntry(
      saved || {
        timeInBed: '',
        timeToSleep: '',
        wakeUpTime: '',
        sleepQuality: 5,
        stressLevel: 5,
        usedScreensBeforeBed: false,
        exercisedToday: false,
        caffeineAfter6pm: false,
        lighting: '',
        noise: '',
        notes: '',
      }
    );
  }, [currentDate]);

  const handleSubmit = (updatedEntry) => {
    console.log(`Saving entry for ${currentDate}:`, updatedEntry);
    mockEntries[currentDate] = updatedEntry;
  };

  const goToPreviousDay = () => setCurrentDate(prev => shiftDate(prev, -1));
  const goToNextDay = () => setCurrentDate(prev => shiftDate(prev, 1));

  if (!entry) return <div className="text-center">Loading...</div>;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 bg-white shadow-md rounded-2xl">
      <div className="flex justify-between items-center mb-6">
        <button onClick={goToPreviousDay} className="text-sm text-blue-600 hover:underline">
          ← Previous Day
        </button>
        <h2 className="text-xl font-semibold">{currentDate}</h2>
        <button onClick={goToNextDay} className="text-sm text-blue-600 hover:underline">
          Next Day →
        </button>
      </div>

      <SleepJournalForm
        initialEntry={entry}
        date={currentDate}
        onSubmit={handleSubmit}
      />
    </div>
  );
};

export default Journal;
