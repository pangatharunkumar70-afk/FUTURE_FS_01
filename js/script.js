/* ==========================================================================
   Portfolio Interactive Features — js/script.js
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  initActiveNavLink();
  initResumeTabs();
  initProjectFilters();
  initContactForm();
  initFooterYear();
});

/* --------------------------------------------------------------------------
   1. Dark / Light Theme Toggle
   -------------------------------------------------------------------------- */
function initThemeToggle() {
  const htmlEl = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeLabel = document.getElementById("themeLabel");

  if (!themeToggle) return;

  const savedTheme = localStorage.getItem("portfolio-theme");
  const initialTheme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
  applyTheme(initialTheme);

  themeToggle.addEventListener("click", () => {
    const currentTheme = htmlEl.getAttribute("data-theme") === "light" ? "light" : "dark";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });

  function applyTheme(theme) {
    htmlEl.setAttribute("data-theme", theme);
    if (theme === "light") {
      if (themeIcon) themeIcon.textContent = "🌙";
      if (themeLabel) themeLabel.textContent = "Dark";
    } else {
      if (themeIcon) themeIcon.textContent = "☀️";
      if (themeLabel) themeLabel.textContent = "Light";
    }
  }
}

/* --------------------------------------------------------------------------
   2. Mobile Navigation Menu
   -------------------------------------------------------------------------- */
function initMobileMenu() {
  const navToggle = document.getElementById("navToggle");
  const primaryNav = document.getElementById("primaryNav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!navToggle || !primaryNav) return;

  navToggle.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (primaryNav.classList.contains("is-open")) {
        primaryNav.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  });

  document.addEventListener("click", (event) => {
    const clickedInsideNav = primaryNav.contains(event.target) || navToggle.contains(event.target);
    if (!clickedInsideNav && primaryNav.classList.contains("is-open")) {
      primaryNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

/* --------------------------------------------------------------------------
   3. Active Navigation Link on Scroll
   -------------------------------------------------------------------------- */
function initActiveNavLink() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  if (!sections.length || !navLinks.length) return;

  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 130;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === #${id}) {
            link.classList.add("active");
          }
        });
      }
    });
  });
}

/* --------------------------------------------------------------------------
   4. Interactive Resume Tabs
   -------------------------------------------------------------------------- */
function initResumeTabs() {
  const tabs = document.querySelectorAll(".resume-tab");
  const panels = document.querySelectorAll(".resume-tabpanel");

  if (!tabs.length || !panels.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetKey = tab.getAttribute("data-tab");
      const targetPanelId = panel-${targetKey};

      tabs.forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });

      panels.forEach((panel) => {
        panel.classList.remove("active");
        panel.setAttribute("hidden", "");
      });

      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      const activePanel = document.getElementById(targetPanelId);
      if (activePanel) {
        activePanel.removeAttribute("hidden");
        activePanel.classList.add("active");
      }
    });
  });
}

/* --------------------------------------------------------------------------
   5. Project Category Filter
   -------------------------------------------------------------------------- */
function initProjectFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  if (!filterButtons.length || !projectCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filterValue = button.getAttribute("data-filter");

      filterButtons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      projectCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = filterValue === "all" || category === filterValue;

        if (shouldShow) {
          card.classList.remove("is-hidden");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   6. Contact Form Validation & Submission
   -------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;

  const nameInput = document.getElementById("senderName");
  const emailInput = document.getElementById("senderEmail");
  const subjectInput = document.getElementById("messageSubject");
  const messageInput = document.getElementById("senderMessage");

  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const subjectError = document.getElementById("subjectError");
  const messageError = document.getElementById("messageError");
  const formStatus = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    clearErrors();

    const nameVal = nameInput ? nameInput.value.trim() : "";
    const emailVal = emailInput ? emailInput.value.trim() : "";
    const subjectVal = subjectInput ? subjectInput.value.trim() : "";
    const messageVal = messageInput ? messageInput.value.trim() : "";

    let isValid = true;

    if (nameVal.length < 2) {
      if (nameError) nameError.textContent = "Please enter your name (at least 2 characters).";
      isValid = false;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailVal)) {
      if (emailError) emailError.textContent = "Please enter a valid email address.";
      isValid = false;
    }

    if (subjectVal.length < 3) {
      if (subjectError) subjectError.textContent = "Please enter a subject.";
      isValid = false;
    }

    if (messageVal.length < 10) {
      if (messageError) messageError.textContent = "Please write a message (at least 10 characters).";
      isValid = false;
    }

    if (!isValid) {
      setStatus("Please fix the highlighted fields above.", "error");
      return;
    }

    const endpoint = (form.getAttribute("data-endpoint") || form.getAttribute("action") || "").trim();

    if (!endpoint) {
      setStatus(
        "Validation passed! Connect a Formspree/Web3Forms URL or backend endpoint in data-endpoint to receive live emails.",
        "success"
      );
      form.reset();
      return;
    }

    try {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending...";
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: nameVal,
          email: emailVal,
          subject: subjectVal,
          message: messageVal,
        }),
      });

      if (response.ok) {
        setStatus("Thank you! Your message has been sent successfully.", "success");
        form.reset();
      } else {
        setStatus("Could not send message right now. Please try again or email directly.", "error");
      }
    } catch (error) {
      setStatus("Network error while sending message. Please try again later.", "error");
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send Message";
      }
    }
  });

  function clearErrors() {
    if (nameError) nameError.textContent = "";
    if (emailError) emailError.textContent = "";
    if (subjectError) subjectError.textContent = "";
    if (messageError) messageError.textContent = "";
    setStatus("", "");
  }

  function setStatus(message, type) {
    if (!formStatus) return;
    formStatus.textContent = message;
    formStatus.className = type ? form-status ${type} : "form-status";
  }
}

/* --------------------------------------------------------------------------
   7. Current Year in Footer
   -------------------------------------------------------------------------- */
function initFooterYear() {
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}