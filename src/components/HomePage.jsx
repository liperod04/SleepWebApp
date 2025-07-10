import { Link } from "react-router-dom";
import React, { useState } from "react";
import "./HomePage.css";
import Journal from "./Journal";
import "./Button.css";

// track whether Journal is open
function HomePage() {
  const [isJournalOpen, setJournalOpen] = useState(false);

  return (
    <div className="home-container">
      <div className="home-title-wrapper">
        <h1 className="title">(Project Title)</h1>
      </div>
      <div className="life-container">
        <img className="pet-icon" src="catlogo.png" alt="Pet Icon" />
        <span className="pet-name">Pet Name</span>
        <span className="label">Status</span>
        <span className="icon">🔥</span>
        <span className="value">1000</span>
      </div>
      {/* journal window opening event handler */}
      <button className="pixel-button" onClick={() => setJournalOpen(true)}>
        Open Journal
      </button>
      <div className="journal-button">
        {isJournalOpen ? (
          <Journal onClose={() => setJournalOpen(false)} />
        ) : null}
      </div>
    </div>
  );
}

export default HomePage;
