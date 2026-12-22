document.addEventListener("DOMContentLoaded", () => {
  // ================= CENTRAL CONTACT SETTINGS =================
  const PHONE_DISPLAY = "+92 3444448413";
  const PHONE_TEL = "tel:+923444448413";
  const EMAIL_ADDRESS = "info@spartanengineering.com";
  const ADDRESS_LINE_1 = "Building 93, Fairways Commercial Plaza, DHA Raya,";
  const ADDRESS_LINE_2 = "DHA Phase 6, Lahore";

  // WhatsApp Number (country code without + or spaces)
  const WHATSAPP_NUMBER = "923444448413";
  const WHATSAPP_TEXT =
    "Hello Spartan Engineering & Control, I would like to inquire about your services.";

  // Set floating WhatsApp button links if button exists on page
  const whatsappUrl = `https://api.whatsapp.com/send?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
    WHATSAPP_TEXT
  )}`;
  document.querySelectorAll(".whatsapp-float").forEach((el) => {
    el.setAttribute("href", whatsappUrl);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  document.querySelectorAll('a[href^="tel:"]').forEach((el) => {
    el.setAttribute("href", PHONE_TEL);
    el.textContent = PHONE_DISPLAY;
  });

  document.querySelectorAll('a[href^="mailto:"]').forEach((el) => {
    el.setAttribute("href", `mailto:${EMAIL_ADDRESS}`);
    el.textContent = EMAIL_ADDRESS;
  });

  const fullAddressSingleLine = `${ADDRESS_LINE_1} ${ADDRESS_LINE_2}`;
  document.querySelectorAll(".footer-contact li:first-child span").forEach((el) => {
    el.textContent = fullAddressSingleLine;
  });

  document.querySelectorAll(".contact-info-block").forEach((block) => {
    const heading = block.querySelector("h2");
    if (heading && heading.textContent.trim().toLowerCase() === "find us here") {
      const p = block.querySelector("p");
      if (p) {
        p.innerHTML = `${ADDRESS_LINE_1}<br>${ADDRESS_LINE_2}`;
      }
    }
  });

  // ================= NAVIGATION MENU =================
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const siteHeader = document.getElementById("siteHeader");
  const dropdownButtons = document.querySelectorAll(".dropdown-btn");

  const isDesktopNav = () => window.innerWidth >= 900;

  const closeAllDropdowns = () => {
    document.querySelectorAll(".has-dropdown.open, .submenu-item.open").forEach((el) => {
      el.classList.remove("open");
    });
  };

  const closeMobileNav = () => {
    if (mainNav) {
      mainNav.classList.remove("open");
      mainNav.setAttribute("aria-hidden", "true");
    }
    if (menuToggle) {
      menuToggle.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  };

  if (isDesktopNav()) {
    closeAllDropdowns();
  }

  window.addEventListener("resize", () => {
    if (isDesktopNav()) {
      closeAllDropdowns();
      closeMobileNav();
    }
  });

  if (siteHeader) {
    siteHeader.addEventListener("mouseleave", () => {
      if (isDesktopNav()) {
        closeAllDropdowns();
      }
    });
  }

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.classList.toggle("open", isOpen);
      menuToggle.setAttribute("aria-expanded", isOpen);
      mainNav.setAttribute("aria-hidden", !isOpen);
    });
  }

  dropdownButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (isDesktopNav()) {
        e.preventDefault();
        closeAllDropdowns();
        return;
      }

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

  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      closeAllDropdowns();
      closeMobileNav();
    });
  });

  // ================= HERO SLIDESHOW =================
  const heroSlides = document.querySelectorAll(".hero-slide");
  let activeSlide = 0;

  if (heroSlides.length > 1) {
    setInterval(() => {
      heroSlides[activeSlide].classList.remove("active");
      activeSlide = (activeSlide + 1) % heroSlides.length;
      heroSlides[activeSlide].classList.add("active");
    }, 4500);
  }

  // ================= ONE-TIME REVEAL =================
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

  // ================= STATS COUNTERS =================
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

  // ================= FAQ ACCORDION =================
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    const icon = item.querySelector(".faq-icon");
    if (!btn) return;

    btn.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");

      faqItems.forEach((other) => {
        if (other !== item && other.classList.contains("open")) {
          other.classList.remove("open");
          const otherBtn = other.querySelector(".faq-question");
          const otherIcon = other.querySelector(".faq-icon");
          if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
          if (otherIcon) otherIcon.textContent = "+";
        }
      });

      item.classList.toggle("open", !isOpen);
      btn.setAttribute("aria-expanded", !isOpen);
      if (icon) icon.textContent = !isOpen ? "−" : "+";
    });
  });

  // ================= FORMS VALIDATION =================
  const validateForm = (formId, nameId, emailId, statusId, errorColor) => {
    const form = document.getElementById(formId);
    const status = document.getElementById(statusId);
    if (!form || !status) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameVal = document.getElementById(nameId).value.trim();
      const emailVal = document.getElementById(emailId).value.trim();

      if (!nameVal) {
        status.style.color = errorColor;
        status.textContent = "Please enter your full name.";
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailVal)) {
        status.style.color = errorColor;
        status.textContent = "Please enter a valid email address.";
        return;
      }

      status.style.color = "#166534";
      status.textContent = "Thank you. Our team will contact you shortly.";
      form.reset();
    });
  };

  const consultForm = document.getElementById("consultForm");
  const formStatus = document.getElementById("formStatus");
  if (consultForm && formStatus) {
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

  const contactForm = document.getElementById("contactForm");
  const contactStatus = document.getElementById("contactStatus");
  if (contactForm && contactStatus) {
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

  validateForm("projectsForm", "pFullName", "pEmail", "projectsStatus", "#b42318");
  validateForm("careersForm", "carFullName", "carEmail", "careersStatus", "#b42318");
  validateForm("atgForm", "atgFullName", "atgEmail", "atgStatus", "#b42318");
  validateForm("sugarForm", "sugarFullName", "sugarEmail", "sugarStatus", "#b42318");
  validateForm("fuelForm", "fuelFullName", "fuelEmail", "fuelStatus", "#b42318");
  validateForm("controlValvesForm", "cvFullName", "cvEmail", "cvStatus", "#b42318");
  validateForm("plcForm", "plcFullName", "plcEmail", "plcStatus", "#b42318");
  validateForm("fireGasForm", "fgFullName", "fgEmail", "fgStatus", "#b42318");
  validateForm("fieldInstForm", "fiFullName", "fiEmail", "fiStatus", "#b42318");
  validateForm("vfdForm", "vfdFullName", "vfdEmail", "vfdStatus", "#b42318");
  validateForm("otCyberForm", "ocFullName", "ocEmail", "ocStatus", "#b42318");
});
