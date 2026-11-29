
// Current year
document.getElementById("year").textContent =
  new Date().getFullYear();

// Mobile navigation
const menu = document.getElementById("menu");
const navLinks = document.getElementById("navLinks");

menu.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});

// Animated professional titles
const roles = [
  "IAM & Identity Engineer",
  "Java Full Stack Developer",
  "Cloud & Platform Engineer",
  "API Security Specialist",
  "DevOps & Automation Engineer"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

const typing = document.getElementById("typing");

function typeEffect() {
  const current = roles[roleIndex];

  typing.textContent = current.substring(0, charIndex);

  if (!deleting && charIndex < current.length) {
    charIndex++;
    setTimeout(typeEffect, 75);
  } else if (!deleting) {
    deleting = true;
    setTimeout(typeEffect, 1500);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(typeEffect, 35);
  } else {
    deleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    setTimeout(typeEffect, 350);
  }
}

setTimeout(typeEffect, 700);

// Scroll reveal animation
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(
  ".section, .skill-card, .project, .job, .education article, .training, .stats"
).forEach(element => {
  element.classList.add("reveal");
  revealObserver.observe(element);
});

// Animated counters
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    const element = entry.target;
    if (element.dataset.done) return;

    element.dataset.done = "true";

    const target = Number(element.dataset.count);
    const suffix = element.dataset.suffix || "";
    const duration = 1400;
    const start = performance.now();

    function update(now) {
      const progress = Math.min((now - start) / duration, 1);
      const value = Math.floor(target * progress);

      element.textContent = value + suffix;

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
    counterObserver.unobserve(element);
  });
}, { threshold: 0.5 });

document.querySelectorAll("[data-count]").forEach(element => {
  counterObserver.observe(element);
});

// Scroll progress
window.addEventListener("scroll", () => {
  const height =
    document.documentElement.scrollHeight - window.innerHeight;

  const percentage = height > 0
    ? (window.scrollY / height) * 100
    : 0;

  document.getElementById("progress").style.width =
    percentage + "%";
});
