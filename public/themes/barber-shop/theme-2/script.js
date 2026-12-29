/* =========================================================================
   BORIS BARBER SHOP — THEME 2 INTERACTIVE ENGINE
   Combined Barbershop Booking + Apothecary E-Commerce
   ========================================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // -----------------------------------------------------------------------
  // DATA: SERVICES & APOTHECARY PRODUCTS
  // -----------------------------------------------------------------------
  const SERVICES = [
    {
      id: "srv-1",
      category: "cuts",
      title: "Royal Scissor Cut",
      duration: "45 MIN",
      price: 65,
      desc: "Bespoke consultation, precision scissor-over-comb cut, invigorating wash, and hot-towel neck finish."
    },
    {
      id: "srv-2",
      category: "cuts",
      title: "Executive Skin Fade",
      duration: "45 MIN",
      price: 60,
      desc: "Seamless zero-to-crown taper fade crafted with Japanese steel shears and finished with Boris Matte Clay."
    },
    {
      id: "srv-3",
      category: "cuts",
      title: "Restyle & Scalp Ritual",
      duration: "60 MIN",
      price: 85,
      desc: "Complete architectural restyle paired with a rosemary-mint scalp massage and botanical conditioning."
    },
    {
      id: "srv-4",
      category: "shaves",
      title: "Hot-Towel Straight Shave",
      duration: "40 MIN",
      price: 55,
      desc: "Three steamed eucalyptus towels, rich badger-brush sandalwood lather, and two-pass straight razor shave."
    },
    {
      id: "srv-5",
      category: "shaves",
      title: "Sensitive Skin Royal Shave",
      duration: "45 MIN",
      price: 62,
      desc: "Cold-pressed pre-shave oil, chamomile lather, and chilled alum block compress for razor-bump-free comfort."
    },
    {
      id: "srv-6",
      category: "shaves",
      title: "Head Shave & Steam",
      duration: "40 MIN",
      price: 58,
      desc: "Ultra-smooth straight-razor scalp shave with aromatic steam and soothing cedarwood balm."
    },
    {
      id: "srv-7",
      category: "beard",
      title: "Beard Sculpt & Line-Up",
      duration: "30 MIN",
      price: 45,
      desc: "Geometric beard shaping, straight-razor cheek & neck detailing, and warm cedarwood beard oil."
    },
    {
      id: "srv-8",
      category: "beard",
      title: "Gentleman's Charcoal Facial",
      duration: "45 MIN",
      price: 70,
      desc: "Deep pore detoxification, volcanic clay mask, and lymphatic facial massage."
    },
    {
      id: "srv-9",
      category: "beard",
      title: "Express Beard & Towel",
      duration: "20 MIN",
      price: 35,
      desc: "Crisp beard trim, mustache styling, and refreshing lavender hot towel."
    },
    {
      id: "srv-10",
      category: "packages",
      title: "The Boris Royal Package",
      duration: "90 MIN",
      price: 140,
      desc: "Our signature Royal Scissor Cut, Hot-Towel Straight Shave, and Charcoal Facial with a complimentary espresso."
    },
    {
      id: "srv-11",
      category: "packages",
      title: "Groom & Groomsmen Suite",
      duration: "120 MIN",
      price: 195,
      desc: "Private lounge session, bespoke haircut, beard sculpt, and celebratory refreshment."
    },
    {
      id: "srv-12",
      category: "packages",
      title: "Cut & Beard Signature",
      duration: "75 MIN",
      price: 100,
      desc: "Combined precision haircut and full beard sculpt with hot-towel finish."
    }
  ];

  const PRODUCTS = [
    {
      id: "prod-1",
      title: "Boris Freshman Hair Friction Tonic 200ml",
      category: "Hair Care",
      price: 48,
      badge: "Best Seller",
      img: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "prod-2",
      title: "Brilliantine Pomade Hair Styling Gel 100g",
      category: "Styling",
      price: 42,
      badge: "Trending Now",
      img: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "prod-3",
      title: "Ultimate Comfort Pre-Shave Oil 60ml",
      category: "Shaving",
      price: 44,
      badge: "Best Seller",
      img: "https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "prod-4",
      title: "Savile Row Sandalwood Cologne 100ml",
      category: "Cologne",
      price: 115,
      badge: "Signature",
      img: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const GIFT_PRODUCTS = [
    {
      id: "gift-1",
      title: "Boris Luxury Grooming Gift Set | Shampoo & Oil",
      price: 78,
      img: "https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "gift-2",
      title: "Boris Edwardian Ebony Badger Brush & Razor Set",
      price: 265,
      img: "https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "gift-3",
      title: "Boris Barber Shop Royal Family Gift Card",
      price: 100,
      img: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "gift-4",
      title: "Boris Royal Haircut & Shave Gift Voucher",
      price: 85,
      img: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const ARTICLES = [
    {
      title: "The Gentleman's Pre-Event Grooming Checklist",
      body: "Book your Royal Scissor Cut 3 to 4 days before any milestone event so the hairline settles naturally. Pair it with a Hot-Towel Straight Shave the morning of the occasion, and lock in subtle shine with a pea-sized touch of Boris Brilliantine Pomade."
    },
    {
      title: "Pomade vs. Matte Clay: Choosing Your Hold",
      body: "Fine or thinning hair thrives with lightweight Matte Clay for natural volume without oiliness. Thick or coarse hair benefits from water-soluble Brilliantine Pomade, offering structured control and effortless restyling throughout the day."
    },
    {
      title: "Mastering the Three-Step Traditional Wet Shave",
      body: "1) Soften bristles with warm eucalyptus steam and Pre-Shave Oil. 2) Whip a dense sandalwood lather using a badger brush in circular motions. 3) Shave with the grain using light pressure, rinse cold, and seal with alcohol-free aftershave balm."
    }
  ];

  // -----------------------------------------------------------------------
  // STATE
  // -----------------------------------------------------------------------
  let cart = JSON.parse(localStorage.getItem("boris_cart_v2") || "[]");
  let activeServiceTab = "cuts";
  let activeProductFilter = "All";

  // -----------------------------------------------------------------------
  // ELEMENTS
  // -----------------------------------------------------------------------
  const siteHeader = document.getElementById("siteHeader");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileDrawerBackdrop = document.getElementById("mobileDrawerBackdrop");
  const mobileDrawerClose = document.getElementById("mobileDrawerClose");

  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartTrigger = document.getElementById("cartTrigger");
  const cartClose = document.getElementById("cartClose");
  const cartItemsEl = document.getElementById("cartItems");
  const cartCountEl = document.getElementById("cartCount");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const shippingMsgEl = document.getElementById("shippingMsg");
  const shippingFillEl = document.getElementById("shippingFill");
  const checkoutBtn = document.getElementById("checkoutBtn");

  const servicesGrid = document.getElementById("servicesGrid");
  const bestsellersGrid = document.getElementById("bestsellersGrid");
  const giftingGrid = document.getElementById("giftingGrid");

  const searchTrigger = document.getElementById("searchTrigger");
  const drawerSearchBtn = document.getElementById("drawerSearchBtn");
  const searchInput = document.getElementById("searchInput");
  const searchResults = document.getElementById("searchResults");
  const toastEl = document.getElementById("toast");

  // -----------------------------------------------------------------------
  // HELPERS
  // -----------------------------------------------------------------------
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2800);
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeAllModals() {
    document.querySelectorAll(".modal-backdrop").forEach((m) => (m.hidden = true));
    document.body.style.overflow = "";
  }

  // -----------------------------------------------------------------------
  // STICKY HEADER SHADOW
  // -----------------------------------------------------------------------
  window.addEventListener(
    "scroll",
    () => {
      siteHeader.classList.toggle("is-scrolled", window.scrollY > 18);
    },
    { passive: true }
  );

  // -----------------------------------------------------------------------
  // MOBILE DRAWER
  // -----------------------------------------------------------------------
  function toggleMobileDrawer(open) {
    mobileDrawer.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    mobileDrawerBackdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }

  mobileMenuBtn.addEventListener("click", () => toggleMobileDrawer(true));
  mobileDrawerClose.addEventListener("click", () => toggleMobileDrawer(false));
  mobileDrawerBackdrop.addEventListener("click", () => toggleMobileDrawer(false));
  document.querySelectorAll(".drawer-link").forEach((link) => {
    link.addEventListener("click", () => toggleMobileDrawer(false));
  });

  // -----------------------------------------------------------------------
  // ANIMATED BARBER ATELIER MODE SWITCHER
  // -----------------------------------------------------------------------
  const atelierTitle = document.getElementById("atelierServiceTitle");
  const atelierDesc = document.getElementById("atelierServiceDesc");
  document.querySelectorAll("[data-atelier-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-atelier-mode]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      atelierTitle.textContent = btn.dataset.atelierMode;
      atelierDesc.textContent = btn.dataset.atelierDesc;
    });
  });

  // -----------------------------------------------------------------------
  // RENDER SERVICES
  // -----------------------------------------------------------------------
  function renderServices() {
    const filtered = SERVICES.filter((s) => s.category === activeServiceTab);
    servicesGrid.innerHTML = filtered
      .map(
        (s) => `
      <article class="service-card">
        <div>
          <div class="service-card-top">
            <h3>${s.title}</h3>
            <span class="service-price">$${s.price}</span>
          </div>
          <span class="service-duration">${s.duration}</span>
          <p class="service-desc">${s.desc}</p>
        </div>
        <button type="button" class="btn btn-outline-navy book-service-btn" data-service-name="${s.title} ($${s.price})">
          Book This Service
        </button>
      </article>
    `
      )
      .join("");

    document.querySelectorAll(".book-service-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const select = document.getElementById("bookService");
        const target = btn.dataset.serviceName;
        for (const opt of select.options) {
          if (opt.value.includes(target.split(" ($")[0])) {
            select.value = opt.value;
            break;
          }
        }
        openModal("bookingModal");
      });
    });
  }

  document.querySelectorAll("[data-service-filter]").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll("[data-service-filter]").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      activeServiceTab = tab.dataset.serviceFilter;
      renderServices();
    });
  });

  // -----------------------------------------------------------------------
  // RENDER PRODUCTS & GIFTING
  // -----------------------------------------------------------------------
  function renderBestsellers() {
    const list =
      activeProductFilter === "All"
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.category === activeProductFilter);

    bestsellersGrid.innerHTML = list
      .map(
        (p) => `
      <article class="product-card">
        <span class="product-badge">${p.badge}</span>
        <div class="product-media">
          <img src="${p.img}" alt="${p.title}" loading="lazy" />
        </div>
        <div class="product-body">
          <h3 class="product-title">${p.title}</h3>
          <div class="product-price">$${p.price.toFixed(2)}</div>
          <div class="product-stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <div class="product-actions">
            <button type="button" class="btn-cart-dark add-to-cart-btn" data-id="${p.id}">Add to Cart</button>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  function renderGifting() {
    giftingGrid.innerHTML = GIFT_PRODUCTS.map(
      (g) => `
      <article class="product-card">
        <div class="product-media">
          <img src="${g.img}" alt="${g.title}" loading="lazy" />
        </div>
        <div class="product-body">
          <h3 class="product-title">${g.title}</h3>
          <div class="product-price">$${g.price.toFixed(2)}</div>
          <div class="product-actions">
            <button type="button" class="btn-cart-dark add-to-cart-btn" data-id="${g.id}">Add to cart</button>
            <button type="button" class="btn-buy-now buy-now-btn" data-id="${g.id}">Buy It Now &rsaquo;</button>
          </div>
        </div>
      </article>
    `
    ).join("");
  }

  document.querySelectorAll("[data-product-filter]").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("[data-product-filter]").forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      activeProductFilter = chip.dataset.productFilter;
      renderBestsellers();
    });
  });

  document.querySelectorAll("[data-category-jump]").forEach((card) => {
    card.addEventListener("click", () => {
      const cat = card.dataset.categoryJump;
      activeProductFilter = cat;
      document.querySelectorAll("[data-product-filter]").forEach((c) => {
        c.classList.toggle("is-active", c.dataset.productFilter === cat);
      });
      renderBestsellers();
      document.getElementById("bestsellers").scrollIntoView({ behavior: "smooth" });
    });
  });

  // -----------------------------------------------------------------------
  // SHOPPING CART DRAWER
  // -----------------------------------------------------------------------
  function toggleCart(open) {
    cartDrawer.classList.toggle("is-open", open);
    cartDrawer.setAttribute("aria-hidden", String(!open));
    cartBackdrop.hidden = !open;
    document.body.style.overflow = open ? "hidden" : "";
  }

  function saveCart() {
    localStorage.setItem("boris_cart_v2", JSON.stringify(cart));
    renderCart();
  }

  function addToCart(productId, openDrawer = false) {
    const allItems = [...PRODUCTS, ...GIFT_PRODUCTS];
    const item = allItems.find((p) => p.id === productId);
    if (!item) return;

    const existing = cart.find((c) => c.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...item, qty: 1 });
    }
    saveCart();
    showToast(`Added "${item.title}" to your bag`);
    if (openDrawer) toggleCart(true);
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

    cartCountEl.textContent = String(totalCount);
    cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;

    const pct = Math.min(100, (subtotal / 100) * 100);
    shippingFillEl.style.width = `${pct}%`;
    shippingMsgEl.textContent =
      subtotal >= 100
        ? "You unlocked complimentary express shipping!"
        : `Add $${(100 - subtotal).toFixed(2)} more for complimentary express shipping`;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = `<p style="color:#5a6270;text-align:center;margin-top:32px;">Your grooming bag is currently empty.</p>`;
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.title}" />
        <div>
          <p class="cart-item-title">${item.title}</p>
          <span class="cart-item-price">$${item.price.toFixed(2)}</span>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button type="button" class="remove-btn" data-remove-id="${item.id}">Remove</button>
      </div>
    `
      )
      .join("");
  }

  document.addEventListener("click", (e) => {
    const addBtn = e.target.closest(".add-to-cart-btn");
    if (addBtn) addToCart(addBtn.dataset.id, false);

    const buyBtn = e.target.closest(".buy-now-btn");
    if (buyBtn) addToCart(buyBtn.dataset.id, true);

    const qtyBtn = e.target.closest("[data-qty-id]");
    if (qtyBtn) {
      const id = qtyBtn.dataset.qtyId;
      const delta = Number(qtyBtn.dataset.delta);
      const found = cart.find((c) => c.id === id);
      if (found) {
        found.qty += delta;
        if (found.qty <= 0) cart = cart.filter((c) => c.id !== id);
        saveCart();
      }
    }

    const remBtn = e.target.closest("[data-remove-id]");
    if (remBtn) {
      cart = cart.filter((c) => c.id !== remBtn.dataset.removeId);
      saveCart();
    }
  });

  cartTrigger.addEventListener("click", () => toggleCart(true));
  cartClose.addEventListener("click", () => toggleCart(false));
  cartBackdrop.addEventListener("click", () => toggleCart(false));

  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      showToast("Add items to your bag before checking out.");
      return;
    }
    cart = [];
    saveCart();
    toggleCart(false);
    showToast("Thank you! Your Boris Barber Shop order is confirmed.");
  });

  // -----------------------------------------------------------------------
  // MODALS, SEARCH & FORMS
  // -----------------------------------------------------------------------
  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      toggleMobileDrawer(false);
      closeAllModals();
      openModal(btn.dataset.openModal);
    });
  });

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
      toggleCart(false);
      toggleMobileDrawer(false);
    }
  });

  // Search Modal
  function openSearch() {
    toggleMobileDrawer(false);
    openModal("searchModal");
    setTimeout(() => searchInput.focus(), 60);
    renderSearch("");
  }

  function renderSearch(query) {
    const q = query.trim().toLowerCase();
    const hits = [
      ...SERVICES.map((s) => ({ type: "Service", title: s.title, price: s.price, action: "book" })),
      ...[...PRODUCTS, ...GIFT_PRODUCTS].map((p) => ({ type: "Product", title: p.title, price: p.price, id: p.id, action: "cart" }))
    ].filter((item) => !q || item.title.toLowerCase().includes(q) || item.type.toLowerCase().includes(q));

    searchResults.innerHTML =
      hits
        .slice(0, 6)
        .map(
          (h) => `
        <div class="search-hit">
          <div>
            <strong>${h.title}</strong>
            <div style="font-size:0.75rem;color:#5a6270;">${h.type} &bull; $${h.price}</div>
          </div>
          ${
            h.action === "cart"
              ? `<button type="button" class="btn-cart-dark add-to-cart-btn" data-id="${h.id}">Add</button>`
              : `<button type="button" class="btn-buy-now search-book-btn">Book</button>`
          }
        </div>
      `
        )
        .join("") || `<p style="color:#5a6270;">No matching services or products found.</p>`;

    searchResults.querySelectorAll(".search-book-btn").forEach((b) => {
      b.addEventListener("click", () => {
        closeAllModals();
        openModal("bookingModal");
      });
    });
  }

  searchTrigger.addEventListener("click", openSearch);
  drawerSearchBtn.addEventListener("click", openSearch);
  searchInput.addEventListener("input", (e) => renderSearch(e.target.value));

  // Booking Form
  const bookingForm = document.getElementById("bookingForm");
  const dateInput = document.getElementById("bookDate");
  if (dateInput) {
    dateInput.valueAsDate = new Date();
  }
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("bookName").value.trim();
    const service = document.getElementById("bookService").value;
    const time = document.getElementById("bookTime").value;
    closeAllModals();
    bookingForm.reset();
    if (dateInput) dateInput.valueAsDate = new Date();
    showToast(`Chair reserved for ${name}: ${service} at ${time}`);
  });

  // Royal Club Join Button
  document.getElementById("joinClubBtn").addEventListener("click", () => {
    closeAllModals();
    showToast("Royal Grooming Club enquiry received! Concierge will contact you.");
  });

  // Article & Video Modals
  document.querySelectorAll("[data-article]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const art = ARTICLES[Number(btn.dataset.article)];
      document.getElementById("infoModalTitle").textContent = art.title;
      document.getElementById("infoModalBody").innerHTML = `<p>${art.body}</p>`;
      openModal("infoModal");
    });
  });

  document.querySelectorAll("[data-video-title]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById("infoModalTitle").textContent = btn.dataset.videoTitle;
      document.getElementById("infoModalBody").innerHTML = `
        <p>Featured Atelier Film: <strong>${btn.dataset.videoTitle}</strong>.</p>
        <p style="color:#5a6270;">Visit our flagship lounge or book a chair to experience the full ritual in person.</p>
        <button type="button" class="btn btn-gold w-full" id="videoBookBtn">Reserve Your Chair</button>
      `;
      openModal("infoModal");
      document.getElementById("videoBookBtn").addEventListener("click", () => {
        closeAllModals();
        openModal("bookingModal");
      });
    });
  });

  // -----------------------------------------------------------------------
  // INITIALIZE
  // -----------------------------------------------------------------------
  renderServices();
  renderBestsellers();
  renderGifting();
  renderCart();
});
