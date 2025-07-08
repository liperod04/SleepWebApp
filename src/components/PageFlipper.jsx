import React from 'react';

function PageFlipper({date, onChangeDate}) {
    const goToPreviousDay = () => {
        const newDate = new Date(date);
        newDate.setDate(newDate.getDate() - 1);
        onChangeDate(newDate.toISOString.slice(0,10));
    };

    const goToNextDay = () => {
        const newDate = new Date(date);
        newDate.setDate(newDate.getDate() + 1);
        onChangeDate(newDate.toISOString.slice(0,10));
    };

    return (
    <div className="page-flipper">
      <button onClick={goToPreviousDay}>⬅️</button>
      <span>{date}</span>
      <button onClick={goToNextDay}>➡️</button>
    </div>
  );
}

export default PageFlipper