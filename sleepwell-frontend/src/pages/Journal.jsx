import React, { useState, useEffect } from 'react';
import JournalView from '../components/JournalView';
import TrendDashboard from '../components/TrendDashboard';
import { motion } from 'framer-motion';

const pageVariants = {
  initial: {
    x: '100vw',
    opacity: 0
  },
  in: {
    x: 0,
    opacity: 1
  },
  out: {
    x: '-100vw',
    opacity: 0
  }
};

const pageTransition = {
  type: 'tween',
  ease: 'easeInOut',
  duration: 0.5
};

const todayString = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().split('T')[0];
};

const shiftDate = (dateStr, offsetDays) => {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
};

const Journal = () => {
  const [currentDate, setCurrentDate] = useState(todayString());
  const [entry, setEntry] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const fetchEntry = async () => {
      try {
        const res = await fetch(
          `https://9krlwv96u8.execute-api.us-east-1.amazonaws.com/dev/getEntry?userId=test1&date=${currentDate}`
        );

        if (res.status === 404) {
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
        setEntry(null);
      }
    };

    fetchEntry();
  }, [currentDate]);

  const handleSubmit = (updatedEntry) => {
    console.log(`Saving entry for ${currentDate}:`, updatedEntry);
    setRefreshKey(prev => prev + 1);
  };

  const goToPreviousDay = () => setCurrentDate(prev => shiftDate(prev, -1));
  const goToNextDay = () => setCurrentDate(prev => shiftDate(prev, 1));

  if (!entry) {
    return (
      <div className="text-center" style={{ fontFamily: "'Inter Tight', sans-serif" }}>
        Loading...
      </div>
    );
  }

  return (
    <motion.div
      initial="initial"
      animate="in"
      exit="out"
      variants={pageVariants}
      transition={pageTransition}
      style={{ fontFamily: "'Inter Tight', sans-serif" }}
    >
      <JournalView
        entry={entry}
        date={currentDate}
        onSubmit={handleSubmit}
        tip="Avoid caffeine after 6pm for better sleep quality."
      >
        <TrendDashboard key={refreshKey} />

        <div className="flex justify-between mt-6 px-4 text-sm">
          <button onClick={goToPreviousDay} className="text-[#876093] hover:underline">
            ← Previous Day
          </button>
          <button onClick={goToNextDay} className="text-[#876093] hover:underline">
            Next Day →
          </button>
        </div>

        <div className="flex justify-center mt-4">
          <a
            href="/learn"
            className="text-[#876093] hover:text-[#55385f] underline font-medium text-sm"
          >
            Go to Content Hub
          </a>
        </div>
      </JournalView>
    </motion.div>
  );
};

export default Journal;
