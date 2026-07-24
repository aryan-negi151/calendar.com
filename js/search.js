/*SEARCH MANAGER*/

const searchInput = document.getElementById("search");

searchInput.addEventListener("input", searchEvents);

function searchEvents() {

    const keyword = searchInput.value.trim().toLowerCase();

    const eventCards = document.querySelectorAll("#event-list .event-card");

    eventCards.forEach(card => {

        const text = card.textContent.toLowerCase();

        if (text.includes(keyword)) {

            card.style.display = "flex";

        } else {

            card.style.display = "none";

        }

    });

}