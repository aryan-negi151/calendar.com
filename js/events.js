// ==============================
// Event Manager
// ==============================

let editingEventId = null;

const saveEventBtn = document.getElementById("saveEvent");

const eventTitle = document.getElementById("eventTitle");
const eventDescription = document.getElementById("eventDescription");
const eventTime = document.getElementById("eventTime");
const category = document.getElementById("category");
const priority = document.getElementById("priority");

saveEventBtn.addEventListener("click", () => {

    if (eventTitle.value.trim() === "") {
        alert("Please enter event title");
        return;
    }

    if (editingEventId) {

        const event = events.find(e => e.id === editingEventId);

        event.title = eventTitle.value;
        event.description = eventDescription.value;
        event.date = eventDate.value;
        event.time = eventTime.value;
        event.category = category.value;
        event.priority = priority.value;

        editingEventId = null;

    } else {

        events.push({

            id: Date.now(),

            title: eventTitle.value,

            description: eventDescription.value,

            date: eventDate.value,

            time: eventTime.value,

            category: category.value,

            priority: priority.value

        });

    }

    saveEvents();

    renderCalendar();

    updateStatistics();

    renderUpcomingEvents();

    clearForm();

    closePopup();

});

 
function clearForm(){

    eventTitle.value = "";
    eventDescription.value = "";
    eventTime.value = "";

}
function editEvent(id){

    const event = events.find(e => e.id === id);

    if(!event) return;

    editingEventId = id;

    eventTitle.value = event.title;
    eventDescription.value = event.description;
    eventDate.value = event.date;
    eventTime.value = event.time;
    category.value = event.category;
    priority.value = event.priority;

    openPopup(event.date);

}

function deleteEvent(id){

    if(!confirm("Delete this event?")) return;

    events = events.filter(e => e.id !== id);

    saveEvents();

    renderCalendar();

    updateStatistics();

    renderUpcomingEvents();

}
function renderUpcomingEvents(){

    const list = document.getElementById("event-list");

    list.innerHTML = "";

    events
        .sort((a,b)=>new Date(a.date)-new Date(b.date))
        .slice(0,5)
        .forEach(event=>{

            list.innerHTML += `
            <div class="event-card">

                <span class="dot ${event.category.toLowerCase()}"></span>

                <div>

                    <strong>${event.title}</strong>

                    <br>

                    <small>${event.date}</small>

                </div>

            </div>
            `;

        });

}