/* =========================================================
   AUTO MECHS CANADA — INTERACTIVE STUDIO ENGINE
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  /* -------------------------------------------------------
     1. SKELETON LOADER & SMOOTH TRANSITIONS
     ------------------------------------------------------- */
  const skeleton = document.getElementById('skeletonLoader');
  const transitionCurtain = document.getElementById('pageTransition');
  setTimeout(() => skeleton?.classList.add('hidden'), 480);

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      transitionCurtain?.classList.add('active');
      setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        transitionCurtain?.classList.remove('active');
      }, 140);
    });
  });

  /* -------------------------------------------------------
     2. TOAST HELPER
     ------------------------------------------------------- */
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  /* -------------------------------------------------------
     3. STICKY HEADER & MOBILE/FOLDABLE DRAWER
     ------------------------------------------------------- */
  const header = document.getElementById('siteHeader');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');

  window.addEventListener('scroll', () => {
    header?.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  function toggleDrawer(open) {
    mobileDrawer?.classList.toggle('open', open);
    drawerBackdrop?.classList.toggle('open', open);
    mobileDrawer?.setAttribute('aria-hidden', String(!open));
    mobileMenuBtn?.setAttribute('aria-expanded', String(open));
  }

  mobileMenuBtn?.addEventListener('click', () => toggleDrawer(true));
  closeDrawerBtn?.addEventListener('click', () => toggleDrawer(false));
  drawerBackdrop?.addEventListener('click', () => toggleDrawer(false));
  document.querySelectorAll('.drawer-link').forEach((l) => l.addEventListener('click', () => toggleDrawer(false)));

  /* -------------------------------------------------------
     4. SCROLL-TRIGGERED ANIMATIONS & ANIMATED COUNTERS
     ------------------------------------------------------- */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const delay = Number(entry.target.dataset.delay || 0);
      setTimeout(() => entry.target.classList.add('revealed'), delay);
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseFloat(el.dataset.target || '0');
      const decimals = Number(el.dataset.decimal || 0);
      const duration = 1400;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const val = target * eased;
        el.textContent = decimals ? val.toFixed(decimals) : Math.floor(val).toLocaleString('en-CA');
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.35 });

  document.querySelectorAll('.counter').forEach((c) => counterObserver.observe(c));

  /* -------------------------------------------------------
     5. PROMO CODE COPY & CANADIAN CITY SYNC
     ------------------------------------------------------- */
  document.getElementById('copyPromoBtn')?.addEventListener('click', (e) => {
    const code = e.currentTarget.dataset.code || 'CANADA10';
    navigator.clipboard?.writeText(code);
    const couponInput = document.getElementById('couponInput');
    if (couponInput) couponInput.value = code;
    showToast(`Promo code ${code} copied & ready!`);
  });

  const headerCity = document.getElementById('headerCitySelect');
  const drawerCity = document.getElementById('drawerCitySelect');
  const bookCity = document.getElementById('bookCity');

  function syncCity(city) {
    if (headerCity) headerCity.value = city;
    if (drawerCity) drawerCity.value = city;
    if (bookCity) bookCity.value = city;
    updateBookingSummary();
  }

  headerCity?.addEventListener('change', (e) => syncCity(e.target.value));
  drawerCity?.addEventListener('change', (e) => syncCity(e.target.value));

  /* -------------------------------------------------------
     6. BEFORE / AFTER COMPARISON SLIDER
     ------------------------------------------------------- */
  const compareContainer = document.getElementById('compareContainer');
  const compareBeforeWrap = document.getElementById('compareBeforeWrap');
  const compareHandle = document.getElementById('compareHandle');
  let sliderPct = 50;
  let dragging = false;

  function setSlider(pct) {
    sliderPct = Math.max(4, Math.min(96, pct));
    if (compareBeforeWrap) compareBeforeWrap.style.width = `${sliderPct}%`;
    if (compareHandle) compareHandle.style.left = `${sliderPct}%`;
    compareContainer?.setAttribute('aria-valuenow', String(Math.round(sliderPct)));
  }

  function updateFromClientX(clientX) {
    if (!compareContainer) return;
    const rect = compareContainer.getBoundingClientRect();
    setSlider(((clientX - rect.left) / rect.width) * 100);
  }

  compareContainer?.addEventListener('pointerdown', (e) => {
    dragging = true;
    compareContainer.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  });
  compareContainer?.addEventListener('pointermove', (e) => {
    if (dragging) updateFromClientX(e.clientX);
  });
  compareContainer?.addEventListener('pointerup', () => { dragging = false; });
  compareContainer?.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') setSlider(sliderPct - 5);
    if (e.key === 'ArrowRight') setSlider(sliderPct + 5);
  });

  /* -------------------------------------------------------
     7. PRICING & PACKAGES VEHICLE SWITCHER
     ------------------------------------------------------- */
  const vehicleTabs = document.querySelectorAll('.vehicle-tab');
  let activeVehicle = 'Sedan';

  vehicleTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      vehicleTabs.forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      activeVehicle = tab.dataset.vehicle || 'Sedan';
      const mult = parseFloat(tab.dataset.mult || '1');

      document.querySelectorAll('.package-card').forEach((card) => {
        const base = parseFloat(card.dataset.basePrice || '149');
        const computed = Math.round(base * mult);
        const priceEl = card.querySelector('.pkg-price');
        const labelEl = card.querySelector('.active-vehicle-label');
        if (priceEl) priceEl.textContent = `$${computed}${card.dataset.pkg === 'Custom' ? '+' : ''}`;
        if (labelEl) labelEl.textContent = activeVehicle;
      });
    });
  });

  /* Jump to Booking from Services / Packages */
  const bookVehicleType = document.getElementById('bookVehicleType');
  const bookService = document.getElementById('bookService');
  const bookPackage = document.getElementById('bookPackage');

  document.querySelectorAll('.book-service-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (bookService && btn.dataset.serviceName) bookService.value = btn.dataset.serviceName;
      if (bookPackage && btn.dataset.package) bookPackage.value = btn.dataset.package;
      updateBookingSummary();
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Selected ${btn.dataset.serviceName}`);
    });
  });

  document.querySelectorAll('.select-pkg-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (bookVehicleType) bookVehicleType.value = activeVehicle;
      if (bookPackage && btn.dataset.package) bookPackage.value = btn.dataset.package;
      updateBookingSummary();
      document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`${btn.dataset.package} package loaded for ${activeVehicle}`);
    });
  });

  /* -------------------------------------------------------
     8. ONLINE BOOKING SYSTEM + COUPONS + HISTORY
     ------------------------------------------------------- */
  const bookDate = document.getElementById('bookDate');
  const selectedSlotReadout = document.getElementById('selectedSlotReadout');
  let selectedSlot = '09:30 AM';
  let activeCoupon = null;

  if (bookDate) {
    const tomorrow = new Date(Date.now() + 86400000);
    const iso = tomorrow.toISOString().split('T')[0];
    bookDate.min = new Date().toISOString().split('T')[0];
    bookDate.value = iso;
  }

  document.querySelectorAll('.slot-btn:not(:disabled)').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.slot-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      selectedSlot = btn.dataset.slot || '09:30 AM';
      if (selectedSlotReadout) selectedSlotReadout.textContent = `${selectedSlot} (Available)`;
      updateBookingSummary();
    });
  });

  const COUPONS = {
    CANADA10: { type: 'pct', value: 0.10, label: '10% Canadian Studio Discount' },
    MECHS15: { type: 'pct', value: 0.15, label: '15% Auto Mechs VIP Discount' },
    WINTER20: { type: 'flat', value: 20, label: '$20 CAD Winter Shield Credit' }
  };

  document.getElementById('applyCouponBtn')?.addEventListener('click', () => {
    const code = (document.getElementById('couponInput')?.value || '').trim().toUpperCase();
    const msgEl = document.getElementById('couponMsg');
    if (COUPONS[code]) {
      activeCoupon = { code, ...COUPONS[code] };
      if (msgEl) msgEl.textContent = `Applied: ${COUPONS[code].label}`;
      showToast(`Coupon ${code} applied!`);
    } else {
      activeCoupon = null;
      if (msgEl) msgEl.textContent = 'Invalid code. Try CANADA10, MECHS15, or WINTER20.';
    }
    updateBookingSummary();
  });

  function calculateBookingTotals() {
    const mult = parseFloat(bookVehicleType?.selectedOptions[0]?.dataset.mult || '1');
    const basePkg = parseFloat(bookPackage?.selectedOptions[0]?.dataset.price || '599');
    const baseAmount = Math.round(basePkg * mult);

    let addonsAmount = 0;
    const selectedAddons = [];
    document.querySelectorAll('.addon-check input:checked').forEach((cb) => {
      addonsAmount += parseFloat(cb.dataset.price || '0');
      selectedAddons.push(cb.value);
    });

    const subtotal = baseAmount + addonsAmount;
    let discount = 0;
    if (activeCoupon) {
      discount = activeCoupon.type === 'pct' ? subtotal * activeCoupon.value : Math.min(subtotal, activeCoupon.value);
    }

    const taxable = Math.max(0, subtotal - discount);
    const tax = taxable * 0.13;
    const total = taxable + tax;
    return { baseAmount, addonsAmount, discount, tax, total, selectedAddons };
  }

  function updateBookingSummary() {
    const totals = calculateBookingTotals();
    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set('sumVehicle', bookVehicleType?.value || 'Sedan');
    set('sumPackage', bookPackage?.value || 'Ultimate');
    set('sumCity', bookCity?.value || 'Toronto, ON');
    set('sumDateTime', `${bookDate?.value || 'TBD'} • ${selectedSlot}`);
    set('sumBase', `$${totals.baseAmount.toFixed(2)}`);
    set('sumAddons', `$${totals.addonsAmount.toFixed(2)}`);
    set('sumDiscount', `-$${totals.discount.toFixed(2)}`);
    set('sumTax', `$${totals.tax.toFixed(2)}`);
    set('sumTotal', `$${totals.total.toFixed(2)} CAD`);
  }

  [bookVehicleType, bookService, bookPackage, bookCity, bookDate].forEach((el) => {
    el?.addEventListener('change', updateBookingSummary);
  });
  document.querySelectorAll('.addon-check input').forEach((cb) => cb.addEventListener('change', updateBookingSummary));
  updateBookingSummary();

  /* Booking Persistence */
  const STORAGE_BOOKINGS = 'automechs_bookings_v1';
  function getBookings() {
    try { return JSON.parse(localStorage.getItem(STORAGE_BOOKINGS) || '[]'); }
    catch { return []; }
  }
  function saveBookings(list) {
    localStorage.setItem(STORAGE_BOOKINGS, JSON.stringify(list));
    const badge = document.getElementById('bookingCountBadge');
    if (badge) badge.textContent = String(list.filter((b) => b.status !== 'Cancelled').length);
  }
  saveBookings(getBookings());

  const confirmModal = document.getElementById('confirmModal');
  document.getElementById('bookingForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('custName')?.value.trim();
    const email = document.getElementById('custEmail')?.value.trim();
    const phone = document.getElementById('custPhone')?.value.trim();
    const model = document.getElementById('custVehicleModel')?.value.trim();

    if (!name || !email || !phone || !model) {
      showToast('Please complete all customer & vehicle details.');
      return;
    }

    const totals = calculateBookingTotals();
    const payment = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'Online Card';
    const sendEmail = document.getElementById('notifEmail')?.checked;
    const sendSms = document.getElementById('notifSms')?.checked;

    const booking = {
      id: `AM-${Math.floor(100000 + Math.random() * 900000)}`,
      name,
      email,
      phone,
      model,
      vehicleType: bookVehicleType?.value || 'Sedan',
      service: bookService?.value || 'Ceramic Coating',
      pkg: bookPackage?.value || 'Ultimate',
      city: bookCity?.value || 'Toronto, ON',
      date: bookDate?.value || '',
      slot: selectedSlot,
      addons: totals.selectedAddons,
      payment,
      total: totals.total.toFixed(2),
      status: 'Confirmed'
    };

    const list = getBookings();
    list.unshift(booking);
    saveBookings(list);

    const detailsEl = document.getElementById('confirmDetails');
    if (detailsEl) {
      detailsEl.innerHTML = `
        <div><strong>Reference:</strong> ${booking.id}</div>
        <div><strong>Client:</strong> ${booking.name} (${booking.model})</div>
        <div><strong>Service:</strong> ${booking.pkg} — ${booking.service}</div>
        <div><strong>Studio:</strong> ${booking.city}</div>
        <div><strong>Date &amp; Slot:</strong> ${booking.date} at ${booking.slot}</div>
        <div><strong>Payment:</strong> ${booking.payment}</div>
        <div><strong>Total Paid / Est.:</strong> $${booking.total} CAD</div>
      `;
    }

    const notifEl = document.getElementById('notifPreview');
    if (notifEl) {
      const channels = [sendEmail ? `Email (${email})` : null, sendSms ? `SMS (${phone})` : null].filter(Boolean).join(' & ');
      notifEl.innerHTML = `<strong>Instant Notifications Dispatched:</strong> ${channels || 'Studio Portal Only'} — Calendar invite &amp; bay pass sent.`;
    }

    confirmModal?.classList.add('open');
    confirmModal?.setAttribute('aria-hidden', 'false');
    showToast(`Booking ${booking.id} confirmed!`);
  });

  const closeConfirm = () => {
    confirmModal?.classList.remove('open');
    confirmModal?.setAttribute('aria-hidden', 'true');
  };
  document.getElementById('closeConfirmModal')?.addEventListener('click', closeConfirm);
  document.getElementById('doneConfirmBtn')?.addEventListener('click', closeConfirm);

  /* Booking History Modal (Reschedule & Cancel) */
  const historyModal = document.getElementById('historyModal');
  function renderHistory() {
    const listEl = document.getElementById('historyList');
    if (!listEl) return;
    const bookings = getBookings();
    if (!bookings.length) {
      listEl.innerHTML = '<p style="color:var(--text-muted)">No bookings yet. Schedule your first detailing or repair appointment above.</p>';
      return;
    }
    listEl.innerHTML = bookings.map((b) => `
      <div class="history-card">
        <div>
          <strong>${b.id} — ${b.pkg} (${b.vehicleType})</strong>
          <div style="font-size:0.8rem;color:var(--text-muted)">${b.city} &bull; ${b.date} at ${b.slot} &bull; $${b.total} CAD</div>
          <div style="font-size:0.78rem;color:${b.status === 'Cancelled' ? 'var(--danger)' : 'var(--gold-bright)'}">Status: ${b.status}</div>
        </div>
        <div class="history-actions">
          ${b.status !== 'Cancelled' ? `
            <button class="btn btn-sm btn-outline" data-reschedule="${b.id}">Reschedule</button>
            <button class="btn btn-sm btn-ghost" data-cancel="${b.id}">Cancel</button>
          ` : ''}
        </div>
      </div>
    `).join('');

    listEl.querySelectorAll('[data-reschedule]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.reschedule;
        const newDate = prompt('Enter new date (YYYY-MM-DD):', bookDate?.value || '2027-01-15');
        if (!newDate) return;
        const updated = getBookings().map((b) => b.id === id ? { ...b, date: newDate, status: 'Rescheduled' } : b);
        saveBookings(updated);
        renderHistory();
        showToast(`Booking ${id} rescheduled to ${newDate}.`);
      });
    });

    listEl.querySelectorAll('[data-cancel]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.cancel;
        const updated = getBookings().map((b) => b.id === id ? { ...b, status: 'Cancelled' } : b);
        saveBookings(updated);
        renderHistory();
        showToast(`Booking ${id} cancelled.`);
      });
    });
  }

  function openHistoryModal() {
    renderHistory();
    historyModal?.classList.add('open');
    historyModal?.setAttribute('aria-hidden', 'false');
  }
  document.getElementById('openHistoryBtn')?.addEventListener('click', openHistoryModal);
  document.getElementById('drawerHistoryBtn')?.addEventListener('click', () => { toggleDrawer(false); openHistoryModal(); });
  document.getElementById('viewHistoryInlineBtn')?.addEventListener('click', openHistoryModal);
  document.getElementById('closeHistoryModal')?.addEventListener('click', () => {
    historyModal?.classList.remove('open');
    historyModal?.setAttribute('aria-hidden', 'true');
  });

  /* -------------------------------------------------------
     9. PRO CARE SHOP & CART DRAWER
     ------------------------------------------------------- */
  const PRODUCTS = [
    { id: 'p1', name: '9H Graphene Ceramic Kit (50ml)', cat: 'ceramic', price: 89.99, rating: '4.9 (214)', badge: 'BESTSELLER', img: 'assets/gallery-ceramic.jpg' },
    { id: 'p2', name: 'Diamond Cut & Gloss Polish (500ml)', cat: 'polish', price: 42.50, rating: '4.8 (138)', badge: 'PRO GRADE', img: 'assets/gallery-correction.jpg' },
    { id: 'p3', name: 'Matte OEM Leather Conditioner', cat: 'interior', price: 29.99, rating: '4.9 (190)', badge: 'INTERIOR', img: 'assets/gallery-interior.jpg' },
    { id: 'p4', name: 'Edgeless 500 GSM Microfiber Pack (6x)', cat: 'tools', price: 34.00, rating: '5.0 (302)', badge: 'ESSENTIAL', img: 'assets/gallery-studio.jpg' },
    { id: 'p5', name: 'SiO2 Hydrophobic Spray Sealant', cat: 'ceramic', price: 36.99, rating: '4.8 (165)', badge: 'WINTER SAFE', img: 'assets/gallery-ppf.jpg' },
    { id: 'p6', name: 'Dual-Action Foam Polishing Pads (3x)', cat: 'polish', price: 39.50, rating: '4.7 (94)', badge: 'DETAILER', img: 'assets/gallery-correction.jpg' },
    { id: 'p7', name: 'Enzyme Cabin Odor Neutralizer', cat: 'interior', price: 24.99, rating: '4.8 (112)', badge: 'FRESH', img: 'assets/gallery-interior.jpg' },
    { id: 'p8', name: 'Iron & Salt Fallout Remover (1L)', cat: 'tools', price: 31.99, rating: '4.9 (241)', badge: 'CANADA SPEC', img: 'assets/gallery-collision.jpg' }
  ];

  const shopGrid = document.getElementById('shopGrid');
  const shopSearch = document.getElementById('shopSearchInput');
  let activeShopCat = 'all';
  let cart = [];

  function renderProducts() {
    if (!shopGrid) return;
    const q = (shopSearch?.value || '').trim().toLowerCase();
    const filtered = PRODUCTS.filter((p) => {
      const catOk = activeShopCat === 'all' || p.cat === activeShopCat;
      const qOk = !q || p.name.toLowerCase().includes(q) || p.cat.includes(q);
      return catOk && qOk;
    });

    shopGrid.innerHTML = filtered.map((p) => `
      <article class="product-card">
        <div class="product-img">
          <img src="${p.img}" alt="${p.name}" loading="lazy" />
          <span class="product-badge">${p.badge}</span>
        </div>
        <div class="product-body">
          <span class="product-cat">${p.cat}</span>
          <h3>${p.name}</h3>
          <div class="product-rating">&#9733; ${p.rating}</div>
          <div class="product-foot">
            <span class="product-price">$${p.price.toFixed(2)} CAD</span>
            <button class="btn btn-sm btn-gold add-cart-btn" data-id="${p.id}">Add</button>
          </div>
        </div>
      </article>
    `).join('') || '<p style="color:var(--text-muted)">No matching care products found.</p>';

    shopGrid.querySelectorAll('.add-cart-btn').forEach((btn) => {
      btn.addEventListener('click', () => addToCart(btn.dataset.id));
    });
  }

  document.querySelectorAll('.shop-cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.shop-cat-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeShopCat = btn.dataset.cat || 'all';
      renderProducts();
    });
  });
  shopSearch?.addEventListener('input', renderProducts);
  renderProducts();

  /* Cart Drawer */
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');

  function toggleCart(open) {
    cartDrawer?.classList.toggle('open', open);
    cartBackdrop?.classList.toggle('open', open);
    cartDrawer?.setAttribute('aria-hidden', String(!open));
  }

  function addToCart(id) {
    const prod = PRODUCTS.find((p) => p.id === id);
    if (!prod) return;
    const existing = cart.find((i) => i.id === id);
    if (existing) existing.qty += 1;
    else cart.push({ ...prod, qty: 1 });
    renderCart();
    showToast(`Added ${prod.name} to cart`);
  }

  function renderCart() {
    const itemsEl = document.getElementById('cartItems');
    const totalCount = cart.reduce((s, i) => s + i.qty, 0);
    const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

    const badge = document.getElementById('cartCountBadge');
    const mbarCount = document.getElementById('mbarCartCount');
    if (badge) badge.textContent = String(totalCount);
    if (mbarCount) mbarCount.textContent = String(totalCount);

    const subEl = document.getElementById('cartSubtotal');
    if (subEl) subEl.textContent = `$${subtotal.toFixed(2)} CAD`;

    const pct = Math.min(100, (subtotal / 99) * 100);
    const fill = document.getElementById('shippingFill');
    const shipText = document.getElementById('shippingText');
    if (fill) fill.style.width = `${pct}%`;
    if (shipText) {
      shipText.textContent = subtotal >= 99
        ? 'Unlocked: FREE Canadian Express Shipping!'
        : `Add $${(99 - subtotal).toFixed(2)} CAD for Free Canadian Shipping`;
    }

    if (!itemsEl) return;
    if (!cart.length) {
      itemsEl.innerHTML = '<p style="color:var(--text-muted);font-size:0.88rem">Your Pro Care cart is empty.</p>';
      return;
    }
    itemsEl.innerHTML = cart.map((item) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div>
          <strong style="font-size:0.86rem">${item.name}</strong>
          <div style="font-size:0.78rem;color:var(--gold-bright)">$${(item.price * item.qty).toFixed(2)} CAD</div>
          <div class="cart-qty">
            <button type="button" data-dec="${item.id}">-</button>
            <span>${item.qty}</span>
            <button type="button" data-inc="${item.id}">+</button>
          </div>
        </div>
        <button type="button" class="btn btn-ghost btn-sm" data-rem="${item.id}" aria-label="Remove">&times;</button>
      </div>
    `).join('');

    itemsEl.querySelectorAll('[data-inc]').forEach((b) => b.addEventListener('click', () => {
      const i = cart.find((x) => x.id === b.dataset.inc); if (i) i.qty++; renderCart();
    }));
    itemsEl.querySelectorAll('[data-dec]').forEach((b) => b.addEventListener('click', () => {
      const i = cart.find((x) => x.id === b.dataset.dec);
      if (i) { i.qty--; if (i.qty <= 0) cart = cart.filter((x) => x.id !== i.id); }
      renderCart();
    }));
    itemsEl.querySelectorAll('[data-rem]').forEach((b) => b.addEventListener('click', () => {
      cart = cart.filter((x) => x.id !== b.dataset.rem); renderCart();
    }));
  }
  renderCart();

  document.getElementById('openCartBtn')?.addEventListener('click', () => toggleCart(true));
  document.getElementById('mbarCartBtn')?.addEventListener('click', () => toggleCart(true));
  document.getElementById('closeCartBtn')?.addEventListener('click', () => toggleCart(false));
  cartBackdrop?.addEventListener('click', () => toggleCart(false));
  document.getElementById('checkoutCartBtn')?.addEventListener('click', () => {
    if (!cart.length) { showToast('Add a product first!'); return; }
    cart = [];
    renderCart();
    toggleCart(false);
    showToast('Order placed! Canadian tracking sent to your email.');
  });

  /* -------------------------------------------------------
     10. GALLERY FILTER, LIGHTBOX & CANADIAN LOCATIONS
     ------------------------------------------------------- */
  document.querySelectorAll('.gal-filter').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.gal-filter').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const f = btn.dataset.filter;
      document.querySelectorAll('.gal-item').forEach((item) => {
        item.style.display = (f === 'all' || item.dataset.cat === f) ? 'block' : 'none';
      });
    });
  });

  const lightboxModal = document.getElementById('lightboxModal');
  document.querySelectorAll('.gal-item').forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const cap = item.querySelector('strong')?.textContent || '';
      const lbImg = document.getElementById('lightboxImg');
      const lbCap = document.getElementById('lightboxCaption');
      if (lbImg && img) { lbImg.src = img.src; lbImg.alt = img.alt; }
      if (lbCap) lbCap.textContent = cap;
      lightboxModal?.classList.add('open');
      lightboxModal?.setAttribute('aria-hidden', 'false');
    });
  });
  document.getElementById('closeLightbox')?.addEventListener('click', () => {
    lightboxModal?.classList.remove('open');
    lightboxModal?.setAttribute('aria-hidden', 'true');
  });

  document.querySelectorAll('.city-card').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.city-card').forEach((c) => c.classList.remove('active'));
      card.classList.add('active');
      const city = card.dataset.city || 'Toronto, ON';
      const addr = card.dataset.addr || '';
      const phone = card.dataset.phone || '';
      const query = card.dataset.query || 'Toronto,ON,Canada';

      const titleEl = document.getElementById('mapCityTitle');
      const addrEl = document.getElementById('mapCityAddr');
      const phoneEl = document.getElementById('mapCityPhone');
      const frame = document.getElementById('cityMapFrame');
      const link = document.getElementById('googleProfileLink');

      if (titleEl) titleEl.textContent = `Auto Mechs — ${city}`;
      if (addrEl) addrEl.textContent = addr;
      if (phoneEl) phoneEl.textContent = `Tel: ${phone} • Mon–Sat 8:00 AM – 7:00 PM`;
      if (frame) frame.src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
      if (link) link.href = `https://maps.google.com/?q=${encodeURIComponent(query)}`;
      syncCity(city);
    });
  });

  /* Newsletter */
  document.getElementById('newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const input = document.getElementById('newsletterEmail');
    if (input?.value) {
      showToast('Subscribed! Welcome to Auto Mechs Canada Club.');
      input.value = '';
    }
  });
});
