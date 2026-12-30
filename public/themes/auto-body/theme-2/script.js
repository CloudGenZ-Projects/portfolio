/* ==========================================================================
   Auto Mechs® | Interactive Logic & End-to-End Animations
   ========================================================================== */

(function () {
  "use strict";

  const header = document.getElementById("siteHeader");
  const scrollProgress = document.getElementById("scrollProgress");
  const mobileMenuToggle = document.getElementById("mobileMenuToggle");
  const mainNav = document.getElementById("mainNav");
  const dropdownItem = document.querySelector(".nav-item-dropdown");
  const dropdownTrigger = document.querySelector(".nav-dropdown-trigger");
  const backToTopBtn = document.getElementById("backToTopBtn");
  const floatingSupportBtn = document.getElementById("floatingSupportBtn");

  /* ------------------------------------------------------------------------
     1. Scroll Progress Bar & Sticky Header Shadow
     ------------------------------------------------------------------------ */
  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? Math.min((scrollTop / docHeight) * 100, 100) : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${percent}%`;
    }
    if (header) {
      header.classList.toggle("scrolled", scrollTop > 16);
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  /* ------------------------------------------------------------------------
     2. Responsive Navbar & Mobile/Tablet Drawer
     ------------------------------------------------------------------------ */
  function closeMobileMenu() {
    if (!mainNav || !mobileMenuToggle) return;
    mainNav.classList.remove("open");
    mobileMenuToggle.classList.remove("active");
    mobileMenuToggle.setAttribute("aria-expanded", "false");
  }

  if (mobileMenuToggle && mainNav) {
    mobileMenuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      mobileMenuToggle.classList.toggle("active", isOpen);
      mobileMenuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  if (dropdownTrigger && dropdownItem) {
    dropdownTrigger.addEventListener("click", (e) => {
      e.preventDefault();
      const isOpen = dropdownItem.classList.toggle("open");
      dropdownTrigger.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Close mobile menu when clicking any nav anchor
  document.querySelectorAll(".main-nav a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMobileMenu();
      if (dropdownItem) dropdownItem.classList.remove("open");
    });
  });

  // Close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (dropdownItem && !dropdownItem.contains(e.target)) {
      dropdownItem.classList.remove("open");
      if (dropdownTrigger) dropdownTrigger.setAttribute("aria-expanded", "false");
    }
  });

  /* ------------------------------------------------------------------------
     3. Scroll-Reveal Animations & Animated Counters
     ------------------------------------------------------------------------ */
  const revealItems = document.querySelectorAll(".reveal-up");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealItems.forEach((el) => revealObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
  }

  // Animated Stat Counters
  const statNumbers = document.querySelectorAll(".stat-number");
  function animateCounter(el) {
    const target = Number(el.dataset.target || 0);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const startTime = performance.now();

    function step(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      el.textContent = `${current.toLocaleString()}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }
    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window && statNumbers.length > 0) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    statNumbers.forEach((num) => counterObserver.observe(num));
  }

  /* ------------------------------------------------------------------------
     4. Step Quick-Nav Active Pill Highlighting
     ------------------------------------------------------------------------ */
  const stepSections = document.querySelectorAll(".step-section");
  const stepPills = document.querySelectorAll(".step-pill");

  if ("IntersectionObserver" in window && stepSections.length > 0) {
    const stepObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            stepPills.forEach((pill) => {
              pill.classList.toggle("active", pill.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    stepSections.forEach((sec) => stepObserver.observe(sec));
  }

  /* ------------------------------------------------------------------------
     5. Combined Services Switcher (Collision vs. Mechanical)
     ------------------------------------------------------------------------ */
  const serviceTabs = document.querySelectorAll(".service-tab");
  const servicePanels = {
    collision: document.getElementById("tab-collision"),
    mechanical: document.getElementById("tab-mechanical"),
  };

  function activateServiceTab(tabKey) {
    serviceTabs.forEach((tab) => {
      const active = tab.dataset.tab === tabKey;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });

    Object.entries(servicePanels).forEach(([key, panel]) => {
      if (!panel) return;
      panel.hidden = key !== tabKey;
    });
  }

  serviceTabs.forEach((tab) => {
    tab.addEventListener("click", () => activateServiceTab(tab.dataset.tab));
  });

  document.querySelectorAll("[data-service-tab]").forEach((link) => {
    link.addEventListener("click", () => {
      activateServiceTab(link.dataset.serviceTab);
    });
  });

  /* ------------------------------------------------------------------------
     6. Canadian Locations Filter & City Pre-Selection
     ------------------------------------------------------------------------ */
  const cityFilterBtns = document.querySelectorAll(".city-filter-btn");
  const locationCards = document.querySelectorAll(".location-card");
  const estCitySelect = document.getElementById("estCity");
  const estServiceSelect = document.getElementById("estService");
  const estVehicleInput = document.getElementById("estVehicle");

  cityFilterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const region = btn.dataset.region;
      cityFilterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      locationCards.forEach((card) => {
        const show = region === "all" || card.dataset.region === region;
        card.classList.toggle("hidden-city", !show);
      });
    });
  });

  document.querySelectorAll(".location-select-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const city = btn.dataset.city;
      if (estCitySelect && city) {
        estCitySelect.value = city;
      }
      document.getElementById("estimator")?.scrollIntoView({ behavior: "smooth" });
      estVehicleInput?.focus({ preventScroll: true });
    });
  });

  document.querySelectorAll(".service-book-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preselect = btn.dataset.preselect || "";
      if (estServiceSelect) {
        if (preselect.includes("Collision")) estServiceSelect.value = "collision-major";
        else if (preselect.includes("Dent") || preselect.includes("Paint")) estServiceSelect.value = "collision-minor";
        else estServiceSelect.value = "mechanical-maint";
        updateEstimatePreview();
      }
      document.getElementById("estimator")?.scrollIntoView({ behavior: "smooth" });
    });
  });

  /* ------------------------------------------------------------------------
     7. Instant CAD Estimate Preview & Form Submission
     ------------------------------------------------------------------------ */
  const previewPrice = document.getElementById("previewPrice");
  const previewTime = document.getElementById("previewTime");
  const estimateForm = document.getElementById("estimateForm");
  const formFeedback = document.getElementById("formFeedback");

  const estimateTable = {
    "collision-minor": { price: "$450 – $1,150 CAD", time: "1 – 2 Business Days" },
    "collision-major": { price: "$2,200 – $6,800 CAD", time: "4 – 8 Business Days" },
    "mechanical-maint": { price: "$180 – $950 CAD", time: "Same Day – 1 Business Day" },
    "combined": { price: "$1,450 – $4,900 CAD", time: "3 – 6 Business Days" },
  };

  function updateEstimatePreview() {
    if (!estServiceSelect || !previewPrice || !previewTime) return;
    const data = estimateTable[estServiceSelect.value] || estimateTable["collision-minor"];
    previewPrice.textContent = data.price;
    previewTime.textContent = data.time;
  }

  estServiceSelect?.addEventListener("change", updateEstimatePreview);
  updateEstimatePreview();

  estimateForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const city = estCitySelect?.value || "Mississauga, ON";
    const vehicle = estVehicleInput?.value.trim() || "";
    const contact = document.getElementById("estContact")?.value.trim() || "";

    if (!vehicle || !contact) {
      formFeedback.textContent = "Please enter your vehicle make/model and a Canadian phone or email.";
      formFeedback.className = "form-feedback error";
      return;
    }

    formFeedback.textContent = `Confirmed! Your ${vehicle} blueprint & estimate request has been routed to Auto Mechs® ${city}. A coordinator will contact you at ${contact} shortly.`;
    formFeedback.className = "form-feedback success";
    estimateForm.reset();
    updateEstimatePreview();
  });

  /* ------------------------------------------------------------------------
     8. Modals (News Articles & OEM Certification)
     ------------------------------------------------------------------------ */
  const infoModal = document.getElementById("infoModal");
  const modalEyebrow = document.getElementById("modalEyebrow");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalCtaBtn = document.getElementById("modalCtaBtn");

  const articlesData = {
    frame: {
      eyebrow: "STRUCTURAL EQUIPMENT SPOTLIGHT",
      title: "AUTO MECHS FRAME RACKS HELP COLLISION REPAIRERS RESTORE STRUCTURE",
      body: `<p>Every modern unibody and body-on-frame repair at Auto Mechs® begins on a hydraulic bench equipped with multi-point anchoring and real-time laser telemetry.</p>
             <p>Across our Canadian facilities in Mississauga, Toronto, Vancouver, and Calgary, technicians pull damaged rails back to 1mm OEM tolerances while monitoring suspension mounting points simultaneously.</p>`,
    },
    tolerance: {
      eyebrow: "COLLISION & MECHANICAL INTEGRATION",
      title: "BEYOND TOLERANCE: OEM-COMPLIANT COLLISION & MECHANICAL REPAIRS",
      body: `<p>A vehicle can measure straight on a bench and still pull or vibrate on the highway if subframes, control arms, or steering knuckles retain hidden stress.</p>
             <p>That is why Auto Mechs® pairs I-CAR Gold Class body technicians with licensed Red Seal auto mechanics—verifying alignment, braking, and ADAS calibration before final delivery.</p>`,
    },
    measuring: {
      eyebrow: "3D BLUEPRINTING TECHNOLOGY",
      title: "WHEEL-SUPPORTED 3D MEASURING SYSTEMS FOR ACCURATE BLUEPRINTING",
      body: `<p>Before ordering parts or contacting your Canadian insurance adjuster, our wheel-supported 3D measuring arms capture comparative upper-body and underbody reference points.</p>
             <p>This eliminates guesswork, prevents mid-repair supplement delays, and produces a verifiable before-and-after certificate for your records.</p>`,
    },
    oem: {
      eyebrow: "CANADIAN CERTIFIED STANDARDS",
      title: "OEM & RED SEAL CERTIFICATION STANDARDS",
      body: `<p>Auto Mechs® Canada facilities operate under strict I-CAR Gold Class collision protocols, licensed Red Seal mechanical oversight, and provincial direct-repair insurer partnerships.</p>
             <p>Every collision repair and mechanical service is backed by our written Lifetime Workmanship Warranty across all 8 Canadian cities.</p>`,
    },
  };

  function openModal(key) {
    const content = articlesData[key];
    if (!content || !infoModal) return;
    modalEyebrow.textContent = content.eyebrow;
    modalTitle.textContent = content.title;
    modalBody.innerHTML = content.body;
    infoModal.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn?.focus();
  }

  function closeModal() {
    if (!infoModal) return;
    infoModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".read-more-link").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.article));
  });

  document.getElementById("openCertModal")?.addEventListener("click", () => openModal("oem"));
  modalCloseBtn?.addEventListener("click", closeModal);
  modalCtaBtn?.addEventListener("click", closeModal);

  infoModal?.addEventListener("click", (e) => {
    if (e.target === infoModal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && infoModal && !infoModal.hidden) {
      closeModal();
    }
  });

  /* ------------------------------------------------------------------------
     9. Back-to-Top & Floating Estimate Shortcut
     ------------------------------------------------------------------------ */
  backToTopBtn?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  floatingSupportBtn?.addEventListener("click", () => {
    document.getElementById("estimator")?.scrollIntoView({ behavior: "smooth" });
    estVehicleInput?.focus({ preventScroll: true });
  });
})();
