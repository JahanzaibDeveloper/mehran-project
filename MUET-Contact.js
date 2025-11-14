// ================= HAMBURGER MENU TOGGLE =================
const hamburger = document.querySelector('.hamburger');
const navbar = document.querySelector('.navbar');

hamburger.addEventListener('click', () => {
  navbar.classList.toggle('active');
});

// ================= HERO FADE-IN ANIMATION =================
// Optional: simple fade-in when page loads
const heroContent = document.querySelector('.hero-contact .hero-content');
if (heroContent) {
  heroContent.style.opacity = 0;
  heroContent.style.transform = 'translateY(20px)';
  heroContent.style.transition = 'opacity 1s ease, transform 1s ease';

  window.addEventListener('load', () => {
    heroContent.style.opacity = 1;
    heroContent.style.transform = 'translateY(0)';
  });
}

// ================= CONTACT FORM VALIDATION =================
// Optional: Basic client-side validation
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!name || !email || !subject || !message) {
      e.preventDefault();
      alert('Please fill in all fields before submitting.');
    } else {
      alert('Thank you for contacting MUET! Your message has been sent.');
    }
  });
}
