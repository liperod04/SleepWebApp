import React from "react";
import "./Button.css";

function PageFlipper({ date, onChangeDate }) {
  const goToPreviousDay = () => {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() - 1);
    onChangeDate(newDate.toISOString.slice(0, 10));
  };

  const goToNextDay = () => {
    const newDate = new Date(date);
    newDate.setDate(newDate.getDate() + 1);
    onChangeDate(newDate.toISOString.slice(0, 10));
  };

  return (
    <div className="page-flipper">
      <button
        className="pixel-button"
        onClick={goToPreviousDay}
        style={{ fontSize: "25px" }}
      >
        ←
      </button>
      <span>{date}</span>
      <button
        className="pixel-button"
        onClick={goToNextDay}
        style={{ fontSize: "25px" }}
      >
        →
      </button>
    </div>
  );
}

export default PageFlipper;
