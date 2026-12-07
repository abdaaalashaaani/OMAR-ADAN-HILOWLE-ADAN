// PAGE LOADER
const loader = document.getElementById("pageLoader");

window.addEventListener("load", () => {
  setTimeout(() => {
    loader.classList.add("done");
  }, 350);
});


// NAVIGATION
const header = document.querySelector(".site-header");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});

document.querySelectorAll(".nav-link").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });


// SMOOTH SCROLL REVEAL
const revealObserver = new IntersectionObserver(entries => {

  entries.forEach(entry => {

    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }

  });

}, { threshold: 0.12 });

document.querySelectorAll(".reveal, .service-card").forEach(el => {
  revealObserver.observe(el);
});


// ABOUT SECTION: QUESTIONS AND ANSWERS

const answers = [

  "I believe strong teams are built through clear expectations, mutual respect, consistent communication, and leading by example. When people understand the goal and feel trusted, they take ownership of the result.",

  "Efficiency comes from understanding the whole process, reducing avoidable delays, keeping standards clear, and making sure every person knows their responsibility. Small improvements, repeated consistently, create meaningful results.",

  "I focus on staying calm, understanding the facts, considering the people affected, and choosing the most responsible next step. Pressure is a reason to become more organised, not less thoughtful.",

  "Accountability means being clear about expectations, following through on commitments, communicating honestly, and taking responsibility for outcomes. It should apply to everyone, including leadership.",

  "Challenges can reveal where a process needs to improve or where a new opportunity exists. I look for the lesson, involve the right people, and turn the next step into a practical plan."

];

const questionButtons = [
  ...document.querySelectorAll(".question-pill")
];

const answerCard = document.getElementById("answerCard");
const answerText = document.getElementById("answerText");
const answerIndex = document.querySelector(".answer-index");

let answerTimer;

questionButtons.forEach((button, index) => {

  button.addEventListener("click", () => {

    clearTimeout(answerTimer);

    questionButtons.forEach(item => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    answerCard.classList.remove("show");

    setTimeout(() => {

      answerIndex.textContent = `0${index + 1} / MY APPROACH`;

      answerText.textContent = answers[index];

      answerCard.classList.add("show");

    }, 280);


    // Hide the answer after 6.5 seconds
    answerTimer = setTimeout(() => {

      answerCard.classList.remove("show");

      setTimeout(() => {
        button.classList.remove("active");
      }, 550);

    }, 6500);

  });

});


// ANIMATED PARTICLE LINES IN ABOUT SECTION
// ANIMATED PARTICLE LINES IN ABOUT SECTION

const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");

let particles = [];
let lineProgress = 0;
let targetProgress = 0;
let scrollStopTimer;

function resizeCanvas() {

  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  // More lines across the screen
  particles = Array.from(
    { length: Math.floor(rect.width / 8) },
    (_, i) => ({
      x: (i / Math.floor(rect.width / 8)) * rect.width,
      y: Math.random() * rect.height,
      speed: 4.4 + Math.random() * 4.5,

      // Slightly wider and longer lines
      length: 45 + Math.random() * 55
    })
  );
}

function drawParticles() {

  const w = canvas.clientWidth;
  const h = canvas.clientHeight;

  ctx.clearRect(0, 0, w, h);

  // Smooth transition between lines and dots
  lineProgress += (targetProgress - lineProgress) * 0.18;

  particles.forEach(p => {

    // Moving lines
    if (lineProgress > 0.01) {

      ctx.strokeStyle = `rgba(255,255,255,${0.65 * lineProgress})`;
      ctx.lineWidth = 3.0;

      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x, p.y - p.length);
      ctx.stroke();

      p.y -= p.speed * 1.5;

      if (p.y < -30) {
        p.y = h + 30;
      }
    }

    // Dots appear as lines disappear
    if (lineProgress < 0.99) {

      ctx.fillStyle = `rgba(255,255,255,${0.75 * (1 - lineProgress)})`;

      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }

  });

  requestAnimationFrame(drawParticles);
}

resizeCanvas();
drawParticles();

targetProgress = 1;
// ANIMATED PARTICLE LINES IN ABOUT SECTION

// YOUR NEW PARTICLE CODE GOES HERE





// CONTACT BADGE ANIMATION

// CONTACT BADGE ANIMATION

const badge = document.querySelector(".portrait-badge");
const contact = document.querySelector("#contact");

if (badge && contact) {
  const badgeObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      badge.classList.toggle(
        "sideways-motion",
        entry.isIntersecting
      );
    });
  }, { threshold: 0.25 });

  badgeObserver.observe(contact);
}