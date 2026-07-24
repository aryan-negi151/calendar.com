/*APP INITIALIZER*/

document.addEventListener("DOMContentLoaded", () => {

    
    renderCalendar();

    
    renderUpcomingEvents();

    
    updateStatistics();
    updateChart();
    loadHolidays();


    console.log("✅ Advanced Calendar V4 Loaded Successfully");

});

/*WINDOW RESIZE*/

window.addEventListener("resize", () => {

    console.log(`Window Size: ${window.innerWidth}px`);

});

