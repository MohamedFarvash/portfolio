// ===== 1. Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== 2. Mobile menu =====
const burger = document.getElementById("burger");
const menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.querySelectorAll("a").forEach(a =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", "false");
  })
);

// ===== 3. Light / dark theme (remembers your choice) =====
const root = document.documentElement;
try {
  const saved = localStorage.getItem("theme");
  if (saved) root.setAttribute("data-theme", saved);
  else if (window.matchMedia("(prefers-color-scheme: dark)").matches) root.setAttribute("data-theme", "dark");
} catch (e) {}
document.getElementById("themeBtn").addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// ===== 4. Typing effect (edit the words) =====
const words = ["Full Stack Developer", "Java & Python Developer", "CSE Student"];
const typed = document.getElementById("typed");
let w = 0, c = 0, deleting = false;
function type() {
  const word = words[w];
  typed.textContent = word.slice(0, c);
  if (!deleting && c < word.length) c++;
  else if (!deleting) { deleting = true; setTimeout(type, 1100); return; }
  else if (c > 0) c--;
  else { deleting = false; w = (w + 1) % words.length; }
  setTimeout(type, deleting ? 50 : 100);
}
type();

// ===== 5. Skill bars + scroll reveal =====
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("show");
    const bar = e.target.querySelector("[data-level]");
    if (bar) bar.style.width = bar.dataset.level + "%";
    io.unobserve(e.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".skill, .card, .project, .timeline li").forEach(el => {
  el.classList.add("reveal");
  io.observe(el);
});

// ===== 6. Contact form -> Google Sheets =====
// Paste your Google Apps Script web app URL here (see Step 6)
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwlvFFrByu-EOPq3G6HHjrcx52ioqRrfnNXzhyWmDs-8Z4IscjIQq7Ip0DpAugdPjDG/exec";

const form = document.getElementById("contactForm");
const msg = document.getElementById("formMsg");
const sendBtn = document.getElementById("sendBtn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  msg.className = "form-msg";

  const data = new FormData(form);
  const email = (data.get("email") || "").trim();
  if (!data.get("name").trim() || !email || !data.get("message").trim()) {
    msg.textContent = "Please fill in all fields.";
    msg.classList.add("err");
    return;
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) {
    msg.textContent = "Please enter a valid email address.";
    msg.classList.add("err");
    return;
  }
  if (SCRIPT_URL.startsWith("PASTE_")) {
    msg.textContent = "Form is not connected yet. Add your Apps Script URL in script.js.";
    msg.classList.add("err");
    return;
  }

  sendBtn.disabled = true;
  msg.textContent = "Sending...";
  try {
    // no-cors: the browser cannot read the reply, so a resolved request is treated as sent
    await fetch(SCRIPT_URL, { method: "POST", mode: "no-cors", body: data });
    msg.textContent = "Thanks! Your message was sent.";
    msg.classList.add("ok");
    form.reset();
  } catch (err) {
    msg.textContent = "Could not send. Check your connection and try again.";
    msg.classList.add("err");
  } finally {
    sendBtn.disabled = false;
  }
});