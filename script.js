/* Golden Trinity Jewellers — interactions */

// ── Preloader ──────────────────────────────────
window.addEventListener("load", () => {
  setTimeout(() => document.getElementById("preloader").classList.add("done"), 900);
});

// ── Custom cursor ──────────────────────────────
const dot = document.getElementById("cursorDot");
const glow = document.getElementById("cursorGlow");
if (window.matchMedia("(hover: hover)").matches) {
  document.addEventListener("mousemove", (e) => {
    dot.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
  });
  document.querySelectorAll("a, button").forEach((el) => {
    el.addEventListener("mouseenter", () => (dot.style.transform += " scale(2.4)"));
  });
}

// ── Nav: scroll state + mobile menu ────────────
const nav = document.getElementById("nav");
const navLinks = document.getElementById("navLinks");
const navToggle = document.getElementById("navToggle");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
}, { passive: true });

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
  navToggle.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.classList.remove("open");
  })
);

// Active link highlighting
const sections = [...document.querySelectorAll("section[id]")];
const linkMap = new Map(
  [...navLinks.querySelectorAll("a")].map((a) => [a.getAttribute("href").slice(1), a])
);
const sectionSpy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        linkMap.forEach((a) => a.classList.remove("active"));
        const link = linkMap.get(entry.target.id);
        if (link) link.classList.add("active");
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((s) => sectionSpy.observe(s));

// ── Reveal on scroll ───────────────────────────
const revealer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealer.observe(el));

// ── Animated counters ──────────────────────────
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.count);
      const decimals = parseInt(el.dataset.decimal || "0", 10);
      const duration = 1600;
      const start = performance.now();
      const tick = (now) => {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = (target * eased).toFixed(decimals);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.5 }
);
document.querySelectorAll(".stat-num").forEach((el) => counterObserver.observe(el));

// ── Gold dust particles ────────────────────────
const canvas = document.getElementById("particles");
const ctx = canvas.getContext("2d");
let particles = [];

function resizeCanvas() {
  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function spawnParticles() {
  const count = Math.min(90, Math.floor(canvas.width / 14));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.6 + 0.4,
    vx: (Math.random() - 0.5) * 0.18,
    vy: -(Math.random() * 0.28 + 0.06),
    a: Math.random() * 0.55 + 0.1,
    tw: Math.random() * 0.02 + 0.004,
  }));
}
spawnParticles();
window.addEventListener("resize", spawnParticles);

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.a += p.tw;
    if (p.a > 0.65 || p.a < 0.08) p.tw *= -1;
    if (p.y < -4) { p.y = canvas.height + 4; p.x = Math.random() * canvas.width; }
    if (p.x < -4) p.x = canvas.width + 4;
    if (p.x > canvas.width + 4) p.x = -4;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(228, 197, 110, ${Math.max(p.a, 0.05)})`;
    ctx.fill();
  });
  requestAnimationFrame(drawParticles);
}
if (!reduceMotion) drawParticles();

// ── Card tilt ──────────────────────────────────
document.querySelectorAll("[data-tilt]").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-4px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// ── Testimonial slider ─────────────────────────
const slides = document.getElementById("slides");
const slideEls = [...slides.children];
const dotsWrap = document.getElementById("sliderDots");
let current = 0;
let autoTimer;

slideEls.forEach((_, i) => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", `Review ${i + 1}`);
  b.addEventListener("click", () => goTo(i, true));
  dotsWrap.appendChild(b);
});
const dots = [...dotsWrap.children];

function goTo(i, manual) {
  current = (i + slideEls.length) % slideEls.length;
  slideEls.forEach((s) => (s.style.transform = `translateX(-${current * 100}%)`));
  dots.forEach((d, di) => d.classList.toggle("active", di === current));
  if (manual) restartAuto();
}
function restartAuto() {
  clearInterval(autoTimer);
  autoTimer = setInterval(() => goTo(current + 1), 5500);
}
document.getElementById("prevSlide").addEventListener("click", () => goTo(current - 1, true));
document.getElementById("nextSlide").addEventListener("click", () => goTo(current + 1, true));

// Swipe support
let touchX = null;
slides.addEventListener("touchstart", (e) => (touchX = e.touches[0].clientX), { passive: true });
slides.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  if (Math.abs(dx) > 45) goTo(current + (dx < 0 ? 1 : -1), true);
  touchX = null;
}, { passive: true });

goTo(0);
restartAuto();

// ── Footer year ────────────────────────────────
document.getElementById("year").textContent = new Date().getFullYear();
