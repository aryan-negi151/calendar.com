/*Event Manager*/


let editingEventId = null;
let currentEvent = null;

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


function deleteEvent(id) {

    console.log("Deleting:", id);

    const index = events.findIndex(event => event.id === id);

    if (index === -1) return;

    events.splice(index, 1);

    saveEvents();

    renderCalendar();

    updateStatistics();

    renderUpcomingEvents();

    closeEventModal();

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


function showEventDetails(event){

    currentEvent = event;

    document.getElementById("detailTitle").textContent = event.title;
    document.getElementById("detailDate").textContent = event.date;
    document.getElementById("detailTime").textContent = event.time || "Not Set";
    document.getElementById("detailCategory").textContent = event.category;
    document.getElementById("detailPriority").textContent = event.priority;
    document.getElementById("detailDescription").textContent =
        event.description || "No Description";

    document.getElementById("eventModal").style.display = "flex";

}

function closeEventModal() {

    currentEvent = null;

    document.getElementById("eventModal").style.display = "none";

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

    closeEventModal();

    openPopup(event.date);

}
const deleteBtn = document.getElementById("deleteEventBtn");

deleteBtn.addEventListener("click", () => {

    if (!currentEvent) return;

    if (!confirm(`Delete "${currentEvent.title}" ?`)) return;

    deleteEvent(currentEvent.id);

});
