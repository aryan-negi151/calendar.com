/*STATISTICS MANAGER*/

function updateStatistics() {

    const events = getEvents();

    // Total Events
    document.getElementById("total-events").textContent = events.length;

    // Today's Events
    const today = new Date().toISOString().split("T")[0];

    const todayEvents = events.filter(event => event.date === today);

    const todayElement = document.getElementById("today-events");

    if (todayElement) {
        todayElement.textContent = todayEvents.length;
    }

    // High Priority Events
    const highPriority = events.filter(event => event.priority === "High");

    const highElement = document.getElementById("high-events");

    if (highElement) {
        highElement.textContent = highPriority.length;
    }

}