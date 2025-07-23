// JournalEntry.jsx
import React, { useState, useEffect } from "react";
import "./Button.css";

function JournalEntry({ data, onSave }) {
  const [form, setForm] = useState({
    sleepHours: "",
    timeToFallAsleep: "",
    lighting: "dark",
    noise: "silent",
    notes: "",
  });

  useEffect(() => {
    setForm(
      data || {
        sleepHours: "",
        timeToFallAsleep: "",
        lighting: "dark",
        noise: "silent",
        notes: "",
      }
    );
  }, [data]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(form);
      }}
    >
      <label>
        Hours of Sleep:
        <input
          type="number"
          name="sleepHours"
          value={form.sleepHours}
          onChange={handleChange}
        />
      </label>
      <label>
        Time to Fall Asleep (minutes):
        <input
          type="number"
          name="timeToFallAsleep"
          value={form.timeToFallAsleep}
          onChange={handleChange}
        />
      </label>
      <label>
        Lighting:
        <select name="lighting" value={form.lighting} onChange={handleChange}>
          <option>dark</option>
          <option>fairly dark</option>
          <option>fairly bright</option>
          <option>bright</option>
        </select>
      </label>
      <label>
        Noise Level:
        <select name="noise" value={form.noise} onChange={handleChange}>
          <option>silent</option>
          <option>quiet</option>
          <option>fairly noisy</option>
          <option>loud</option>
        </select>
      </label>
      <label>
        Notes:
        <textarea
          name="notes"
          value={form.notes}
          onChange={handleChange}
        ></textarea>
      </label>
      <button className="pixel-button" type="submit">
        Save
      </button>
    </form>
  );
}

export default JournalEntry;
