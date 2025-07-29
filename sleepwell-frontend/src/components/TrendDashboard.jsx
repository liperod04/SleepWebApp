import React, { useEffect, useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const TrendDashboard = () => {
  const [entries, setEntries] = useState([]);
  const [range, setRange] = useState(7); // 7 or 30
  const userId = "test1"; // Static mock user for now

  useEffect(() => {
  console.log("Fetched entries:", entries);
}, [entries]);

  useEffect(() => {
    const today = new Date();
    const start = new Date();
    start.setDate(today.getDate() - range + 1);

    const fetchRangeEntries = async () => {
      try {
        const res = await fetch(
          `https://9krlwv96u8.execute-api.us-east-1.amazonaws.com/dev/getEntriesByRange?userId=${userId}&startDate=${start.toISOString().split('T')[0]}&endDate=${today.toISOString().split('T')[0]}`
        );
        const data = await res.json();
        setEntries(data);
      } catch (err) {
        console.error("Failed to fetch entries:", err);
        setEntries([]);
      }
    };

    fetchRangeEntries();
  }, [range]);

  // Metrics
  const averageSleepDuration = () => {
    const durations = entries.map(e => {
      if (!e.timeInBed || !e.wakeUpTime) return 0;
      const t1 = new Date(`1970-01-01T${e.timeInBed}:00`);
      const t2 = new Date(`1970-01-01T${e.wakeUpTime}:00`);
      let hours = (t2 - t1) / (1000 * 60 * 60);
      if (hours <= 0) hours += 24; // overnight sleep
      return hours;
    });
    const sum = durations.reduce((a, b) => a + b, 0);
    return (sum / durations.length).toFixed(1);
  };

  const mostCommonBedtime = () => {
    const counts = {};
    entries.forEach(e => {
      const time = e.timeInBed;
      if (time) counts[time] = (counts[time] || 0) + 1;
    });
    return Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";
  };

  const moodTrend = () => {
    const avgStress = entries.reduce((acc, e) => acc + (e.stressLevel || 0), 0) / entries.length;
    return avgStress < 4 ? "Relaxed" : avgStress > 7 ? "Stressed" : "Moderate";
  };

  const commonBehavior = () => {
    const keys = ["usedScreensBeforeBed", "exercisedToday", "caffeineAfter6pm"];
    const counts = {};
    keys.forEach(k => counts[k] = 0);
    entries.forEach(e => {
      keys.forEach(k => {
        if (e[k]) counts[k]++;
      });
    });
    const common = keys.find(k => counts[k] / entries.length > 0.5);
    return common || "None";
  };

  const averageLighting = () => {
    const lightingCounts = {};
    entries.forEach(e => {
      if (e.lighting) lightingCounts[e.lighting] = (lightingCounts[e.lighting] || 0) + 1;
    });
    return Object.entries(lightingCounts).sort((a, b) => b[1] - a[1])[0]?.[0] || "N/A";
  };

  const chartData = entries.map(e => {
    const bedtime = e.timeInBed || "00:00";
    const waketime = e.wakeUpTime || "00:00";
    const start = new Date(`1970-01-01T${bedtime}:00`);
    const end = new Date(`1970-01-01T${waketime}:00`);
    let duration = (end - start) / (1000 * 60 * 60);
    if (duration <= 0) duration += 24;
    return {
      date: e.date,
      hours: duration
    };
  });

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">Your Sleep Trends</h2>
        <select
          className="border rounded px-2 py-1"
          value={range}
          onChange={e => setRange(Number(e.target.value))}
        >
          <option value={7}>Last 7 Days</option>
          <option value={30}>Last 30 Days</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-xl shadow p-4">
          <h3 className="text-sm font-medium">Avg Sleep Duration</h3>
          <p className="text-xl font-bold">{averageSleepDuration()} hrs</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <h3 className="text-sm font-medium">Most Common Bedtime</h3>
          <p className="text-xl font-bold">{mostCommonBedtime()}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <h3 className="text-sm font-medium">Mood Trend</h3>
          <p className="text-xl font-bold">{moodTrend()}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <h3 className="text-sm font-medium">Common Behavior</h3>
          <p className="text-xl font-bold">{commonBehavior()}</p>
        </div>
        <div className="bg-white rounded-xl shadow p-4">
          <h3 className="text-sm font-medium">Avg Lighting</h3>
          <p className="text-xl font-bold">{averageLighting()}</p>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="text-lg font-semibold mb-4">Sleep Duration</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <XAxis dataKey="date" />
            <YAxis unit="h" />
            <Tooltip />
            <Bar dataKey="hours" fill="#60A5FA" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TrendDashboard;
