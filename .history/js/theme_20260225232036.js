/*
File: js/theme.js
Purpose: Handles dark mode toggle
Features:
- Toggle dark/light mode
- Save preference in localStorage
- Load saved theme on startup
*/


/* ================= GET TOGGLE BUTTON ================= */

const themeToggleBtn = document.getElementById("themeToggle");


/* ================= LOAD SAVED THEME ================= */

function loadTheme() {

    const savedTheme = localStorage.getItem("theme");


    if (savedTheme === "dark") {

        document.body.classList.add("dark");

    }

}


/* ================= TOGGLE THEME ================= */

function toggleTheme() {

    document.body.classList.toggle("dark");


    const isDark = document.body.classList.contains("dark");


    localStorage.setItem("theme", isDark ? "dark" : "light");

}


/* ================= EVENT LISTENER ================= */

if (themeToggleBtn) {

    themeToggleBtn.addEventListener("click", toggleTheme);

}


/* ================= INITIAL LOAD ================= */

loadTheme();
n