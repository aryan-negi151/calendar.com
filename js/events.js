/*EVENT MANAGER*/

let editingEventId = null;
let currentEvent = null;

const saveEventBtn = document.getElementById("saveEvent");

/*SAVE / UPDATE EVENT*/

saveEventBtn.addEventListener("click", () => {

    if (eventTitle.value.trim() === "") {
        alert("Please enter an event title.");
        return;
    }

    const eventData = {
        id: editingEventId || Date.now(),
        title: eventTitle.value,
        description: eventDescription.value,
        date: eventDate.value,
        time: eventTime.value,
        category: category.value,
        priority: priority.value
    };

    if (editingEventId) {

        updateEvent(eventData);
        editingEventId = null;

    } else {

        addEvent(eventData);

    }

    renderCalendar();

    renderUpcomingEvents();

    updateStatistics();

    updateChart();

    closePopup();

});

/*EVENT DETAILS*/

function showEventDetails(event){

    currentEvent = event;

    document.getElementById("detailTitle").textContent = event.title;
    document.getElementById("detailDate").textContent = event.date;
    document.getElementById("detailTime").textContent =
        event.time || "Not Set";
    document.getElementById("detailCategory").textContent =
        event.category;
    document.getElementById("detailPriority").textContent =
        event.priority;
    document.getElementById("detailDescription").textContent =
        event.description || "No Description";

    document.getElementById("eventModal").style.display="flex";

}

/*CLOSE MODAL*/

function closeEventModal(){

    currentEvent=null;

    document.getElementById("eventModal").style.display="none";

}

document.getElementById("closeModal")
.addEventListener("click",closeEventModal);

/*DELETE EVENT*/

document.getElementById("deleteEventBtn")
.addEventListener("click",()=>{

    if(!currentEvent) return;

    if(!confirm("Delete this event?")) return;

    removeEvent(currentEvent.id);

    closeEventModal();

    renderCalendar();

    renderUpcomingEvents();

    updateStatistics();

    updateChart();

});

/*EDIT EVENT*/

document.getElementById("editEventBtn")
.addEventListener("click",()=>{

    if(!currentEvent) return;

    editingEventId=currentEvent.id;

    eventTitle.value=currentEvent.title;
    eventDescription.value=currentEvent.description;
    eventDate.value=currentEvent.date;
    eventTime.value=currentEvent.time;
    category.value=currentEvent.category;
    priority.value=currentEvent.priority;

    closeEventModal();

    openPopup(currentEvent.date);

});

/*UPCOMING EVENTS*/

function renderUpcomingEvents(){

    const list=document.getElementById("event-list");

    list.innerHTML="";

    getEvents()
        .sort((a,b)=>new Date(a.date)-new Date(b.date))
        .slice(0,5)
        .forEach(event=>{

            list.innerHTML+=`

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