/* ==========================================================================
   MORPHISE — Minimal Luxe Financial Advisor Interactive Engine
   ========================================================================== */

(function () {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

  /* ------------------------------------------------------------------------
     1. Toast Utility
  ------------------------------------------------------------------------ */
  const toastEl = $("#toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 3400);
  }

  /* ------------------------------------------------------------------------
     2. Sticky Header & Surface Adaptation
  ------------------------------------------------------------------------ */
  const siteHeader = $("#siteHeader");
  const heroSection = $(".hero");

  function updateHeaderState() {
    if (!siteHeader) return;
    const scrollY = window.scrollY;
    siteHeader.classList.toggle("is-scrolled", scrollY > 24);

    if (heroSection) {
      const heroBottom = heroSection.offsetTop + heroSection.offsetHeight - 90;
      siteHeader.classList.toggle("is-light-surface", scrollY > heroBottom);
    }
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  updateHeaderState();

  /* ------------------------------------------------------------------------
     3. Solutions Dropdown & Mobile Drawer
  ------------------------------------------------------------------------ */
  const solutionsDropdown = $("#solutionsDropdown");
  const solutionsTrigger = $("#solutionsTrigger");

  if (solutionsDropdown && solutionsTrigger) {
    solutionsTrigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = solutionsDropdown.classList.toggle("is-open");
      solutionsTrigger.setAttribute("aria-expanded", String(isOpen));
    });

    document.addEventListener("click", (e) => {
      if (!solutionsDropdown.contains(e.target)) {
        solutionsDropdown.classList.remove("is-open");
        solutionsTrigger.setAttribute("aria-expanded", "false");
      }
    });
  }

  const mobileMenuBtn = $("#mobileMenuBtn");
  const mobileDrawer = $("#mobileDrawer");
  const mobileCloseBtn = $("#mobileCloseBtn");

  function setDrawerOpen(open) {
    if (!mobileDrawer || !mobileMenuBtn) return;
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  mobileMenuBtn?.addEventListener("click", () => setDrawerOpen(true));
  mobileCloseBtn?.addEventListener("click", () => setDrawerOpen(false));

  mobileDrawer?.addEventListener("click", (e) => {
    if (e.target === mobileDrawer) setDrawerOpen(false);
  });

  $$("[data-close-drawer]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });

  /* ------------------------------------------------------------------------
     4. Scroll Reveal & Animated Count-Up Metrics
  ------------------------------------------------------------------------ */
  const revealEls = $$(".reveal");
  const countEls = $$("[data-count-to]");

  function animateCounter(el) {
    if (el.dataset.counted === "true") return;
    el.dataset.counted = "true";

    const target = Number(el.dataset.countTo || 0);
    const suffix = el.dataset.suffix || "";
    const duration = 1350;
    const startTime = performance.now();

    function frame(now) {
      const elapsed = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = Math.round(target * eased);
      el.textContent = `${current.toLocaleString("en-IN")}${suffix}`;
      if (elapsed < 1) {
        requestAnimationFrame(frame);
      }
    }

    requestAnimationFrame(frame);
  }

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    countEls.forEach((el) => counterObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
    countEls.forEach((el) => animateCounter(el));
  }

  /* ------------------------------------------------------------------------
     5. Hero Interactive Family Hub Switcher
  ------------------------------------------------------------------------ */
  const familyHubData = {
    mehra: {
      name: "Mehra Family Office",
      aum: "₹412.80 Cr",
      xirr: "+21.40%"
    },
    gupta: {
      name: "Gupta Family Office",
      aum: "₹286.45 Cr",
      xirr: "+18.92%"
    }
  };

  const hubSelectedName = $("#hubSelectedName");
  const hubSelectedAum = $("#hubSelectedAum");
  const hubSelectedXirr = $("#hubSelectedXirr");

  $$("[data-family-hub]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.familyHub;
      const data = familyHubData[key];
      if (!data) return;

      $$("[data-family-hub]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");

      if (hubSelectedName) hubSelectedName.textContent = data.name;
      if (hubSelectedAum) hubSelectedAum.textContent = data.aum;
      if (hubSelectedXirr) hubSelectedXirr.textContent = data.xirr;
    });
  });

  /* ------------------------------------------------------------------------
     6. Bento Card 1: Family Member Asset Drawer Switcher
  ------------------------------------------------------------------------ */
  const memberAssets = {
    aditi: ["Direct Equities · 52%", "Global ETFs · 21%", "Debt Funds · 17%", "SGBs · 10%"],
    shailesh: ["PMS Mandates · 39%", "Corporate Bonds · 28%", "REITs · 19%", "Private Credit · 14%"],
    swati: ["Equities · 44%", "Mutual Funds · 26%", "Private AIF · 18%", "Traded Bonds · 12%"],
    ashit: ["Index Core · 48%", "Fixed Income · 31%", "Venture AIF · 12%", "Gold & Cash · 9%"]
  };

  const memberDrawer = $("#memberAssetsDrawer");

  $$(".member-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      const key = pill.dataset.member;
      const chips = memberAssets[key];
      if (!chips || !memberDrawer) return;

      $$(".member-pill").forEach((p) => p.classList.remove("is-selected"));
      pill.classList.add("is-selected");

      memberDrawer.innerHTML = chips
        .map((label) => `<span class="asset-chip">${label}</span>`)
        .join("");
    });
  });

  /* ------------------------------------------------------------------------
     7. Bento Card 2: Interactive XIRR Horizon Chart
  ------------------------------------------------------------------------ */
  const xirrProfiles = {
    "1Y": {
      xirr: "19.84%",
      port: "+19.8%",
      bench: "+13.4%",
      bars: [
        [46, 32],
        [62, 44],
        [54, 41],
        [78, 52],
        [68, 49],
        [82, 57]
      ]
    },
    "3Y": {
      xirr: "24.38%",
      port: "+24.4%",
      bench: "+16.1%",
      bars: [
        [58, 40],
        [76, 52],
        [64, 48],
        [88, 61],
        [72, 55],
        [94, 68]
      ]
    },
    "5Y": {
      xirr: "21.95%",
      port: "+22.0%",
      bench: "+14.9%",
      bars: [
        [52, 38],
        [69, 49],
        [79, 58],
        [70, 52],
        [86, 63],
        [91, 66]
      ]
    },
    ALL: {
      xirr: "18.72%",
      port: "+18.7%",
      bench: "+12.8%",
      bars: [
        [48, 35],
        [60, 44],
        [72, 51],
        [81, 59],
        [85, 62],
        [96, 70]
      ]
    }
  };

  const xirrValueDisplay = $("#xirrValueDisplay");
  const legendPortVal = $("#legendPortVal");
  const legendBenchVal = $("#legendBenchVal");
  const xirrBarsContainer = $("#xirrBars");

  $$(".horizon-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const horizon = tab.dataset.horizon;
      const profile = xirrProfiles[horizon];
      if (!profile || !xirrBarsContainer) return;

      $$(".horizon-tab").forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");

      if (xirrValueDisplay) xirrValueDisplay.textContent = profile.xirr;
      if (legendPortVal) legendPortVal.textContent = profile.port;
      if (legendBenchVal) legendBenchVal.textContent = profile.bench;

      const cols = $$(".bar-col", xirrBarsContainer);
      cols.forEach((col, index) => {
        const pair = profile.bars[index] || [50, 40];
        const portStick = $(".bar-stick--portfolio", col);
        const benchStick = $(".bar-stick--benchmark", col);
        if (portStick) portStick.style.height = `${pair[0]}%`;
        if (benchStick) benchStick.style.height = `${pair[1]}%`;
      });
    });
  });

  /* ------------------------------------------------------------------------
     8. Testimonials Carousel (Responsive, Touch & Button Controlled)
  ------------------------------------------------------------------------ */
  const track = $("#testimonialTrack");
  const viewport = $("#testimonialViewport");
  const prevBtn = $("#carouselPrev");
  const nextBtn = $("#carouselNext");
  const dotsWrap = $("#carouselDots");

  if (track && viewport) {
    const cards = $$(".testimonial-card", track);
    let currentIndex = 0;

    function getVisibleCount() {
      if (window.innerWidth <= 640) return 1;
      if (window.innerWidth <= 1080) return 2;
      return 3;
    }

    function getMaxIndex() {
      return Math.max(0, cards.length - getVisibleCount());
    }

    function renderDots() {
      if (!dotsWrap) return;
      const count = getMaxIndex() + 1;
      dotsWrap.innerHTML = "";
      for (let i = 0; i < count; i += 1) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = `carousel-dot${i === currentIndex ? " is-active" : ""}`;
        dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
        dot.addEventListener("click", () => goToSlide(i));
        dotsWrap.appendChild(dot);
      }
    }

    function goToSlide(index) {
      const maxIndex = getMaxIndex();
      currentIndex = Math.max(0, Math.min(index, maxIndex));

      const cardWidth = cards[0]?.getBoundingClientRect().width || 0;
      const gap = 24;
      const offset = currentIndex * (cardWidth + gap);
      track.style.transform = `translateX(-${offset}px)`;

      $$(".carousel-dot", dotsWrap).forEach((dot, idx) => {
        dot.classList.toggle("is-active", idx === currentIndex);
      });
    }

    prevBtn?.addEventListener("click", () => {
      goToSlide(currentIndex === 0 ? getMaxIndex() : currentIndex - 1);
    });

    nextBtn?.addEventListener("click", () => {
      goToSlide(currentIndex >= getMaxIndex() ? 0 : currentIndex + 1);
    });

    let touchStartX = 0;
    viewport.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );

    viewport.addEventListener(
      "touchend",
      (e) => {
        const delta = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(delta) > 40) {
          goToSlide(delta > 0 ? currentIndex + 1 : currentIndex - 1);
        }
      },
      { passive: true }
    );

    window.addEventListener("resize", () => {
      renderDots();
      goToSlide(currentIndex);
    });

    renderDots();
    goToSlide(0);
  }

  /* ------------------------------------------------------------------------
     9. Interactive Laptop + Phone Asset Preview Switcher
  ------------------------------------------------------------------------ */
  const deviceViews = {
    all: {
      tag: "All Assets",
      xirr: "11.24%",
      valuation: "₹1,695.96Cr",
      gain: "₹761.37Cr",
      invested: "₹1,143.78Cr",
      phoneVal: "₹1,696Cr",
      breakdown: "Equities 42% · Debt 30% · Alts 28%",
      gradient: "conic-gradient(#8ca7df 0 42%, #7fc59b 42% 72%, #e8c97e 72% 88%, #df9595 88% 100%)"
    },
    equities: {
      tag: "Direct & PMS Equities",
      xirr: "18.65%",
      valuation: "₹712.30Cr",
      gain: "₹368.10Cr",
      invested: "₹344.20Cr",
      phoneVal: "₹712Cr",
      breakdown: "Large Cap 54% · Mid Cap 31% · Global 15%",
      gradient: "conic-gradient(#267b4d 0 54%, #84b472 54% 85%, #c8a96e 85% 100%)"
    },
    debt: {
      tag: "Fixed Income & Bonds",
      xirr: "7.88%",
      valuation: "₹508.78Cr",
      gain: "₹124.40Cr",
      invested: "₹384.38Cr",
      phoneVal: "₹509Cr",
      breakdown: "AAA Bonds 61% · Sovereign 25% · Liquid 14%",
      gradient: "conic-gradient(#77a8d9 0 61%, #a4c8ea 61% 86%, #d9e6f3 86% 100%)"
    },
    alts: {
      tag: "Private AIF & Real Assets",
      xirr: "16.40%",
      valuation: "₹474.88Cr",
      gain: "₹268.87Cr",
      invested: "₹415.20Cr",
      phoneVal: "₹475Cr",
      breakdown: "Cat-II AIF 48% · REITs 32% · Gold 20%",
      gradient: "conic-gradient(#c8a96e 0 48%, #e29d65 48% 80%, #8cb084 80% 100%)"
    }
  };

  $$("[data-asset-view]").forEach((pill) => {
    pill.addEventListener("click", () => {
      const key = pill.dataset.assetView;
      const view = deviceViews[key];
      if (!view) return;

      $$("[data-asset-view]").forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");

      $("#deviceAssetTag").textContent = view.tag;
      $("#deviceXirr").textContent = view.xirr;
      $("#deviceValuation").textContent = view.valuation;
      $("#deviceGain").textContent = view.gain;
      $("#deviceInvested").textContent = view.invested;
      $("#phoneCenterVal").textContent = view.phoneVal;
      $("#phoneBreakdown").textContent = view.breakdown;

      const phoneDonut = $("#phoneDonut");
      if (phoneDonut) {
        phoneDonut.style.background = view.gradient;
        phoneDonut.style.transform = "rotate(12deg) scale(1.03)";
        setTimeout(() => {
          phoneDonut.style.transform = "rotate(0deg) scale(1)";
        }, 260);
      }
    });
  });

  /* ------------------------------------------------------------------------
     10. Modals (Login, Onboarding, Segment Details) & Forms
  ------------------------------------------------------------------------ */
  const segmentDetails = {
    astute: {
      title: "Astute Investors",
      sub: "For high-conviction individual investors seeking institutional-grade clarity.",
      bullets: [
        "Automated multi-broker XIRR and time-weighted return benchmarking.",
        "Real-time concentration alerts across overlapping mutual funds and direct equities.",
        "Tax-loss harvesting insights and audit-ready capital gain schedules."
      ]
    },
    family: {
      title: "Family Offices",
      sub: "Multi-generational governance across trusts, LLPs, and offshore entities.",
      bullets: [
        "Unified net-worth tree uniting family members, HUFs, and corporate holding entities.",
        "Consolidated PMS, AIF, private equity, real estate, and sovereign bond tracking.",
        "Dedicated Morphise principal advisory desk for quarterly investment committee reviews."
      ]
    },
    wealth: {
      title: "Wealth Managers",
      sub: "Elevate client trust with branded Minimal Luxe reporting & fiduciary workflows.",
      bullets: [
        "White-labeled client portals and mobile reporting across every device.",
        "Automated portfolio drift detection and tax-aware rebalancing proposals.",
        "1,500+ custodian, RTA, and brokerage feeds reconciled daily."
      ]
    },
    trust: {
      title: "CA and Trusteeship Firms",
      sub: "Precision tax reporting and fiduciary compliance built for scale.",
      bullets: [
        "Zero-spreadsheet FIFO capital gain computation across 25+ asset classes.",
        "Granular audit trails, corporate action reconciliations, and grandfathering support.",
        "Role-based access controls for partner review and client sign-off."
      ]
    }
  };

  function openModal(modalId) {
    const modal = $(`#${modalId}`);
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeAllModals() {
    $$(".modal-backdrop.is-open").forEach((m) => {
      m.classList.remove("is-open");
      m.setAttribute("aria-hidden", "true");
    });
    if (!mobileDrawer?.classList.contains("is-open")) {
      document.body.style.overflow = "";
    }
  }

  $$("[data-open-modal]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const target = trigger.dataset.openModal;
      if (trigger.hasAttribute("data-close-modal")) {
        closeAllModals();
      }
      openModal(target);
    });
  });

  $$("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!btn.hasAttribute("data-open-modal")) {
        closeAllModals();
      }
    });
  });

  $$(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  $$("[data-segment-modal]").forEach((card) => {
    card.addEventListener("click", () => {
      const key = card.dataset.segmentModal;
      const detail = segmentDetails[key];
      if (!detail) return;

      $("#segmentModalTitle").textContent = detail.title;
      $("#segmentModalSub").textContent = detail.sub;
      $("#segmentModalBody").innerHTML = detail.bullets
        .map(
          (item) =>
            `<div style="padding: 12px 14px; border-radius: 10px; background: var(--ivory); border: 1px solid var(--border-light);">${item}</div>`
        )
        .join("");

      openModal("segmentModal");
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
      setDrawerOpen(false);
    }
  });

  /* Form Submissions */
  $("#loginForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = $("#loginEmail")?.value.trim();
    closeAllModals();
    showToast(`Secure magic sign-in link sent to ${email || "your email"}.`);
    e.target.reset();
  });

  $("#onboardForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#leadName")?.value.trim() || "Client";
    const mandate = $("#leadMandate")?.value || "Advisory";
    closeAllModals();
    showToast(`Thank you, ${name}. Your ${mandate} advisor will reach out within 2 business hours.`);
    e.target.reset();
  });

  $("#newsletterForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("#newsletterEmail");
    const val = input?.value.trim() || "";
    if (!val || !val.includes("@")) {
      showToast("Please enter a valid email address.");
      input?.focus();
      return;
    }
    showToast(`Subscribed ${val} to the Morphise Monthly Wealth Letter.`);
    input.value = "";
  });

  $$("[data-toast-msg]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showToast(el.dataset.toastMsg);
    });
  });
})();
