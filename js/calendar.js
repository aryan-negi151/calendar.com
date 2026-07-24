/*CALENDAR ENGINE*/

const calendar = document.getElementById("calendar");
const monthYear = document.getElementById("monthYear");

const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const todayBtn = document.getElementById("todayBtn");

let currentDate = new Date();

const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December"
];

/*RENDER CALENDAR*/

function renderCalendar() {

    calendar.innerHTML = "";

    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();

    monthYear.textContent = `${months[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();
    const prevLastDate = new Date(year, month, 0).getDate();

    /* Previous Month Days */

    for (let i = firstDay; i > 0; i--) {

        const day = document.createElement("div");

        day.className = "day inactive";

        day.innerHTML = `<span class="date">${prevLastDate - i + 1}</span>`;

        calendar.appendChild(day);

    }

    /* Current Month Days */

    const today = new Date();

    for (let d = 1; d <= lastDate; d++) {

        const day = document.createElement("div");

        day.className = "day";

        const fullDate =
            `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;

        day.dataset.date = fullDate;

        if (
            d === today.getDate() &&
            month === today.getMonth() &&
            year === today.getFullYear()
        ) {

            day.classList.add("today");

        }

        day.innerHTML = `<span class="date">${d}</span>`;

        /* Render Events */

       const todayEvents = getEvents().filter(event => event.date === fullDate);

        todayEvents.forEach(event => {

            const badge = document.createElement("div");

            badge.className = `event ${event.category.toLowerCase()}`;

            badge.textContent = event.title;

            badge.addEventListener("click", (e) => {

                e.stopPropagation();

                showEventDetails(event);

            });

            day.appendChild(badge);

        });
        
const holiday = holidays.find(h => h.date === fullDate);

if (holiday) {

    const holidayBadge = document.createElement("div");

    holidayBadge.className = "holiday";

    holidayBadge.textContent = "🎉 " + holiday.localName;

    day.appendChild(holidayBadge);

}
        day.addEventListener("click", () => {

            openPopup(fullDate);

        });

        calendar.appendChild(day);

    }

    /* Next Month Days */

    const remain = 42 - (firstDay + lastDate);

    for (let i = 1; i <= remain; i++) {

        const day = document.createElement("div");

        day.className = "day inactive";

        day.innerHTML = `<span class="date">${i}</span>`;

        calendar.appendChild(day);

    }

}

/* NAVIGATION*/

prevBtn.addEventListener("click", () => {

    currentDate.setMonth(currentDate.getMonth() - 1);

    renderCalendar();

});

nextBtn.addEventListener("click", () => {

    currentDate.setMonth(currentDate.getMonth() + 1);

    renderCalendar();

});

todayBtn.addEventListener("click", () => {

    currentDate = new Date();

    renderCalendar();

});

/*KEYBOARD NAVIGATION */

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowLeft") {

        currentDate.setMonth(currentDate.getMonth() - 1);

        renderCalendar();

    }

    if (e.key === "ArrowRight") {

        currentDate.setMonth(currentDate.getMonth() + 1);

        renderCalendar();

    }

});