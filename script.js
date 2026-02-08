// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

// Dark Mode
const btn = document.getElementById("theme-btn");

btn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark"));
});

// Apply saved theme on load
if (localStorage.getItem("theme") === "true") {
  document.body.classList.add("dark");
}

// Intersection Animations
const animated = document.querySelectorAll(
  ".fade-in, .timeline-item, .project-item, .service-card, .stat"
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

animated.forEach((el) => observer.observe(el));

document.querySelectorAll("section").forEach((sec) => observer.observe(sec));

// Animated Numbers
const counters = document.querySelectorAll(".count");

counters.forEach((counter) => {
  const update = () => {
    const target = +counter.getAttribute("data-target");
    const current = +counter.innerText;

    const increment = target / 100;

    if (current < target) {
      counter.innerText = Math.ceil(current + increment);
      setTimeout(update, 20);
    } else {
      counter.innerText = target;
    }
  };

  update();
});

// Parallax
window.addEventListener("scroll", () => {
  document.querySelector(".hero").style.transform =
    "translateY(" + window.scrollY * 0.3 + "px)";
});

// Custom Cursor
const cursor = document.querySelector(".cursor");
const follower = document.querySelector(".cursor-follower");

document.addEventListener("mousemove", (e) => {
  cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
  follower.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
});

// Simple Particle Animation
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray = [];

class Particle {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 3;
    this.speedX = Math.random() * 2 - 1;
    this.speedY = Math.random() * 2 - 1;
  }

  update() {
    this.x += this.speedX;
    this.y += this.speedY;
  }

  draw() {
    ctx.fillStyle = "#ff66c4";
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fill();
  }
}

function init() {
  for (let i = 0; i < 100; i++) {
    particlesArray.push(new Particle());
  }
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particlesArray.forEach((p) => {
    p.update();
    p.draw();
  });

  requestAnimationFrame(animate);
}

init();
animate();

// Skills Interaction Effects
document.querySelectorAll(".skill-tag").forEach((skill) => {
  skill.addEventListener("click", () => {
    skill.style.transform = "scale(1.2)";

    setTimeout(() => {
      skill.style.transform = "scale(1)";
    }, 300);
  });
});

document.querySelectorAll(".fill").forEach((bar) => {
  const width = bar.getAttribute("data-width");
  setTimeout(() => (bar.style.width = width), 500);
});

const texts = ["Full Stack Developer", "Problem Solver", "MERN Enthusiast"];
let count = 0;
let index = 0;

function type() {
  const current = texts[count];
  document.getElementById("typed").innerText = current.slice(0, index++);

  if (index > current.length) {
    index = 0;
    count = (count + 1) % texts.length;
  }

  setTimeout(type, 150);
}

type();

window.onscroll = () => {
  const winScroll =
    document.body.scrollTop || document.documentElement.scrollTop;
  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;
  document.getElementById("progressBar").style.width =
    (winScroll / height) * 100 + "%";
};

function openModal(text) {
  document.getElementById("modal-text").innerText = text;
  document.getElementById("modal").style.display = "block";
}

function closeModal() {
  document.getElementById("modal").style.display = "none";
}

// Close modal when clicking outside
window.onclick = function (event) {
  const modal = document.getElementById("modal");
  if (event.target == modal) {
    modal.style.display = "none";
  }
};


// Contact Form Handling
document.getElementById("contactForm").onsubmit = function (e) {
    e.preventDefault();
  
    document.getElementById("form-msg").innerText =
      "Thanks! Your message has been received.";
  
    this.reset();
  };
  