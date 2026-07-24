/* ==========================================
   LOCAL STORAGE MANAGER
========================================== */

let events = JSON.parse(localStorage.getItem("calendarEvents")) || [];

function saveEvents() {
    localStorage.setItem("calendarEvents", JSON.stringify(events));
}

function getEvents() {
    return events;
}

function addEvent(event) {
    events.push(event);
    saveEvents();
}

function updateEvent(updatedEvent) {

    const index = events.findIndex(event => event.id === updatedEvent.id);

    if (index !== -1) {

        events[index] = updatedEvent;

        saveEvents();

    }

}

function removeEvent(id) {

    events = events.filter(event => event.id !== id);

    saveEvents();

}

function clearAllEvents() {

    events = [];

    saveEvents();

}