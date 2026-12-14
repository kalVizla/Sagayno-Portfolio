const projects = [
  {
    title: "Estudyante ka ba?",
    description: "Our final project for DCIT 50. We made a video game reminiscent of classic anomaly games, using our classmates (with consent) as assets.",
    tags: "Video Game, Java",
    demo: "Assets/videodemo.mp4",
    code: "https://github.com/duckstacks06/Project.Group.EstudyanteKaBa.git"
  }
];

const list = document.getElementById("projectList");
const modal = document.getElementById("demoModal");
const modalTitle = document.getElementById("demoModalTitle");
const modalBody = document.getElementById("demoModalBody");
const backdrop = document.getElementById("demoBackdrop");
const closeBtn = document.getElementById("demoCloseBtn");

function openVideoModal(title, videoSrc) {
  if (!modal || !modalBody) return;
  if (modalTitle) modalTitle.textContent = `${title} — Demo`;
  modalBody.innerHTML = `
    <video controls autoplay preload="metadata">
      <source src="${videoSrc}" type="video/mp4" />
      Your browser does not support the video tag.
    </video>
  `;
  modal.hidden = false;
  modal.setAttribute("aria-hidden", "false");
}

function closeVideoModal() {
  if (!modal || !modalBody) return;
  const vid = modalBody.querySelector("video");
  if (vid) vid.pause();
  modalBody.innerHTML = "";
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
}

if (closeBtn) closeBtn.addEventListener("click", closeVideoModal);
if (backdrop) backdrop.addEventListener("click", closeVideoModal);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal && !modal.hidden) closeVideoModal();
});

if (list) {
  projects.forEach(p => {
    const card = document.createElement("div");
    card.className = "project";
    const isVideo = typeof p.demo === "string" && p.demo.toLowerCase().endsWith(".mp4");

    card.innerHTML = `
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <div class="tags">${p.tags}</div>
      ${
        p.demo
          ? `<a href="${p.demo}" class="demo-btn" ${isVideo ? "" : 'target="_blank" rel="noopener noreferrer"'}>Live demo</a>`
          : ""
      }
      ${p.code ? `<a href="${p.code}" target="_blank" rel="noopener noreferrer">Github</a>` : ""}
    `;

    const demoBtn = card.querySelector(".demo-btn");
    if (demoBtn && isVideo) {
      demoBtn.addEventListener("click", (e) => {
        e.preventDefault();
        openVideoModal(p.title, p.demo);
      });
    }

    list.appendChild(card);
  });
}

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
if (menuBtn && navLinks) {
  menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach(a =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );
}

// Dark mode toggle (remembers your choice)
const themeBtn = document.getElementById("themeBtn");
if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");
if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
  });
}

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}