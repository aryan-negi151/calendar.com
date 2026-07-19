// ==============================
// Popup Manager
// ==============================

const popup = document.getElementById("popup");
const eventDate = document.getElementById("eventDate");
const cancelEvent = document.getElementById("cancelEvent");
const newEventBtn = document.querySelector(".new-event-btn");

let selectedDate = "";

// Open Popup
function openPopup(date) {

    selectedDate = date;

    eventDate.value = date;

    popup.style.display = "flex";

}

// Close Popup
function closePopup() {

    popup.style.display = "none";

}

// New Event Button
newEventBtn.addEventListener("click", () => {

    const today = new Date();

    const date = today.toISOString().split("T")[0];

    openPopup(date);

});

// Cancel Button
cancelEvent.addEventListener("click", closePopup);

// Click Outside Popup
popup.addEventListener("click", (e) => {

    if (e.target === popup) {

        closePopup();

    }

});