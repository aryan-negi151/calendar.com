/*THEME MANAGER*/

const themeBtn = document.getElementById("themeBtn");

/*LOAD SAVED THEME*/

const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeBtn.innerHTML = "☀️";

} else {

    themeBtn.innerHTML = "🌙";

}

/*TOGGLE THEME */

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeBtn.innerHTML = "☀️";

    } else {

        localStorage.setItem("theme", "light");

        themeBtn.innerHTML = "🌙";

    }

});