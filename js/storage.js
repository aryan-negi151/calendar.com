// ==============================
// Storage Manager
// ==============================

let events = JSON.parse(localStorage.getItem("calendarEvents")) || [];

function saveEvents() {
    localStorage.setItem("calendarEvents", JSON.stringify(events));
}

function loadEvents() {
    return events;
}
function updateStatistics(){

    const total=document.getElementById("total-events");

    if(total){

        total.textContent=events.length;

    }

}