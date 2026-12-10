const projects = [
  {
    title: "Project One",
    description: "One or two sentences on what it does and why you made it.",
    tags: "HTML, CSS",
    demo: "#",                                   // live link (or "" to hide)
    code: "https://github.com/yourusername/repo" // GitHub repo link
  },
  {
    title: "Project Two",
    description: "A school activity, a small game, a calculator — anything counts.",
    tags: "JavaScript",
    demo: "",
    code: "#"
  },
  {
    title: "Project Three",
    description: "Even this portfolio can be a project!",
    tags: "HTML, CSS, JavaScript",
    demo: "#",
    code: "#"
  }
];

// Build the project cards
const list = document.getElementById("projectList");
projects.forEach(p => {
  const card = document.createElement("div");
  card.className = "project";
  card.innerHTML = `
    <h3>${p.title}</h3>
    <p>${p.description}</p>
    <div class="tags">${p.tags}</div>
    ${p.demo ? `<a href="${p.demo}" target="_blank">Live demo</a>` : ""}
    ${p.code ? `<a href="${p.code}" target="_blank">Code</a>` : ""}
  `;
  list.appendChild(card);
});

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

// Dark mode toggle (remembers your choice)
const themeBtn = document.getElementById("themeBtn");
if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");
themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
