document.addEventListener("DOMContentLoaded", () => {
  // ================= CENTRAL CONTACT SETTINGS =================
  // Phone Number
  const PHONE_DISPLAY = "+92 344 4448413";
  const PHONE_TEL = "tel:+92344 4448413";

  // Email Address
  const EMAIL_ADDRESS = "info@spartanengineering.com";

  // Address (Line 1 aur Line 2 alag rakhein)
  const ADDRESS_LINE_1 = "Building 93, Fairways Commercial Plaza, DHA Raya, DHA Phase 6,";
  const ADDRESS_LINE_2 = "Lahore";

  // Phone update (saare pages par)
  document.querySelectorAll('a[href^="tel:"]').forEach((el) => {
    el.setAttribute("href", PHONE_TEL);
    el.textContent = PHONE_DISPLAY;
  });

  // Email update (saare pages par)
  document.querySelectorAll('a[href^="mailto:"]').forEach((el) => {
    el.setAttribute("href", `mailto:${EMAIL_ADDRESS}`);
    el.textContent = EMAIL_ADDRESS;
  });

  // Footer Address update (Home, Contact, Projects, Careers sab par)
  const fullAddressSingleLine = `${ADDRESS_LINE_1} ${ADDRESS_LINE_2}`;
  document.querySelectorAll(".footer-contact li:first-child span").forEach((el) => {
    el.textContent = fullAddressSingleLine;
  });

  // Contact Us page "Find Us Here" Address update
  document.querySelectorAll(".contact-info-block").forEach((block) => {
    const heading = block.querySelector("h2");
    if (heading && heading.textContent.trim().toLowerCase() === "find us here") {
      const p = block.querySelector("p");
      if (p) {
        p.innerHTML = `${ADDRESS_LINE_1}<br>${ADDRESS_LINE_2}`;
      }
    }
  });
  // ============================================================

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const dropdownButtons = document.querySelectorAll(".dropdown-btn");

  // Menu Toggle
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", isOpen);
      mainNav.setAttribute("aria-hidden", !isOpen);
    });
  }

  // Nested Accordion Dropdowns
  dropdownButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const parentLi = btn.closest(".has-dropdown");
      const parentList = parentLi.parentElement;
      const isCurrentlyOpen = parentLi.classList.contains("open");

      Array.from(parentList.children).forEach((child) => {
        if (child !== parentLi && child.classList.contains("has-dropdown")) {
          child.classList.remove("open");
        }
      });

      parentLi.classList.toggle("open", !isCurrentlyOpen);
    });
  });

  // Hero 3-Image Slideshow (auto fade every 4.5s)
  const heroSlides = document.querySelectorAll(".hero-slide");
  let activeSlide = 0;

  if (heroSlides.length > 1) {
    setInterval(() => {
      heroSlides[activeSlide].classList.remove("active");
      activeSlide = (activeSlide + 1) % heroSlides.length;
      heroSlides[activeSlide].classList.add("active");
    }, 4500);
  }

  // One-Time Reveal Animation
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealElements.forEach((el) => revealObserver.observe(el));
  } else {
    revealElements.forEach((el) => el.classList.add("visible"));
  }

  // Stats Counter Animation (runs once only)
  const statNumbers = document.querySelectorAll(".stat-number");
  let countersDone = false;

  const runCounters = () => {
    if (countersDone) return;
    countersDone = true;

    statNumbers.forEach((el) => {
      const target = parseFloat(el.dataset.count);
      const suffix = el.dataset.suffix || "";
      const isDecimal = target % 1 !== 0;
      const duration = 1200;
      const startTime = performance.now();

      const update = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const current = target * progress;

        if (isDecimal) {
          el.textContent = current.toFixed(1) + suffix;
        } else {
          el.textContent = Math.floor(current) + suffix;
        }

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = (isDecimal ? target.toFixed(1) : target) + suffix;
        }
      };

      requestAnimationFrame(update);
    });
  };

  const statsSection = document.querySelector(".stats-section");
  if (statsSection && "IntersectionObserver" in window) {
    const statsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounters();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );
    statsObserver.observe(statsSection);
  } else {
    runCounters();
  }

  // Home Page Consultation Form Validation
  const consultForm = document.getElementById("consultForm");
  const formStatus = document.getElementById("formStatus");

  if (consultForm) {
    consultForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const fname = document.getElementById("fname").value.trim();
      const email = document.getElementById("email").value.trim();

      if (!fname) {
        formStatus.style.color = "#f2b8b5";
        formStatus.textContent = "Please enter your first name.";
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        formStatus.style.color = "#f2b8b5";
        formStatus.textContent = "Please enter a valid email address.";
        return;
      }

      formStatus.style.color = "#9fd9b4";
      formStatus.textContent = "Thank you. Our team will contact you shortly.";
      consultForm.reset();
    });
  }

  // Contact Us Page Form Validation
  const contactForm = document.getElementById("contactForm");
  const contactStatus = document.getElementById("contactStatus");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const phone = document.getElementById("cPhone").value.trim();
      const email = document.getElementById("cEmail").value.trim();

      if (!phone) {
        contactStatus.style.color = "#f2b8b5";
        contactStatus.textContent = "Please enter your phone number.";
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        contactStatus.style.color = "#f2b8b5";
        contactStatus.textContent = "Please enter a valid email address.";
        return;
      }

      contactStatus.style.color = "#9fd9b4";
      contactStatus.textContent = "Thank you. Your message has been sent successfully.";
      contactForm.reset();
    });
  }

  // Projects Page CTA Form Validation
  const projectsForm = document.getElementById("projectsForm");
  const projectsStatus = document.getElementById("projectsStatus");

  if (projectsForm) {
    projectsForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const fullName = document.getElementById("pFullName").value.trim();
      const email = document.getElementById("pEmail").value.trim();

      if (!fullName) {
        projectsStatus.style.color = "#b42318";
        projectsStatus.textContent = "Please enter your full name.";
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        projectsStatus.style.color = "#b42318";
        projectsStatus.textContent = "Please enter a valid email address.";
        return;
      }

      projectsStatus.style.color = "#166534";
      projectsStatus.textContent = "Thank you. Our team will contact you shortly.";
      projectsForm.reset();
    });
  }

  // Careers Page CTA Form Validation
  const careersForm = document.getElementById("careersForm");
  const careersStatus = document.getElementById("careersStatus");

  if (careersForm) {
    careersForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const fullName = document.getElementById("carFullName").value.trim();
      const email = document.getElementById("carEmail").value.trim();

      if (!fullName) {
        careersStatus.style.color = "#b42318";
        careersStatus.textContent = "Please enter your full name.";
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        careersStatus.style.color = "#b42318";
        careersStatus.textContent = "Please enter a valid email address.";
        return;
      }

      careersStatus.style.color = "#166534";
      careersStatus.textContent = "Thank you. Our team will contact you shortly.";
      careersForm.reset();
    });
  }
});