/* ================================
   TOGGLE MENU (Mobile)
================================ */
function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}

// Close menu automatically when a nav link is clicked (better mobile UX)
const navLinks = document.querySelectorAll(".nav-links a");
navLinks.forEach((link) =>
  link.addEventListener("click", () => {
    document.getElementById("navLinks").classList.remove("show");
  })
);

/* ================================
   CONTACT FORM FEEDBACK
================================ */
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const message = document.getElementById("formMessage");
  message.innerText = "✅ Thank you! Your message has been sent.";
  message.style.opacity = "1";

  // Fade out the message after 4 seconds
  setTimeout(() => {
    message.style.opacity = "0";
  }, 4000);

  // Reset the form fields
  this.reset();
});

/* ================================
   FADE-IN ANIMATIONS ON SCROLL
================================ */
const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        obs.unobserve(entry.target); // Stop observing once element is visible
      }
    });
  },
  { threshold: 0.2 }
);

fadeElements.forEach((el) => observer.observe(el));

/* ================================
   DARK / LIGHT MODE TOGGLE
================================ */
const themeToggle = document.getElementById("theme-toggle");

// Apply saved theme preference on load
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "☀️";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");
  themeToggle.textContent = isDark ? "☀️" : "🌙";

  // Save theme choice to localStorage
  localStorage.setItem("theme", isDark ? "dark" : "light");
});
