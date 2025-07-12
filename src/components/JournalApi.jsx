const API_URL = 'https://your-api-url.execute-api.region.amazonaws.com'; // Replace with actual API Gateway URL

{/* fetch data for a given entry; index by date*/}
export async function getEntry(date) {
    const res = await fetch('/api/journal/${date}'); 
    return await res.json();
}

{/* post new data entered by user for given date */}
{/* date is a string, data is sent as json string */}
export async function saveEntry(date, data) {
    await fetch('/api/journal/${date}', {
        method: 'POST',
        headers: {'Content-type': 'applications/json'},
        body: JSON.stringify(data) 
    });
}