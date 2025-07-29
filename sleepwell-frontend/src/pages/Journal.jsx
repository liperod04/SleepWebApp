import React, { useState, useEffect } from 'react';
import SleepJournalForm from '../components/SleepJournalForm';

// Utility functions
const todayString = () => new Date().toISOString().split('T')[0];

const shiftDate = (dateStr, offsetDays) => {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

const Journal = () => {
  const [currentDate, setCurrentDate] = useState(todayString());
  const [entry, setEntry] = useState(null);

  // Fetch entry for the selected date from the backend
  useEffect(() => {
    const fetchEntry = async () => {
      try {
        const res = await fetch(
          `https://9krlwv96u8.execute-api.us-east-1.amazonaws.com/dev/getEntry?userId=test1&date=${currentDate}`
        );

        if (res.status === 404) {
          // No entry exists yet
          setEntry({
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
          });
          return;
        }

        if (!res.ok) {
          throw new Error("Failed to fetch entry");
        }

        const data = await res.json();
        setEntry(data);
      } catch (err) {
        console.error("Error loading entry:", err);
        setEntry(null); // Or set a fallback UI
      }
    };

    fetchEntry();
  }, [currentDate]);

  const handleSubmit = (updatedEntry) => {
    console.log(`Saving entry for ${currentDate}:`, updatedEntry);
    // No mockEntries update needed anymore — real backend is used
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
