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
      const