document.getElementById("alertButton").addEventListener("click", function() {
    alert("Hello! Thanks for visiting my webpage. 😊");
});

const themeToggle = document.getElementById("themeToggle");
themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark");
    themeToggle.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});