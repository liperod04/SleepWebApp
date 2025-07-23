import React, { useState, useEffect } from "react";
import PageFlipper from "./PageFlipper";
import JournalEntry from "./JournalEntry";
import { getEntry, saveEntry } from "./JournalApi";
import "./Button.css";
import "./Journal.css";

/* modal window: appears on top of the current page */

function Journal({ onClose }) {
  /* date (journal key) in YYYY-MM-DD format */
  const [currentDate, setCurrentDate] = useState(
    new Date().toISOString().slice(0, 10)
  );
  /* entry (key-value)*/
  const [entryData, setEntryData] = useState(null);

  /* fetch entry data. re-run if currentDate changes */
  useEffect(() => {
    async function loadEntry() {
      const data = await getEntry(currentDate);
      /* set entryData to data if truthy, empty if falsy */
      setEntryData(data || {});
    }
    loadEntry();
  }, [setCurrentDate]);

  /* save handler */
  const handleSave = async (data) => {
    await saveEntry(currentDate, data);
    alert("saved");
  };

  return (
    <div className="journal-modal">
      <div className="journal-container">
        {/* prop passed from HomePage.jsx*/}
        <div className="journal-left">
          <div className="journal-tab-buttons">
            <button className="bookmark-close" onClick={onClose}>
              Close
            </button>
          </div>
          <PageFlipper date={currentDate} onChangeDate={setCurrentDate} />
          <JournalEntry data={entryData} onSave={handleSave} />
        </div>
        <div className="journal-right">
          <div className="right-content">
            <div className="pet-wrapper">
              <img className="pet-icon" src="catlogo.png" alt="Pet Icon" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Journal;
