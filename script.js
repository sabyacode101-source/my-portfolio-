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

themeMenu.addEventListener("click", (event) => {
    event.stopPropagation();
});

document.addEventListener("click", () => {
    themeMenu.classList.remove("show");
});


// =====================================
// WATER RIPPLE THEME TRANSITION
// =====================================

// =====================================
// THEME-COLOURED WATER RIPPLE
// =====================================

function changeThemeWithRipple(selectedTheme) {

    const currentTheme = document.documentElement.dataset.theme;

    if (!themes[selectedTheme] || selectedTheme === currentTheme) {
        return;
    }

    const buttonPosition = themeToggle.getBoundingClientRect();

    const x = buttonPosition.left + buttonPosition.width / 2;
    const y = buttonPosition.top + buttonPosition.height / 2;

    // Get the accent colour of the selected theme
    const themeColors = {
        midnight: "#55d6be",
        matrix: "#4ade80",
        dracula: "#bd93f9",
        nord: "#88c0d0",
        amber: "#e5ad55"
    };

    const rippleColor = themeColors[selectedTheme];

    const container = document.createElement("div");
    container.className = "ripple-container";
    for (let i = 0; i < 3; i++) {

        const ring = document.createElement("div");

        ring.className = "ripple-ring";

        ring.style.left = `${x}px`;
        ring.style.top = `${y}px`;

        ring.style.borderColor = rippleColor;
        ring.style.boxShadow = `
            0 0 8px ${rippleColor}80,
            inset 0 0 6px ${rippleColor}50
        `;

        container.appendChild(ring);
    }

    document.body.appendChild(container);

    // Change theme during the ripple
    setTimeout(() => {

        document.documentElement.dataset.theme = selectedTheme;

        localStorage.setItem("portfolio-theme", selectedTheme);

    }, 450);

    setTimeout(() => {
        container.remove();
    }, 1700);
}

// =====================================
// 4. THEME BUTTON EVENTS
// =====================================

themeButtons.forEach((button) => {
    button.addEventListener("click", (event) => {
        event.stopPropagation();

        const selectedTheme = button.dataset.themeChoice;

        if (!Object.keys(themes).includes(selectedTheme)) {
            console.error("Invalid theme:", selectedTheme);
            return;
        }

        themeMenu.classList.remove("show");

        // Run the ripple transition and change the theme
        changeThemeWithRipple(selectedTheme);

        console.log("Theme selected:", selectedTheme);
    });
});


// =====================================
// 5. TERMINAL TYPING ANIMATION
// =====================================

const typingText = document.getElementById("typing-text");

const messages = [
    "whoami",
    "Aspiring Full-Stack Developer",
    "Building projects and learning every day",
    "Exploring code, one line at a time"
];

let messageIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentMessage = messages[messageIndex];

    if (isDeleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent =
        currentMessage.substring(0, characterIndex);

    let typingSpeed = isDeleting ? 45 : 90;

    if (!isDeleting && characterIndex === currentMessage.length) {
        typingSpeed = 1600;
        isDeleting = true;
    } else if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        messageIndex = (messageIndex + 1) % messages.length;
        typingSpeed = 400;
    }

    setTimeout(typeEffect, typingSpeed);
}

typeEffect();

// =====================================
// 6. INTERACTIVE TERMINAL COMMANDS
// =====================================

const terminalForm = document.getElementById("terminal-form");
const terminalInput = document.getElementById("terminal-input");
const terminalOutput = document.getElementById("terminal-output");
let commandHistory = [];
let historyIndex = -1;

const commands = {

    help: `
        <p>Available commands:</p>
        <p><span class="terminal-highlight">about</span> - About me</p>
        <p><span class="terminal-highlight">skills</span> - My technical skills</p>
        <p><span class="terminal-highlight">projects</span> - View my projects</p>
        <p><span class="terminal-highlight">experience</span> - My experience</p>
        <p><span class="terminal-highlight">clear</span> - Clear terminal</p>
        <p><span class="terminal-highlight">github</span> - Visit my GitHub profile</p>
        <p><span class="terminal-highlight">contact</span> - Get my contact information</p>
        <p><span class="terminal-highlight">open [section]</span> - Navigate to a portfolio section</p>
        <p><span class="terminal-highlight">sudo</span> - Try your luck 😉</p>
    `,

    about: `
        <p>I'm a CSE student at KIIT University.</p>
        <p>I'm interested in full-stack development and software engineering.</p>
        <P>I'm passionate about learning new technologies and building innovative</p>
    `,

    skills: `
        <p>Programming: C, Java, JavaScript</p>
        <p>Web: HTML, CSS, JavaScript</p>
        <p>Tools: Git, GitHub, VS Code</p>
    `,

    projects: `
        <p>01. Automated Ticket Generation System</p>
        <p>02. Pokémon Hunt Platform</p>
        <p>03. sabya.qrify</p>
        <p>Explore the Projects section for more details.</p>
        
    `,

    experience: `
        <p>Event Management & Volunteers Lead</p>
        <p>KIZUNA - KIIT University</p>
    `,

    github: `
        <p>GitHub: <a href="https://github.com/sabyacode101-source" target="_blank" rel="noopener noreferrer" class="terminal-highlight">github.com/sabyacode101-source ↗</a></p>
    `,

    contact: `
        <p>Email: <a href="mailto:mahapatrasabyasachi4@gmail.com" class="terminal-highlight">mahapatrasabyasachi4@gmail.com</a></p>
        <p>GitHub: <a href="https://github.com/sabyacode101-source" target="_blank" rel="noopener noreferrer" class="terminal-highlight">github.com/sabyacode101-source ↗</a></p> 
        <p>Feel free to reach out!</p>]]]-+
    `,
    sudo: `
    <p class="terminal-highlight">Accessing administrator privileges...</p>
    <p>Permission denied. Nice try! 😎</p>
    <p>You're already the administrator of this portfolio.</p>
`,

};

terminalForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const input = terminalInput.value.trim().toLowerCase();
    if (input) {
    commandHistory.push(input);
    historyIndex = -1;
}
    if (!input) return;

    const commandLine = document.createElement("p");
    commandLine.textContent = `sabya@portfolio:~$ ${input}`;

    terminalOutput.appendChild(commandLine);

    
if (input === "clear") {

    terminalOutput.innerHTML = "";

} else if (input.startsWith("open ")) {

    const section = input.substring(5).trim();

    const sectionIds = {
        home: "home",
        about: "about",
        skills: "skills",
        projects: "projects",
        experience: "experience",
        terminal: "terminal"
    };

    if (sectionIds[section]) {

        document.getElementById(sectionIds[section])
            .scrollIntoView({ behavior: "smooth" });

        const message = document.createElement("p");
        message.textContent = `Opening ${section}...`;
        terminalOutput.appendChild(message);

    } else {

        const error = document.createElement("p");
        error.textContent = `Section not found: ${section}`;
        terminalOutput.appendChild(error);

    }

} else if (commands[input]) {

    terminalOutput.insertAdjacentHTML("beforeend", commands[input]);

} else {


        const error = document.createElement("p");
        error.textContent = `Command not found: ${input}. Type 'help' for available commands.`;
        terminalOutput.appendChild(error);

    }

    terminalInput.value = "";

    terminalOutput.scrollTop = terminalOutput.scrollHeight;

});

// =====================================
// 7. TERMINAL COMMAND HISTORY
// =====================================

terminalInput.addEventListener("keydown", (event) => {

    if (event.key === "ArrowUp") {

        event.preventDefault();

        if (commandHistory.length === 0) return;

        if (historyIndex === -1) {
            historyIndex = commandHistory.length - 1;
        } else if (historyIndex > 0) {
            historyIndex--;
        }

        terminalInput.value = commandHistory[historyIndex];
    }

    else if (event.key === "ArrowDown") {

        event.preventDefault();

        if (historyIndex === -1) return;

        if (historyIndex < commandHistory.length - 1) {
            historyIndex++;
            terminalInput.value = commandHistory[historyIndex];
        } else {
            historyIndex = -1;
            terminalInput.value = "";
        }
    }

});
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close the menu after clicking a navigation link

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

/* =================================
   SCROLL-CONTROLLED WATER LEVEL
================================= */

const waterFill = document.getElementById("water-fill");

function updateWaterLevel() {
    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    if (scrollableHeight <= 0) {
        waterFill.style.height = "0%";
        return;
    }

    const scrollProgress =
        window.scrollY / scrollableHeight;

    const waterLevel = Math.min(
        Math.max(scrollProgress * 100, 0),
        100
    );

    waterFill.style.height = `${waterLevel}%`;
}

window.addEventListener("scroll", updateWaterLevel, {
    passive: true
});

window.addEventListener("resize", updateWaterLevel);

updateWaterLevel();


/* =================================
   BUBBLE GENERATOR
================================= */

const bubbleLayer = document.getElementById("bubble-layer");

function createBubble() {
    if (!bubbleLayer || bubbleLayer.clientHeight < 40) return;

    const bubble = document.createElement("span");
    bubble.className = "bubble";

    const size = Math.random() * 12 + 5;
    const duration = Math.random() * 2 + 2;

    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${Math.random() * 95}%`;
    bubble.style.setProperty("--duration", `${duration}s`);

    bubbleLayer.appendChild(bubble);

    bubble.addEventListener("animationend", () => {

        // Get bubble's actual screen position
        const rect = bubble.getBoundingClientRect();

        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;

        bubble.remove();

        // Create burst particles
        for (let i = 0; i < 8; i++) {
            const particle = document.createElement("span");
            particle.className = "bubble-pop";

            const angle = (Math.PI * 2 * i) / 8;
            const distance = 16;

            particle.style.left = `${x}px`;
            particle.style.top = `${y}px`;

            particle.style.setProperty(
                "--x",
                `${Math.cos(angle) * distance}px`
            );

            particle.style.setProperty(
                "--y",
                `${Math.sin(angle) * distance}px`
            );

            document.body.appendChild(particle);

            particle.addEventListener("animationend", () => {
                particle.remove();
            });
        }
    });
}

setInterval(createBubble, 450);