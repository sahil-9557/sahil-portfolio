// 1. Typing effect in the hero
const roles = ["MSc CS Student", "Python Developer", "Java and Web Enthusiast"];
const typingEl = document.getElementById("typing");
let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeLoop() {
  const current = roles[roleIndex];

  if (!deleting) {
    charIndex++;
    typingEl.textContent = current.slice(0, charIndex);
    if (charIndex === current.length) {
      deleting = true;
      return setTimeout(typeLoop, 1400);
    }
    return setTimeout(typeLoop, 80);
  }

  charIndex--;
  typingEl.textContent = current.slice(0, charIndex);
  if (charIndex === 0) {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
  }
  setTimeout(typeLoop, 40);
}

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  typingEl.textContent = roles[0];
} else {
  typeLoop();
}

// 2. Skill bars fill when the skills section scrolls into view
const skills = document.querySelectorAll(".skill");

function fillBar(skill) {
  skill.querySelector(".progress-bar").style.width = skill.dataset.level + "%";
}

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        fillBar(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });
  skills.forEach((skill) => observer.observe(skill));
} else {
  skills.forEach(fillBar);
}

// 3. Contact form validation
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function setValidity(input, isValid) {
  input.classList.toggle("is-invalid", !isValid);
  input.classList.toggle("is-valid", isValid);
  return isValid;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const messageInput = document.getElementById("message");

  const nameOk = setValidity(nameInput, nameInput.value.trim().length >= 2);
  const emailOk = setValidity(emailInput, emailPattern.test(emailInput.value.trim()));
  const messageOk = setValidity(messageInput, messageInput.value.trim().length >= 10);

  if (nameOk && emailOk && messageOk) {
    formMsg.textContent = "Thanks " + nameInput.value.trim() + ", your message has been sent.";
    formMsg.className = "mt-3 mb-0 ok";
    form.reset();
    form.querySelectorAll(".form-control").forEach((el) => el.classList.remove("is-valid"));
  } else {
    formMsg.textContent = "Please fix the highlighted fields.";
    formMsg.className = "mt-3 mb-0 err";
  }
});

// 4. Highlight the active nav link while scrolling
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar .nav-link");

window.addEventListener("scroll", () => {
  let currentId = "home";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 120) currentId = section.id;
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
  });
});

// 5. Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// 6. Project abstracts shown in a modal
const projects = [
  {
    title: "Data Analysis Dashboard",
    abstract: "This project analyses a real-world dataset to find patterns and trends that are hard to see in raw data. The data is cleaned, explored and summarised using Python, and the results are shown as clear charts so that anyone can understand the findings quickly.",
    features: [
      "Loading data from CSV files",
      "Cleaning data: missing values, duplicates and wrong data types",
      "Summary statistics and grouping of data",
      "Charts: bar, line, pie and histogram"
    ],
    tech: "Python, Pandas, NumPy, Matplotlib"
  },
  {
    title: "Student Management System",
    abstract: "A desktop application that manages student records in one place. It replaces manual registers by storing student details in a relational database and letting the user add, view, update, search and delete records easily.",
    features: [
      "Add, update and delete student records",
      "Search students by name or roll number",
      "Data stored in a relational database using SQL",
      "Input validation to avoid wrong or duplicate entries"
    ],
    tech: "Java, JDBC, RDBMS (SQL)"
  },
  {
    title: "Online Quiz Application",
    abstract: "A web-based quiz system where users register, log in and attempt quizzes online. Questions are stored in a database, answers are checked automatically on the server, and the final score is shown right after submission.",
    features: [
      "User registration and login",
      "Quiz questions loaded from the database",
      "Timer for each quiz",
      "Automatic result calculation and score display",
      "Responsive pages built with Bootstrap"
    ],
    tech: "PHP, MySQL, HTML, CSS, Bootstrap"
  },
  {
    title: "Notes App",
    abstract: "A simple notes manager that stores notes as flexible documents in a NoSQL database. It shows how NoSQL handles data that does not fit into fixed tables, and lets the user create, edit, tag and search notes quickly.",
    features: [
      "Create, edit and delete notes",
      "Tags and categories for each note",
      "Search notes by title or content",
      "Document-based storage with no fixed schema"
    ],
    tech: "JavaScript, NoSQL database"
  }
];

const modalTitle = document.getElementById("projectModalTitle");
const modalAbstract = document.getElementById("projectAbstract");
const modalFeatures = document.getElementById("projectFeatures");
const modalTech = document.getElementById("projectTech");

document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => {
    const p = projects[Number(button.dataset.project)];
    modalTitle.textContent = p.title;
    modalAbstract.textContent = p.abstract;
    modalFeatures.innerHTML = "";
    p.features.forEach((f) => {
      const li = document.createElement("li");
      li.textContent = f;
      modalFeatures.appendChild(li);
    });
    modalTech.textContent = p.tech;
  });
});

// 7. Events: details and photo gallery in a modal
const events = [
  {
    title: "Scifari 4.0",
    meta: "16 August 2025, MIT ACSC, Alandi",
    role: "Core Committee member and Coordinator of Volunteers.",
    about: "Scifari 4.0 was a college event organised at MIT ACSC, Alandi. As part of the core committee, I coordinated the volunteer team: dividing responsibilities, guiding volunteers on the day and making sure each part of the event ran smoothly and on time.",
    photos: [
      { src: "scifari-1.jpg", alt: "Scifari 4.0 organising team group photo" }
    ]
  },
  {
    title: "Kshitij: Group Dance",
    meta: "MIT ACSC, Alandi",
    role: "Group dance performer.",
    about: "Kshitij is a cultural event held at MIT ACSC, Alandi. Our team performed a group dance on \"Jai Malhar\" and won 1st prize. These photos are memories from that day.",
    photos: [
      { src: "kshitij-2.jpg", alt: "Kshitij group dance team with trophies" },
      { src: "kshitij-1.jpg", alt: "Holding the winning trophy on stage" }
    ]
  }
];

const eventTitle = document.getElementById("eventModalTitle");
const eventMeta = document.getElementById("eventMeta");
const eventRole = document.getElementById("eventRole");
const eventAbout = document.getElementById("eventAbout");
const eventSlides = document.getElementById("eventSlides");
const eventPrev = document.getElementById("eventPrev");
const eventNext = document.getElementById("eventNext");

document.querySelectorAll("[data-event]").forEach((button) => {
  button.addEventListener("click", () => {
    const ev = events[Number(button.dataset.event)];
    eventTitle.textContent = ev.title;
    eventMeta.textContent = ev.meta;
    eventRole.textContent = ev.role;
    eventAbout.textContent = ev.about;

    eventSlides.innerHTML = "";
    ev.photos.forEach((photo, index) => {
      const item = document.createElement("div");
      item.className = "carousel-item" + (index === 0 ? " active" : "");
      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.alt;
      img.className = "d-block w-100";
      item.appendChild(img);
      eventSlides.appendChild(item);
    });

    // Hide arrows when there is only one photo
    const showArrows = ev.photos.length > 1;
    eventPrev.classList.toggle("d-none", !showArrows);
    eventNext.classList.toggle("d-none", !showArrows);
  });
});
