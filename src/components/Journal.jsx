import React, {useState, useEffect} from 'react';
import PageFlipper from './PageFlipper';
import JournalEntry from './JournalEntry';
import { getEntry, saveEntry } from './JournalApi';

/* modal window: appears on top of the current page */

function Journal( {onClose}) {  
    /* date (journal key) in YYYY-MM-DD format */
    const [currentDate, setCurrentDate] = useState(new Date().toISOString().slice(0, 10));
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
    const handleSave  = async (data) => {
        await saveEntry(currentDate, data);
        alert("saved"); 
    };

    return (
        <div className="journal-modal">
            {/* prop passed from HomePage.jsx*/}
            <button onClick={onClose}>Close</button>
            <PageFlipper date={currentDate} onChangeDate={setCurrentDate} />
            <JournalEntry data={entryData} onSave={handleSave} />
        </div>
    );
}

export default Journal