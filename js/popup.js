/*POPUP MANAGER*/

const popup = document.getElementById("popup");

const eventTitle = document.getElementById("eventTitle");
const eventDescription = document.getElementById("eventDescription");
const eventDate = document.getElementById("eventDate");
const eventTime = document.getElementById("eventTime");
const category = document.getElementById("category");
const priority = document.getElementById("priority");

const cancelEvent = document.getElementById("cancelEvent");
const newEventBtn = document.querySelector(".new-event-btn");

let selectedDate = "";

/*OPEN POPUP*/

function openPopup(date = "") {

    selectedDate = date;

    clearForm();

    if (date !== "") {
        eventDate.value = date;
    }

    popup.style.display = "flex";
}

/*CLOSE POPUP*/

function closePopup() {

    popup.style.display = "none";

}

/*CLEAR FORM*/

function clearForm() {

    eventTitle.value = "";
    eventDescription.value = "";
    eventDate.value = "";
    eventTime.value = "";
    category.selectedIndex = 0;
    priority.selectedIndex = 0;

}

/*BUTTON EVENTS*/

cancelEvent.addEventListener("click", closePopup);

newEventBtn.addEventListener("click", () => {

    const today = new Date().toISOString().split("T")[0];

    openPopup(today);

});

/*CLOSE WHEN CLICK OUTSIDE*/

popup.addEventListener("click", (e) => {

    if (e.target === popup) {

        closePopup();

    }

});

/*ESC KEY CLOSE*/

document.addEventListener("keydown", (e) => {

    if (e.key === "Escape") {

        closePopup();

    }

});