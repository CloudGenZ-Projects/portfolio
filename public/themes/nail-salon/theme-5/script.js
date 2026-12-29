/* ==========================================================================
   VOLORIC NAILS — THEME 5 INTERACTIVE SCRIPT
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  /* ------------------------------------------------------------------------
     1. MOBILE & TABLET NAVIGATION DRAWER
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const closeMobileMenuBtn = document.getElementById("closeMobileMenuBtn");
  const mobileNavDrawer = document.getElementById("mobileNavDrawer");
  const mobileNavBackdrop = document.getElementById("mobileNavBackdrop");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  function openMobileDrawer() {
    mobileNavDrawer.classList.add("is-open");
    mobileNavBackdrop.classList.add("is-open");
    mobileNavDrawer.setAttribute("aria-hidden", "false");
    mobileMenuBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMobileDrawer() {
    mobileNavDrawer.classList.remove("is-open");
    mobileNavBackdrop.classList.remove("is-open");
    mobileNavDrawer.setAttribute("aria-hidden", "true");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener("click", openMobileDrawer);
  if (closeMobileMenuBtn) closeMobileMenuBtn.addEventListener("click", closeMobileDrawer);
  if (mobileNavBackdrop) mobileNavBackdrop.addEventListener("click", closeMobileDrawer);
  mobileNavLinks.forEach((link) => link.addEventListener("click", closeMobileDrawer));

  /* ------------------------------------------------------------------------
     2. ANIMATED NAIL CUTTING & PRECISION SHAPING STUDIO
     ------------------------------------------------------------------------ */
  const nailStage = document.getElementById("nailStage");
  const activeNailPath = document.getElementById("activeNailPath");
  const cutGuideLine = document.getElementById("cutGuideLine");
  const trimmedTip = document.getElementById("trimmedTip");
  const shapePills = document.querySelectorAll(".shape-pill");
  const triggerTrimBtn = document.getElementById("triggerTrimBtn");

  const NAIL_SHAPES = {
    almond: {
      path: "M126 140 C124 95 135 42 160 40 C185 42 196 95 194 140 Q160 154 126 140 Z",
      guide: "M122 72 Q160 56 198 72",
      tip: "M133 70 C140 48 150 41 160 40 C170 41 180 48 187 70 Q160 58 133 70 Z"
    },
    coffin: {
      path: "M126 140 L132 54 L144 44 L176 44 L188 54 L194 140 Q160 154 126 140 Z",
      guide: "M124 68 H196",
      tip: "M132 68 L134 54 L144 44 L176 44 L186 54 L188 68 Z"
    },
    square: {
      path: "M126 140 L127 52 Q127 46 134 46 L186 46 Q193 46 193 52 L194 140 Q160 154 126 140 Z",
      guide: "M122 68 H198",
      tip: "M127 68 L127 52 Q127 46 134 46 L186 46 Q193 46 193 52 L193 68 Z"
    },
    stiletto: {
      path: "M126 140 C126 98 142 54 160 32 C178 54 194 98 194 140 Q160 154 126 140 Z",
      guide: "M126 74 Q160 54 194 74",
      tip: "M137 70 C146 50 154 38 160 32 C166 38 174 50 183 70 Q160 56 137 70 Z"
    },
    oval: {
      path: "M126 140 C125 90 132 48 160 48 C188 48 195 90 194 140 Q160 154 126 140 Z",
      guide: "M122 74 Q160 60 198 74",
      tip: "M131 72 C136 54 146 48 160 48 C174 48 184 54 189 72 Q160 60 131 72 Z"
    }
  };

  let cutAnimTimer = null;

  function playNailCutAnimation() {
    if (!nailStage) return;
    nailStage.classList.remove("is-cutting");
    void nailStage.offsetWidth; // trigger reflow for replay
    nailStage.classList.add("is-cutting");

    clearTimeout(cutAnimTimer);
    cutAnimTimer = setTimeout(() => {
      nailStage.classList.remove("is-cutting");
    }, 1550);
  }

  shapePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      shapePills.forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");
      const shape = NAIL_SHAPES[pill.dataset.shape];
      if (shape && activeNailPath && cutGuideLine && trimmedTip) {
        activeNailPath.setAttribute("d", shape.path);
        cutGuideLine.setAttribute("d", shape.guide);
        trimmedTip.setAttribute("d", shape.tip);
      }
      playNailCutAnimation();
    });
  });

  if (triggerTrimBtn) {
    triggerTrimBtn.addEventListener("click", playNailCutAnimation);
  }

  /* ------------------------------------------------------------------------
     3. MUSE INSPIRATION GALLERY CAROUSEL & LIGHTBOX
     ------------------------------------------------------------------------ */
  const museTrack = document.getElementById("museTrack");
  const musePrev = document.getElementById("musePrev");
  const museNext = document.getElementById("museNext");
  const museTiles = document.querySelectorAll(".muse-tile");

  const museLightboxBackdrop = document.getElementById("museLightboxBackdrop");
  const closeLightboxBtn = document.getElementById("closeLightboxBtn");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxPrice = document.getElementById("lightboxPrice");
  const lightboxBookBtn = document.getElementById("lightboxBookBtn");

  if (musePrev && museTrack) {
    musePrev.addEventListener("click", () => {
      museTrack.scrollBy({ left: -320, behavior: "smooth" });
    });
  }

  if (museNext && museTrack) {
    museNext.addEventListener("click", () => {
      museTrack.scrollBy({ left: 320, behavior: "smooth" });
    });
  }

  museTiles.forEach((tile) => {
    tile.addEventListener("click", () => {
      const img = tile.querySelector("img");
      if (!img) return;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxTitle.textContent = tile.dataset.title || "Bespoke Nail Art";
      lightboxPrice.textContent = tile.dataset.price || "";
      museLightboxBackdrop.classList.add("is-open");
      museLightboxBackdrop.setAttribute("aria-hidden", "false");
    });
  });

  function closeLightbox() {
    museLightboxBackdrop.classList.remove("is-open");
    museLightboxBackdrop.setAttribute("aria-hidden", "true");
  }

  if (closeLightboxBtn) closeLightboxBtn.addEventListener("click", closeLightbox);
  if (museLightboxBackdrop) {
    museLightboxBackdrop.addEventListener("click", (e) => {
      if (e.target === museLightboxBackdrop) closeLightbox();
    });
  }

  /* ------------------------------------------------------------------------
     4. SHOP FILTERING & SLIDE-OUT BAG DRAWER
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(".product-card");
  const addToBagBtns = document.querySelectorAll(".add-to-bag-btn");

  const bagTrigger = document.getElementById("bagTrigger");
  const bagDrawer = document.getElementById("bagDrawer");
  const bagBackdrop = document.getElementById("bagBackdrop");
  const closeBagBtn = document.getElementById("closeBagBtn");
  const bagItemsEl = document.getElementById("bagItems");
  const bagCountEl = document.getElementById("bagCount");
  const bagSubtotalEl = document.getElementById("bagSubtotal");
  const bagDiscountEl = document.getElementById("bagDiscount");
  const discountLineEl = document.getElementById("discountLine");
  const bagTotalEl = document.getElementById("bagTotal");
  const promoInput = document.getElementById("promoInput");
  const applyPromoBtn = document.getElementById("applyPromoBtn");
  const promoFeedback = document.getElementById("promoFeedback");
  const checkoutBtn = document.getElementById("checkoutBtn");
  const applyPromoExploreBtn = document.getElementById("applyPromoExploreBtn");

  let bag = [];
  let promoApplied = false;

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const filter = btn.dataset.filter;

      productCards.forEach((card) => {
        if (filter === "all" || card.dataset.category === filter) {
          card.classList.remove("is-hidden");
        } else {
          card.classList.add("is-hidden");
        }
      });
    });
  });

  function openBag() {
    bagDrawer.classList.add("is-open");
    bagBackdrop.classList.add("is-open");
    bagDrawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeBag() {
    bagDrawer.classList.remove("is-open");
    bagBackdrop.classList.remove("is-open");
    bagDrawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (bagTrigger) bagTrigger.addEventListener("click", openBag);
  if (closeBagBtn) closeBagBtn.addEventListener("click", closeBag);
  if (bagBackdrop) bagBackdrop.addEventListener("click", closeBag);

  function formatINR(amount) {
    return `\u20B9${amount.toLocaleString("en-IN")}`;
  }

  function renderBag() {
    const totalCount = bag.reduce((sum, item) => sum + item.qty, 0);
    bagCountEl.textContent = totalCount;

    if (bag.length === 0) {
      bagItemsEl.innerHTML = '<p class="bag-empty">Your Voloric bag is currently empty.</p>';
      bagSubtotalEl.textContent = formatINR(0);
      bagTotalEl.textContent = formatINR(0);
      discountLineEl.hidden = true;
      return;
    }

    bagItemsEl.innerHTML = bag
      .map(
        (item) => `
        <div class="bag-item">
          <div>
            <div class="bag-item-title">${item.name}</div>
            <div class="bag-item-price">${formatINR(item.price)}</div>
          </div>
          <div class="bag-qty-controls">
            <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `
      )
      .join("");

    const subtotal = bag.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = promoApplied ? Math.round(subtotal * 0.1) : 0;
    const total = subtotal - discount;

    bagSubtotalEl.textContent = formatINR(subtotal);
    if (promoApplied) {
      discountLineEl.hidden = false;
      bagDiscountEl.textContent = `-${formatINR(discount)}`;
    } else {
      discountLineEl.hidden = true;
    }
    bagTotalEl.textContent = formatINR(total);
  }

  addToBagBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price);
      const existing = bag.find((item) => item.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        bag.push({ id, name, price, qty: 1 });
      }
      renderBag();
      openBag();
    });
  });

  if (bagItemsEl) {
    bagItemsEl.addEventListener("click", (e) => {
      const target = e.target.closest(".qty-btn");
      if (!target) return;
      const id = target.dataset.id;
      const action = target.dataset.action;
      const item = bag.find((i) => i.id === id);
      if (!item) return;

      if (action === "inc") {
        item.qty += 1;
      } else if (action === "dec") {
        item.qty -= 1;
        if (item.qty <= 0) {
          bag = bag.filter((i) => i.id !== id);
        }
      }
      renderBag();
    });
  }

  function applyPromoCode(code) {
    if (code.trim().toUpperCase() === "LOVEVOLORIC") {
      promoApplied = true;
      promoFeedback.textContent = "10% discount applied with LOVEVOLORIC!";
      renderBag();
    } else {
      promoApplied = false;
      promoFeedback.textContent = "Invalid code. Try LOVEVOLORIC for 10% off.";
      renderBag();
    }
  }

  if (applyPromoBtn) {
    applyPromoBtn.addEventListener("click", () => applyPromoCode(promoInput.value));
  }

  if (applyPromoExploreBtn) {
    applyPromoExploreBtn.addEventListener("click", () => {
      promoInput.value = "LOVEVOLORIC";
      applyPromoCode("LOVEVOLORIC");
      document.getElementById("shop").scrollIntoView({ behavior: "smooth" });
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (bag.length === 0) {
        promoFeedback.textContent = "Add items to your bag before checking out.";
        return;
      }
      promoFeedback.textContent = "Thank you! Your Voloric order request has been received.";
      bag = [];
      renderBag();
    });
  }

  /* ------------------------------------------------------------------------
     5. APPOINTMENT BOOKING MODAL
     ------------------------------------------------------------------------ */
  const bookModalBackdrop = document.getElementById("bookModalBackdrop");
  const openBookModalBtn = document.getElementById("openBookModalBtn");
  const mobileBookBtn = document.getElementById("mobileBookBtn");
  const closeBookModalBtn = document.getElementById("closeBookModalBtn");
  const bookServiceSelect = document.getElementById("bookService");
  const bookDateInput = document.getElementById("bookDate");
  const bookingForm = document.getElementById("bookingForm");
  const bookingConfirmMsg = document.getElementById("bookingConfirmMsg");
  const bookServiceBtns = document.querySelectorAll(".book-service-btn");

  if (bookDateInput) {
    bookDateInput.min = new Date().toISOString().split("T")[0];
  }

  function openBookModal(preselectedService) {
    if (preselectedService && bookServiceSelect) {
      const option = Array.from(bookServiceSelect.options).find(
        (opt) => opt.value.toLowerCase().includes(preselectedService.toLowerCase())
      );
      if (option) bookServiceSelect.value = option.value;
    }
    bookingConfirmMsg.textContent = "";
    bookModalBackdrop.classList.add("is-open");
    bookModalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeBookModal() {
    bookModalBackdrop.classList.remove("is-open");
    bookModalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  if (openBookModalBtn) openBookModalBtn.addEventListener("click", () => openBookModal());
  if (mobileBookBtn) {
    mobileBookBtn.addEventListener("click", () => {
      closeMobileDrawer();
      openBookModal();
    });
  }
  if (closeBookModalBtn) closeBookModalBtn.addEventListener("click", closeBookModal);
  if (bookModalBackdrop) {
    bookModalBackdrop.addEventListener("click", (e) => {
      if (e.target === bookModalBackdrop) closeBookModal();
    });
  }

  bookServiceBtns.forEach((btn) => {
    btn.addEventListener("click", () => openBookModal(btn.dataset.service));
  });

  if (lightboxBookBtn) {
    lightboxBookBtn.addEventListener("click", () => {
      closeLightbox();
      openBookModal("Nail Bespoke Artistry");
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("bookName").value.trim();
      const service = bookServiceSelect.value;
      const studio = document.getElementById("bookStudio").value;
      bookingConfirmMsg.textContent = `Confirmed for ${name}: ${service} at ${studio}. We will text you shortly!`;
      bookingForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     6. FOOTER NEWSLETTER
     ------------------------------------------------------------------------ */
  const newsletterForm = document.getElementById("newsletterForm");
  const newsletterEmail = document.getElementById("newsletterEmail");
  const newsletterMsg = document.getElementById("newsletterMsg");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const val = newsletterEmail.value.trim();
      if (!val || !val.includes("@")) {
        newsletterMsg.textContent = "Please enter a valid email address.";
        return;
      }
      newsletterMsg.textContent = "Welcome to Voloric Nails. Check your inbox for 10% off!";
      newsletterForm.reset();
    });
  }

  /* ------------------------------------------------------------------------
     7. ESCAPE KEY HANDLER
     ------------------------------------------------------------------------ */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMobileDrawer();
      closeBag();
      closeBookModal();
      closeLightbox();
    }
  });
});
