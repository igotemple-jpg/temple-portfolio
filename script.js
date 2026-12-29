// MOBILE NAVIGATION
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");

  menuToggle.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

navItems.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent =
  new Date().getFullYear();

// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

// ACTIVE NAVIGATION LINK
const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navItems.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  },
  {
    rootMargin: "-35% 0px -55% 0px"
  }
);

sections.forEach((section) => {
  sectionObserver.observe(section);
});
"use strict";

// Optional: paste a Formspree endpoint here to send messages without opening an email app.
const FORM_ENDPOINT = "";

window.templeReady = true;
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const root = document.documentElement;
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Theme toggle */
const themeButton = $("#theme-toggle");
function setTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute("aria-label", `Switch to ${theme === "light" ? "dark" : "light"} theme`);
  $('meta[name="theme-color"]').content = theme === "light" ? "#f3f9f5" : "#07110e";
}
setTheme(root.dataset.theme || "dark");
themeButton.addEventListener("click", () => {
  setTheme(root.dataset.theme === "light" ? "dark" : "light");
  try { localStorage.setItem("temple-theme", root.dataset.theme); } catch (e) {}
});

/* Mobile menu */
const menuButton = $("#menu-toggle");
const navLinks = $("#nav-links");
function setMenu(open) {
  navLinks.classList.toggle("show", open);
  menuButton.setAttribute("aria-expanded", open);
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuButton.addEventListener("click", () => setMenu(!navLinks.classList.contains("show")));
navLinks.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && navLinks.classList.contains("show")) {
    setMenu(false);
    menuButton.focus();
  }
});
document.addEventListener("click", (e) => {
  if (!e.target.closest(".header")) setMenu(false);
});

/* Scroll effects */
const sections = $$("main section[id]");
const links = $$("a", navLinks);
function onScroll() {
  const max = root.scrollHeight - innerHeight;
  $(".progress").style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  $(".header").classList.toggle("scrolled", scrollY > 30);
  $("#to-top").classList.toggle("show", scrollY > 600);

  let current = sections[0].id;
  sections.forEach((s) => {
    if (s.getBoundingClientRect().top < innerHeight * 0.4) current = s.id;
  });

  if (max - scrollY < 5) current = "contact";
  if (current === "ai-path") current = "journey";

  links.forEach((a) => {
    const active = a.hash === `#${current}`;
    a.classList.toggle("active", active);
    active ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current");
  });
}
addEventListener("scroll", onScroll, { passive: true });
addEventListener("resize", onScroll);
onScroll();

$("#to-top").addEventListener("click", () => {
  scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" });
  $(".header .logo").focus({ preventScroll: true });
});

/* Scroll reveal */
const revealer = new IntersectionObserver((entries) => {
  entries.filter((e) => e.isIntersecting).forEach((e) => {
    e.target.classList.add("visible");
    revealer.unobserve(e.target);
  });
}, { threshold: 0.08 });

$$(".reveal").forEach((el) => revealer.observe(el));

/* Typewriter */
const roles = [
  "Aspiring AI-powered developer",
  "Computing Science student",
  "Frontend learner",
  "Creative problem-solver"
];

let role = 0, chars = roles[0].length, deleting = true;

function type() {
  chars += deleting ? -1 : 1;
  $("#typed").textContent = roles[role].slice(0, chars);

  let wait = deleting ? 35 : 70;

  if (chars === 0) {
    deleting = false;
    role = (role + 1) % roles.length;
  } else if (!deleting && chars === roles[role].length) {
    deleting = true;
    wait = 1800;
  }

  setTimeout(type, wait);
}

if (!calm) setTimeout(type, 2200);

/* Nigeria time */
function tick() {
  $("#clock").textContent = new Intl.DateTimeFormat("en-NG", {
    timeZone: "Africa/Lagos",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date());
}

tick();
setInterval(tick, 15000);
$("#year").textContent = new Date().getFullYear();

/* Mini terminal */
const replies = {
  help: "Commands: about, skills, projects, contact, clear",
  about: "Temple Igo, Computing Science student at Madonna University, Nigeria.",
  skills: "Learning HTML, CSS, JavaScript and Git. Exploring AI. React is next.",
  projects: "Temple Portfolio (in progress), Focus Board (planned), AI Study Companion (planned).",
  contact: "Email igotemple@gmail.com or use the form below."
};

function addLine(text, className = "") {
  const p = document.createElement("p");
  p.textContent = text;
  p.className = className;
  $("#term-out").append(p);
  $("#term-out").scrollTop = $("#term-out").scrollHeight;
}

function run(input) {
  const cmd = input.trim().toLowerCase();
  if (!cmd) return;

  if (cmd === "clear") {
    $("#term-out").replaceChildren();
    return;
  }

  addLine(`$ ${cmd}`, "you");
  addLine(Object.hasOwn(replies, cmd) ? replies[cmd] : "Unknown command. Type help.");
}

$$("[data-cmd]").forEach((b) => b.addEventListener("click", () => run(b.dataset.cmd)));

$("#term-form").addEventListener("submit", (e) => {
  e.preventDefault();
  run($("#term-input").value);
  $("#term-input").value = "";
});

/* AI journey stages */
const stages = $$(".stages button");

stages.forEach((b) => b.addEventListener("click", () => {
  stages.forEach((s) => s.setAttribute("aria-pressed", s === b));
  $("#stage-title").textContent = b.dataset.title;
  $("#stage-text").textContent = b.dataset.text;
}));

/* Project filters and detail pop-ups */
const filters = $$("[data-filter]");

filters.forEach((b) => b.addEventListener("click", () => {
  filters.forEach((f) => f.setAttribute("aria-pressed", f === b));

  $$(".project").forEach((p) => {
    p.hidden = b.dataset.filter !== "all" && p.dataset.status !== b.dataset.filter;
    if (!p.hidden) p.classList.add("visible");
  });
}));

$$("[data-dialog]").forEach((b) => {
  b.addEventListener("click", () => {
    document.getElementById(b.dataset.dialog).showModal();
  });
});

// Close pop-up by clicking the dimmed background.
$$("dialog").forEach((d) => d.addEventListener("click", (e) => {
  const r = d.getBoundingClientRect();

  if (
    e.target === d &&
    (e.clientX < r.left ||
     e.clientX > r.right ||
     e.clientY < r.top ||
     e.clientY > r.bottom)
  ) {
    d.close();
  }
}));

/* 3D tilt, mouse only */
if (!calm && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  $$(".tilt").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;

      el.style.transform = `perspective(800px) rotateX(${-y * 7}deg) rotateY(${x * 7}deg)`;
    });

    el.addEventListener("pointerleave", () => {
      el.style.transform = "";
    });
  });
}

/* Interest links pre-fill the subject */
$$("[data-subject]").forEach((a) => {
  a.addEventListener("click", () => {
    $("#subject").value = `Let's talk about ${a.dataset.subject}`;
  });
});

/* Copy email */
$("#copy-email").addEventListener("click", async (e) => {
  const email = e.currentTarget.dataset.email;

  try {
    await navigator.clipboard.writeText(email);
    $("#copy-status").textContent = "Email copied.";
  } catch (err) {
    $("#copy-status").textContent = `Couldn't copy. Please select ${email} and copy it.`;
  }
});

/* Contact form */
const form = $("#contact-form");
const fields = $$("input, textarea", form);

form.noValidate = true;

if (FORM_ENDPOINT) $("#send").textContent = "Send message";

function validate(field) {
  const value = field.value.trim();
  let error = "";

  if (!value) {
    error = "Please fill this in.";
  } else if (
    field.type === "email" &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
  ) {
    error = "Enter a valid email address.";
  } else if (field.minLength > 0 && value.length < field.minLength) {
    error = `Use at least ${field.minLength} characters.`;
  }

  $(`#${field.id}-error`).textContent = error;
  field.setAttribute("aria-invalid", Boolean(error));
  field.setAttribute("aria-describedby", `${field.id}-error`);

  return !error;
}

fields.forEach((f) => {
  f.addEventListener("input", () => {
    if (f.getAttribute("aria-invalid") === "true") validate(f);
  });
});

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const invalid = fields.filter((f) => !validate(f));

  if (invalid.length) {
    invalid[0].focus();
    $("#form-status").textContent = "Please fix the highlighted fields.";
    return;
  }

  const data = Object.fromEntries(new FormData(form));

  if (!FORM_ENDPOINT) {
    const body = `${data.message}\n\nFrom: ${data.name} (${data.email})`;

    location.href = `mailto:igotemple@gmail.com?subject=${encodeURIComponent(data.subject)}&body=${encodeURIComponent(body)}`;

    $("#form-status").textContent = "Now press send in your email app. If nothing opened, copy the email address instead.";
    return;
  }

  $("#send").disabled = true;
  $("#form-status").textContent = "Sending…";

  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form)
    });

    if (!res.ok) throw new Error(res.status);

    form.reset();
    $("#form-status").textContent = "Message sent. Thank you!";
  } catch (err) {
    $("#form-status").textContent = "Couldn't send. Please email me directly.";
  }

  $("#send").disabled = false;
});

/* Animated network background */
const canvas = $("#network");
const ctx = canvas.getContext("2d");

let dots = [], width = 0, height = 0;
const pointer = { x: -999, y: -999 };

function resize() {
  if (innerWidth === width && Math.abs(innerHeight - height) < 150) return;

  width = canvas.width = innerWidth;
  height = canvas.height = innerHeight;

  dots = Array.from(
    { length: Math.min(70, Math.round(width / 16)) },
    () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35
    })
  );

  if (calm) draw();
}

function line(a, b, limit) {
  const d = Math.hypot(a.x - b.x, a.y - b.y);

  if (d > limit) return;

  ctx.globalAlpha = (1 - d / limit) * 0.35;
  ctx.beginPath();
  ctx.moveTo(a.x, a.y);
  ctx.lineTo(b.x, b.y);
  ctx.stroke();
}

function draw() {
  ctx.clearRect(0, 0, width, height);

  ctx.fillStyle = ctx.strokeStyle =
    getComputedStyle(root).getPropertyValue("--accent");

  dots.forEach((p, i) => {
    p.x = (p.x + p.vx + width) % width;
    p.y = (p.y + p.vy + height) % height;

    ctx.globalAlpha = 0.45;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 1.6, 0, Math.PI * 2);
    ctx.fill();

    for (let j = i + 1; j < dots.length; j++) {
      line(p, dots[j], 110);
    }

    line(p, pointer, 170);
  });

  if (!calm) requestAnimationFrame(draw);
}

addEventListener("resize", resize);

addEventListener("pointermove", (e) => {
  pointer.x = e.clientX;
  pointer.y = e.clientY;
});

addEventListener("pointerup", (e) => {
  if (e.pointerType === "touch") pointer.x = pointer.y = -999;
});

themeButton.addEventListener("click", () => {
  if (calm) draw();
});

resize();

if (!calm) draw();