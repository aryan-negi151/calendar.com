
/* Application Start*/


const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const todayBtn = document.getElementById("todayBtn");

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

renderCalendar();
updateStatistics();
renderUpcomingEvents();