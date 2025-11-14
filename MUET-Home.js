/* script.js - Interactive behaviors for MUET Homepage */

/* ---------------------- HERO SLIDER ---------------------- */
const slides = document.querySelectorAll(".slide");
let currentIndex = 0;
let slideInterval;
const SLIDE_TIME = 5000;

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
}

function nextSlide() {
  currentIndex = (currentIndex + 1) % slides.length;
  showSlide(currentIndex);
}

function startSlider() {
  slideInterval = setInterval(nextSlide, SLIDE_TIME);
}

startSlider();

/* ---------------------- HAMBURGER MENU ---------------------- */
const hamburger = document.querySelector(".hamburger");
const navbar = document.querySelector(".navbar");

hamburger.addEventListener("click", () => {
  navbar.classList.toggle("nav-open");
  hamburger.classList.toggle("active");
});

/* Close menu when clicking outside */
document.addEventListener("click", (e) => {
  if (!hamburger.contains(e.target) && !navbar.contains(e.target)) {
    navbar.classList.remove("nav-open");
    hamburger.classList.remove("active");
  }
});

/* ---------------------- EVENTS CAROUSEL ---------------------- */
const events = document.querySelectorAll(".event");
let eventIndex = 0;
const eventPrev = document.querySelector(".event-btn:first-child");
const eventNext = document.querySelector(".event-btn:last-child");

function showEvent(index) {
  events.forEach((ev, i) => {
    ev.style.display = i === index ? "block" : "none";
  });
}
showEvent(eventIndex);

eventPrev.addEventListener("click", () => {
  eventIndex = (eventIndex - 1 + events.length) % events.length;
  showEvent(eventIndex);
});

eventNext.addEventListener("click", () => {
  eventIndex = (eventIndex + 1) % events.length;
  showEvent(eventIndex);
});

/* ---------------------- SCROLL ANIMATIONS ---------------------- */
const animatedElements = document.querySelectorAll(
  ".shortcut-card, .dept-card, .news-section, .events-section, .about-text, .about-img"
);

function handleScrollAnimation() {
  animatedElements.forEach((el) => {
    const position = el.getBoundingClientRect().top;
    if (position < window.innerHeight - 100) {
      el.classList.add("scroll-reveal");
    }
  });
}

window.addEventListener("scroll", handleScrollAnimation);
handleScrollAnimation();

/* Add basic animation styles dynamically */
const style = document.createElement("style");
style.innerHTML = `
.scroll-reveal {
  opacity: 1 !important;
  transform: translateY(0) !important;
  transition: 0.8s ease;
}

.shortcut-card, .dept-card, .news-section, .events-section, .about-text, .about-img {
  opacity: 0;
  transform: translateY(40px);
}
`;
document.head.appendChild(style);
