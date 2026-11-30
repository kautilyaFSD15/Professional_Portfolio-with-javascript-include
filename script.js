console.log("script.js loaded");

/* ===== Project data: add a new object here and a new card appears ===== */
const projects = [
  {
    title: "ClimateGuard",
    subtitle: "Climate Awareness Web App",
    thumb: "thumb-climate",
    description: "A full-stack platform that recommends plants suited to your local climate using live weather data. A secure Node/Express backend proxies the OpenWeatherMap API, and the React interface presents plant suggestions with care information and AI-assisted insights.",
    tags: ["React", "Node.js", "Express", "Tailwind", "OpenWeatherMap"],
    link: "https://github.com/kautilyaFSD15/Climate_Guard",
    linkText: "View on GitHub"
  },
  {
    title: "MuscleVerse",
    subtitle: "Fitness & Bodybuilding Website",
    thumb: "thumb-muscle",
    description: "A responsive fitness hub bringing workout routines, diet guidance, a calorie calculator, supplement information and a Hall of Fame together in one place, built for desktop, tablet and mobile.",
    tags: ["HTML/CSS", "JavaScript", "Bootstrap"],
    link: "https://muscleverse.vercel.app",
    linkText: "Live Demo"
  },
  {
    title: "Sewa Sankalp Bharat",
    subtitle: "Social Welfare Platform · Team Project",
    thumb: "thumb-seva",
    description: "A platform connecting NGOs, donors, volunteers and beneficiaries across India. It supports NGO registration and verification, monetary and physical donations, volunteer sign-up, Razorpay payments and Gemini AI-based NGO matching.",
    tags: ["React", "Node.js", "Express", "Firebase", "Firestore", "Gemini AI", "Razorpay"],
    link: "https://sewasankalpbharat.vercel.app",
    linkText: "Live Demo"
  }
];

const grid = document.querySelector("#project-grid");
const filterBar = document.querySelector("#filters");

function renderProjects(filter = "All") {
  const list = filter === "All" ? projects : projects.filter(p => p.tags.includes(filter));
  grid.innerHTML = ""; // clear before each render

  if (list.length === 0) {
    grid.innerHTML = `<p class="no-projects">No projects with this tag yet.</p>`;
    return;
  }

  grid.innerHTML = list.map(p => `
    <article class="card">
      <div class="thumb ${p.thumb}" aria-hidden="true">${p.title}</div>
      <div class="card-body">
        <h3>${p.title}</h3>
        <p class="tag">${p.subtitle}</p>
        <p>${p.description}</p>
        <ul class="chips small">${p.tags.map(t => `<li>${t}</li>`).join("")}</ul>
        <a class="card-link" href="${p.link}" target="_blank" rel="noopener noreferrer">${p.linkText} &rarr;</a>
      </div>
    </article>`).join("");
}

filterBar.addEventListener("click", e => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  filterBar.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderProjects(btn.dataset.filter);
});

renderProjects();

/* ===== Mobile hamburger menu ===== */
const nav = document.querySelector("#main-nav");
const toggle = document.querySelector("#nav-toggle");

function setMenu(open) {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", String(open));
  toggle.innerHTML = open ? "&times;" : "&#9776;";
}

toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
// Stretch goal: close the menu after tapping a link
nav.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => setMenu(false)));
