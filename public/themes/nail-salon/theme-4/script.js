/* ==========================================================================
   Boris Nail Shop & Bolvita Nail — Interactive Theme 4 JS (Canada Edition)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  /* ------------------------------------------------------------------------
     1. Data Definitions (Services, Bolvita Shop, Canadian Outlets, Reviews)
     ------------------------------------------------------------------------ */
  const SERVICES = [
    {
      title: "Precision Nail Cutting & Bolvita Gel",
      price: "$55 CAD",
      duration: "45 min",
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=700&q=80",
      selectValue: "Precision Nail Cutting & Bolvita Gel ($55 CAD)"
    },
    {
      title: "Bolvita Luxury Spa Pedicure",
      price: "$75 CAD",
      duration: "60 min",
      image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=700&q=80",
      selectValue: "Bolvita Luxury Spa Pedicure ($75 CAD)"
    },
    {
      title: "Russian E-File Manicure",
      price: "$65 CAD",
      duration: "55 min",
      image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=700&q=80",
      selectValue: "Russian E-File Manicure ($65 CAD)"
    },
    {
      title: "Custom Nail Art & Extensions",
      price: "$95 CAD",
      duration: "75 min",
      image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=700&q=80",
      selectValue: "Custom Nail Art & Extensions ($95 CAD)"
    },
    {
      title: "Signature Hydrating Facial",
      price: "$110 CAD",
      duration: "60 min",
      image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80",
      selectValue: "Signature Hydrating Facial ($110 CAD)"
    },
    {
      title: "Botanical Hair & Scalp Steam",
      price: "$85 CAD",
      duration: "50 min",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=700&q=80",
      selectValue: "Precision Nail Cutting & Bolvita Gel ($55 CAD)"
    },
    {
      title: "Bolvita BIAB Builder Overlay",
      price: "$70 CAD",
      duration: "60 min",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=700&q=80",
      selectValue: "Russian E-File Manicure ($65 CAD)"
    },
    {
      title: "Express Cut, Shape & Buff",
      price: "$32 CAD",
      duration: "25 min",
      image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=700&q=80",
      selectValue: "Precision Nail Cutting & Bolvita Gel ($55 CAD)"
    }
  ];

  const PRODUCTS = [
    {
      id: "bolvita-rose-gel",
      name: "Bolvita Nail UV Gel — Rose",
      category: "gel",
      categoryLabel: "Gel Polish",
      price: 24.0,
      badge: "Bestseller",
      desc: "High-gloss 10-free Canadian gel formula. 21-day chip-free wear.",
      image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "boris-cutting-kit",
      name: "Boris Precision Nail Cutting Kit",
      category: "tools",
      categoryLabel: "Nail Cutting Kits",
      price: 48.0,
      badge: "Pro Steel",
      desc: "Surgical-grade stainless clippers, glass file & cuticle nipper.",
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "bolvita-cuticle-elixir",
      name: "Bolvita Maple & Jojoba Cuticle Oil",
      category: "care",
      categoryLabel: "Cuticle & Care",
      price: 19.5,
      badge: "Vegan",
      desc: "Cold-pressed botanical oil for deeply hydrated cuticles.",
      image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "bolvita-french-presson",
      name: "Bolvita Almond Press-On Set (24 pcs)",
      category: "presson",
      categoryLabel: "Press-On Sets",
      price: 34.0,
      badge: "New",
      desc: "Reusable salon-sculpted almond tips with non-damaging tabs.",
      image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "bolvita-crimson-gel",
      name: "Bolvita Nail UV Gel — Maple Crimson",
      category: "gel",
      categoryLabel: "Gel Polish",
      price: 24.0,
      badge: "Canada Edit",
      desc: "Rich ruby-red pigment inspired by Canadian autumn.",
      image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "boris-efile-set",
      name: "Boris Cordless Salon Nail Buffer",
      category: "tools",
      categoryLabel: "Nail Cutting Kits",
      price: 68.0,
      badge: "Studio Pick",
      desc: "Low-vibration USB-C nail shaper with 6 ceramic bits.",
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "bolvita-strengthener",
      name: "Bolvita Keratin Nail Shield",
      category: "care",
      categoryLabel: "Cuticle & Care",
      price: 26.0,
      badge: "Top Rated",
      desc: "Restores thin or peeling nails in 14 days.",
      image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "bolvita-coffin-presson",
      name: "Bolvita Blush Chrome Press-Ons",
      category: "presson",
      categoryLabel: "Press-On Sets",
      price: 36.0,
      badge: "Limited",
      desc: "Mirror-finish glazed blush coffin nails ready in 5 minutes.",
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const OUTLETS = [
    {
      id: "toronto",
      city: "Toronto • Yorkville",
      name: "Toronto — Yorkville Flagship",
      address: "118 Cumberland St, Toronto, ON M5R 1A6",
      hours: "Mon–Sun: 10:00 AM – 8:00 PM EST",
      phone: "+1 (416) 555-0194",
      coords: [43.6708, -79.3924],
      image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "vancouver",
      city: "Vancouver • Kitsilano",
      name: "Vancouver — Kitsilano",
      address: "2145 W 4th Ave, Vancouver, BC V6K 1N7",
      hours: "Mon–Sun: 10:00 AM – 7:30 PM PST",
      phone: "+1 (604) 555-0138",
      coords: [49.2685, -123.1538],
      image: "https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "montreal",
      city: "Montreal • Plateau",
      name: "Montreal — Plateau-Mont-Royal",
      address: "4210 Boul. Saint-Laurent, Montréal, QC H2W 1Z3",
      hours: "Tue–Sun: 10:00 AM – 8:00 PM EST",
      phone: "+1 (514) 555-0172",
      coords: [45.5186, -73.5825],
      image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "calgary",
      city: "Calgary • 17th Ave",
      name: "Calgary — 17th Ave SW",
      address: "812 17 Ave SW, Calgary, AB T2T 0A2",
      hours: "Mon–Sun: 9:30 AM – 7:30 PM MST",
      phone: "+1 (403) 555-0161",
      coords: [51.0379, -114.0808],
      image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=600&q=80"
    },
    {
      id: "ottawa",
      city: "Ottawa • ByWard",
      name: "Ottawa — ByWard Market",
      address: "64 Clarence St, Ottawa, ON K1N 5P5",
      hours: "Mon–Sun: 10:00 AM – 7:30 PM EST",
      phone: "+1 (613) 555-0129",
      coords: [45.4285, -75.6924],
      image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const REVIEWS = [
    {
      name: "Chloe Tremblay",
      initial: "C",
      date: "2 weeks ago • Toronto",
      text: "Best precision nail cutting in Yorkville! The Bolvita Rose gel lasted 3 full weeks without a single chip. Also picked up their cuticle oil."
    },
    {
      name: "Maya Patel",
      initial: "M",
      date: "1 month ago • Vancouver",
      text: "Loved the Kitsilano studio vibe. Super clean, friendly nail artists, and the Russian manicure made my almond nails look flawless."
    },
    {
      name: "Élodie Gagnon",
      initial: "É",
      date: "1 month ago • Montreal",
      text: "Booked online in 30 seconds and ordered the Bolvita Press-On set for my sister. Everything feels truly luxury."
    },
    {
      name: "Hannah Brooks",
      initial: "H",
      date: "2 months ago • Calgary",
      text: "Great spa pedicure and spotless sterilization! The nail cutting kit I bought from Boris Nail Shop is salon quality."
    },
    {
      name: "Sofia Chen",
      initial: "S",
      date: "2 months ago • Ottawa",
      text: "My go-to spot in ByWard Market. Maple Crimson is my absolute favourite Bolvita shade."
    }
  ];

  /* ------------------------------------------------------------------------
     2. Navbar, Mobile Drawer & Smooth UI Controls
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById("siteHeader");
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileBackdrop = document.getElementById("mobileBackdrop");
  const drawerClose = document.getElementById("drawerClose");

  const toggleMobileMenu = (open) => {
    mobileDrawer.classList.toggle("open", open);
    mobileBackdrop.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
  };

  navToggle.addEventListener("click", () => toggleMobileMenu(true));
  drawerClose.addEventListener("click", () => toggleMobileMenu(false));
  mobileBackdrop.addEventListener("click", () => toggleMobileMenu(false));
  mobileDrawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => toggleMobileMenu(false));
  });

  window.addEventListener("scroll", () => {
    siteHeader.classList.toggle("scrolled", window.scrollY > 20);
  });

  /* ------------------------------------------------------------------------
     3. Toast Helper
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2800);
  }

  /* ------------------------------------------------------------------------
     4. Interactive Animated Nail Cutting & Bolvita Polish Studio
     ------------------------------------------------------------------------ */
  const NAIL_SHAPES = {
    almond: [
      "M111,146 L111,106 Q124,84 137,106 L137,146 Q124,153 111,146 Z",
      "M167,122 L167,78 Q181,54 195,78 L195,122 Q181,129 167,122 Z",
      "M225,132 L225,88 Q239,64 253,88 L253,132 Q239,139 225,132 Z",
      "M282,158 L282,120 Q295,100 308,120 L308,158 Q295,165 282,158 Z"
    ],
    square: [
      "M111,146 L111,98 L137,98 L137,146 Q124,153 111,146 Z",
      "M167,122 L167,70 L195,70 L195,122 Q181,129 167,122 Z",
      "M225,132 L225,80 L253,80 L253,132 Q239,139 225,132 Z",
      "M282,158 L282,114 L308,114 L308,158 Q295,165 282,158 Z"
    ],
    coffin: [
      "M111,146 L114,94 L134,94 L137,146 Q124,153 111,146 Z",
      "M167,122 L171,66 L191,66 L195,122 Q181,129 167,122 Z",
      "M225,132 L229,76 L249,76 L253,132 Q239,139 225,132 Z",
      "M282,158 L285,110 L305,110 L308,158 Q295,165 282,158 Z"
    ],
    stiletto: [
      "M111,146 L112,114 L124,80 L136,114 L137,146 Q124,153 111,146 Z",
      "M167,122 L168,86 L181,48 L194,86 L195,122 Q181,129 167,122 Z",
      "M225,132 L226,96 L239,58 L252,96 L253,132 Q239,139 225,132 Z",
      "M282,158 L283,128 L295,95 L307,128 L308,158 Q295,165 282,158 Z"
    ],
    round: [
      "M111,146 L111,116 Q124,102 137,116 L137,146 Q124,153 111,146 Z",
      "M167,122 L167,90 Q181,74 195,90 L195,122 Q181,129 167,122 Z",
      "M225,132 L225,100 Q239,84 253,100 L253,132 Q239,139 225,132 Z",
      "M282,158 L282,130 Q295,116 308,130 L308,158 Q295,165 282,158 Z"
    ]
  };

  const nailStage = document.getElementById("nailStage");
  const stageStatus = document.getElementById("stageStatus");
  const activeShapeBadge = document.getElementById("activeShapeBadge");
  const activeShadeBadge = document.getElementById("activeShadeBadge");
  const nailEls = ["nail1", "nail2", "nail3", "nail4"].map((id) => document.getElementById(id));
  const animateCutBtn = document.getElementById("animateCutBtn");

  document.querySelectorAll(".shape-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".shape-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const shape = btn.dataset.shape;
      const paths = NAIL_SHAPES[shape];
      nailEls.forEach((el, idx) => el.setAttribute("d", paths[idx]));
      activeShapeBadge.textContent = `Shape: ${btn.textContent}`;
      stageStatus.innerHTML = `Shaped to <strong>${btn.textContent}</strong> — ready for precision trim!`;
    });
  });

  document.querySelectorAll(".swatch-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".swatch-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const color = btn.dataset.color;
      const name = btn.dataset.name;
      nailEls.forEach((el) => el.setAttribute("fill", color));
      activeShadeBadge.textContent = `Shade: ${name}`;
      stageStatus.innerHTML = `Applied <strong>${name}</strong> Bolvita UV Gel`;
    });
  });

  let ritualRunning = false;
  animateCutBtn.addEventListener("click", () => {
    if (ritualRunning) return;
    ritualRunning = true;
    nailStage.classList.remove("is-cutting", "is-filing", "is-sparkling");
    void nailStage.offsetWidth;

    stageStatus.textContent = "Step 1/3: Precision nail cutting & trimming...";
    nailStage.classList.add("is-cutting");

    setTimeout(() => {
      nailStage.classList.remove("is-cutting");
      stageStatus.textContent = "Step 2/3: Filing & smoothing edges...";
      nailStage.classList.add("is-filing");
    }, 1150);

    setTimeout(() => {
      nailStage.classList.remove("is-filing");
      stageStatus.innerHTML = "Step 3/3: <strong>Bolvita Nail UV Gloss Sealed! ✨</strong>";
      nailStage.classList.add("is-sparkling");
    }, 2250);

    setTimeout(() => {
      nailStage.classList.remove("is-sparkling");
      ritualRunning = false;
    }, 3200);
  });

  /* ------------------------------------------------------------------------
     5. Services Grid + Pagination Dots
     ------------------------------------------------------------------------ */
  const servicesGrid = document.getElementById("servicesGrid");
  const serviceDots = document.querySelectorAll("#serviceDots .dot");

  function renderServices(page = 0) {
    const start = page * 4;
    const slice = SERVICES.slice(start, start + 4);
    servicesGrid.innerHTML = slice
      .map(
        (srv) => `
      <article class="service-card">
        <div class="service-img-wrap">
          <img src="${srv.image}" alt="${srv.title}" loading="lazy" />
        </div>
        <div class="service-body">
          <h3>${srv.title}</h3>
          <div class="service-meta">
            <span>${srv.duration}</span>
            <span class="service-price">${srv.price}</span>
          </div>
          <button class="service-book-link js-open-booking" data-service="${srv.selectValue}" type="button">
            Book Service &rarr;
          </button>
        </div>
      </article>
    `
      )
      .join("");
  }

  renderServices(0);
  serviceDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      serviceDots.forEach((d) => d.classList.remove("active"));
      dot.classList.add("active");
      renderServices(Number(dot.dataset.page));
    });
  });

  /* ------------------------------------------------------------------------
     6. Bolvita Nail Shop + Shopping Bag Drawer
     ------------------------------------------------------------------------ */
  const shopGrid = document.getElementById("shopGrid");
  const cartDrawer = document.getElementById("cartDrawer");
  const cartBackdrop = document.getElementById("cartBackdrop");
  const cartToggleBtn = document.getElementById("cartToggleBtn");
  const cartCloseBtn = document.getElementById("cartCloseBtn");
  const cartCountEl = document.getElementById("cartCount");
  const cartItemsContainer = document.getElementById("cartItemsContainer");
  const cartSubtotalEl = document.getElementById("cartSubtotal");
  const cartShippingEl = document.getElementById("cartShipping");
  const cartTotalEl = document.getElementById("cartTotal");
  const checkoutBtn = document.getElementById("checkoutBtn");

  let cart = [];

  function renderProducts(category = "all") {
    const list = category === "all" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category);
    shopGrid.innerHTML = list
      .map(
        (prod) => `
      <article class="product-card">
        <div class="product-media">
          <img src="${prod.image}" alt="${prod.name}" loading="lazy" />
          <span class="product-badge">${prod.badge}</span>
        </div>
        <div class="product-info">
          <span class="product-cat">${prod.categoryLabel}</span>
          <h3>${prod.name}</h3>
          <p class="product-desc">${prod.desc}</p>
          <div class="product-bottom">
            <span class="product-price">$${prod.price.toFixed(2)} CAD</span>
            <button class="add-cart-btn" data-add-id="${prod.id}" type="button">Add to Bag</button>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  renderProducts("all");

  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll(".filter-chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderProducts(chip.dataset.category);
    });
  });

  function toggleCart(open) {
    cartDrawer.classList.toggle("open", open);
    cartBackdrop.classList.toggle("open", open);
    cartDrawer.setAttribute("aria-hidden", String(!open));
  }

  cartToggleBtn.addEventListener("click", () => toggleCart(true));
  cartCloseBtn.addEventListener("click", () => toggleCart(false));
  cartBackdrop.addEventListener("click", () => toggleCart(false));

  function updateCartUI() {
    const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
    cartCountEl.textContent = String(totalQty);

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = `<div class="cart-empty"><p>Your Bolvita Nail bag is empty.</p><p>Add polishes or nail cutting kits to get started!</p></div>`;
      cartSubtotalEl.textContent = "$0.00";
      cartShippingEl.textContent = "$0.00";
      cartTotalEl.textContent = "$0.00";
      checkoutBtn.disabled = true;
      return;
    }

    checkoutBtn.disabled = false;
    cartItemsContainer.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div>
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-price">$${item.price.toFixed(2)} CAD</div>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" data-qty-id="${item.id}" data-delta="-1" type="button">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" data-qty-id="${item.id}" data-delta="1" type="button">+</button>
        </div>
      </div>
    `
      )
      .join("");

    const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const shipping = subtotal >= 75 ? 0 : 9.95;
    const total = subtotal + shipping;

    cartSubtotalEl.textContent = `$${subtotal.toFixed(2)} CAD`;
    cartShippingEl.textContent = shipping === 0 ? "FREE" : `$${shipping.toFixed(2)} CAD`;
    cartTotalEl.textContent = `$${total.toFixed(2)} CAD`;
  }

  updateCartUI();

  shopGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add-id]");
    if (!btn) return;
    const prod = PRODUCTS.find((p) => p.id === btn.dataset.addId);
    if (!prod) return;
    const existing = cart.find((c) => c.id === prod.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...prod, qty: 1 });
    }
    updateCartUI();
    showToast(`Added ${prod.name} to your bag`);
  });

  cartItemsContainer.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-qty-id]");
    if (!btn) return;
    const id = btn.dataset.qtyId;
    const delta = Number(btn.dataset.delta);
    const item = cart.find((c) => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((c) => c.id !== id);
    }
    updateCartUI();
  });

  /* ------------------------------------------------------------------------
     7. Outlets + Interactive Canada Leaflet Map
     ------------------------------------------------------------------------ */
  const outletsGrid = document.getElementById("outletsGrid");
  const mapStudioName = document.getElementById("mapStudioName");
  const mapStudioAddress = document.getElementById("mapStudioAddress");
  const mapStudioHours = document.getElementById("mapStudioHours");
  const mapStudioPhone = document.getElementById("mapStudioPhone");
  const mapBookBtn = document.getElementById("mapBookBtn");
  const mapDirectionsBtn = document.getElementById("mapDirectionsBtn");

  let map = null;
  const markers = {};

  function selectOutlet(outletId, panMap = true) {
    const outlet = OUTLETS.find((o) => o.id === outletId) || OUTLETS[0];
    document.querySelectorAll(".outlet-card").forEach((card) => {
      card.classList.toggle("active", card.dataset.outletId === outlet.id);
    });

    mapStudioName.textContent = outlet.name;
    mapStudioAddress.textContent = outlet.address;
    mapStudioHours.textContent = outlet.hours;
    mapStudioPhone.textContent = outlet.phone;
    mapBookBtn.dataset.studio = outlet.name;
    mapDirectionsBtn.href = `https://maps.google.com/?q=${encodeURIComponent(outlet.address)}`;

    if (map && panMap) {
      map.flyTo(outlet.coords, 11, { duration: 0.9 });
      if (markers[outlet.id]) {
        markers[outlet.id].openPopup();
      }
    }
  }

  outletsGrid.innerHTML = OUTLETS.map(
    (o, idx) => `
    <article class="outlet-card ${idx === 0 ? "active" : ""}" data-outlet-id="${o.id}" tabindex="0">
      <img src="${o.image}" alt="${o.name}" loading="lazy" />
      <div class="outlet-label">${o.city}</div>
    </article>
  `
  ).join("");

  outletsGrid.addEventListener("click", (e) => {
    const card = e.target.closest(".outlet-card");
    if (card) selectOutlet(card.dataset.outletId, true);
  });

  // Initialize Leaflet Map centered on Canada
  if (typeof L !== "undefined") {
    map = L.map("canadaMap", { scrollWheelZoom: false }).setView([50.5, -96.5], 4);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors"
    }).addTo(map);

    const pinkIcon = L.divIcon({
      className: "custom-pin",
      html: `<div style="width:18px;height:18px;border-radius:50%;background:#e91e63;border:3px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,0.4);"></div>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9]
    });

    OUTLETS.forEach((outlet) => {
      const marker = L.marker(outlet.coords, { icon: pinkIcon }).addTo(map);
      marker.bindPopup(`<strong>${outlet.name}</strong><br>${outlet.address}`);
      marker.on("click", () => selectOutlet(outlet.id, false));
      markers[outlet.id] = marker;
    });
  }
  selectOutlet("toronto", false);

  /* ------------------------------------------------------------------------
     8. Google Reviews Carousel
     ------------------------------------------------------------------------ */
  const reviewsTrack = document.getElementById("reviewsTrack");
  reviewsTrack.innerHTML = REVIEWS.map(
    (rev) => `
    <article class="review-card">
      <div class="review-top">
        <div class="reviewer-circle">${rev.initial}</div>
        <div>
          <div class="review-author">${rev.name}</div>
          <div class="review-date">${rev.date}</div>
        </div>
      </div>
      <div class="stars" aria-label="5 stars">★★★★★</div>
      <p class="review-text">${rev.text}</p>
    </article>
  `
  ).join("");

  document.getElementById("revPrev").addEventListener("click", () => {
    reviewsTrack.scrollBy({ left: -320, behavior: "smooth" });
  });
  document.getElementById("revNext").addEventListener("click", () => {
    reviewsTrack.scrollBy({ left: 320, behavior: "smooth" });
  });
  document.getElementById("openReviewToastBtn").addEventListener("click", () => {
    showToast("Thank you! Opening Google Review form for Boris Nail Shop Canada.");
  });

  /* ------------------------------------------------------------------------
     9. Modals (Booking, Franchise, Express Checkout)
     ------------------------------------------------------------------------ */
  const bookingStudioSelect = document.getElementById("bookingStudioSelect");
  const bookingServiceSelect = document.getElementById("bookingServiceSelect");
  const bookingDate = document.getElementById("bookingDate");
  if (bookingDate) {
    bookingDate.valueAsDate = new Date(Date.now() + 86400000);
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  document.addEventListener("click", (e) => {
    const bookTrigger = e.target.closest(".js-open-booking");
    if (bookTrigger) {
      e.preventDefault();
      if (bookTrigger.dataset.service) {
        bookingServiceSelect.value = bookTrigger.dataset.service;
      }
      if (bookTrigger.dataset.studio) {
        bookingStudioSelect.value = bookTrigger.dataset.studio;
      }
      document.getElementById("bookingForm").hidden = false;
      document.getElementById("bookingSuccess").hidden = true;
      openModal("bookingModal");
      toggleMobileMenu(false);
    }

    const franchiseTrigger = e.target.closest(".js-open-franchise");
    if (franchiseTrigger) {
      e.preventDefault();
      document.getElementById("franchiseForm").hidden = false;
      document.getElementById("franchiseSuccess").hidden = true;
      openModal("franchiseModal");
      toggleMobileMenu(false);
    }

    const closeBtn = e.target.closest("[data-close-modal]");
    if (closeBtn) {
      closeModal(closeBtn.dataset.closeModal);
    }

    const infoLink = e.target.closest(".js-info-link");
    if (infoLink) {
      e.preventDefault();
      showToast(`${infoLink.dataset.topic}: Protected under Canadian PIPEDA & Retail Standards.`);
    }
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop.id);
    });
  });

  // Booking Submit
  document.getElementById("bookingForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const ref = "BN-" + Math.floor(100000 + Math.random() * 900000);
    document.getElementById("bookingConfirmText").innerHTML = `
      Booking Ref <strong>${ref}</strong><br/>
      <strong>${data.get("service")}</strong> at <strong>${data.get("studio")}</strong><br/>
      on <strong>${data.get("date")}</strong> at <strong>${data.get("time")}</strong>.
    `;
    e.target.hidden = true;
    document.getElementById("bookingSuccess").hidden = false;
  });

  // Franchise Submit
  document.getElementById("franchiseForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    document.getElementById("franchiseConfirmText").innerHTML = `
      Thank you, <strong>${data.get("name")}</strong>! Our Canadian Franchise team will send the Boris &amp; Bolvita Nail prospectus for <strong>${data.get("city")}</strong> to <strong>${data.get("email")}</strong>.
    `;
    e.target.hidden = true;
    document.getElementById("franchiseSuccess").hidden = false;
  });

  // Checkout Flow
  checkoutBtn.addEventListener("click", () => {
    toggleCart(false);
    document.getElementById("checkoutForm").hidden = false;
    document.getElementById("checkoutSuccess").hidden = true;
    document.getElementById("checkoutSummaryLine").textContent = `Order Total: ${cartTotalEl.textContent} (Ships from Toronto, ON)`;
    openModal("checkoutModal");
  });

  document.getElementById("checkoutForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(e.target);
    const orderId = "BOL-" + Math.floor(10000 + Math.random() * 90000);
    document.getElementById("checkoutConfirmText").innerHTML = `
      Order <strong>${orderId}</strong> confirmed for <strong>${data.get("name")}</strong>!<br/>
      Your Bolvita Nail package is preparing for dispatch to <strong>${data.get("address")}</strong> (${data.get("postal")}).
    `;
    cart = [];
    updateCartUI();
    e.target.hidden = true;
    document.getElementById("checkoutSuccess").hidden = false;
  });

  /* ------------------------------------------------------------------------
     10. Scroll Reveal & Animated Stat Counters
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target);
        const suffix = el.dataset.suffix || "";
        const duration = 1400;
        const start = performance.now();

        function step(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.floor(target * eased);
          el.textContent = current.toLocaleString("en-CA") + suffix;
          if (progress < 1) requestAnimationFrame(step);
        }
        requestAnimationFrame(step);
        statObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  document.querySelectorAll(".stat-number").forEach((el) => statObserver.observe(el));
});
