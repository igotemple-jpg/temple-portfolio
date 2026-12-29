
"use strict";

/* =========================================
   TEMPLE PORTFOLIO — COMPLETE JAVASCRIPT
========================================= */

// Wait until the page is ready
document.addEventListener("DOMContentLoaded", () => {

  // Enable JavaScript-specific CSS
  document.documentElement.classList.add("js");

  const $ = (selector, parent = document) =>
    parent.querySelector(selector);

  const $$ = (selector, parent = document) =>
    [...parent.querySelectorAll(selector)];


  /* =========================================
     1. CURRENT YEAR
  ========================================= */

  const year = $("#year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }


  /* =========================================
     2. MOBILE NAVIGATION
  ========================================= */

  const menuButton = $(".menu-toggle");
  const navigation = $(".nav-links");

  function closeMenu() {
    if (!menuButton || !navigation) return;

    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("show");
  }

  if (menuButton && navigation) {

    menuButton.setAttribute("aria-expanded", "false");

    menuButton.addEventListener("click", () => {
      const isOpen =
        menuButton.getAttribute("aria-expanded") === "true";

      menuButton.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("show", !isOpen);
    });

    $$(".nav-links a").forEach(link => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") closeMenu();
    });

    document.addEventListener("click", event => {
      if (
        navigation.classList.contains("show") &&
        !navigation.contains(event.target) &&
        !menuButton.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }


  /* =========================================
     3. HEADER SCROLL EFFECT
  ========================================= */

  const header = $(".header");

  function updateHeader() {
    if (!header) return;

    header.classList.toggle(
      "scrolled",
      window.scrollY > 40
    );
  }

  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  updateHeader();


  /* =========================================
     4. SCROLL PROGRESS BAR
  ========================================= */

  const progressBar = $(".progress");

  function updateProgress() {
    if (!progressBar) return;

    const scrollableHeight =
      document.documentElement.scrollHeight -
      window.innerHeight;

    const progress =
      scrollableHeight > 0
        ? window.scrollY / scrollableHeight
        : 0;

    progressBar.style.transform =
      `scaleX(${Math.min(1, Math.max(0, progress))})`;
  }

  window.addEventListener("scroll", updateProgress, {
    passive: true
  });

  window.addEventListener("resize", updateProgress);

  updateProgress();


  /* =========================================
     5. SCROLL REVEAL ANIMATIONS
  ========================================= */

  const revealElements = $$(".reveal");

  if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });

  } else {

    revealElements.forEach(element => {
      element.classList.add("visible");
    });

  }


  /* =========================================
     6. ACTIVE NAVIGATION LINK
  ========================================= */

  const sections = $$("main section[id]");
  const navLinks = $$(".nav-links a[href^='#']");

  if ("IntersectionObserver" in window && sections.length) {

    const sectionObserver = new IntersectionObserver(
      entries => {

        entries.forEach(entry => {

          if (!entry.isIntersecting) return;

          const sectionId = entry.target.id;

          navLinks.forEach(link => {

            const active =
              link.getAttribute("href") === `#${sectionId}`;

            link.classList.toggle("active", active);

            if (active) {
              link.setAttribute("aria-current", "location");
            } else {
              link.removeAttribute("aria-current");
            }

          });

        });

      },
      {
        rootMargin: "-25% 0px -60% 0px"
      }
    );

    sections.forEach(section => {
      sectionObserver.observe(section);
    });

  }


  /* =========================================
     7. HERO TYPING ANIMATION
  ========================================= */

  const roleElement = $(".role");

  if (roleElement) {

    const roles = [
      "AI-Powered Software Developer",
      "Creative Web Developer",
      "Computer Science Student",
      "Future Software Engineer"
    ];

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    const reducedMotion =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion) {

      roleElement.textContent = roles[0];

    } else {

      roleElement.innerHTML =
        '<span class="typed-text"></span><span class="caret" aria-hidden="true"></span>';

      const typedText = $(".typed-text", roleElement);

      function typeRole() {

        const currentRole = roles[roleIndex];

        if (!deleting) {

          characterIndex++;

          typedText.textContent =
            currentRole.slice(0, characterIndex);

          if (characterIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeRole, 1700);
            return;
          }

        } else {

          characterIndex--;

          typedText.textContent =
            currentRole.slice(0, characterIndex);

          if (characterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
          }

        }

        setTimeout(
          typeRole,
          deleting ? 45 : 85
        );
      }

      typeRole();
    }
  }


  /* =========================================
     8. BACK TO TOP BUTTON
  ========================================= */

  const topButton = $(".to-top");

  if (topButton) {

    function updateTopButton() {
      topButton.classList.toggle(
        "show",
        window.scrollY > 500
      );
    }

    window.addEventListener("scroll", updateTopButton, {
      passive: true
    });

    updateTopButton();

    topButton.addEventListener("click", () => {

      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });

    });
  }


  /* =========================================
     9. LIGHT AND DARK THEME
  ========================================= */

  const themeButton = $("[data-theme-toggle]");

  function setTheme(theme) {

    const selectedTheme =
      theme === "light" ? "light" : "dark";

    document.documentElement.dataset.theme =
      selectedTheme;

    if (themeButton) {

      themeButton.setAttribute(
        "aria-label",
        selectedTheme === "dark"
          ? "Switch to light theme"
          : "Switch to dark theme"
      );

      themeButton.setAttribute(
        "aria-pressed",
        String(selectedTheme === "light")
      );

    }
  }

  // Start with dark mode
  setTheme("dark");

  if (themeButton) {

    themeButton.addEventListener("click", () => {

      const currentTheme =
        document.documentElement.dataset.theme || "dark";

      setTheme(
        currentTheme === "dark" ? "light" : "dark"
      );

    });

  }


  /* =========================================
     10. PROJECT FILTERING
  ========================================= */

  const filterButtons = $$(".filters button");
  const projects = $$(".project");

  filterButtons.forEach(button => {

    button.addEventListener("click", () => {

      const filter =
        button.dataset.filter || "all";

      filterButtons.forEach(item => {
        item.setAttribute("aria-pressed", "false");
      });

      button.setAttribute("aria-pressed", "true");

      projects.forEach(project => {

        const categories =
          (project.dataset.category || "")
            .toLowerCase()
            .split(/\s+/);

        const shouldShow =
          filter === "all" ||
          categories.includes(filter.toLowerCase());

        project.hidden = !shouldShow;

      });

    });

  });


  /* =========================================
     11. PROJECT DETAIL DIALOGS
  ========================================= */

  $$("[data-dialog-open]").forEach(button => {

    button.addEventListener("click", () => {

      const dialogId =
        button.dataset.dialogOpen;

      const dialog =
        document.getElementById(dialogId);

      if (!dialog) return;

      if (typeof dialog.showModal === "function") {
        dialog.showModal();
      }

    });

  });

  $$("[data-dialog-close]").forEach(button => {

    button.addEventListener("click", () => {

      const dialog = button.closest("dialog");

      if (dialog) {
        dialog.close();
      }

    });

  });

  $$("dialog").forEach(dialog => {

    dialog.addEventListener("click", event => {

      if (event.target === dialog) {
        dialog.close();
      }

    });

  });


  /* =========================================
     12. INTERACTIVE TERMINAL
  ========================================= */

  const terminalOutput = $(".terminal-out");
  const terminalForm = $("#term-form");
  const terminalInput = $("#term-form input");

  const terminalCommands = {

    help:
      "Available commands: about, skills, projects, contact, clear",

    about:
      "Hello! I'm Temple, a Computer Science student building my journey in software development and AI.",

    skills:
      "My learning areas include HTML, CSS, JavaScript, responsive design and AI-assisted development.",

    projects:
      "Explore the Projects section to see my portfolio and other work.",

    contact:
      "You can contact me through the contact section of this website.",

    clear:
      "__CLEAR__"

  };

  function writeTerminal(message, className = "") {

    if (!terminalOutput) return;

    const line = document.createElement("p");

    if (className) {
      line.className = className;
    }

    line.textContent = message;

    terminalOutput.appendChild(line);

    terminalOutput.scrollTop =
      terminalOutput.scrollHeight;

  }

  function runTerminalCommand(command) {

    const cleanedCommand =
      command.trim().toLowerCase();

    if (!cleanedCommand) return;

    writeTerminal(`guest@temple:~$ ${cleanedCommand}`, "you");

    if (cleanedCommand === "clear") {

      terminalOutput.replaceChildren();

      return;
    }

    const response =
      terminalCommands[cleanedCommand] ||
      `Command not found: ${cleanedCommand}. Type "help" for available commands.`;

    writeTerminal(response);

  }

  if (terminalForm && terminalInput && terminalOutput) {

    terminalForm.addEventListener("submit", event => {

      event.preventDefault();

      runTerminalCommand(terminalInput.value);

      terminalInput.value = "";

      terminalInput.focus();

    });

  }

  // Predefined terminal command buttons
  $$(".commands button").forEach(button => {

    button.addEventListener("click", () => {

      const command =
        button.dataset.command ||
        button.textContent.trim().toLowerCase();

      runTerminalCommand(command);

    });

  });


  /* =========================================
     13. ROADMAP STAGE BUTTONS
  ========================================= */

  const stageButtons = $$(".stages button");

  stageButtons.forEach(button => {

    button.addEventListener("click", () => {

      stageButtons.forEach(item => {
        item.setAttribute("aria-pressed", "false");
      });

      button.setAttribute("aria-pressed", "true");

      const targetId =
        button.dataset.target;

      if (targetId) {

        const target =
          document.getElementById(targetId);

        if (target) {

          target.scrollIntoView({
            behavior: "smooth",
            block: "center"
          });

        }

      }

    });

  });


  /* =========================================
     14. CONTACT FORM
  ========================================= */

  const contactForm = $("#contact-form");
  const formStatus = $(".status");

  if (contactForm) {

    contactForm.addEventListener("submit", event => {

      event.preventDefault();

      const name =
        $('[name="name"]', contactForm);

      const email =
        $('[name="email"]', contactForm);

      const message =
        $('[name="message"]', contactForm);

      if (!name || !email || !message) {
        if (formStatus) {
          formStatus.textContent =
            "The contact form fields need checking.";
        }

        return;
      }

      const nameValue = name.value.trim();
      const emailValue = email.value.trim();
      const messageValue = message.value.trim();

      const emailIsValid =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);

      let valid = true;

      [name, email, message].forEach(input => {
        input.removeAttribute("aria-invalid");
      });

      if (!nameValue) {
        name.setAttribute("aria-invalid", "true");
        valid = false;
      }

      if (!emailIsValid) {
        email.setAttribute("aria-invalid", "true");
        valid = false;
      }

      if (!messageValue) {
        message.setAttribute("aria-invalid", "true");
        valid = false;
      }

      if (!valid) {

        if (formStatus) {
          formStatus.textContent =
            "Please complete the fields correctly.";
        }

        return;
      }

      const subject =
        encodeURIComponent(
          `Portfolio message from ${nameValue}`
        );

      const body =
        encodeURIComponent(
          `Name: ${nameValue}\n` +
          `Email: ${emailValue}\n\n` +
          `Message:\n${messageValue}`
        );

      const destination =
        "igotemple@gmail.com";

      if (formStatus) {
        formStatus.textContent =
          "Opening your email application...";
      }

      window.location.href =
        `mailto:${destination}?subject=${subject}&body=${body}`;

    });

  }


  /* =========================================
     15. COPY EMAIL BUTTON
  ========================================= */

  $$("[data-copy-email]").forEach(button => {

    button.addEventListener("click", async () => {

      const email =
        button.dataset.copyEmail ||
        "igotemple@gmail.com";

      try {

        await navigator.clipboard.writeText(email);

        const originalText = button.textContent;

        button.textContent = "Email copied!";

        setTimeout(() => {
          button.textContent = originalText;
        }, 1800);

      } catch (error) {

        window.location.href = `mailto:${email}`;

      }

    });

  });


  /* =========================================
     16. OPTIONAL MAGNETIC BUTTON EFFECT
  ========================================= */

  if (window.matchMedia("(pointer: fine)").matches) {

    $$(".btn").forEach(button => {

      button.addEventListener("mousemove", event => {

        const rect = button.getBoundingClientRect();

        const x =
          event.clientX - rect.left - rect.width / 2;

        const y =
          event.clientY - rect.top - rect.height / 2;

        button.style.transform =
          `translate(${x * 0.08}px, ${y * 0.08}px)`;

      });

      button.addEventListener("mouseleave", () => {
        button.style.transform = "";
      });

    });

  }


  /* =========================================
     17. FINISH
  ========================================= */

  console.log(
    "%c TEMPLE PORTFOLIO ",
    "background:#69f0ae;color:#07110e;font-size:16px;font-weight:bold;padding:8px;"
  );

  console.log(
    "Portfolio JavaScript loaded successfully."
  );

});
