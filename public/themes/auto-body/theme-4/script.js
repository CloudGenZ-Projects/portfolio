/* ==========================================================================
   Auto Mechs Canada — Interactive Behavior, Animations & Shop Cart
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // --------------------------------------------------------------------------
  // 1. Scroll Progress & Sticky Header Shadow
  // --------------------------------------------------------------------------
  const scrollProgress = document.getElementById("scrollProgress");
  const siteHeader = document.getElementById("siteHeader");

  function onScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress.toFixed(2)}%`;
    }
    if (siteHeader) {
      siteHeader.classList.toggle("scrolled", scrollTop > 12);
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // --------------------------------------------------------------------------
  // 2. Mobile / Tablet Navigation Drawer
  // --------------------------------------------------------------------------
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileDrawerBackdrop = document.getElementById("mobileDrawerBackdrop");
  const closeDrawerBtn = document.getElementById("closeDrawerBtn");

  function openMobileDrawer() {
    if (!mobileDrawer || !mobileDrawerBackdrop) return;
    mobileDrawer.hidden = false;
    mobileDrawerBackdrop.hidden = false;
    hamburgerBtn?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMobileDrawer() {
    if (!mobileDrawer || !mobileDrawerBackdrop) return;
    mobileDrawer.hidden = true;
    mobileDrawerBackdrop.hidden = true;
    hamburgerBtn?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  hamburgerBtn?.addEventListener("click", openMobileDrawer);
  closeDrawerBtn?.addEventListener("click", closeMobileDrawer);
  mobileDrawerBackdrop?.addEventListener("click", closeMobileDrawer);
  mobileDrawer?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMobileDrawer);
  });

  // --------------------------------------------------------------------------
  // 3. Expandable Search Bar & Quick Jump
  // --------------------------------------------------------------------------
  const searchToggleBtn = document.getElementById("searchToggleBtn");
  const searchBarPanel = document.getElementById("searchBarPanel");
  const siteSearchInput = document.getElementById("siteSearchInput");

  searchToggleBtn?.addEventListener("click", () => {
    if (!searchBarPanel) return;
    const isHidden = searchBarPanel.hidden;
    searchBarPanel.hidden = !isHidden;
    searchToggleBtn.setAttribute("aria-expanded", String(isHidden));
    if (isHidden) {
      siteSearchInput?.focus();
    }
  });

  document.querySelectorAll(".search-tag").forEach((tag) => {
    tag.addEventListener("click", () => {
      const targetSelector = tag.getAttribute("data-jump");
      const target = targetSelector ? document.querySelector(targetSelector) : null;
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        if (searchBarPanel) searchBarPanel.hidden = true;
      }
    });
  });

  siteSearchInput?.addEventListener("keydown", (e) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const q = siteSearchInput.value.trim().toLowerCase();
    if (!q) return;

    const sectionMap = [
      { keys: ["glass", "windshield", "chip"], target: "#auto-glass" },
      { keys: ["adas", "calibration", "diagnostic", "scan"], target: "#diagnostics" },
      { keys: ["estimate", "quote", "appraisal", "book"], target: "#estimating" },
      { keys: ["mechanic", "engine", "brake", "oil", "repair"], target: "#mechanical-repair" },
      { keys: ["shop", "part", "package", "price", "winter", "rust"], target: "#parts-shop" },
      { keys: ["toronto", "vancouver", "montreal", "calgary", "ottawa", "edmonton", "winnipeg", "halifax", "canada", "city"], target: "#locations" },
      { keys: ["oem", "fleet", "dent", "pdr"], target: "#oem-networks" },
    ];

    const match = sectionMap.find((entry) => entry.keys.some((k) => q.includes(k)));
    const dest = document.querySelector(match ? match.target : "#parts-shop");
    if (dest) {
      dest.scrollIntoView({ behavior: "smooth" });
      if (searchBarPanel) searchBarPanel.hidden = true;
    }
  });

  // --------------------------------------------------------------------------
  // 4. Animated 3D Particle Wave Canvas (Banner Section)
  // --------------------------------------------------------------------------
  const waveCanvas = document.getElementById("waveCanvas");
  if (waveCanvas && !prefersReducedMotion) {
    const ctx = waveCanvas.getContext("2d");
    let width = 0;
    let height = 0;
    let tick = 0;

    function resizeCanvas() {
      const rect = waveCanvas.parentElement.getBoundingClientRect();
      width = waveCanvas.width = rect.width;
      height = waveCanvas.height = rect.height;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    function drawWave() {
      ctx.clearRect(0, 0, width, height);
      const cols = Math.max(28, Math.floor(width / 26));
      const rows = 14;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = (c / (cols - 1)) * width;
          const waveY =
            Math.sin(c * 0.22 + tick + r * 0.35) * 24 +
            Math.cos(c * 0.12 - tick * 0.7 + r * 0.2) * 14;
          const y = height * 0.22 + (r / rows) * (height * 0.68) + waveY;

          const alpha = 0.18 + (r / rows) * 0.45;
          const radius = 1.3 + (Math.sin(c * 0.2 + tick) + 1) * 0.7;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = r % 4 === 0 ? `rgba(0, 229, 163, ${alpha * 0.75})` : `rgba(168, 85, 247, ${alpha})`;
          ctx.fill();
        }
      }

      tick += 0.024;
      requestAnimationFrame(drawWave);
    }

    requestAnimationFrame(drawWave);
  }

  // --------------------------------------------------------------------------
  // 5. Scroll Reveal & Count-Up Stats Observer
  // --------------------------------------------------------------------------
  const revealItems = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right, .reveal-fade");
  const statNumbers = document.querySelectorAll(".stat-number");

  function animateCounter(el) {
    if (el.dataset.counted === "true") return;
    el.dataset.counted = "true";
    const target = Number(el.dataset.target || 0);
    const duration = 1200;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = current.toLocaleString("en-CA");
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString("en-CA");
      }
    }

    requestAnimationFrame(step);
  }

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealItems.forEach((el) => observer.observe(el));

    const statsObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    statNumbers.forEach((el) => statsObserver.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("is-visible"));
    statNumbers.forEach((el) => {
      el.textContent = Number(el.dataset.target || 0).toLocaleString("en-CA");
    });
  }

  // --------------------------------------------------------------------------
  // 6. Interactive Parts & Service Shop + Slide-Over Cart Drawer
  // --------------------------------------------------------------------------
  const filterPills = document.querySelectorAll(".filter-pill");
  const shopCards = document.querySelectorAll(".shop-card");

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const cat = pill.dataset.category;
      filterPills.forEach((p) => {
        p.classList.remove("active");
        p.setAttribute("aria-selected", "false");
      });
      pill.classList.add("active");
      pill.setAttribute("aria-selected", "true");

      shopCards.forEach((card) => {
        const show = cat === "all" || card.dataset.category === cat;
        card.hidden = !show;
      });
    });
  });

  const STORAGE_KEY = "automechs_ca_cart_v1";
  let cart = [];
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) cart = JSON.parse(saved);
  } catch (_) {
    cart = [];
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (_) {
      // Ignore storage errors in restricted iframes
    }
  }

  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const openCartBtn = document.getElementById("openCartBtn");
  const mobileCartBtn = document.getElementById("mobileCartBtn");
  const shopOpenCartBtn = document.getElementById("shopOpenCartBtn");
  const closeCartBtn = document.getElementById("closeCartBtn");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const cartTaxEl = document.getElementById("cartTax");
  const cartTaxLabelEl = document.getElementById("cartTaxLabel");
  const cartProvinceTaxEl = document.getElementById("cartProvinceTax");
  const cartGrandTotalEl = document.getElementById("cartGrandTotal");
  const cartProceedBtn = document.getElementById("cartProceedBtn");

  const headerCartCount = document.getElementById("headerCartCount");
  const mobileCartCount = document.getElementById("mobileCartCount");
  const shopCartBadge = document.getElementById("shopCartBadge");

  const formCartSummary = document.getElementById("formCartSummary");
  const formCartCount = document.getElementById("formCartCount");
  const formCartList = document.getElementById("formCartList");
  const formCartTotal = document.getElementById("formCartTotal");

  const toastBanner = document.getElementById("toastBanner");
  const toastMessage = document.getElementById("toastMessage");
  const toastViewCartBtn = document.getElementById("toastViewCartBtn");
  let toastTimer = null;

  function showToast(msg) {
    if (!toastBanner || !toastMessage) return;
    toastMessage.textContent = msg;
    toastBanner.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastBanner.classList.remove("show");
    }, 3200);
  }

  toastViewCartBtn?.addEventListener("click", () => {
    toastBanner?.classList.remove("show");
    openCart();
  });

  function openCart() {
    if (!cartDrawer || !cartBackdrop) return;
    closeMobileDrawer();
    cartDrawer.hidden = false;
    cartBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeCart() {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.hidden = true;
    cartBackdrop.hidden = true;
    document.body.style.overflow = "";
  }

  openCartBtn?.addEventListener("click", openCart);
  mobileCartBtn?.addEventListener("click", openCart);
  shopOpenCartBtn?.addEventListener("click", openCart);
  closeCartBtn?.addEventListener("click", closeCart);
  cartBackdrop?.addEventListener("click", closeCart);

  function getTaxInfo() {
    if (!cartProvinceTaxEl) return { rate: 0.13, label: "Est. HST (13% ON)" };
    const selectedOpt = cartProvinceTaxEl.options[cartProvinceTaxEl.selectedIndex];
    const rate = parseFloat(cartProvinceTaxEl.value || "0.13");
    const label = selectedOpt?.dataset.label || "HST (13%)";
    return { rate, label: `Est. ${label}` };
  }

  cartProvinceTaxEl?.addEventListener("change", renderCart);

  clearCartBtn?.addEventListener("click", () => {
    cart = [];
    saveCart();
    renderCart();
  });

  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const { rate, label } = getTaxInfo();
    const tax = subtotal * rate;
    const grandTotal = subtotal + tax;

    [headerCartCount, mobileCartCount, shopCartBadge].forEach((badge) => {
      if (badge) badge.textContent = String(totalQty);
    });

    if (cartSubtotalEl) cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;
    if (cartTaxLabelEl) cartTaxLabelEl.textContent = label;
    if (cartTaxEl) cartTaxEl.textContent = `$${tax.toFixed(2)}`;
    if (cartGrandTotalEl) cartGrandTotalEl.textContent = `$${grandTotal.toFixed(2)} CAD`;

    if (formCartSummary && formCartCount && formCartList && formCartTotal) {
      if (totalQty > 0) {
        formCartSummary.hidden = false;
        formCartCount.textContent = String(totalQty);
        formCartList.textContent = cart.map((i) => `${i.name} (x${i.qty})`).join(", ");
        formCartTotal.textContent = `$${grandTotal.toFixed(2)} CAD`;
      } else {
        formCartSummary.hidden = true;
      }
    }

    if (!cartItemsContainer) return;
    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `<p class="cart-empty-msg">Your estimate cart is empty. Add mechanical services, parts, or collision packages from the shop.</p>`;
      return;
    }

    cartItemsContainer.innerHTML = "";
    cart.forEach((item, index) => {
      const row = document.createElement("div");
      row.className = "cart-item";
      row.innerHTML = `
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span>$${item.price} CAD &times; ${item.qty} = <strong>$${(item.price * item.qty).toFixed(2)}</strong></span>
        </div>
        <div class="cart-item-controls">
          <button type="button" class="qty-btn" data-action="dec" data-index="${index}" aria-label="Decrease quantity">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-action="inc" data-index="${index}" aria-label="Increase quantity">+</button>
          <button type="button" class="cart-remove-btn" data-action="rem" data-index="${index}" aria-label="Remove item">&times;</button>
        </div>
      `;
      cartItemsContainer.appendChild(row);
    });

    cartItemsContainer.querySelectorAll("button[data-action]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.index);
        const action = btn.dataset.action;
        if (!cart[idx]) return;
        if (action === "inc") {
          cart[idx].qty += 1;
        } else if (action === "dec") {
          cart[idx].qty -= 1;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
        } else if (action === "rem") {
          cart.splice(idx, 1);
        }
        saveCart();
        renderCart();
      });
    });
  }

  document.querySelectorAll(".btn-add-cart").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".shop-card");
      if (!card) return;
      const id = card.dataset.id;
      const name = card.dataset.name;
      const price = Number(card.dataset.price || 0);

      const existing = cart.find((item) => item.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id, name, price, qty: 1 });
      }

      saveCart();
      renderCart();
      showToast(`Added "${name}" to Estimate Cart`);
      const origText = btn.textContent;
      btn.textContent = "Added ✓";
      setTimeout(() => {
        btn.textContent = origText;
      }, 950);
    });
  });

  renderCart();

  cartProceedBtn?.addEventListener("click", () => {
    closeCart();
    document.getElementById("schedule-demo")?.scrollIntoView({ behavior: "smooth" });
  });

  // --------------------------------------------------------------------------
  // 7. Canadian Cities Hub Selector
  // --------------------------------------------------------------------------
  const cityPills = document.querySelectorAll(".city-pill");
  const detailCityTitle = document.getElementById("detailCityTitle");
  const detailCityAddress = document.getElementById("detailCityAddress");
  const detailCityPhone = document.getElementById("detailCityPhone");
  const detailCityHours = document.getElementById("detailCityHours");
  const selectCityForBookingBtn = document.getElementById("selectCityForBookingBtn");

  let activeCity = { city: "Toronto", province: "ON" };

  cityPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      cityPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");

      const { city, province, address, phone, hours } = pill.dataset;
      activeCity = { city: city || "Toronto", province: province || "ON" };

      if (detailCityTitle) detailCityTitle.textContent = `Auto Mechs — ${city}, ${province}`;
      if (detailCityAddress) detailCityAddress.textContent = address || "";
      if (detailCityPhone) detailCityPhone.textContent = phone || "";
      if (detailCityHours) detailCityHours.textContent = hours || "";
    });
  });

  selectCityForBookingBtn?.addEventListener("click", () => {
    const citySelect = document.getElementById("city");
    const provinceSelect = document.getElementById("province");
    if (citySelect) citySelect.value = activeCity.city;
    if (provinceSelect) provinceSelect.value = activeCity.province;
    document.getElementById("schedule-demo")?.scrollIntoView({ behavior: "smooth" });
  });

  // --------------------------------------------------------------------------
  // 8. Booking / 5-Minute Estimate Form Validation & Submission
  // --------------------------------------------------------------------------
  const estimateForm = document.getElementById("estimateForm");
  const formFeedback = document.getElementById("formFeedback");

  estimateForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!formFeedback) return;

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const vehicle = document.getElementById("vehicleOrCompany").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const province = document.getElementById("province").value;
    const postalCode = document.getElementById("postalCode").value.trim().toUpperCase();
    const city = document.getElementById("city").value;

    const canadianPostalRegex = /^[A-Z]\d[A-Z]\s?\d[A-Z]\d$/;

    if (!firstName || !lastName || !vehicle || !email || !phone || !province || !postalCode || !city) {
      formFeedback.className = "form-feedback error";
      formFeedback.textContent = "Please complete all required fields (*) before submitting.";
      return;
    }

    if (!canadianPostalRegex.test(postalCode)) {
      formFeedback.className = "form-feedback error";
      formFeedback.textContent = "Please enter a valid Canadian postal code (e.g. M5V 2T6).";
      return;
    }

    const refId = `AM-CA-${Math.floor(1000 + Math.random() * 9000)}`;
    formFeedback.className = "form-feedback success";
    formFeedback.textContent = `Confirmed! Ref #${refId} — Our ${city}, ${province} Auto Mechs hub will contact you within 5 minutes.`;
    estimateForm.reset();
  });

  // Close overlays on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMobileDrawer();
      closeCart();
    }
  });
})();
