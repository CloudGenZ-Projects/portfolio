/* ==========================================================================
   AUTO MECHS (Theme 5) — Interactive Application Logic
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const CITY_DATA = {
    Toronto: { label: "Toronto, ON", phone: "+1 (416) 555-0194", tel: "tel:+14165550194" },
    Vancouver: { label: "Vancouver, BC", phone: "+1 (604) 555-0148", tel: "tel:+16045550148" },
    Calgary: { label: "Calgary, AB", phone: "+1 (403) 555-0172", tel: "tel:+14035550172" },
    Montreal: { label: "Montreal, QC", phone: "+1 (514) 555-0136", tel: "tel:+15145550136" },
    Ottawa: { label: "Ottawa, ON", phone: "+1 (613) 555-0181", tel: "tel:+16135550181" },
    Edmonton: { label: "Edmonton, AB", phone: "+1 (780) 555-0165", tel: "tel:+17805550165" },
  };

  /* ------------------------------------------------------------------------
     1. Scroll Progress, Sticky Header & Scroll Reveal Animations
     ------------------------------------------------------------------------ */
  const scrollProgress = document.getElementById("scrollProgress");
  const siteHeader = document.getElementById("siteHeader");

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    if (scrollProgress) scrollProgress.style.width = `${pct}%`;
    if (siteHeader) siteHeader.classList.toggle("is-scrolled", scrollTop > 18);
  };
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );
  document.querySelectorAll(".reveal-up").forEach((el) => revealObserver.observe(el));

  /* ------------------------------------------------------------------------
     2. Toast Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 3000);
  };

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer & Desktop Dropdowns
     ------------------------------------------------------------------------ */
  const mobileDrawer = document.getElementById("mobileDrawer");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");
  const mobileDrawerBackdrop = document.getElementById("mobileDrawerBackdrop");

  const setDrawerOpen = (open) => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    hamburgerBtn?.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  hamburgerBtn?.addEventListener("click", () => setDrawerOpen(true));
  closeDrawerBtn?.addEventListener("click", () => setDrawerOpen(false));
  mobileDrawerBackdrop?.addEventListener("click", () => setDrawerOpen(false));
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => setDrawerOpen(false));
  });

  document.querySelectorAll(".nav-dropdown__btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const parent = btn.closest(".nav-dropdown");
      const wasOpen = parent.classList.contains("is-open");
      document.querySelectorAll(".nav-dropdown").forEach((d) => d.classList.remove("is-open"));
      if (!wasOpen) parent.classList.add("is-open");
    });
  });
  document.addEventListener("click", () => {
    document.querySelectorAll(".nav-dropdown").forEach((d) => d.classList.remove("is-open"));
  });

  /* ------------------------------------------------------------------------
     4. Canadian City Selector Sync
     ------------------------------------------------------------------------ */
  const globalCitySelect = document.getElementById("globalCitySelect");
  const mobileCitySelect = document.getElementById("mobileCitySelect");
  const heroCityBadge = document.getElementById("heroCityBadge");
  const utilityPhone = document.getElementById("utilityPhone");
  const footerPhoneText = document.getElementById("footerPhoneText");
  const footerPhoneLink = document.getElementById("footerPhoneLink");
  const bookCitySelect = document.getElementById("bookCity");

  const applyCity = (cityKey) => {
    const info = CITY_DATA[cityKey] || CITY_DATA.Toronto;
    if (globalCitySelect) globalCitySelect.value = cityKey;
    if (mobileCitySelect) mobileCitySelect.value = cityKey;
    if (heroCityBadge) heroCityBadge.textContent = info.label.toUpperCase();
    document.querySelectorAll(".dynamic-city").forEach((el) => {
      el.textContent = cityKey;
    });
    if (utilityPhone) {
      utilityPhone.textContent = info.phone;
      utilityPhone.href = info.tel;
    }
    if (footerPhoneText) footerPhoneText.textContent = info.phone;
    if (footerPhoneLink) footerPhoneLink.href = info.tel;
    if (bookCitySelect) bookCitySelect.value = info.label;
  };

  globalCitySelect?.addEventListener("change", (e) => applyCity(e.target.value));
  mobileCitySelect?.addEventListener("change", (e) => applyCity(e.target.value));
  document.querySelectorAll("[data-pick-city]").forEach((el) => {
    el.addEventListener("click", () => {
      const city = el.getAttribute("data-pick-city");
      applyCity(city);
      showToast(`Active Canadian Hub switched to ${CITY_DATA[city].label}`);
    });
  });

  /* ------------------------------------------------------------------------
     5. Animated "We serve" & "Including" Dark Matrix Cycling
     ------------------------------------------------------------------------ */
  const cycleMatrix = (containerId, intervalMs) => {
    const list = document.getElementById(containerId);
    if (!list) return;
    const items = Array.from(list.querySelectorAll(".matrix-item"));
    let idx = 0;
    let paused = false;

    const timer = setInterval(() => {
      if (paused || items.length === 0) return;
      items.forEach((item) => item.classList.remove("is-active"));
      idx = (idx + 1) % items.length;
      items[idx].classList.add("is-active");
    }, intervalMs);

    list.addEventListener("mouseenter", () => (paused = true));
    list.addEventListener("mouseleave", () => (paused = false));
    items.forEach((item, i) => {
      item.addEventListener("click", () => {
        idx = i;
        items.forEach((el) => el.classList.remove("is-active"));
        item.classList.add("is-active");
        const city = item.getAttribute("data-city");
        if (city && CITY_DATA[city]) {
          applyCity(city);
          showToast(`Selected ${CITY_DATA[city].label} Workshop`);
        }
      });
    });
    return timer;
  };

  cycleMatrix("cityMatrixList", 2200);
  cycleMatrix("brandMatrixList", 2600);

  /* ------------------------------------------------------------------------
     6. AI Mechanic Interactive Session (Layout 2 Core Feature)
     ------------------------------------------------------------------------ */
  const SCRIPTS = {
    camry: {
      badge: "2020 CAMRY",
      messages: [
        { role: "user", text: "My 2020 Camry V6 has a check-engine light. The scanner says P0420. Do I need a new converter?" },
        { role: "ai", text: "P0420 means the engine computer measured catalyst efficiency below threshold on bank 1. Do you have the full scan report?" },
        { role: "user", text: "It's a Canadian-spec 3.5L 2GR-FKS. The full code is P042000." },
        {
          role: "ai",
          text: "Toyota documented exhaust leaks as a common cause on this engine before condemning the cat. Check manifold welds and gaskets first.",
          tsb: {
            code: "TOYOTA TECH TIP · T-TT-0686-22",
            desc: "Exhaust leaks and O2 sensor readings on 2018–2022 V6 Camrys.",
          },
        },
        { role: "user", text: "What should I ask Auto Mechs when I book?" },
        { role: "ai", text: "Ask for a smoke leak test & live O2 sensor waveform check (~$85 CAD) before replacing any catalytic assembly." },
      ],
    },
    f150: {
      badge: "2012 F-150",
      messages: [
        { role: "user", text: "My 2012 F-150 EcoBoost stumbled after a rainy Ontario highway drive. Scanner shows P0305." },
        { role: "ai", text: "P0305 is a Cylinder 5 misfire. On 3.5L EcoBoost trucks in humid weather, intercooler condensation can pull moisture into intake." },
        {
          role: "ai",
          text: "Ford issued a TSB covering CAC (charge air cooler) condensation & updated spark plug gap.",
          tsb: {
            code: "FORD TSB · 13-08-01",
            desc: "Check CAC drain, inspect coil boot #5 for carbon tracking, and gap plugs to 0.030 in.",
          },
        },
      ],
    },
    wrx: {
      badge: "2016 WRX",
      messages: [
        { role: "user", text: "Does a Stage 1 OTS map match my daily winter driver in Calgary?" },
        { role: "ai", text: "Which map are you considering, what intake is installed, and what octane fuel (91/93) do you run?" },
        { role: "user", text: "COBB Stage 1 v400. Previous owner changed the intake, not sure which brand." },
        { role: "ai", text: "Important: An aftermarket intake requires a specific MAF-scaled tune—never run a stock-intake Stage 1 map with an unknown intake in sub-zero air." },
      ],
    },
  };

  let currentMode = "diy";
  let currentVehicle = "camry";
  let chatTimeouts = [];

  const phoneChatStream = document.getElementById("phoneChatStream");
  const phoneVehicleBadge = document.getElementById("phoneVehicleBadge");
  const sessionModeBadge = document.getElementById("sessionModeBadge");
  const modeCaption = document.getElementById("modeCaption");

  const clearChatTimers = () => {
    chatTimeouts.forEach((t) => clearTimeout(t));
    chatTimeouts = [];
  };

  const appendBubble = (msg, shouldScroll = true) => {
    if (!phoneChatStream) return;
    const div = document.createElement("div");
    div.className = `chat-bubble ${msg.role === "user" ? "chat-bubble--user" : "chat-bubble--ai"}`;
    div.textContent = msg.text;
    if (msg.tsb) {
      const tsb = document.createElement("div");
      tsb.className = "tsb-mini-card";
      tsb.innerHTML = `<strong>${msg.tsb.code}</strong><span>${msg.tsb.desc}</span>`;
      div.appendChild(tsb);
    }
    phoneChatStream.appendChild(div);
    if (shouldScroll) {
      phoneChatStream.scrollTop = phoneChatStream.scrollHeight;
    }
  };

  const playVehicleScript = (key, instant = false, scrollToTop = false) => {
    clearChatTimers();
    currentVehicle = key;
    const script = SCRIPTS[key] || SCRIPTS.camry;
    if (phoneVehicleBadge) phoneVehicleBadge.textContent = script.badge;
    if (phoneChatStream) phoneChatStream.innerHTML = "";

    script.messages.forEach((msg, idx) => {
      if (instant) {
        appendBubble(msg, !scrollToTop);
      } else {
        const t = setTimeout(() => appendBubble(msg, true), idx * 650);
        chatTimeouts.push(t);
      }
    });
    if (instant && scrollToTop && phoneChatStream) {
      phoneChatStream.scrollTop = 0;
    }
  };

  document.querySelectorAll(".vehicle-pick-card").forEach((card) => {
    card.addEventListener("click", () => {
      document.querySelectorAll(".vehicle-pick-card").forEach((c) => c.classList.remove("is-active"));
      card.classList.add("is-active");
      playVehicleScript(card.getAttribute("data-vehicle"), false);
    });
  });

  document.getElementById("skipToEndBtn")?.addEventListener("click", () => {
    playVehicleScript(currentVehicle, true);
  });

  document.getElementById("focusCustomInputBtn")?.addEventListener("click", () => {
    document.getElementById("customDiagInput")?.focus();
  });

  document.querySelectorAll(".mode-toggle__btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".mode-toggle__btn").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      currentMode = btn.getAttribute("data-mode");
      if (sessionModeBadge) {
        sessionModeBadge.textContent = currentMode === "diy" ? "DIY MODE" : "SHOP BAY MODE";
      }
      if (modeCaption) {
        modeCaption.innerHTML =
          currentMode === "diy"
            ? "Follow a <strong>check-engine code</strong> through a sample conversation."
            : "Preview <strong>Red Seal technician bay telemetry</strong> &amp; TSB lookup.";
      }
    });
  });

  document.getElementById("customDiagForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("customDiagInput");
    const q = input?.value.trim();
    if (!q) return;
    clearChatTimers();
    if (phoneVehicleBadge) phoneVehicleBadge.textContent = "CUSTOM SCAN";
    appendBubble({ role: "user", text: q });
    input.value = "";
    setTimeout(() => {
      appendBubble({
        role: "ai",
        text: `Auto Mechs AI (${currentMode === "shop" ? "Shop Spec" : "DIY"}): Based on "${q}", we recommend a 15-minute OBD-II freeze-frame & road-test inspection at your nearest Canadian hub. Estimated diagnostic fee: $69 CAD (waived with repair).`,
      });
    }, 450);
  });

  playVehicleScript("camry", true, true);

  /* ------------------------------------------------------------------------
     7. Bento Toolkit Interactions (Garage, Diagnostics Tree, Vision)
     ------------------------------------------------------------------------ */
  const healthRingFill = document.getElementById("healthRingFill");
  const healthScoreNum = document.getElementById("healthScoreNum");
  const healthScoreGrade = document.getElementById("healthScoreGrade");
  const healthCarLabel = document.getElementById("healthCarLabel");

  document.querySelectorAll(".garage-item").forEach((item) => {
    item.addEventListener("click", () => {
      document.querySelectorAll(".garage-item").forEach((g) => {
        g.classList.remove("is-active");
        g.querySelector(".active-badge").textContent = "SELECT";
      });
      item.classList.add("is-active");
      item.querySelector(".active-badge").textContent = "ACTIVE";

      const score = Number(item.dataset.health);
      const brakes = Number(item.dataset.brakes);
      const tires = Number(item.dataset.tires);
      const fluids = Number(item.dataset.fluids);
      const car = item.dataset.car;

      if (healthScoreNum) healthScoreNum.textContent = String(score);
      if (healthScoreGrade) healthScoreGrade.textContent = score >= 80 ? "GREAT" : score >= 70 ? "GOOD" : "SERVICE";
      if (healthCarLabel) healthCarLabel.textContent = `SCORE · ${car.toUpperCase()}`;
      if (healthRingFill) {
        const circumference = 251.2;
        healthRingFill.style.strokeDashoffset = String(circumference - (score / 100) * circumference);
      }
      document.getElementById("hbarBrakesVal").textContent = `${brakes}%`;
      document.getElementById("hbarBrakesFill").style.width = `${brakes}%`;
      document.getElementById("hbarTiresVal").textContent = `${tires}%`;
      document.getElementById("hbarTiresFill").style.width = `${tires}%`;
      document.getElementById("hbarFluidsVal").textContent = `${fluids}%`;
      document.getElementById("hbarFluidsFill").style.width = `${fluids}%`;
    });
  });

  document.querySelectorAll(".diag-opt").forEach((opt) => {
    opt.addEventListener("click", () => {
      document.querySelectorAll(".diag-opt").forEach((o) => o.classList.remove("is-selected"));
      opt.classList.add("is-selected");
      const note = document.getElementById("diagResultNote");
      if (note) note.textContent = opt.getAttribute("data-diag-result");
    });
  });

  document.getElementById("visionScanBtn")?.addEventListener("click", () => {
    const txt = document.getElementById("visionScanText");
    if (!txt) return;
    txt.textContent = "ANALYZING ROTOR & PAD THICKNESS...";
    setTimeout(() => {
      txt.textContent = "ESTIMATE: 3.5MM FRONT PADS · $289 CAD";
      showToast("Auto Mechs Vision: Brake estimate ready!");
    }, 900);
  });

  document.getElementById("torqueSpecBtn")?.addEventListener("click", () => {
    showToast("Torque Spec: 103 Nm (76 ft-lb) lug nuts · 34 Nm caliper slide pins");
  });

  /* ------------------------------------------------------------------------
     8. Filters: Services, Shop & Gallery
     ------------------------------------------------------------------------ */
  const setupFilter = (btnAttr, itemSelector, itemAttr) => {
    const buttons = document.querySelectorAll(`[${btnAttr}]`);
    const items = document.querySelectorAll(itemSelector);
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        buttons.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");
        const val = btn.getAttribute(btnAttr);
        items.forEach((item) => {
          const match = val === "all" || item.getAttribute(itemAttr) === val;
          item.style.display = match ? "" : "none";
        });
      });
    });
  };

  setupFilter("data-service-filter", "#servicesGrid .service-card", "data-cat");
  setupFilter("data-shop-filter", "#shopGrid .shop-card", "data-shop-cat");
  setupFilter("data-gallery-filter", "#galleryGrid .gallery-item", "data-gal-cat");

  /* ------------------------------------------------------------------------
     9. Auto Mechs Shop Cart Drawer
     ------------------------------------------------------------------------ */
  let cart = [
    { id: "pkg-annual", name: "Annual Full Synthetic + Inspection", price: 169, qty: 1 },
    { id: "part-obd", name: "Auto Mechs OBD-II Dongle", price: 79, qty: 1 },
  ];

  const cartDrawer = document.getElementById("cartDrawer");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartCount = document.getElementById("cartCount");
  const cartSubtotal = document.getElementById("cartSubtotal");
  const cartTax = document.getElementById("cartTax");
  const cartTotal = document.getElementById("cartTotal");

  const renderCart = () => {
    if (!cartItemsContainer) return;
    const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
    if (cartCount) cartCount.textContent = String(totalQty);

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `<p style="color:#526056;text-align:center;margin-top:2rem;">Your Auto Mechs cart is empty.</p>`;
    } else {
      cartItemsContainer.innerHTML = cart
        .map(
          (item) => `
          <div class="cart-item">
            <div>
              <strong style="font-size:0.88rem;display:block;">${item.name}</strong>
              <small style="color:#526056;">$${item.price.toFixed(2)} CAD</small>
            </div>
            <div class="cart-item__qty">
              <button type="button" data-cart-dec="${item.id}" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button type="button" data-cart-inc="${item.id}" aria-label="Increase quantity">+</button>
            </div>
          </div>`
        )
        .join("");
    }

    const sub = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const tax = sub * 0.13;
    const tot = sub + tax;
    if (cartSubtotal) cartSubtotal.textContent = `$${sub.toFixed(2)} CAD`;
    if (cartTax) cartTax.textContent = `$${tax.toFixed(2)} CAD`;
    if (cartTotal) cartTotal.textContent = `$${tot.toFixed(2)} CAD`;
  };

  const setCartOpen = (open) => {
    cartDrawer?.classList.toggle("is-open", open);
    cartDrawer?.setAttribute("aria-hidden", String(!open));
  };

  document.getElementById("openCartBtn")?.addEventListener("click", () => setCartOpen(true));
  document.getElementById("closeCartBtn")?.addEventListener("click", () => setCartOpen(false));
  document.getElementById("cartBackdrop")?.addEventListener("click", () => setCartOpen(false));

  document.querySelectorAll(".add-to-cart-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price);
      const existing = cart.find((i) => i.id === id);
      if (existing) existing.qty += 1;
      else cart.push({ id, name, price, qty: 1 });
      renderCart();
      showToast(`Added "${name}" to cart`);
    });
  });

  cartItemsContainer?.addEventListener("click", (e) => {
    const incId = e.target.getAttribute("data-cart-inc");
    const decId = e.target.getAttribute("data-cart-dec");
    if (incId) {
      const item = cart.find((i) => i.id === incId);
      if (item) item.qty += 1;
      renderCart();
    } else if (decId) {
      const item = cart.find((i) => i.id === decId);
      if (item) {
        item.qty -= 1;
        if (item.qty <= 0) cart = cart.filter((i) => i.id !== decId);
      }
      renderCart();
    }
  });

  document.getElementById("checkoutCartBtn")?.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Add a part or service bundle first.");
      return;
    }
    setCartOpen(false);
    openBookingModal(`Shop Order (${cart.length} items · ${cartTotal.textContent})`);
  });

  renderCart();

  /* ------------------------------------------------------------------------
     10. Booking, Sign-In, Lightbox & Areas Accordion
     ------------------------------------------------------------------------ */
  const bookingModal = document.getElementById("bookingModal");
  const bookingForm = document.getElementById("bookingForm");
  const bookingSuccess = document.getElementById("bookingSuccess");
  const bookingSuccessText = document.getElementById("bookingSuccessText");
  const bookServiceInput = document.getElementById("bookService");
  const signInModal = document.getElementById("signInModal");

  const openBookingModal = (serviceName) => {
    if (bookingForm) bookingForm.hidden = false;
    if (bookingSuccess) bookingSuccess.hidden = true;
    if (bookServiceInput && serviceName) bookServiceInput.value = serviceName;
    const dateInput = document.getElementById("bookDate");
    if (dateInput && !dateInput.value) {
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
      dateInput.value = tomorrow;
    }
    bookingModal?.classList.add("is-open");
    bookingModal?.setAttribute("aria-hidden", "false");
  };

  document.querySelectorAll("[data-open-booking]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setDrawerOpen(false);
      openBookingModal(btn.getAttribute("data-open-booking"));
    });
  });

  document.getElementById("openSignInBtn")?.addEventListener("click", () => {
    signInModal?.classList.add("is-open");
  });
  document.getElementById("mobileSignInBtn")?.addEventListener("click", () => {
    setDrawerOpen(false);
    signInModal?.classList.add("is-open");
  });

  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", () => {
      bookingModal?.classList.remove("is-open");
      signInModal?.classList.remove("is-open");
    });
  });

  bookingForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const city = document.getElementById("bookCity").value;
    const vehicle = document.getElementById("bookVehicle").value;
    const service = document.getElementById("bookService").value;
    bookingForm.hidden = true;
    bookingSuccess.hidden = false;
    bookingSuccessText.textContent = `Your ${service} for ${vehicle} in ${city} is scheduled. A Red Seal coordinator will confirm pick-up within 15 minutes.`;
    showToast("Booking confirmed!");
  });

  document.getElementById("signInForm")?.addEventListener("submit", (e) => {
    e.preventDefault();
    signInModal?.classList.remove("is-open");
    showToast("Signed in to Auto Mechs Garage!");
  });

  // Floating AI Chat button scrolls to AI Diagnostics
  document.getElementById("fabAiChat")?.addEventListener("click", () => {
    document.getElementById("ai-diagnostics")?.scrollIntoView({ behavior: "smooth" });
  });

  // Footer Canadian Areas Accordion
  const areasToggleBtn = document.getElementById("areasToggleBtn");
  const areasPanel = document.getElementById("areasPanel");
  const areasPlusIcon = document.getElementById("areasPlusIcon");
  areasToggleBtn?.addEventListener("click", () => {
    const isHidden = areasPanel.hidden;
    areasPanel.hidden = !isHidden;
    areasToggleBtn.setAttribute("aria-expanded", String(isHidden));
    if (areasPlusIcon) areasPlusIcon.textContent = isHidden ? "−" : "+";
  });

  // Gallery Lightbox
  const lightbox = document.getElementById("galleryLightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      const cap = item.querySelector("strong")?.textContent || "";
      if (lightboxImg && img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
      }
      if (lightboxCaption) lightboxCaption.textContent = cap;
      lightbox?.classList.add("is-open");
    });
  });

  const closeLightbox = () => lightbox?.classList.remove("is-open");
  document.getElementById("closeLightboxBtn")?.addEventListener("click", closeLightbox);
  document.getElementById("lightboxBackdrop")?.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      bookingModal?.classList.remove("is-open");
      signInModal?.classList.remove("is-open");
      setDrawerOpen(false);
      setCartOpen(false);
    }
  });
});
