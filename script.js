// =====================================
// 1. THEME SETTINGS
// =====================================

const themeToggle = document.getElementById("theme-toggle");
const themeMenu = document.getElementById("theme-menu");

const themeButtons = document.querySelectorAll("[data-theme-choice]");

const themes = {
    midnight: "#080f1c",
    matrix: "#07120c",
    dracula: "#171522",
    nord: "#202b38",
    amber: "#171109"
};

const savedTheme = localStorage.getItem("portfolio-theme");

document.documentElement.dataset.theme =
    Object.keys(themes).includes(savedTheme)
        ? savedTheme
        : "midnight";


// =====================================
// 2. OPEN AND CLOSE THEME MENU
// =====================================

themeToggle.addEventListener("click", (event) => {
    event.stopPropagation();
    themeMenu.classList.toggle("show");
});

document.addEventListener("click", (event) => {
    if (
        !themeMenu.contains(event.target) &&
        !themeToggle.contains(event.target)
    ) {
        themeMenu.classList.remove("show");
    }
});


// =====================================
// WATER RIPPLE THEME TRANSITION
// =====================================

function changeThemeWithRipple(selectedTheme) {

    const currentTheme = document.documentElement.dataset.theme;

    if (!themes[selectedTheme] || selectedTheme === currentTheme) {
        return;
    }

    // Find the Themes button position
    const buttonPosition = themeToggle.getBoundingClientRect();

    const x = buttonPosition.left + buttonPosition.width / 2;
    const y = buttonPosition.top + buttonPosition.height / 2;

    // Create ripple container
    const container = document.createElement("div");
    container.className = "ripple-container";

    // Create three expanding rings
    for (let i = 0; i < 3; i++) {

        const ring = document.createElement("div");

        ring.className = "ripple-ring";

        ring.style.left = `${x}px`;
        ring.style.top = `${y}px`;

        container.appendChild(ring);
    }

    document.body.appendChild(container);

    // Change theme as the ripple expands
    setTimeout(() => {

        document.documentElement.dataset.theme = selectedTheme;

        localStorage.setItem("portfolio-theme", selectedTheme);

    }, 450);

    // Remove ripple after animation
    setTimeout(() => {
        container.remove();
    }, 1700);
}
// =====================================
// 4. THEME BUTTON EVENTS
// =====================================

themeButtons.forEach((button) => {

    button.addEventListener("click", () => {

        const selectedTheme = button.dataset.themeChoice;

        themeMenu.classList.remove("show");

        changeThemeWithRipple(selectedTheme);

    });

});