import React from "react";

const GamificationPanel = () => {
  const streak = 3;
  const streakGoal = 5;
  const xp = 70;
  const xpGoal = 100;
  const progressPercent = (streak / streakGoal) * 100;
  const xpPercent = (xp / xpGoal) * 100;

  const badges = [
    { name: "First Entry", earned: true },
    { name: "Logged Before Midnight (x3)", earned: true },
    { name: "7 Days in a Row", earned: false },
  ];

  return (
    <div className="bg-white shadow-lg rounded-2xl p-6 w-full max-w-md mx-auto space-y-6 mt-10">
      <h2 className="text-2xl font-bold text-center">🏆 Streaks and Badges</h2>

      {/* Streak */}
      <div>
        <p className="text-lg font-medium">🔥 Streak: {streak} days</p>
        <p className="text-sm text-gray-600">🎯 Goal: {streakGoal}-day streak</p>
        <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
          <div
            className="bg-green-500 h-3 rounded-full"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          {streak} / {streakGoal}
        </p>
      </div>

      {/* Badges */}
      <div>
        <p className="text-lg font-medium">🛡️ Badges Earned</p>
        <ul className="list-disc ml-6 text-sm space-y-1">
          {badges.map((badge, index) => (
            <li key={index}>
              {badge.earned ? "✅" : "⬜️"} {badge.name}
            </li>
          ))}
        </ul>
      </div>

      {/* Level & XP */}
      <div>
        <p className="text-lg font-medium">🎉 Level 2 — "Sleep Explorer"</p>
        <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
          <div
            className="bg-blue-500 h-3 rounded-full"
            style={{ width: `${xpPercent}%` }}
          ></div>
        </div>
        <p className="text-xs text-gray-500 mt-1">
          {xp} / {xpGoal} XP
        </p>
      </div>
    </div>
  );
};

export default GamificationPanel;
