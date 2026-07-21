
/* Calendar Engine*/


const calendar = document.getElementById("calendar");
const monthYear = document.getElementById("monthYear");

let currentDate = new Date();

const months = [
"January","February","March","April",
"May","June","July","August",
"September","October","November","December"
];

function renderCalendar(){

    calendar.innerHTML="";

    const year=currentDate.getFullYear();
    const month=currentDate.getMonth();

    monthYear.textContent=`${months[month]} ${year}`;

    const firstDay=new Date(year,month,1).getDay();

    const lastDate=new Date(year,month+1,0).getDate();

    const prevLastDate=new Date(year,month,0).getDate();

    for(let i=firstDay;i>0;i--){

        const div=document.createElement("div");

        div.className="day inactive";

        div.innerHTML=`<span>${prevLastDate-i+1}</span>`;

        calendar.appendChild(div);

    }

    const today=new Date();

    for(let d=1;d<=lastDate;d++){

        const div=document.createElement("div");

        div.className="day";

        const date=
`${year}-${String(month+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;

        div.dataset.date=date;

        div.addEventListener("click", () => {

    openPopup(date);

});

        if(
            d===today.getDate() &&
            month===today.getMonth() &&
            year===today.getFullYear()
        ){
            div.classList.add("today");
        }

        div.innerHTML=`
        <span class="date">${d}</span>
        `;
        div.innerHTML = `
    <span class="date">${d}</span>
`;

const todayEvents = events.filter(event => event.date === date);

todayEvents.forEach(event => {

    const badge = document.createElement("div");

    badge.className = `event ${event.category.toLowerCase()}`;

    badge.textContent = event.title;

    // Open Event Details Modal
    badge.addEventListener("click", (e) => {

        e.stopPropagation();

        showEventDetails(event);

    });

    div.appendChild(badge);

});

        calendar.appendChild(div);

    }

    const remain=42-(firstDay+lastDate);

    for(let i=1;i<=remain;i++){

        const div=document.createElement("div");

        div.className="day inactive";

        div.innerHTML=`<span>${i}</span>`;

        calendar.appendChild(div);

    }

}