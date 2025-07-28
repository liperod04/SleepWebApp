import React from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";
import { sleepEntries } from "../data/mockSleepData";

const convertTimeToDecimal = (timeStr) => {
  const [hours, minutes] = timeStr.split(":").map(Number);
  return hours + minutes / 60;
};

const data = sleepEntries.map((entry) => ({
  ...entry,
  bedtimeDecimal: convertTimeToDecimal(entry.bedtime),
}));

const TrendDashboard = () => {
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-stone-200">Your Sleep Trends</h2>
        <select className="bg-stone-700 text-white px-3 py-1 rounded">
          <option>Last 7 days</option>
          <option>Last 30 days</option>
        </select>
      </div>

      {/* Sleep Duration Chart */}
      <div className="bg-stone-800 p-4 rounded-xl mb-6 shadow">
        <h3 className="text-lg text-white mb-2">Sleep Duration (hrs)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={data}>
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <CartesianGrid stroke="#444" />
            <Bar dataKey="sleepDurationHours" fill="#4ade80" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Bedtime Chart */}
      <div className="bg-stone-800 p-4 rounded-xl mb-6 shadow">
        <h3 className="text-lg text-white mb-2">Bedtime (Decimal)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <XAxis dataKey="date" />
            <YAxis domain={[21, 26]} />
            <Tooltip />
            <CartesianGrid stroke="#444" />
            <Line type="monotone" dataKey="bedtimeDecimal" stroke="#60a5fa" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Mood Trend */}
      <div className="bg-stone-800 p-4 rounded-xl mb-6 shadow">
        <h3 className="text-lg text-white mb-2">Mood Trend (1-5)</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={data}>
            <XAxis dataKey="date" />
            <YAxis domain={[1, 5]} />
            <Tooltip />
            <CartesianGrid stroke="#444" />
            <Line type="monotone" dataKey="mood" stroke="#facc15" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        <div className="bg-stone-700 p-4 rounded-xl text-white shadow">
          <h4 className="text-sm text-stone-300">Avg Sleep Duration</h4>
          <p className="text-xl font-semibold">
            {
              (
                data.reduce((sum, d) => sum + d.sleepDurationHours, 0) /
                data.length
              ).toFixed(2)
            }{" "}
            hrs
          </p>
        </div>
        <div className="bg-stone-700 p-4 rounded-xl text-white shadow">
          <h4 className="text-sm text-stone-300">Most Common Bedtime</h4>
          <p className="text-xl font-semibold">
            {
              data
                .sort(
                  (a, b) =>
                    data.filter((d) => d.bedtime === b.bedtime).length -
                    data.filter((d) => d.bedtime === a.bedtime).length
                )[0].bedtime
            }
          </p>
        </div>
        <div className="bg-stone-700 p-4 rounded-xl text-white shadow">
          <h4 className="text-sm text-stone-300">Mood Trend</h4>
          <p className="text-xl font-semibold">↑ Positive</p>
        </div>
      </div>

      {/* Back to Journal */}
      <div className="mt-8">
        <a
          href="/journal"
          className="text-blue-400 hover:underline text-sm font-medium"
        >
          ← Back to Journal
        </a>
      </div>
    </div>
  );
};

export default TrendDashboard;
