/* =========================================================
   rokcynotary™ — Editorial Elegance Interactive Script
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------------
     1. Word-by-Word Text Reveal Preparation (Anim 9)
     --------------------------------------------------------- */
  const wordRevealHeadings = document.querySelectorAll('[data-anim="word-reveal"]');
  wordRevealHeadings.forEach((heading) => {
    let wordIndex = 0;
    const processNode = (node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        const parts = node.textContent.split(/(\s+)/);
        const frag = document.createDocumentFragment();
        parts.forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            const outer = document.createElement("span");
            outer.className = "word-token";
            const inner = document.createElement("span");
            inner.className = "word-inner";
            inner.textContent = part;
            inner.style.transitionDelay = `${wordIndex * 65}ms`;
            wordIndex += 1;
            outer.appendChild(inner);
            frag.appendChild(outer);
          }
        });
        node.replaceWith(frag);
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        Array.from(node.childNodes).forEach(processNode);
      }
    };
    Array.from(heading.childNodes).forEach(processNode);
  });

  /* ---------------------------------------------------------
     2. Staggered Reveal Delay Assignment (Anim 4)
     --------------------------------------------------------- */
  document.querySelectorAll("[data-anim-stagger]").forEach((group) => {
    const items = group.querySelectorAll(".stagger-item");
    items.forEach((item, idx) => {
      item.style.setProperty("--stagger-delay", `${idx * 85}ms`);
    });
  });

  /* ---------------------------------------------------------
     3. IntersectionObserver for Scroll Animations (1–6, 8–10)
     --------------------------------------------------------- */
  const animTargets = document.querySelectorAll("[data-anim], .stagger-item");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    animTargets.forEach((el) => el.classList.add("is-revealed"));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
    );
    animTargets.forEach((el) => observer.observe(el));
  }

  /* ---------------------------------------------------------
     4. Parallax Scroll Effect (Anim 11 - Desktop Only)
     --------------------------------------------------------- */
  const parallaxEls = document.querySelectorAll(".parallax-el");
  const isDesktop = () => window.matchMedia("(min-width: 768px)").matches;
  let ticking = false;

  const updateParallax = () => {
    ticking = false;
    if (prefersReducedMotion || !isDesktop()) return;
    const scrollY = window.scrollY;
    parallaxEls.forEach((el) => {
      const speed = parseFloat(el.dataset.parallax || "0.1");
      const offset = Math.max(-36, Math.min(36, scrollY * speed * 0.35));
      el.style.transform = `translate3d(0, ${offset}px, 0)`;
    });
  };

  window.addEventListener(
    "scroll",
    () => {
      if (!ticking && !prefersReducedMotion && isDesktop()) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    },
    { passive: true }
  );

  /* ---------------------------------------------------------
     5. Responsive Navigation (Desktop Dropdowns & Mobile Drawer)
     --------------------------------------------------------- */
  const dropdowns = document.querySelectorAll(".nav-dropdown");
  dropdowns.forEach((dd) => {
    const trigger = dd.querySelector(".dropdown-trigger");
    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !dd.classList.contains("open");
      dropdowns.forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".dropdown-trigger")?.setAttribute("aria-expanded", "false");
      });
      if (willOpen) {
        dd.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  document.addEventListener("click", () => {
    dropdowns.forEach((dd) => {
      dd.classList.remove("open");
      dd.querySelector(".dropdown-trigger")?.setAttribute("aria-expanded", "false");
    });
  });

  const hamburgerBtn = document.getElementById("hamburger-btn");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileBackdrop = document.getElementById("mobile-backdrop");
  const drawerCloseBtn = document.getElementById("drawer-close-btn");

  const setDrawerOpen = (open) => {
    mobileDrawer.classList.toggle("open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    hamburgerBtn.setAttribute("aria-expanded", String(open));
    mobileBackdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) drawerCloseBtn.focus();
  };

  hamburgerBtn?.addEventListener("click", () => setDrawerOpen(true));
  drawerCloseBtn?.addEventListener("click", () => setDrawerOpen(false));
  mobileBackdrop?.addEventListener("click", () => setDrawerOpen(false));
  mobileDrawer?.querySelectorAll(".mobile-link, [data-open-modal]").forEach((el) => {
    el.addEventListener("click", () => setDrawerOpen(false));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileDrawer?.classList.contains("open")) {
      setDrawerOpen(false);
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 1024 && mobileDrawer?.classList.contains("open")) {
      setDrawerOpen(false);
    }
  });

  /* ---------------------------------------------------------
     6. Tabbed Showcases & Image Crossfade (Anim 14)
     --------------------------------------------------------- */
  const serviceCopy = {
    canada: {
      icon: "🍁",
      title: "Notarisation in Canada",
      desc: "Legally valid online notarisation carried out by provincially appointed Notaries Public and Commissioners of Oaths under the Canada Evidence Act and Provincial Notaries Acts.",
      points: [
        "Live 10-minute video verification with a licensed Canadian notary",
        "Tamper-evident digital notarial seal & audit trail",
        "Instant PDF delivery across all 10 Provinces & 3 Territories"
      ]
    },
    stamp: {
      icon: "📜",
      title: "Certified True Copies",
      desc: "Obtain official Certified True Copies of passports, academic transcripts, IRCC immigration records, and corporate filings in minutes.",
      points: [
        "Accepted by Canadian federal, provincial, and municipal bodies",
        "Hague Apostille-ready formatting for international use",
        "Verifiable Unique Identification Number (UIN) & QR"
      ]
    },
    draft: {
      icon: "🖋️",
      title: "Generate Documents",
      desc: "Draft court-ready affidavits, statutory declarations, powers of attorney, and rental agreements guided by structured Canadian legal templates.",
      points: [
        "Lawyer-reviewed clauses tailored to your Canadian province",
        "Instant live preview before payment or notarisation",
        "Zero formatting errors or missing witness blocks"
      ]
    }
  };

  const switchTabs = (group, target) => {
    document.querySelectorAll(`[data-tab-group="${group}"]`).forEach((btn) => {
      const active = btn.dataset.tabTarget === target;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });

    const stageId = group === "service" ? "service-crossfade" : "workspace-crossfade";
    const stage = document.getElementById(stageId);
    stage?.querySelectorAll(".crossfade-slide").forEach((slide) => {
      slide.classList.toggle("active", slide.dataset.slide === target);
    });

    if (group === "service" && serviceCopy[target]) {
      const data = serviceCopy[target];
      document.getElementById("service-icon").textContent = data.icon;
      document.getElementById("service-title").textContent = data.title;
      document.getElementById("service-desc").textContent = data.desc;
      const list = document.getElementById("service-points");
      list.innerHTML = data.points.map((pt) => `<li>${pt}</li>`).join("");
    }
  };

  document.querySelectorAll("[data-tab-group]").forEach((btn) => {
    btn.addEventListener("click", () => switchTabs(btn.dataset.tabGroup, btn.dataset.tabTarget));
  });

  /* ---------------------------------------------------------
     7. Fullscreen Image Expansion Lightbox (Anim 15)
     --------------------------------------------------------- */
  const galleryTriggers = Array.from(document.querySelectorAll("[data-lightbox-index]"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");
  let currentLightboxIdx = 0;

  const galleryItems = galleryTriggers.map((btn) => {
    const img = btn.querySelector("img");
    const card = btn.closest(".gallery-card");
    const title = card?.querySelector("h3")?.textContent || img?.alt || "";
    return { src: img?.src || "", alt: img?.alt || "", caption: title };
  });

  const showLightboxAt = (idx) => {
    currentLightboxIdx = (idx + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentLightboxIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
    lightboxCaption.textContent = item.caption;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  };

  galleryTriggers.forEach((btn) => {
    btn.addEventListener("click", () => showLightboxAt(Number(btn.dataset.lightboxIndex)));
  });
  lightboxClose?.addEventListener("click", closeLightbox);
  lightboxPrev?.addEventListener("click", () => showLightboxAt(currentLightboxIdx - 1));
  lightboxNext?.addEventListener("click", () => showLightboxAt(currentLightboxIdx + 1));
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* ---------------------------------------------------------
     8. FAQ Accordion
     --------------------------------------------------------- */
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".faq-item").forEach((other) => {
        other.classList.remove("open");
        other.querySelector(".faq-question")?.setAttribute("aria-expanded", "false");
      });
      if (!isOpen) {
        item.classList.add("open");
        btn.setAttribute("aria-expanded", "true");
      }
    });
  });

  /* ---------------------------------------------------------
     9. Modals & Interactive Forms
     --------------------------------------------------------- */
  const modalBackdrop = document.getElementById("modal-backdrop");
  const allModals = document.querySelectorAll(".modal-dialog");

  const openModal = (modalId, triggerEl) => {
    setDrawerOpen(false);
    allModals.forEach((m) => (m.hidden = m.id !== modalId));
    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";

    if (modalId === "auth-modal" && triggerEl?.dataset.authTab) {
      const isRegister = triggerEl.dataset.authTab === "register";
      document.getElementById("auth-modal-title").innerHTML = isRegister
        ? "Create rokcynotary<sup>™</sup> Account"
        : "Sign In to rokcynotary<sup>™</sup>";
      document.getElementById("auth-submit-btn").textContent = isRegister ? "Register Account" : "Sign In";
    }
    if (modalId === "request-modal" && triggerEl?.dataset.mode) {
      const isGen = triggerEl.dataset.mode === "generate";
      document.getElementById("request-modal-title").textContent = isGen
        ? "Generate Legal Document"
        : "Start Your Notarisation";
    }
  };

  const closeAllModals = () => {
    modalBackdrop.hidden = true;
    allModals.forEach((m) => (m.hidden = true));
    document.body.style.overflow = "";
  };

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.openModal, btn));
  });
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });
  modalBackdrop?.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeAllModals();
  });

  // Popular document cards prefill request modal
  document.querySelectorAll(".doc-card[data-doc]").forEach((card) => {
    card.addEventListener("click", () => {
      const select = document.getElementById("modal-doc-select");
      if (select) select.value = card.dataset.doc;
      openModal("request-modal");
    });
  });

  // Keyboard Escape & Lightbox Arrows
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!lightbox.hidden) closeLightbox();
      if (!modalBackdrop.hidden) closeAllModals();
      if (mobileDrawer.classList.contains("open")) setDrawerOpen(false);
    } else if (!lightbox.hidden) {
      if (e.key === "ArrowLeft") showLightboxAt(currentLightboxIdx - 1);
      if (e.key === "ArrowRight") showLightboxAt(currentLightboxIdx + 1);
    }
  });

  // Form Submissions
  const bindFormFeedback = (formId, feedbackId, messageFn) => {
    const form = document.getElementById(formId);
    const feedback = document.getElementById(feedbackId);
    form?.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      feedback.textContent = messageFn(form);
      form.reset();
    });
  };

  bindFormFeedback("contact-form", "contact-feedback", () =>
    "Request received. A licensed Canadian notary coordinator will email your draft link within 15 minutes."
  );
  bindFormFeedback("modal-request-form", "modal-feedback", () =>
    "Workspace link generated! Check your inbox to upload your PDF or start live video KYC."
  );
  bindFormFeedback("auth-form", "auth-feedback", () =>
    "Verification code sent. Redirecting to your rokcynotary™ dashboard..."
  );
});
