document.addEventListener("DOMContentLoaded", () => {
  // ================= AUTO INJECT NEW PRODUCT MENU LINKS =================
  // Automatically adds new product pages into the Products dropdown on every page
  const extraProducts = [
    {
      label: "Switchgear & Cable Trays",
      file: "switchgear-panels.html"
    },
    {
      label: "Cable Trays",
      file: "cable-trays.html"
    }
  ];

  const getProductsLinkPrefix = () => {
    const path = window.location.pathname.toLowerCase();
    if (path.includes("/products/")) return "";
    if (path.includes("/industries/") || path.includes("/industrial-solutions/")) {
      return "../products/";
    }
    return "products/";
  };

  const productsPrefix = getProductsLinkPrefix();

  document.querySelectorAll(".submenu-item").forEach((item) => {
    const btnText = item.querySelector(".submenu-link span");
    const nestedList = item.querySelector(".nested-submenu");
    if (!btnText || !nestedList) return;

    if (btnText.textContent.trim().toLowerCase() === "products") {
      extraProducts.forEach((prod) => {
        const href = `${productsPrefix}${prod.file}`;
        const exists = Array.from(nestedList.querySelectorAll("a")).some(
          (a) => a.getAttribute("href") === href || a.textContent.trim() === prod.label
        );
        if (!exists) {
          const li = document.createElement("li");
          const a = document.createElement("a");
          a.href = href;
          a.textContent = prod.label;
          li.appendChild(a);
          nestedList.appendChild(li);
        }
      });

      // Highlight current product page if we are on it
      const currentPath = window.location.pathname.toLowerCase();
      nestedList.querySelectorAll("a").forEach((a) => {
        const linkPath = a.getAttribute("href").toLowerCase();
        if (currentPath.endsWith(linkPath.split("/").pop())) {
          a.classList.add("active-link");
        }
      });
    }
  });

  // ================= CENTRAL CONTACT SETTINGS =================
  const PHONE_DISPLAY = "+92 344444841";
  const PHONE_TEL = "tel:+92344444841";
  const EMAIL_ADDRESS = "info@spartanengineering.com";
  const ADDRESS_LINE_1 = "Building 93, Fairways Commercial Plaza, DHA Raya,";
  const ADDRESS_LINE_2 = "DHA Phase 6, Lahore";

  // WhatsApp Number (country code without + or spaces)
  const WHATSAPP_NUMBER = "92344444841";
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

  // ================= HERO SLIDESHOW + INDICATORS =================
  const heroSlides = document.querySelectorAll(".hero-slide");
  const heroIndicators = document.querySelectorAll(".hero-indicator");
  let activeSlide = 0;
  let heroInterval = null;

  const setActiveHeroSlide = (index) => {
    if (!heroSlides.length) return;
    activeSlide = (index + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((slide, i) => {
      slide.classList.toggle("active", i === activeSlide);
    });

    heroIndicators.forEach((ind, i) => {
      ind.classList.toggle("active", i === activeSlide);
    });
  };

  const startHeroSlider = () => {
    if (heroSlides.length <= 1) return;
    if (heroInterval) clearInterval(heroInterval);
    heroInterval = setInterval(() => {
      setActiveHeroSlide(activeSlide + 1);
    }, 4500);
  };

  if (heroSlides.length > 1) {
    startHeroSlider();
  }

  heroIndicators.forEach((indicator) => {
    indicator.addEventListener("click", () => {
      const slideIndex = parseInt(indicator.dataset.slide, 10);
      if (!isNaN(slideIndex)) {
        setActiveHeroSlide(slideIndex);
        startHeroSlider();
      }
    });
  });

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

  // ================= PROJECT SNAPS LIGHTBOX =================
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxClose = document.getElementById("lightboxClose");
  const snapItems = document.querySelectorAll(".snap-item");

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    if (lightboxImg) {
      lightboxImg.src = "";
      lightboxImg.alt = "";
    }
  };

  if (lightbox && lightboxImg) {
    snapItems.forEach((btn) => {
      btn.addEventListener("click", () => {
        const img = btn.querySelector("img");
        if (!img || img.style.display === "none") return;
        if (!img.complete || img.naturalWidth === 0) return;

        lightboxImg.src = img.currentSrc || img.src;
        lightboxImg.alt = img.alt || "Project Snapshot";
        lightbox.classList.add("open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.classList.add("lightbox-open");
      });
    });

    if (lightboxClose) {
      lightboxClose.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && lightbox.classList.contains("open")) {
        closeLightbox();
      }
    });
  }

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
  validateForm("switchgearForm", "sgFullName", "sgEmail", "sgStatus", "#b42318");
  validateForm("cableTraysForm", "ctFullName", "ctEmail", "ctStatus", "#b42318");

  // ================= SCROLL ANIMATIONS (REPLAY ON SCROLL) =================
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReducedMotion && "IntersectionObserver" in window) {
    try {
      document.body.classList.add("js-anim");

      const excludedSelector = [
        ".site-header",
        ".site-footer",
        ".header-bar",
        ".main-nav",
        ".hero",
        ".process-section",
        ".switchgear-intro-section",
        ".ct-hero-section",
        ".projects-hero",
        ".careers-hero",
        ".contact-top-strip",
        ".lightbox",
        ".whatsapp-float",
        ".faq-answer",
        ".brand"
      ].join(",");

      const cardSelector = [
        ".wwd-item",
        ".atg-feature-item",
        ".atg-proposal-block",
        ".control-why-item",
        ".control-sol-block",
        ".sugar-why-item",
        ".sugar-eff-block",
        ".fuel-core-item",
        ".fuel-sol-block",
        ".story-block",
        ".snap-item",
        ".sg-card",
        ".sg-industry-card",
        ".ct-type-card",
        ".ct-finish-item",
        ".ct-table-wrap",
        ".wide-image",
        ".story-image",
        ".atg-dashboard-wrap",
        ".sugar-refinery-wrap",
        ".fuel-image-wrap",
        ".control-image-wrap",
        ".firegas-panel-wrap",
        ".fieldinst-meter-wrap",
        ".vfd-pumps-wrap",
        ".otcyber-image-wrap",
        ".hiring-image-box",
        ".faq-item",
        ".benefit-item",
        ".hiring-step",
        ".bordered-box",
        ".projects-form",
        ".consult-form",
        ".contact-form",
        ".contact-info-block"
      ].join(",");

      const textSelector = "h1, h2, h3, p, .story-caption, .cta-heading, .cta-desc";

      const isExcluded = (el) => Boolean(el.closest(excludedSelector));
      const animationTargets = new Set();

      const registerTarget = (el, isVisual) => {
        if (!el || animationTargets.has(el)) return;
        if (isExcluded(el)) return;
        if (el.closest(".anim-reveal")) return;

        el.classList.add("anim-reveal");
        if (isVisual) el.classList.add("anim-img");
        animationTargets.add(el);
      };

      document.querySelectorAll(cardSelector).forEach((el) => {
        registerTarget(el, true);
      });

      document.querySelectorAll(textSelector).forEach((el) => {
        if (isExcluded(el)) return;
        if (el.closest(".anim-reveal")) return;
        registerTarget(el, false);
      });

      const groups = new Map();
      animationTargets.forEach((el) => {
        if (!el.parentElement) return;
        if (!groups.has(el.parentElement)) {
          groups.set(el.parentElement, []);
        }
        groups.get(el.parentElement).push(el);
      });

      groups.forEach((items) => {
        if (items.length < 2) return;
        items.forEach((el, index) => {
          const delay = Math.min(index, 4) * 0.06;
          if (delay > 0) {
            el.style.transitionDelay = `${delay}s`;
          }
        });
      });

      const scrollObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
            } else {
              entry.target.classList.remove("visible");
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
      );

      animationTargets.forEach((el) => scrollObserver.observe(el));
    } catch (error) {
      document.body.classList.remove("js-anim");
    }
  }
});