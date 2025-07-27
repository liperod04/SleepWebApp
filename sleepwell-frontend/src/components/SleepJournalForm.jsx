import React, { useState } from 'react';
import TimeInput from './TimeInput';
import SleepQualitySlider from './SleepQualitySlider';
import StressLevelSlider from './StressLevelSlider';
import BehaviorCheckboxGroup from './BehaviorCheckboxGroup';
import LightingNoiseSelect from './LightingNoiseSelect';
import NotesTextarea from './NotesTextarea';

/*
State variable for accessing an entry. 
Dates stored in YYYY-MM-DD format. Defaults to current date. 
*/

const SleepJournalForm = () => {
    const [entry, setEntry] = useState({
        date: new Date().toISOString().split('T')[0], 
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
    /* 
    Update a single field in an entry object. 
    Copies current object value to prev, updates given field with given value.
    */
    const updateEntry = (field, value) => {
        setEntry(prev => ({ ...prev, [field]: value }));
    };
    /*
    Passed as form's onSubmit handler. Runs when user clicks "Submit".
    Prevents browser's default behavior (refresh upon submission).
    Prints form state to console for debugging purposes.

    TODO: Hook up to saveEntry later
    */
    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Submitting:', entry);
    };

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto p-6 bg-white rounded-2xl shadow">
        <h2 className="text-2xl font-bold mb-4">Sleep Journal Entry</h2>

        {/* Time Inputs */}
        <TimeInput label="Time in Bed" value={entry.timeInBed} onChange={val => updateEntry('timeInBed', val)} />
        <TimeInput label="Time to Fall Asleep" value={entry.timeToSleep} onChange={val => updateEntry('timeToSleep', val)} />
        <TimeInput label="Wake Up Time" value={entry.wakeUpTime} onChange={val => updateEntry('wakeUpTime', val)} />

        {/* Sliders */}
        <SleepQualitySlider value={entry.sleepQuality} onChange={val => updateEntry('sleepQuality', val)} />
        <StressLevelSlider value={entry.stressLevel} onChange={val => updateEntry('stressLevel', val)} />

        {/* Behavior checkboxes */}
        <BehaviorCheckboxGroup entry={entry} onChange={updateEntry} />

        {/* Dropdowns */}
        <LightingNoiseSelect lighting={entry.lighting} noise={entry.noise} onChange={updateEntry} />

        {/* Notes */}
        <NotesTextarea value={entry.notes} onChange={val => updateEntry('notes', val)} />

        <button type="submit" className="mt-6 w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-xl font-semibold">
            Submit Entry
        </button>
        </form>
    );
};

export default SleepJournalForm;
