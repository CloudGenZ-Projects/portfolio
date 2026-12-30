/* ==========================================================================
   Voimo Auto — Auto Detailing & Auto Mechs Repair (Canada)
   Theme 5: Interactive Logic, Animations, Shop & End-to-End Booking System
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DATA CATALOGS (Canadian Cities, Services, Packages, Shop Products)
     ------------------------------------------------------------------------ */
  const SERVICES_DATA = [
    { id: 'hand-wash', cat: 'exterior', label: 'Exterior Detailing', title: 'Hand Wash & Foam Bath', desc: 'Two-bucket pH-neutral snow foam wash with plush microfiber drying.', price: 69, time: '1 hr' },
    { id: 'decon', cat: 'exterior', label: 'Exterior Detailing', title: 'Paint Decontamination', desc: 'Iron fallout & road-salt brine removal for Canadian winter protection.', price: 89, time: '1.5 hrs' },
    { id: 'clay-bar', cat: 'exterior', label: 'Exterior Detailing', title: 'Clay Bar Treatment', desc: 'Fine-grade claying to pull embedded rail dust and tree sap from clearcoat.', price: 95, time: '1.5 hrs' },
    { id: 'polishing', cat: 'exterior', label: 'Exterior Detailing', title: 'Paint Polishing & Waxing', desc: 'Single-stage gloss enhancement followed by carnauba-polymer wax.', price: 149, time: '2.5 hrs' },
    { id: 'deep-clean', cat: 'exterior', label: 'Interior Detailing', title: 'Interior Deep Cleaning', desc: 'Steam sanitization of vents, console, leather conditioning & carpet extraction.', price: 139, time: '2.5 hrs' },
    { id: 'seat-shampoo', cat: 'exterior', label: 'Interior Detailing', title: 'Hot-Water Seat Shampooing', desc: 'Deep stain, salt-ring, and odour extraction for cloth or perforated seats.', price: 95, time: '1.5 hrs' },

    { id: 'scratch-rem', cat: 'correction', label: 'Paint Correction', title: 'Scratch Removal', desc: 'Targeted wet-sanding and compounding to level clearcoat scratches.', price: 165, time: '3 hrs' },
    { id: 'swirl-rem', cat: 'correction', label: 'Paint Correction', title: 'Swirl Removal', desc: 'Eliminate spider-webbing and brush-wash haze for deep optical clarity.', price: 249, time: '4 hrs' },
    { id: 'machine-polish', cat: 'correction', label: 'Paint Correction', title: 'Multi-Stage Machine Polishing', desc: 'Two-step cut and jeweling polish for 85–95% defect correction.', price: 349, time: '6 hrs' },
    { id: 'paint-restore', cat: 'correction', label: 'Paint Correction', title: 'Paint Restoration & Ceramic', desc: 'Full oxidation reversal sealed with 9H ceramic gloss coat.', price: 549, time: '1 day' },

    { id: 'full-ppf', cat: 'ppf', label: 'Paint Protection Film', title: 'Full-Body PPF', desc: 'Edge-wrapped self-healing 8-mil urethane film covering every painted panel.', price: 3890, time: '3 days' },
    { id: 'partial-ppf', cat: 'ppf', label: 'Paint Protection Film', title: 'Partial Front PPF', desc: 'Bumper, partial hood, fenders, mirrors & rockers shielded from gravel.', price: 1190, time: '1 day' },
    { id: 'headlight-ppf', cat: 'ppf', label: 'Paint Protection Film', title: 'Headlight Protection Film', desc: 'UV-stable impact film preventing lens yellowing and stone cracks.', price: 179, time: '1 hr' },
    { id: 'door-edge-ppf', cat: 'ppf', label: 'Paint Protection Film', title: 'Door Edge Protection', desc: 'Precision-cut film guards for door edges, cups & rear trunk sill.', price: 110, time: '45 min' },
    { id: 'engine-bay', cat: 'ppf', label: 'Specialty Detailing', title: 'Engine Bay Cleaning', desc: 'Low-moisture steam degreasing and OEM satin dressing on plastics.', price: 65, time: '45 min' },
    { id: 'headlight-rest', cat: 'ppf', label: 'Specialty Detailing', title: 'Headlight Restoration', desc: 'Multi-grit sanding, rotary polish & UV ceramic clearcoat seal.', price: 85, time: '1 hr' },
    { id: 'wheel-detail', cat: 'ppf', label: 'Specialty Detailing', title: 'Wheel & Caliper Detailing', desc: 'Deep barrel iron decontamination, tire dressing & wheel face sealant.', price: 75, time: '1 hr' },
    { id: 'glass-treat', cat: 'ppf', label: 'Specialty Detailing', title: 'Hydrophobic Glass Treatment', desc: 'Rain-repellent ceramic glass coating for snow, sleet & night visibility.', price: 60, time: '45 min' },

    { id: 'mechs-diag', cat: 'mechs', label: 'Auto Mechs Repair', title: 'Full Diagnostics & ADAS Calibration', desc: 'OBD-II fault scanning, sensor alignment & ADAS camera calibration.', price: 145, time: '1.5 hrs' },
    { id: 'mechs-brakes', cat: 'mechs', label: 'Auto Mechs Repair', title: 'Brake, Rotor & Suspension Service', desc: 'Licensed Auto Mechs inspection, pad/rotor replacement & rust-belt prep.', price: 189, time: '2 hrs' },
    { id: 'mechs-pdr', cat: 'mechs', label: 'Auto Mechs Repair', title: 'Paintless Dent Repair (PDR)', desc: 'Preserve factory paint while removing door dings and hail dents.', price: 160, time: '2 hrs' },
    { id: 'mechs-glass', cat: 'mechs', label: 'Auto Mechs Repair', title: 'Auto Glass & Windshield Replacement', desc: 'OEM-spec windshield replacement with recalibration across Canada.', price: 320, time: '2.5 hrs' }
  ];

  const VEHICLE_MULTIPLIERS = {
    Sedan: 1.0,
    SUV: 1.22,
    Hatchback: 0.94,
    Luxury: 1.35
  };

  const PACKAGES_DATA = [
    {
      id: 'basic',
      name: 'Basic',
      duration: '1.5 hrs',
      basePrice: 129,
      image: 'assets/gallery-studio.jpg',
      featured: false,
      features: [
        'Exterior hand wash & foam bath',
        'Interior vacuum & floor mat wipe',
        'Tire shine & rim face wash',
        'Streak-free interior glass clean'
      ]
    },
    {
      id: 'premium',
      name: 'Premium',
      duration: '3.5 hrs',
      basePrice: 229,
      image: 'assets/gallery-interior.jpg',
      featured: true,
      badge: 'Most Popular',
      features: [
        'Interior + exterior deep cleaning',
        'Paint decontamination & clay bar',
        'Hot-water seat shampooing',
        'Carnauba wax & leather conditioning'
      ]
    },
    {
      id: 'ultimate',
      name: 'Ultimate',
      duration: '6 hrs',
      basePrice: 449,
      image: 'assets/gallery-correction.jpg',
      featured: false,
      features: [
        'Full detailing + paint protection',
        'Swirl & light scratch removal',
        'Engine bay & wheel barrel detail',
        '1-year hydrophobic paint sealant'
      ]
    },
    {
      id: 'ceramic',
      name: 'Ceramic',
      duration: '1–2 days',
      basePrice: 899,
      image: 'assets/gallery-ceramic.jpg',
      featured: false,
      badge: '10-Yr Shield',
      features: [
        'Professional 9H ceramic coating',
        '2-stage machine paint correction',
        'Hydrophobic glass & wheel coat',
        'Door edge PPF & winter salt shield'
      ]
    },
    {
      id: 'custom',
      name: 'Custom',
      duration: 'Flexible',
      basePrice: 99,
      image: 'assets/gallery-ppf.jpg',
      featured: false,
      features: [
        'Customer-selected services',
        'Mix Detailing, PPF & Auto Mechs',
        'Add Engine Bay, Glass or Brakes',
        'Tailored CAD quote at checkout'
      ]
    }
  ];

  const SHOP_PRODUCTS = [
    { id: 'prod-1', cat: 'ceramic', tag: 'Best Seller', title: 'Voimo 9H Ceramic Spray Sealant (500ml)', desc: '6-month hydrophobic SiO2 protection against Canadian road salt & UV.', price: 38.00, image: 'assets/gallery-ceramic.jpg' },
    { id: 'prod-2', cat: 'kits', tag: 'Bundle', title: 'Complete Winter Salt-Off Wash Kit', desc: 'pH-neutral snow foam, salt neutralizer, wash mitt & 1200 GSM drying towel.', price: 79.00, image: 'assets/gallery-studio.jpg' },
    { id: 'prod-3', cat: 'kits', tag: 'Interior', title: 'Voimo Matte Leather & Alcantara Kit', desc: 'Gentle foaming cleanser, horsehair brush & UV matte conditioner.', price: 44.00, image: 'assets/gallery-interior.jpg' },
    { id: 'prod-4', cat: 'ceramic', tag: 'Glass', title: 'Arctic Clear Hydrophobic Glass Coat', desc: 'Repels sleet, rain & frost above 50 km/h for safer night visibility.', price: 32.00, image: 'assets/gallery-ppf.jpg' },
    { id: 'prod-5', cat: 'mechs', tag: 'Auto Mechs', title: 'Voimo OBD-II Smart Diagnostic Reader', desc: 'Bluetooth fault-code scanner compatible with all 1996+ Canadian vehicles.', price: 89.00, image: 'assets/gallery-collision.jpg' },
    { id: 'prod-6', cat: 'mechs', tag: 'Auto Mechs', title: 'Ceramic Brake Dust & Iron Remover', desc: 'Color-changing wheel & caliper cleaner safe on painted & forged alloys.', price: 29.00, image: 'assets/gallery-correction.jpg' }
  ];

  const CANADIAN_LOCATIONS = [
    { city: 'Toronto, ON', address: '148 Liberty St, Suite 102, Toronto, ON M6K 3R5', phone: '+1 (416) 555-0194', hours: 'Mon–Sat: 8:00 AM – 7:00 PM' },
    { city: 'Vancouver, BC', address: '420 E 2nd Ave, Vancouver, BC V5T 1C2', phone: '+1 (604) 555-0148', hours: 'Mon–Sat: 8:00 AM – 6:30 PM' },
    { city: 'Calgary, AB', address: '912 11 Ave SW, Calgary, AB T2R 0E7', phone: '+1 (403) 555-0172', hours: 'Mon–Sat: 8:00 AM – 7:00 PM' },
    { city: 'Montreal, QC', address: '1350 Rue Peel, Griffintown, QC H3A 1S9', phone: '+1 (514) 555-0131', hours: 'Mon–Sat: 8:30 AM – 6:30 PM' },
    { city: 'Ottawa, ON', address: '310 Richmond Rd, Westboro, ON K1Z 6X6', phone: '+1 (613) 555-0165', hours: 'Mon–Sat: 8:00 AM – 6:00 PM' },
    { city: 'Edmonton, AB', address: '10428 124 St, Edmonton, AB T5N 1R7', phone: '+1 (780) 555-0188', hours: 'Mon–Sat: 8:00 AM – 6:30 PM' }
  ];

  const TIME_SLOTS = [
    { time: '09:00 AM', available: true },
    { time: '10:30 AM', available: true },
    { time: '12:00 PM', available: false },
    { time: '01:30 PM', available: true },
    { time: '03:00 PM', available: true },
    { time: '04:30 PM', available: false }
  ];

  const COUPONS = {
    VOIMO10: { type: 'percent', value: 10, label: '10% Off (VOIMO10)' },
    CANADA15: { type: 'percent', value: 15, label: '15% Off (CANADA15)' },
    FIRST20: { type: 'flat', value: 20, label: '$20 CAD Off (FIRST20)' }
  };

  /* ------------------------------------------------------------------------
     2. STATE MANAGEMENT
     ------------------------------------------------------------------------ */
  let selectedVehicleTier = 'Sedan';
  let selectedSlot = '09:00 AM';
  let activeCoupon = null;
  let activePaymentMethod = 'Card';
  let cart = JSON.parse(localStorage.getItem('voimo_cart') || '[]');

  const defaultBookings = [
    {
      id: 'VOI-CA-48291',
      vehicle: 'SUV',
      carModel: '2024 Mazda CX-5',
      packageId: 'ceramic',
      packageName: 'Ceramic',
      city: 'Toronto, ON',
      date: getFutureDate(3),
      slot: '10:30 AM',
      addons: ['Glass Treatment'],
      total: 1295.00,
      status: 'Confirmed',
      customer: 'Maya Patel'
    },
    {
      id: 'VOI-CA-39104',
      vehicle: 'Sedan',
      carModel: '2023 Honda Accord',
      packageId: 'premium',
      packageName: 'Premium',
      city: 'Vancouver, BC',
      date: getFutureDate(6),
      slot: '01:30 PM',
      addons: ['Engine Bay Cleaning'],
      total: 332.22,
      status: 'Confirmed',
      customer: 'Noah Gagnon'
    }
  ];

  let bookings = JSON.parse(localStorage.getItem('voimo_bookings') || 'null') || defaultBookings;

  function getFutureDate(daysAhead) {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return d.toISOString().split('T')[0];
  }

  /* ------------------------------------------------------------------------
     3. DOM ELEMENTS & HELPERS
     ------------------------------------------------------------------------ */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  function formatCAD(num) {
    return '$' + Number(num).toFixed(2).replace(/\.00$/, '');
  }

  /* ------------------------------------------------------------------------
     4. NAVBAR, MOBILE DRAWER & SCROLL REVEAL
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('scrolled', window.scrollY > 12);
  }, { passive: true });

  function toggleMobileDrawer(forceState) {
    const isOpen = typeof forceState === 'boolean' ? forceState : !mobileDrawer.classList.contains('open');
    mobileDrawer.classList.toggle('open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  }

  hamburgerBtn.addEventListener('click', () => toggleMobileDrawer());
  mobileDrawer.addEventListener('click', (e) => {
    if (e.target === mobileDrawer || e.target.closest('a') || e.target.closest('button')) {
      toggleMobileDrawer(false);
    }
  });

  // IntersectionObserver for Reveal Animations & Stat Counters
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      const duration = 1400;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        el.textContent = current.toLocaleString('en-CA') + suffix;
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('.stat-num').forEach((el) => counterObserver.observe(el));

  /* ------------------------------------------------------------------------
     5. ANIMATED WAVE MESH CANVAS (Mitchell-Inspired Wave in Voimo Colors)
     ------------------------------------------------------------------------ */
  const waveCanvas = document.getElementById('waveCanvas');
  if (waveCanvas && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = waveCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let phase = 0;

    function resizeCanvas() {
      width = waveCanvas.width = waveCanvas.offsetWidth;
      height = waveCanvas.height = waveCanvas.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    function drawWave() {
      ctx.clearRect(0, 0, width, height);
      const cols = Math.max(24, Math.floor(width / 26));
      const rows = 10;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = (c / (cols - 1)) * width;
          const baseY = height * 0.28 + r * (height * 0.065);
          const waveY = Math.sin(c * 0.28 + phase + r * 0.45) * 18 + Math.cos(c * 0.14 - phase) * 10;
          const alpha = 0.14 + (r / rows) * 0.45;
          ctx.fillStyle = r % 3 === 0 ? `rgba(0, 212, 255, ${alpha})` : `rgba(148, 197, 255, ${alpha * 0.7})`;
          ctx.beginPath();
          ctx.arc(x, baseY + waveY, r % 2 === 0 ? 2 : 1.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      phase += 0.022;
      requestAnimationFrame(drawWave);
    }
    drawWave();
  }

  /* ------------------------------------------------------------------------
     6. RENDER SERVICES DIRECTORY
     ------------------------------------------------------------------------ */
  const servicesGrid = document.getElementById('servicesGrid');

  function renderServices(filter = 'all') {
    const list = filter === 'all' ? SERVICES_DATA : SERVICES_DATA.filter((s) => s.cat === filter);
    servicesGrid.innerHTML = list.map((s) => `
      <article class="service-item-card">
        <div>
          <span class="service-cat-badge">${s.label}</span>
          <h3>${s.title}</h3>
          <p>${s.desc}</p>
        </div>
        <div class="service-item-footer">
          <div>
            <div class="service-price">From $${s.price} CAD</div>
            <small style="color:var(--text-muted);">${s.time}</small>
          </div>
          <button type="button" class="btn btn-outline-dark btn-sm" data-book-service="${s.title}">Book</button>
        </div>
      </article>
    `).join('');
  }

  document.querySelectorAll('[data-service-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-service-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderServices(btn.dataset.serviceFilter);
    });
  });

  servicesGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-book-service]');
    if (!btn) return;
    document.getElementById('bkPackage').value = 'custom';
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    updateSummary();
    showToast(`Selected "${btn.dataset.bookService}" in Custom Booking.`);
  });

  /* ------------------------------------------------------------------------
     7. RENDER PACKAGES WITH VEHICLE CATEGORY PRICING
     ------------------------------------------------------------------------ */
  const packagesGrid = document.getElementById('packagesGrid');

  function getPackagePrice(pkgId, vehicleTier) {
    const pkg = PACKAGES_DATA.find((p) => p.id === pkgId);
    if (!pkg) return 0;
    const mult = VEHICLE_MULTIPLIERS[vehicleTier] || 1;
    return Math.round(pkg.basePrice * mult);
  }

  function renderPackages() {
    packagesGrid.innerHTML = PACKAGES_DATA.map((pkg) => {
      const price = getPackagePrice(pkg.id, selectedVehicleTier);
      return `
        <article class="package-card ${pkg.featured ? 'featured' : ''}">
          ${pkg.badge ? `<span class="package-ribbon">${pkg.badge}</span>` : ''}
          <img src="${pkg.image}" alt="${pkg.name} detailing package" class="package-img" loading="lazy" />
          <div class="package-body">
            <div class="package-meta">
              <span>${selectedVehicleTier} Tier</span>
              <span>${pkg.duration}</span>
            </div>
            <h3>${pkg.name}</h3>
            <div class="package-price-row">
              <span class="package-price">$${price}</span>
              <span class="package-cad">CAD</span>
            </div>
            <ul class="package-features">
              ${pkg.features.map((f) => `<li>${f}</li>`).join('')}
            </ul>
            <button type="button" class="btn ${pkg.featured ? 'btn-primary' : 'btn-secondary'}" data-select-pkg="${pkg.id}">
              Book Now
            </button>
          </div>
        </article>
      `;
    }).join('');
  }

  document.querySelectorAll('.vehicle-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.vehicle-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      selectedVehicleTier = pill.dataset.vehicle;
      document.getElementById('bkVehicle').value = selectedVehicleTier;
      renderPackages();
      updateSummary();
    });
  });

  packagesGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-select-pkg]');
    if (!btn) return;
    document.getElementById('bkPackage').value = btn.dataset.selectPkg;
    document.getElementById('bkVehicle').value = selectedVehicleTier;
    switchBookingTab('new');
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    updateSummary();
    showToast(`Pre-selected ${btn.dataset.selectPkg.toUpperCase()} package for ${selectedVehicleTier}.`);
  });

  document.querySelectorAll('[data-preselect-pkg]').forEach((link) => {
    link.addEventListener('click', () => {
      document.getElementById('bkPackage').value = link.dataset.preselectPkg;
      updateSummary();
    });
  });

  /* ------------------------------------------------------------------------
     8. RENDER SHOP & CART DRAWER
     ------------------------------------------------------------------------ */
  const shopGrid = document.getElementById('shopGrid');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartItemsEl = document.getElementById('cartItems');
  const cartCountEl = document.getElementById('cartCount');
  const cartSubtotalEl = document.getElementById('cartSubtotal');

  function renderShop(filter = 'all') {
    const list = filter === 'all' ? SHOP_PRODUCTS : SHOP_PRODUCTS.filter((p) => p.cat === filter);
    shopGrid.innerHTML = list.map((p) => `
      <article class="product-card">
        <div class="product-img-wrap">
          <img src="${p.image}" alt="${p.title}" loading="lazy" />
          <span class="product-tag">${p.tag}</span>
        </div>
        <div class="product-body">
          <h3>${p.title}</h3>
          <p>${p.desc}</p>
          <div class="product-footer">
            <span class="product-price">$${p.price.toFixed(2)} CAD</span>
            <button type="button" class="btn btn-primary btn-sm" data-add-cart="${p.id}">Add to Cart</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  document.querySelectorAll('[data-shop-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-shop-filter]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderShop(btn.dataset.shopFilter);
    });
  });

  function saveCart() {
    localStorage.setItem('voimo_cart', JSON.stringify(cart));
    renderCart();
  }

  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = totalQty;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<p style="color:var(--text-muted); text-align:center; padding:32px 0;">Your Voimo Shop cart is empty.</p>';
      cartSubtotalEl.textContent = '$0.00';
      return;
    }

    let subtotal = 0;
    cartItemsEl.innerHTML = cart.map((item) => {
      subtotal += item.price * item.qty;
      return `
        <div class="cart-item">
          <div>
            <strong style="font-size:0.92rem; display:block;">${item.title}</strong>
            <small style="color:var(--text-muted);">$${item.price.toFixed(2)} CAD each</small>
          </div>
          <div class="cart-qty">
            <button type="button" class="qty-btn" data-qty-dec="${item.id}">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-inc="${item.id}">+</button>
          </div>
        </div>
      `;
    }).join('');
    cartSubtotalEl.textContent = '$' + subtotal.toFixed(2);
  }

  shopGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add-cart]');
    if (!btn) return;
    const prod = SHOP_PRODUCTS.find((p) => p.id === btn.dataset.addCart);
    if (!prod) return;
    const existing = cart.find((c) => c.id === prod.id);
    if (existing) existing.qty += 1;
    else cart.push({ ...prod, qty: 1 });
    saveCart();
    showToast(`Added "${prod.title}" to cart.`);
  });

  cartItemsEl.addEventListener('click', (e) => {
    const inc = e.target.closest('[data-qty-inc]');
    const dec = e.target.closest('[data-qty-dec]');
    if (inc) {
      const item = cart.find((c) => c.id === inc.dataset.qtyInc);
      if (item) item.qty += 1;
      saveCart();
    } else if (dec) {
      const idx = cart.findIndex((c) => c.id === dec.dataset.qtyDec);
      if (idx > -1) {
        cart[idx].qty -= 1;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        saveCart();
      }
    }
  });

  function toggleCartDrawer(open) {
    cartDrawer.classList.toggle('open', open);
    cartBackdrop.classList.toggle('open', open);
  }

  document.getElementById('openCartBtn').addEventListener('click', () => toggleCartDrawer(true));
  document.getElementById('closeCartBtn').addEventListener('click', () => toggleCartDrawer(false));
  cartBackdrop.addEventListener('click', () => toggleCartDrawer(false));

  document.getElementById('checkoutCartBtn').addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Add a product to your cart first.');
      return;
    }
    const total = cartSubtotalEl.textContent;
    cart = [];
    saveCart();
    toggleCartDrawer(false);
    showToast(`Order confirmed (${total} CAD)! Shipping from our Toronto hub.`);
  });

  /* ------------------------------------------------------------------------
     9. RENDER CANADIAN LOCATIONS
     ------------------------------------------------------------------------ */
  const locationsGrid = document.getElementById('locationsGrid');
  locationsGrid.innerHTML = CANADIAN_LOCATIONS.map((loc) => `
    <article class="location-card">
      <div class="location-city">${loc.city}</div>
      <div class="location-meta">${loc.address}</div>
      <div class="location-meta"><strong>Phone:</strong> ${loc.phone}</div>
      <div class="location-meta">${loc.hours}</div>
      <button type="button" class="btn btn-outline-dark btn-sm" style="margin-top:8px; align-self:flex-start;" data-book-city="${loc.city}">
        Book at This Studio
      </button>
    </article>
  `).join('');

  locationsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-book-city]');
    if (!btn) return;
    document.getElementById('bkCity').value = btn.dataset.bookCity;
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    updateSummary();
    showToast(`Studio set to ${btn.dataset.bookCity}`);
  });

  /* ------------------------------------------------------------------------
     10. ONLINE BOOKING SYSTEM & HISTORY (End-to-End)
     ------------------------------------------------------------------------ */
  const bkVehicle = document.getElementById('bkVehicle');
  const bkPackage = document.getElementById('bkPackage');
  const bkCity = document.getElementById('bkCity');
  const bkDate = document.getElementById('bkDate');
  const slotsGrid = document.getElementById('slotsGrid');
  const bookingForm = document.getElementById('bookingForm');
  const appModal = document.getElementById('appModal');
  const modalContent = document.getElementById('modalContent');

  // Initialize Date Picker to Tomorrow
  bkDate.min = new Date().toISOString().split('T')[0];
  bkDate.value = getFutureDate(1);

  function renderSlots() {
    slotsGrid.innerHTML = TIME_SLOTS.map((s) => `
      <button type="button" class="slot-btn ${s.time === selectedSlot ? 'selected' : ''}" data-slot="${s.time}" ${s.available ? '' : 'disabled'}>
        ${s.time}
      </button>
    `).join('');
  }

  slotsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-slot]');
    if (!btn || btn.disabled) return;
    selectedSlot = btn.dataset.slot;
    renderSlots();
    updateSummary();
  });

  // Payment method toggle
  document.getElementById('paymentMethods').addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pay]');
    if (!btn) return;
    document.querySelectorAll('.pay-option').forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    activePaymentMethod = btn.dataset.pay;
    document.getElementById('cardFields').style.display = activePaymentMethod === 'Card' ? 'grid' : 'none';
  });

  // Coupon Application
  document.getElementById('applyCouponBtn').addEventListener('click', () => {
    const code = document.getElementById('bkCoupon').value.trim().toUpperCase();
    const msgEl = document.getElementById('couponMsg');
    if (COUPONS[code]) {
      activeCoupon = { code, ...COUPONS[code] };
      msgEl.style.color = '#047857';
      msgEl.textContent = `Applied ${activeCoupon.label}`;
      updateSummary();
    } else {
      activeCoupon = null;
      msgEl.style.color = '#b91c1c';
      msgEl.textContent = 'Invalid code. Try VOIMO10, CANADA15, or FIRST20.';
      updateSummary();
    }
  });

  function calculatePricing() {
    const vehicle = bkVehicle.value;
    const pkgId = bkPackage.value;
    const pkg = PACKAGES_DATA.find((p) => p.id === pkgId);
    const pkgPrice = getPackagePrice(pkgId, vehicle);

    const checkedAddons = Array.from(document.querySelectorAll('#addonsGrid input:checked'));
    const addonsTotal = checkedAddons.reduce((sum, cb) => sum + Number(cb.dataset.price), 0);
    const addonNames = checkedAddons.map((cb) => cb.value);

    const subtotal = pkgPrice + addonsTotal;
    let discount = 0;
    if (activeCoupon) {
      discount = activeCoupon.type === 'percent' ? subtotal * (activeCoupon.value / 100) : activeCoupon.value;
      discount = Math.min(discount, subtotal);
    }

    const taxable = Math.max(0, subtotal - discount);
    const tax = taxable * 0.13;
    const total = taxable + tax;

    return { vehicle, pkg, pkgPrice, addonsTotal, addonNames, discount, tax, total };
  }

  function updateSummary() {
    const calc = calculatePricing();
    document.getElementById('sumVehicle').textContent = calc.vehicle;
    document.getElementById('sumPackage').textContent = `${calc.pkg.name} ($${calc.pkgPrice})`;
    document.getElementById('sumDuration').textContent = calc.pkg.duration;
    document.getElementById('sumCity').textContent = bkCity.value;
    document.getElementById('sumDateSlot').textContent = `${bkDate.value} • ${selectedSlot}`;
    document.getElementById('sumAddons').textContent = `${formatCAD(calc.addonsTotal)} CAD`;

    const discRow = document.getElementById('sumDiscountRow');
    if (calc.discount > 0) {
      discRow.style.display = 'flex';
      document.getElementById('sumDiscount').textContent = `-${formatCAD(calc.discount)} CAD`;
    } else {
      discRow.style.display = 'none';
    }

    document.getElementById('sumTax').textContent = `${formatCAD(calc.tax)} CAD`;
    document.getElementById('sumTotal').textContent = `$${calc.total.toFixed(2)}`;
  }

  [bkVehicle, bkPackage, bkCity, bkDate].forEach((el) => el.addEventListener('change', updateSummary));
  document.getElementById('addonsGrid').addEventListener('change', updateSummary);

  // Form Submission -> Booking Confirmation & Persistence
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const first = document.getElementById('bkFirstName').value.trim();
    const last = document.getElementById('bkLastName').value.trim();
    const email = document.getElementById('bkEmail').value.trim();
    const phone = document.getElementById('bkPhone').value.trim();
    const carModel = document.getElementById('bkCarModel').value.trim() || `${bkVehicle.value} Vehicle`;

    if (!first || !last || !email || !phone) {
      showToast('Please complete your name, email, and phone number.');
      return;
    }

    const calc = calculatePricing();
    const refId = 'VOI-CA-' + Math.floor(10000 + Math.random() * 90000);
    const newBooking = {
      id: refId,
      vehicle: calc.vehicle,
      carModel,
      packageId: calc.pkg.id,
      packageName: calc.pkg.name,
      city: bkCity.value,
      date: bkDate.value,
      slot: selectedSlot,
      addons: calc.addonNames,
      total: Number(calc.total.toFixed(2)),
      status: 'Confirmed',
      customer: `${first} ${last}`,
      payment: activePaymentMethod
    };

    bookings.unshift(newBooking);
    localStorage.setItem('voimo_bookings', JSON.stringify(bookings));
    renderHistory();

    const notifyEmail = document.getElementById('notifyEmail').checked;
    const notifySms = document.getElementById('notifySms').checked;

    modalContent.innerHTML = `
      <span class="eyebrow">Booking Confirmed</span>
      <h3 style="font-size:1.55rem; margin-bottom:10px;">See You in ${newBooking.city}!</h3>
      <p style="color:var(--text-muted); margin-bottom:16px;">
        Reference ID: <strong style="color:var(--bg-navy);">${refId}</strong>
      </p>
      <div style="background:var(--bg-soft); padding:14px; border-radius:10px; font-size:0.9rem; margin-bottom:16px;">
        <div><strong>Customer:</strong> ${newBooking.customer}</div>
        <div><strong>Vehicle:</strong> ${newBooking.carModel} (${newBooking.vehicle})</div>
        <div><strong>Package:</strong> ${newBooking.packageName}</div>
        <div><strong>When:</strong> ${newBooking.date} at ${newBooking.slot}</div>
        <div><strong>Paid (${activePaymentMethod}):</strong> $${newBooking.total.toFixed(2)} CAD</div>
      </div>
      <p style="font-size:0.84rem; color:#047857; font-weight:600; margin-bottom:18px;">
        ${notifyEmail ? `✓ Confirmation emailed to ${email}<br>` : ''}
        ${notifySms ? `✓ SMS reminder scheduled for ${phone}` : ''}
      </p>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button type="button" class="btn btn-primary" id="modalViewHistoryBtn">View in Booking History</button>
        <button type="button" class="btn btn-outline-dark" id="modalCloseBtn">Done</button>
      </div>
    `;
    appModal.classList.add('open');

    document.getElementById('modalCloseBtn').onclick = () => appModal.classList.remove('open');
    document.getElementById('modalViewHistoryBtn').onclick = () => {
      appModal.classList.remove('open');
      switchBookingTab('history');
    };
  });

  /* ------------------------------------------------------------------------
     11. BOOKING HISTORY, RESCHEDULE & CANCELLATION
     ------------------------------------------------------------------------ */
  const tabBookNew = document.getElementById('tabBookNew');
  const tabBookHistory = document.getElementById('tabBookHistory');
  const bookingNewPanel = document.getElementById('bookingNewPanel');
  const bookingHistoryPanel = document.getElementById('bookingHistoryPanel');
  const historyGrid = document.getElementById('historyGrid');
  const historyCountEl = document.getElementById('historyCount');

  function switchBookingTab(tab) {
    const isNew = tab === 'new';
    tabBookNew.classList.toggle('active', isNew);
    tabBookHistory.classList.toggle('active', !isNew);
    bookingNewPanel.style.display = isNew ? 'grid' : 'none';
    bookingHistoryPanel.style.display = isNew ? 'none' : 'block';
  }

  tabBookNew.addEventListener('click', () => switchBookingTab('new'));
  tabBookHistory.addEventListener('click', () => switchBookingTab('history'));

  function openHistoryFromNav() {
    switchBookingTab('history');
    document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
  }

  document.getElementById('navHistoryBtn').addEventListener('click', openHistoryFromNav);
  document.getElementById('mobileHistoryBtn').addEventListener('click', openHistoryFromNav);

  function renderHistory() {
    historyCountEl.textContent = bookings.length;
    if (bookings.length === 0) {
      historyGrid.innerHTML = '<p style="text-align:center; color:var(--text-muted);">No bookings found.</p>';
      return;
    }

    historyGrid.innerHTML = bookings.map((b) => {
      const statusClass =
        b.status === 'Cancelled' ? 'status-cancelled' :
        b.status === 'Rescheduled' ? 'status-rescheduled' : 'status-confirmed';

      return `
        <article class="history-card">
          <div class="history-top">
            <strong>${b.id}</strong>
            <span class="status-badge ${statusClass}">${b.status}</span>
          </div>
          <div style="font-size:0.9rem;">
            <div><strong>${b.packageName} Package</strong> (${b.vehicle})</div>
            <div style="color:var(--text-muted);">${b.carModel} &bull; ${b.city}</div>
            <div style="margin-top:4px;"><strong>Date:</strong> ${b.date} at ${b.slot}</div>
            <div><strong>Total:</strong> $${Number(b.total).toFixed(2)} CAD</div>
          </div>
          ${b.status !== 'Cancelled' ? `
            <div class="history-actions">
              <button type="button" class="btn btn-outline-dark btn-sm" data-reschedule="${b.id}">Reschedule</button>
              <button type="button" class="btn btn-sm" style="background:#fee2e2; color:#b91c1c;" data-cancel-bk="${b.id}">Cancel</button>
            </div>
          ` : ''}
        </article>
      `;
    }).join('');
  }

  historyGrid.addEventListener('click', (e) => {
    const cancelBtn = e.target.closest('[data-cancel-bk]');
    const reschedBtn = e.target.closest('[data-reschedule]');

    if (cancelBtn) {
      const bk = bookings.find((b) => b.id === cancelBtn.dataset.cancelBk);
      if (!bk) return;
      bk.status = 'Cancelled';
      localStorage.setItem('voimo_bookings', JSON.stringify(bookings));
      renderHistory();
      showToast(`Booking ${bk.id} cancelled.`);
    } else if (reschedBtn) {
      const bk = bookings.find((b) => b.id === reschedBtn.dataset.reschedule);
      if (!bk) return;
      modalContent.innerHTML = `
        <h3 style="margin-bottom:10px;">Reschedule ${bk.id}</h3>
        <p style="font-size:0.9rem; color:var(--text-muted); margin-bottom:14px;">${bk.packageName} &bull; ${bk.city}</p>
        <div class="form-field" style="margin-bottom:12px;">
          <label for="reschedDate">New Date</label>
          <input type="date" id="reschedDate" class="form-control" value="${bk.date}" min="${bkDate.min}" />
        </div>
        <div class="form-field" style="margin-bottom:18px;">
          <label for="reschedSlot">New Time Slot</label>
          <select id="reschedSlot" class="form-control">
            ${TIME_SLOTS.filter((s) => s.available).map((s) => `<option value="${s.time}" ${s.time === bk.slot ? 'selected' : ''}>${s.time}</option>`).join('')}
          </select>
        </div>
        <div style="display:flex; gap:10px;">
          <button type="button" class="btn btn-primary" id="saveReschedBtn">Save New Time</button>
          <button type="button" class="btn btn-outline-dark" id="closeReschedBtn">Cancel</button>
        </div>
      `;
      appModal.classList.add('open');

      document.getElementById('closeReschedBtn').onclick = () => appModal.classList.remove('open');
      document.getElementById('saveReschedBtn').onclick = () => {
        bk.date = document.getElementById('reschedDate').value;
        bk.slot = document.getElementById('reschedSlot').value;
        bk.status = 'Rescheduled';
        localStorage.setItem('voimo_bookings', JSON.stringify(bookings));
        renderHistory();
        appModal.classList.remove('open');
        showToast(`Booking ${bk.id} rescheduled to ${bk.date} at ${bk.slot}.`);
      };
    }
  });

  appModal.addEventListener('click', (e) => {
    if (e.target === appModal) appModal.classList.remove('open');
  });

  /* ------------------------------------------------------------------------
     12. INITIAL RENDER
     ------------------------------------------------------------------------ */
  renderServices();
  renderPackages();
  renderShop();
  renderCart();
  renderSlots();
  renderHistory();
  updateSummary();
})();
