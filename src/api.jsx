// data sent to backend as json string
// data received converted back to json string 

const API_BASE = 'https://9krlwv96u8.execute-api.us-east-1.amazonaws.com';

export const getEntries = async (userId) => {
  const res = await fetch(`${API_BASE}/entries?userId=${userId}`);
  return res.json();
};

export const getEntry = async (userId, date) => {
  const res = await fetch(`${API_BASE}/entries?userId=${userId}&date=${date}`);
  return res.json();
};

export const createEntry = async (entry) => {
        /* { input -> 
    userId: string,
    date: "YYYY-MM-DD",
    timeInBed: "HH:MM"
    timeToSleep: "HH:MM"
    wakeUpTime: "HH:MM"
    timeOfLastCaffeineConsumption: "HH:MM",
    exerciseToday: bool,
    lighting: string,
    noise: string,
    notes: string,
    sleepQuality: int,
    stressLevelBeforeBed: int (1-10),
    usedScreensBeforeBed: bool,
    } */
  const res = await fetch(`${API_BASE}/entries`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
  });
  return res.json();
};

export const updateEntry = async (entry) => {
  const res = await fetch(`${API_BASE}/entries`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(entry),
  }); 
  return res.json();
};

export const deleteEntry = async (userId, date) => {
  const res = await fetch(`${API_BASE}/entries`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ userId, date }),
  });
  return res.json();
};
