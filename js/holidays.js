/* HOLIDAY API */

let holidays = [];

async function loadHolidays() {

    const year = currentDate.getFullYear();

    try {

        const response = await fetch(
       " API"       );

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const text = await response.text();

        if (!text) {
            holidays = [];
            console.warn("No holiday data available.");
            renderCalendar();
            return;
        }

        holidays = JSON.parse(text);

        console.log("Holidays:", holidays);

        renderCalendar();

    } catch (error) {

        console.error("Holiday API Error:", error);

        holidays = [];

    }

}