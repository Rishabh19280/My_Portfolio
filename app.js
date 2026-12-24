Shery.imageEffect(".image-wrapper", { style: 5, config: { "a": { "value": 2, "range": [0, 30] }, "b": { "value": 0.75, "range": [-1, 1] }, "zindex": { "value": -9996999, "range": [-9999999, 9999999] }, "aspect": { "value": 1.4830557151062607 }, "ignoreShapeAspect": { "value": true }, "shapePosition": { "value": { "x": 0, "y": 0 } }, "shapeScale": { "value": { "x": 0.5, "y": 0.5 } }, "shapeEdgeSoftness": { "value": 0, "range": [0, 0.5] }, "shapeRadius": { "value": 0, "range": [0, 2] }, "currentScroll": { "value": 0 }, "scrollLerp": { "value": 0.07 }, "gooey": { "value": true }, "infiniteGooey": { "value": true }, "growSize": { "value": 4, "range": [1, 15] }, "durationOut": { "value": 1, "range": [0.1, 5] }, "durationIn": { "value": 1.5, "range": [0.1, 5] }, "displaceAmount": { "value": 0.5 }, "masker": { "value": false }, "maskVal": { "value": 1, "range": [1, 5] }, "scrollType": { "value": 0 }, "geoVertex": { "range": [1, 64], "value": 1 }, "noEffectGooey": { "value": true }, "onMouse": { "value": 1 }, "noise_speed": { "value": 0.2, "range": [0, 10] }, "metaball": { "value": 0.2, "range": [0, 2], "_gsap": { "id": 24 } }, "discard_threshold": { "value": 0.5, "range": [0, 1] }, "antialias_threshold": { "value": 0, "range": [0, 0.1] }, "noise_height": { "value": 0.5, "range": [0, 2] }, "noise_scale": { "value": 10, "range": [0, 100] } }, gooey: true })
gsap.from("#navbar", {
    y: -20,
    opacity: 0,
    duration: 1,
})
gsap.from(".links li", {
    y: -100,
    opacity: 0,
    duration: 0.8,
    stagger: 0.2,
    ease: "bounce.out",
});
gsap.from("#home", {
    y: 50,
    opacity: 0,
    delay: 0.5,
    duration: 2
})

// All words that will appear in the typing animation
const words = ["Full Stack MERN Developer", "Web Developer", "Python & PHP Programmer", "Aspiring Software Developer"];

// Stores the index of current word
let wordIndex = 0;
// tracks how many characters have been typed
let charIndex = 0;

// Controls whether characters should be deleted or typed
let isDelete = false;

// Select the element where animated text appear
const text = document.querySelector(".details .text span");


// Main fucntion for typing and deleting animation
function typeEffect() {

    // Get the current word form the word array
    let currentWord = words[wordIndex];

    // If isDelete is false, start typing characters
    if (!isDelete) {

        // Display characters one by one
        text.innerText = currentWord.substring(0, charIndex + 1);

        // Increase character count after typing
        charIndex++;

        // Check if the complete word has been typed
        if (charIndex == currentWord.length) {

            // Enable deleting mode
            isDelete = true;

            // Wait 1.5 seconds before deleting the word
            setTimeout(typeEffect, 1500);

            // Stop the current function execution
            return;
        }
    }
    // If isDelete is true, start deleting characters
    else {

        // Remove the last character from the displayed word
        text.textContent = currentWord.substring(0, charIndex - 1);

        // Decrease character count after deleting
        charIndex--;

        // Check if the complete word has been deleted
        if (charIndex == 0) {

            // Switch back to typing mode
            isDelete = false;

            // Move to the next word
            // % words.length makes the animation repeat from the first word
            wordIndex = (wordIndex + 1) % words.length;
        }
    }

    // Call the function again with different speed
    // 50ms = deleting speed, 120ms = typing speed
    setTimeout(typeEffect, isDelete ? 80 : 120);
}


// Start the typing animation
typeEffect();


// Select element
const track = document.querySelector('.skills-track');

// create duplicate track  
track.innerHTML += track.innerHTML;

// cal total width
const width = track.scrollWidth / 2;

// amimation
gsap.to(track, {
    x: -width,
    duration: 10,
    ease: "none",
    repeat: -1
})

gsap.to(".image-wrapper", {
    y: "90vh",
    x: "-50vw",

    scrollTrigger: {
        trigger: "#about",
        scroller: "body",
        duration: 0.5,
        start: "top 80%",
        end: "top 50%",
        scrub: 3,
    }
});

gsap.from("#about", {
    y: 100,
    opacity: 0,
    scrollTrigger: {
        trigger: "#about",
        scroller: "body",
        start: "top 80%",
        marker: true,
        end: "top 60%",
        scrub: 3,
    }
})

const skills = [
    {
        heading: "Frontend Developer",
        description: "Building responsive and modern user interfaces.",
    },
    {
        heading: "Backend Developer",
        description: "Creating APIs and  server-side application.",
    },
    {
        heading: "Programming",
        description: "Solving problems with clean and efficient code.",
    },
    {
        heading: "Database & Tools",
        description: "Working with database and version control tools.",
    },
]
const skillLeft = document.querySelector(".skill-left");

skills.forEach((skill) => {
    skillLeft.innerHTML += `<div class='skills-left-content'>
        <h4> ${skill.heading} </h4>
        <p> ${skill.description} </p>
    </div>`
})


const area = document.querySelector(".floating-area");

const orbit = gsap.to(".logo-orbit", {
    rotation: 360,
    duration: 15,
    ease: "none",
    repeat: -1
});

const logos = gsap.to(".float-logo", {
    rotation: -360,
    duration: 15,
    ease: "none",
    repeat: -1
});

// Mouse enter
area.addEventListener("mouseenter", () => {
    orbit.pause();
    logos.pause();
});

// Mouse leave
area.addEventListener("mouseleave", () => {
    orbit.resume();
    logos.resume();
});


// Skill All
const techStack = [
    {
        title: "Frontend Development",
        icon: [
            { name: "HTML", img: "image/html.png" },
            { name: "CSS", img: "image/css.png" },
            { name: "JavaScript", img: "image/js.png" },
            { name: "Bootstrap", img: "image/bootstrap.png" },
            { name: "React", img: "image/react.png" }
        ]
    },
    {
        title: "Backend Development",
        icon: [
            { name: "Node.js", img: "image/nodejs.png" },
            { name: "Express.js", img: "image/express.png" },
            { name: "MongoDB", img: "image/mongodb.png" },
            { name: "PHP", img: "image/php.png" },
        ]
    },
    {
        title: "Programming Languages",
        icon: [
            { name: "C", img: "image/c.png" },
            { name: "C++", img: "image/c++.png" },
            { name: "Python", img: "image/python.png" },
            { name: "JavaScript", img: "image/js.png" }
        ]
    },
    {
        title: "Database & Tools",
        icon: [
            { name: "MySQL", img: "image/mysql.png" },
            { name: "MongoDB", img: "image/mongodb.png" },
            { name: "Git", img: "image/git.png" },
            { name: "GitHub", img: "image/github.png" }
        ]
    }
];

const technologiesBox = document.querySelector(".technologies-box");

techStack.forEach((tech) => {
    technologiesBox.innerHTML += `
        <div class="tech-card">
            <h3>${tech.title}</h3>

            <div class="tech-icons">
                ${tech.icon.map((item) => {
        return `
                        <div class="tech-item">
                            <img src="${item.img}" alt="${item.name}">
                            <p>${item.name}</p>
                        </div>
                    `;
    }).join("")}
            </div>
        </div>
    `;
});

gsap.from(".tech-card", {
    y: 80,
    opacity: 0,
    duration: 1,
    stagger: 0.2,

    scrollTrigger: {
        trigger: ".technologies",
        scroller: "body",
        start: "top 80%",
    }
});



const projects = [
     {
        title: "Weather Forecast App",
        description: "A responsive weather application built with React that provides real-time weather information, including temperature, humidity, wind speed, and weather conditions for any city.",
        image: "image/project1.png",
        technologies: [
            "image/react.png",
            "image/html.png",
            "image/css.png",
            "image/js.png"
        ],
        live: "https://weather-app-by-r.netlify.app/",
        github: "https://github.com/Rishabh19280/WeatherApp"
    },
    {
        title: " Todo App",
        description: "A simple and responsive Todo List application built with HTML, CSS, and JavaScript. Users can add, delete, and manage daily tasks with an interactive interface.",
        image: "image/project2.png",
        technologies: [
            "image/html.png",
            "image/css.png",
            "image/js.png"
        ],
        live: "https://todobyrishabh.netlify.app/",
        github: "https://github.com/Rishabh19280/Todo-app"
    },
    {
        title: "Expense Tracker",
        description: "A simple and responsive Expense Tracker application built with HTML, CSS, and JavaScript. Users can add, search, and manage expenses, track total spending, view the number of transactions, and calculate average expenses.",
        image: "image/project3.png",
        technologies: [
            "image/html.png",
            "image/css.png",
            "image/js.png"
        ],
        live: "https://expense-by.netlify.app/",
        github: "https://github.com/Rishabh19280/ExpenseApp"
    },
    {
        title: "Personal Portfolio Website",
        description: "A modern and responsive personal portfolio website built with HTML, CSS, and JavaScript. It showcases my skills, technologies, projects, and contact information with a clean UI, smooth animations, and interactive elements.",
        image: "image/project4.png",
        technologies: [
            "image/html.png",
            "image/css.png",
            "image/js.png"
        ],
        live: "https://rishabhshah.netlify.app/",
        github: "https://github.com/Rishabh19280/My_Portfolio"
    },
   
];

const projectContainer = document.querySelector(".project-container");

projects.forEach((project) => {

    projectContainer.innerHTML += `
        <div class="project-card">

            <div class="project-image">
                <img src="${project.image}" alt="${project.title}">
            </div>

            <div class="project-content">

                <h3>${project.title}</h3>

                <p>${project.description}</p>

                <div class="project-tech">
                    ${project.technologies.map((tech) => `
                        <img src="${tech}" alt="Technology">
                    `).join("")}
                </div>

                <div class="project-buttons">
                    <a href="${project.live}" target="_blank">
                        Live Demo ↗
                    </a>

                    <a href="${project.github}" target="_blank">
                        Source Code
                    </a>
                </div>

            </div>
        </div>
    `;
});