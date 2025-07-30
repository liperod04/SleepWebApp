import React from "react";
import SleepJournalForm from "../components/SleepJournalForm";

const JournalView = ({
  entry,
  date,
  onSubmit,
  tip = "Get at least 7–9 hours of sleep to improve mood and focus.",
  children // optional chart or summary
}) => {
  return (
    <div className="min-h-screen bg-[#fdfaf6] flex flex-col items-center py-8 px-4">
      <h1 className="text-3xl font-serif font-semibold mb-6">Your Sleep Notes</h1>
      <div className="flex flex-col md:flex-row gap-6 w-full max-w-6xl">

        {/* Left Page: Journal Entry Form */}
        <div className="w-full md:w-1/2 bg-white rounded-2xl border shadow-lg p-6 font-serif">
          <SleepJournalForm
            initialEntry={entry}
            date={date}
            onSubmit={onSubmit}
          />
        </div>

        {/* Right Page: Tip + Visual */}
        <div className="w-full md:w-1/2 bg-white rounded-2xl border shadow-lg p-6 font-serif flex flex-col justify-between">
          <div>
            <h2 className="text-xl font-semibold mb-2">Today’s Tip</h2>
            <p className="text-gray-700 italic mb-6">{tip}</p>
          </div>

          <div className="mt-auto">
            <h3 className="text-lg font-semibold mb-2">This Week's Sleep</h3>
            {children ? (
              <div>{children}</div>
            ) : (
              <p className="text-gray-500 italic">No chart data yet.</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default JournalView;
