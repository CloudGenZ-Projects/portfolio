/* ==========================================================================
   Voloris Collision Repair Shop & Auto Mechs — Theme 5 Interactive Script
   ========================================================================== */

(() => {
  "use strict";

  // -------------------- DATA: SERVICES --------------------
  const SERVICES_DATA = {
    collision: [
      {
        badge: "I-CAR Gold Class",
        title: "Unibody & 3D Laser Frame Straightening",
        desc: "Millimetre-accurate structural pulls using computerized Car-O-Liner measuring systems for aluminum and ultra-high-strength steel.",
        metaLeft: "Turnaround: 2–5 Days",
        metaRight: "Lifetime Warranty",
      },
      {
        badge: "Waterborne Booth",
        title: "Spectrophotometer Paint & Clearcoat",
        desc: "OEM-matched basecoat/clearcoat refinishing inside heated downdraft booths built to resist Canadian road salt and UV fade.",
        metaLeft: "Turnaround: 1–3 Days",
        metaRight: "Factory Gloss Match",
      },
      {
        badge: "Paintless & Panel",
        title: "Bumper, Fender & Hail Dent Restoration",
        desc: "OEM panel replacement or paintless dent repair (PDR) for Alberta hailstorms, parking lot dings, and rear-end impacts.",
        metaLeft: "Turnaround: 24–48 Hrs",
        metaRight: "Direct Insurance",
      },
      {
        badge: "Auto Glass",
        title: "OEM Windshield & Acoustic Glass",
        desc: "Factory laminated windshield replacement with rain-sensor bonding and immediate forward-camera recalibration.",
        metaLeft: "Turnaround: Same Day",
        metaRight: "ADAS Verified",
      },
    ],
    mechs: [
      {
        badge: "Auto Mechs Bay",
        title: "Red Seal Engine & Drivetrain Diagnostics",
        desc: "Full OBD-II oscilloscope diagnostics, timing components, cooling systems, and transmission service for all makes.",
        metaLeft: "Same-Day Scan",
        metaRight: "Red Seal Certified",
      },
      {
        badge: "Auto Mechs Bay",
        title: "ABS Brakes, Rotors & Suspension Rebuild",
        desc: "Post-collision control arms, struts, wheel bearings, and salt-resistant coated brake assemblies.",
        metaLeft: "Turnaround: 3–6 Hrs",
        metaRight: "2-Yr / 40,000 km",
      },
      {
        badge: "Auto Mechs Bay",
        title: "4-Wheel Laser Alignment & Steering",
        desc: "Precision camber, caster, and toe calibration after curb impacts, pothole damage, or suspension replacement.",
        metaLeft: "Turnaround: 90 Mins",
        metaRight: "Printout Included",
      },
      {
        badge: "Auto Mechs Bay",
        title: "Hybrid & EV High-Voltage Mechanical Care",
        desc: "Insulated high-voltage thermal management, regenerative braking service, and battery-tray structural checks.",
        metaLeft: "EV Certified Techs",
        metaRight: "OEM Spec",
      },
    ],
    adas: [
      {
        badge: "Safety Tech",
        title: "EyeSight & Forward Camera Calibration",
        desc: "Static target & dynamic road recalibration for lane-keep assist, automatic emergency braking, and adaptive cruise.",
        metaLeft: "Required Post-Impact",
        metaRight: "OEM Target Board",
      },
      {
        badge: "Radar & Sonar",
        title: "Blind-Spot & Rear Cross-Traffic Radar",
        desc: "Bumper-mounted millimeter-wave radar alignment and ultrasonic parking sensor verification.",
        metaLeft: "Turnaround: 2 Hrs",
        metaRight: "Report Provided",
      },
      {
        badge: "Canadian Winter",
        title: "60-Point Winterization & Rust Shield",
        desc: "Battery load test, -40°C coolant flush, winter tire mount & balance, and underbody salt-shield treatment.",
        metaLeft: "From $149 CAD",
        metaRight: "All Provinces",
      },
    ],
  };

  // -------------------- DATA: GALLERY --------------------
  const GALLERY_DATA = [
    {
      id: "gal-1",
      category: "collision",
      tag: "Collision & Body",
      title: "2024 AWD SUV Rear Quarter & Tailgate Rebuild",
      city: "Toronto, ON",
      img: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=900&q=80",
      desc: "Replaced OEM rear quarter panel, bumper reinforcement, and blind-spot radar bracket with full spectrophotometer tri-coat pearl blend.",
      meta: "Duration: 4 Days • Insurer: Intact • Warranty: Lifetime",
    },
    {
      id: "gal-2",
      category: "mechs",
      tag: "Auto Mechs",
      title: "Front Subframe, Strut & Laser Alignment",
      city: "Calgary, AB",
      img: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80",
      desc: "Post-curb impact mechanical restoration by Auto Mechs Red Seal techs: new lower control arm, steering knuckle, and 4-wheel laser alignment.",
      meta: "Duration: 1 Day • Auto Mechs Bay • 60-Point Pass",
    },
    {
      id: "gal-3",
      category: "paint",
      tag: "Paint & Refinish",
      title: "Waterborne Metallic Clearcoat Booth Finish",
      city: "Vancouver, BC",
      img: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80",
      desc: "Multi-stage waterborne refinish cured at 60°C in our downdraft booth with zero orange peel and factory-spec gloss readings.",
      meta: "Duration: 2 Days • Eco Waterborne • Lifetime Finish",
    },
    {
      id: "gal-4",
      category: "before-after",
      tag: "Before & After",
      title: "Front-End Impact & Radiator Core Restoration",
      city: "Montreal, QC",
      img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80",
      desc: "Complete front bumper, LED headlamp, condenser, and forward-radar calibration restored to pre-collision factory tolerances.",
      meta: "Duration: 5 Days • OEM Parts • ADAS Calibrated",
    },
    {
      id: "gal-5",
      category: "mechs",
      tag: "Auto Mechs",
      title: "Coated Rotor Brake & Diagnostic Overhaul",
      city: "Ottawa, ON",
      img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80",
      desc: "Salt-resistant Geomet-coated rotors, ceramic pads, brake fluid flush, and ABS wheel-speed sensor replacement.",
      meta: "Duration: 4 Hours • Auto Mechs Express • 2-Yr Warranty",
    },
    {
      id: "gal-6",
      category: "paint",
      tag: "Paint & Refinish",
      title: "3M Paint Protection Film & Ceramic Coat",
      city: "Edmonton, AB",
      img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80",
      desc: "Full hood, fender, and mirror PPF wrap protecting against highway gravel and winter sand across Alberta.",
      meta: "Duration: 1 Day • Self-Healing Film • 10-Yr Warranty",
    },
  ];

  // -------------------- DATA: SHOP PRODUCTS --------------------
  const SHOP_DATA = [
    {
      id: "shop-1",
      category: "mechs-packages",
      badge: "Auto Mechs Package",
      title: "60-Point Winterization & Synthetic Oil",
      desc: "Full synthetic 0W-20/5W-30 oil change, -40°C coolant check, battery load test, and underbody inspection.",
      price: 149.0,
      img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "shop-2",
      category: "mechs-packages",
      badge: "Auto Mechs Package",
      title: "4-Wheel Laser Alignment & Suspension Check",
      desc: "Precision laser toe/camber/caster adjustment plus tie-rod, ball joint, and strut inspection.",
      price: 139.0,
      img: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "shop-3",
      category: "collision-parts",
      badge: "OEM Body Part",
      title: "OEM Primed Front Bumper Cover + Clips",
      desc: "Factory-stamped bumper fascia with sensor cutouts and OEM mounting hardware (paint-to-match optional).",
      price: 485.0,
      img: "https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "shop-4",
      category: "collision-parts",
      badge: "OEM Safety Part",
      title: "ADAS Radar & Forward Camera Calibration",
      desc: "Complete OEM target-board calibration after windshield, bumper, or suspension repairs.",
      price: 295.0,
      img: "https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "shop-5",
      category: "protection",
      badge: "Paint & Winter Care",
      title: "3M Pro Paint Protection Film (Front Kit)",
      desc: "Laser-cut self-healing clear film for hood leading edge, bumper, and side mirrors.",
      price: 620.0,
      img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80",
    },
    {
      id: "shop-6",
      category: "protection",
      badge: "Paint & Winter Care",
      title: "Canadian Salt-Shield Undercoating & Ceramic",
      desc: "Dripless corrosion inhibitor for frame rails plus hydrophobic 2-year paint sealant.",
      price: 279.0,
      img: "https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=800&q=80",
    },
  ];

  // -------------------- DATA: CANADIAN CITIES ONLY --------------------
  const LOCATIONS_DATA = [
    {
      city: "Toronto",
      province: "ON",
      name: "Voloris & Auto Mechs — Toronto Midtown",
      address: "1420 Caledonia Rd, North York, ON M6A 2W5",
      phone: "(416) 555-0142",
      hours: "Mon–Fri 7:30 AM – 6:00 PM • Sat 8:30 AM – 3:00 PM",
      badges: "Collision + Auto Mechs + EV Bay",
    },
    {
      city: "Vancouver",
      province: "BC",
      name: "Voloris & Auto Mechs — Vancouver Terminal",
      address: "385 Terminal Ave, Vancouver, BC V6A 2L7",
      phone: "(604) 555-0188",
      hours: "Mon–Fri 7:30 AM – 6:00 PM • Sat 9:00 AM – 2:00 PM",
      badges: "ICBC c.a.r. shop VALET + Auto Mechs",
    },
    {
      city: "Calgary",
      province: "AB",
      name: "Voloris & Auto Mechs — Calgary South",
      address: "5810 Macleod Trail SW, Calgary, AB T2H 0J8",
      phone: "(403) 555-0164",
      hours: "Mon–Fri 7:30 AM – 6:00 PM • Sat 8:30 AM – 3:00 PM",
      badges: "Hail PDR + Frame + Auto Mechs",
    },
    {
      city: "Montreal",
      province: "QC",
      name: "Voloris & Auto Mechs — Montreal West",
      address: "7450 Rue Saint-Jacques, Montreal, QC H4B 1W3",
      phone: "(514) 555-0129",
      hours: "Mon–Fri 7:30 AM – 5:30 PM • Sat 9:00 AM – 1:00 PM",
      badges: "Bilingual Service • ADAS + Mechs",
    },
    {
      city: "Ottawa",
      province: "ON",
      name: "Voloris & Auto Mechs — Ottawa East",
      address: "1925 St. Laurent Blvd, Ottawa, ON K1G 1A3",
      phone: "(613) 555-0173",
      hours: "Mon–Fri 7:30 AM – 6:00 PM • Sat 8:30 AM – 2:00 PM",
      badges: "Collision + Red Seal Mechanical",
    },
    {
      city: "Edmonton",
      province: "AB",
      name: "Voloris & Auto Mechs — Edmonton Yellowhead",
      address: "12640 Yellowhead Trail NW, Edmonton, AB T5L 3B9",
      phone: "(780) 555-0151",
      hours: "Mon–Fri 7:30 AM – 6:00 PM • Sat 9:00 AM – 3:00 PM",
      badges: "Winterization + Heavy Collision",
    },
    {
      city: "Mississauga",
      province: "ON",
      name: "Voloris & Auto Mechs — Mississauga Dixie",
      address: "5120 Dixie Rd, Mississauga, ON L4W 4J7",
      phone: "(905) 555-0194",
      hours: "Mon–Fri 7:30 AM – 6:00 PM • Sat 8:30 AM – 3:00 PM",
      badges: "Aluminum Certified + Auto Mechs",
    },
    {
      city: "Winnipeg",
      province: "MB",
      name: "Voloris & Auto Mechs — Winnipeg Pembina",
      address: "2180 Pembina Hwy, Winnipeg, MB R3T 2G9",
      phone: "(204) 555-0118",
      hours: "Mon–Fri 8:00 AM – 5:30 PM • Sat 9:00 AM – 2:00 PM",
      badges: "MPI Direct + Auto Mechs Diagnostics",
    },
  ];

  // -------------------- STATE --------------------
  let cart = [];
  let currentTourStage = 1;

  // -------------------- HELPERS --------------------
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  function formatCAD(amount) {
    return `$${amount.toFixed(2)} CAD`;
  }

  // -------------------- SCROLL PROGRESS & REVEAL --------------------
  const scrollProgress = $("#scrollProgress");
  window.addEventListener(
    "scroll",
    () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      if (scrollProgress) scrollProgress.style.width = `${Math.min(100, pct)}%`;
    },
    { passive: true }
  );

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  $$(".reveal").forEach((el) => revealObserver.observe(el));

  // Animated Stat Counters
  const statObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target || "0", 10);
        let current = 0;
        const step = Math.max(1, Math.ceil(target / 35));
        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            el.textContent = String(target);
            clearInterval(timer);
          } else {
            el.textContent = String(current);
          }
        }, 25);
        statObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  $$(".stat-value").forEach((el) => statObserver.observe(el));

  // -------------------- NAVBAR: SEARCH, DROPDOWN & MOBILE DRAWER --------------------
  const searchToggleBtn = $("#searchToggleBtn");
  const searchDrawer = $("#searchDrawer");
  const searchCloseBtn = $("#searchCloseBtn");
  const siteSearchInput = $("#siteSearchInput");
  const searchResults = $("#searchResults");

  function toggleSearch(open) {
    const isOpen = open ?? searchDrawer.hidden;
    searchDrawer.hidden = !isOpen;
    searchToggleBtn.setAttribute("aria-expanded", String(isOpen));
    if (isOpen) {
      siteSearchInput.focus();
      renderSearchResults("");
    }
  }

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const items = [
      ...LOCATIONS_DATA.map((l) => ({
        title: `${l.city}, ${l.province}`,
        sub: l.name,
        href: "#locations",
      })),
      ...SHOP_DATA.map((p) => ({
        title: p.title,
        sub: `${p.badge} • ${formatCAD(p.price)}`,
        href: "#parts-shop",
      })),
      ...Object.values(SERVICES_DATA)
        .flat()
        .map((s) => ({
          title: s.title,
          sub: s.badge,
          href: "#auto-mechs",
        })),
    ];

    const filtered = q
      ? items.filter((i) => i.title.toLowerCase().includes(q) || i.sub.toLowerCase().includes(q)).slice(0, 6)
      : items.slice(0, 4);

    searchResults.innerHTML = filtered.length
      ? filtered
          .map(
            (i) =>
              `<a href="${i.href}" class="search-result-item"><strong>${i.title}</strong><span>${i.sub}</span></a>`
          )
          .join("")
      : `<div class="search-result-item"><span>No matches found. Try "Toronto", "Brake", or "ADAS".</span></div>`;

    $$(".search-result-item", searchResults).forEach((link) => {
      link.addEventListener("click", () => toggleSearch(false));
    });
  }

  searchToggleBtn?.addEventListener("click", () => toggleSearch());
  searchCloseBtn?.addEventListener("click", () => toggleSearch(false));
  siteSearchInput?.addEventListener("input", (e) => renderSearchResults(e.target.value));

  // Sub-Navbar Chevron Dropdown (Matches Screenshot 10)
  const subDropdownBtn = $("#subDropdownBtn");
  const subDropdownPanel = $("#subDropdownPanel");

  subDropdownBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const isHidden = subDropdownPanel.hidden;
    subDropdownPanel.hidden = !isHidden;
    subDropdownBtn.setAttribute("aria-expanded", String(isHidden));
  });

  document.addEventListener("click", (e) => {
    if (subDropdownPanel && !subDropdownPanel.hidden && !e.target.closest(".sub-dropdown-wrap")) {
      subDropdownPanel.hidden = true;
      subDropdownBtn.setAttribute("aria-expanded", "false");
    }
  });

  $$(".dropdown-item", subDropdownPanel).forEach((item) => {
    item.addEventListener("click", () => {
      subDropdownPanel.hidden = true;
      subDropdownBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Mobile Drawer
  const hamburgerBtn = $("#hamburgerBtn");
  const mobileDrawer = $("#mobileDrawer");
  const mobileBackdrop = $("#mobileBackdrop");
  const mobileCloseBtn = $("#mobileCloseBtn");

  function setMobileDrawer(open) {
    mobileDrawer.hidden = !open;
    mobileBackdrop.hidden = !open;
    hamburgerBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  hamburgerBtn?.addEventListener("click", () => setMobileDrawer(true));
  mobileCloseBtn?.addEventListener("click", () => setMobileDrawer(false));
  mobileBackdrop?.addEventListener("click", () => setMobileDrawer(false));
  $$(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => setMobileDrawer(false));
  });

  // -------------------- ACCORDIONS --------------------
  $$(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".accordion-item");
      const isOpen = item.classList.contains("open");
      item.classList.toggle("open", !isOpen);
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });

  // -------------------- SERVICES TABS --------------------
  const servicesGrid = $("#servicesGrid");
  function renderServices(tabKey) {
    const list = SERVICES_DATA[tabKey] || SERVICES_DATA.collision;
    servicesGrid.innerHTML = list
      .map(
        (s) => `
      <article class="service-card">
        <div>
          <span class="card-badge">${s.badge}</span>
          <h3 style="margin-top:10px;">${s.title}</h3>
          <p style="margin-top:8px;">${s.desc}</p>
        </div>
        <div class="card-meta-row">
          <span>${s.metaLeft}</span>
          <span style="color:#0066cc;">${s.metaRight}</span>
        </div>
      </article>`
      )
      .join("");
  }

  $$(".service-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      $$(".service-tab").forEach((t) => {
        t.classList.remove("active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");
      renderServices(tab.dataset.tab);
    });
  });
  renderServices("collision");

  // -------------------- GALLERY + LIGHTBOX --------------------
  const galleryGrid = $("#galleryGrid");
  const lightboxModal = $("#lightboxModal");
  const lightboxImg = $("#lightboxImg");
  const lightboxTag = $("#lightboxTag");
  const lightboxTitle = $("#lightboxTitle");
  const lightboxDesc = $("#lightboxDesc");
  const lightboxMeta = $("#lightboxMeta");

  function renderGallery(filter = "all") {
    const items = filter === "all" ? GALLERY_DATA : GALLERY_DATA.filter((g) => g.category === filter);
    galleryGrid.innerHTML = items
      .map(
        (g) => `
      <article class="gallery-card" data-id="${g.id}" tabindex="0" role="button" aria-label="Inspect ${g.title}">
        <img src="${g.img}" alt="${g.title}" loading="lazy" />
        <div class="gallery-overlay">
          <span class="gallery-tag">${g.tag}</span>
          <h3>${g.title}</h3>
          <span class="gallery-city">${g.city}</span>
        </div>
      </article>`
      )
      .join("");

    $$(".gallery-card", galleryGrid).forEach((card) => {
      const openItem = () => {
        const item = GALLERY_DATA.find((g) => g.id === card.dataset.id);
        if (!item) return;
        lightboxImg.src = item.img;
        lightboxImg.alt = item.title;
        lightboxTag.textContent = `${item.tag} • ${item.city}`;
        lightboxTitle.textContent = item.title;
        lightboxDesc.textContent = item.desc;
        lightboxMeta.innerHTML = `<strong style="font-size:0.86rem;color:#0066cc;">${item.meta}</strong>`;
        lightboxModal.hidden = false;
      };
      card.addEventListener("click", openItem);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openItem();
        }
      });
    });
  }

  $$("[data-gallery-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("[data-gallery-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderGallery(btn.dataset.galleryFilter);
    });
  });
  renderGallery("all");

  $("#closeLightboxBtn")?.addEventListener("click", () => (lightboxModal.hidden = true));
  lightboxModal?.addEventListener("click", (e) => {
    if (e.target === lightboxModal) lightboxModal.hidden = true;
  });

  // -------------------- SHOP & CART DRAWER --------------------
  const shopGrid = $("#shopGrid");
  const cartDrawer = $("#cartDrawer");
  const cartBackdrop = $("#cartBackdrop");
  const cartItemsContainer = $("#cartItemsContainer");
  const headerCartCount = $("#headerCartCount");
  const sectionCartCount = $("#sectionCartCount");
  const cartSubtotal = $("#cartSubtotal");
  const cartTax = $("#cartTax");
  const cartTotal = $("#cartTotal");
  const cartCheckoutMsg = $("#cartCheckoutMsg");

  function updateCartUI() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    headerCartCount.textContent = String(count);
    sectionCartCount.textContent = String(count);

    if (!cart.length) {
      cartItemsContainer.innerHTML = `<p style="color:#64748b;text-align:center;margin-top:32px;">Your Voloris &amp; Auto Mechs cart is empty. Add OEM parts or service packages from the shop.</p>`;
      cartSubtotal.textContent = "$0.00 CAD";
      cartTax.textContent = "$0.00 CAD";
      cartTotal.textContent = "$0.00 CAD";
      return;
    }

    cartItemsContainer.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <div>
          <strong style="font-size:0.92rem;display:block;">${item.title}</strong>
          <span style="font-size:0.82rem;color:#475569;">${formatCAD(item.price)}</span>
        </div>
        <div class="cart-item-qty">
          <button type="button" class="qty-btn" data-qty="-1" data-id="${item.id}" aria-label="Decrease quantity">-</button>
          <span>${item.qty}</span>
          <button type="button" class="qty-btn" data-qty="1" data-id="${item.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>`
      )
      .join("");

    const sub = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const tax = sub * 0.13;
    cartSubtotal.textContent = formatCAD(sub);
    cartTax.textContent = formatCAD(tax);
    cartTotal.textContent = formatCAD(sub + tax);

    $$(".qty-btn", cartItemsContainer).forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        const delta = parseInt(btn.dataset.qty, 10);
        const found = cart.find((c) => c.id === id);
        if (!found) return;
        found.qty += delta;
        if (found.qty <= 0) cart = cart.filter((c) => c.id !== id);
        updateCartUI();
      });
    });
  }

  function setCartDrawer(open) {
    cartDrawer.hidden = !open;
    cartBackdrop.hidden = !open;
    if (open) cartCheckoutMsg.textContent = "";
  }

  function renderShop(filter = "all") {
    const items = filter === "all" ? SHOP_DATA : SHOP_DATA.filter((p) => p.category === filter);
    shopGrid.innerHTML = items
      .map(
        (p) => `
      <article class="shop-card">
        <div>
          <div class="shop-img-wrap">
            <img src="${p.img}" alt="${p.title}" loading="lazy" />
          </div>
          <span class="card-badge" style="margin-top:12px;">${p.badge}</span>
          <h3 style="margin-top:8px;">${p.title}</h3>
          <p style="margin-top:6px;">${p.desc}</p>
        </div>
        <div class="card-meta-row">
          <span class="shop-price">${formatCAD(p.price)}</span>
          <button type="button" class="add-cart-btn" data-add-id="${p.id}">Add to Cart</button>
        </div>
      </article>`
      )
      .join("");

    $$("[data-add-id]", shopGrid).forEach((btn) => {
      btn.addEventListener("click", () => {
        const prod = SHOP_DATA.find((p) => p.id === btn.dataset.addId);
        if (!prod) return;
        const existing = cart.find((c) => c.id === prod.id);
        if (existing) existing.qty += 1;
        else cart.push({ ...prod, qty: 1 });
        updateCartUI();
        setCartDrawer(true);
      });
    });
  }

  $$("[data-shop-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      $$("[data-shop-filter]").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderShop(btn.dataset.shopFilter);
    });
  });

  $("#headerCartBtn")?.addEventListener("click", () => setCartDrawer(true));
  $("#shopSectionCartBtn")?.addEventListener("click", () => setCartDrawer(true));
  $("#closeCartBtn")?.addEventListener("click", () => setCartDrawer(false));
  cartBackdrop?.addEventListener("click", () => setCartDrawer(false));

  $("#checkoutCartBtn")?.addEventListener("click", () => {
    if (!cart.length) {
      cartCheckoutMsg.textContent = "Please add at least one part or service package first.";
      return;
    }
    cartCheckoutMsg.textContent =
      "Reservation confirmed! Your selected Canadian Voloris & Auto Mechs hub will contact you within 2 hours.";
    cart = [];
    updateCartUI();
  });

  renderShop("all");
  updateCartUI();

  // -------------------- CANADIAN LOCATIONS --------------------
  const locationsGrid = $("#locationsGrid");
  const estCitySelect = $("#estCity");

  function renderLocations(cityFilter = "all") {
    const list =
      cityFilter === "all" ? LOCATIONS_DATA : LOCATIONS_DATA.filter((l) => l.city === cityFilter);
    locationsGrid.innerHTML = list
      .map(
        (l) => `
      <article class="location-card">
        <div>
          <span class="card-badge">${l.city}, ${l.province}</span>
          <h3 style="margin-top:10px;">${l.name}</h3>
          <p style="margin-top:6px;">${l.address}</p>
          <p style="margin-top:4px;font-weight:600;color:#1e293b;">${l.phone}</p>
          <p style="margin-top:4px;font-size:0.82rem;">${l.hours}</p>
        </div>
        <div class="card-meta-row">
          <span style="font-size:0.78rem;color:#475569;">${l.badges}</span>
          <a href="#estimate-section" class="inline-blue-link book-hub-link" data-hub="${l.city}, ${l.province}">Book Hub</a>
        </div>
      </article>`
      )
      .join("");

    $$(".book-hub-link", locationsGrid).forEach((link) => {
      link.addEventListener("click", () => {
        if (estCitySelect) estCitySelect.value = link.dataset.hub;
      });
    });
  }

  $$(".city-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      $$(".city-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      renderLocations(pill.dataset.city);
    });
  });
  renderLocations("all");

  // -------------------- VIDEO / 4-STAGE PROCESS TOUR MODAL --------------------
  const videoModal = $("#videoModal");
  const openVideoModalBtn = $("#openVideoModalBtn");
  const closeVideoModalBtn = $("#closeVideoModalBtn");

  function showTourStage(stageNum) {
    currentTourStage = stageNum;
    $$(".tour-stage").forEach((el) => {
      el.classList.toggle("active", Number(el.dataset.stage) === currentTourStage);
    });
  }

  openVideoModalBtn?.addEventListener("click", () => {
    showTourStage(1);
    videoModal.hidden = false;
  });
  openVideoModalBtn?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      showTourStage(1);
      videoModal.hidden = false;
    }
  });
  closeVideoModalBtn?.addEventListener("click", () => (videoModal.hidden = true));
  videoModal?.addEventListener("click", (e) => {
    if (e.target === videoModal) videoModal.hidden = true;
  });

  $("#prevStageBtn")?.addEventListener("click", () => {
    showTourStage(currentTourStage > 1 ? currentTourStage - 1 : 4);
  });
  $("#nextStageBtn")?.addEventListener("click", () => {
    showTourStage(currentTourStage < 4 ? currentTourStage + 1 : 1);
  });

  // -------------------- COOKIE MODAL & BACK TO TOP --------------------
  const cookieModal = $("#cookieModal");
  $("#openCookieModalBtn")?.addEventListener("click", () => (cookieModal.hidden = false));
  $("#cookieEssentialBtn")?.addEventListener("click", () => (cookieModal.hidden = true));
  $("#cookieAcceptAllBtn")?.addEventListener("click", () => (cookieModal.hidden = true));
  cookieModal?.addEventListener("click", (e) => {
    if (e.target === cookieModal) cookieModal.hidden = true;
  });

  $("#backToTopBtn")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // -------------------- ESTIMATE FORM --------------------
  const estimateForm = $("#estimateForm");
  const estimateFeedback = $("#estimateFeedback");

  estimateForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#estName").value.trim();
    const phone = $("#estPhone").value.trim();
    const city = $("#estCity").value;
    const service = $("#estService").value;

    if (!name || !phone) {
      estimateFeedback.className = "form-feedback error";
      estimateFeedback.textContent = "Please enter your full name and phone number.";
      return;
    }

    estimateFeedback.className = "form-feedback success";
    estimateFeedback.textContent = `Thank you, ${name}! Your ${service} request for our ${city} hub has been logged. An advisor will call ${phone} shortly.`;
    estimateForm.reset();
  });

  // Close modals/drawers on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (!lightboxModal.hidden) lightboxModal.hidden = true;
    if (!videoModal.hidden) videoModal.hidden = true;
    if (!cookieModal.hidden) cookieModal.hidden = true;
    if (!cartDrawer.hidden) setCartDrawer(false);
    if (!mobileDrawer.hidden) setMobileDrawer(false);
    if (!searchDrawer.hidden) toggleSearch(false);
  });
})();
