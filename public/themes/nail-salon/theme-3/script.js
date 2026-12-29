/* ==========================================================================
   BOLVITA ALPHA NAIL — Interactive End-to-End Script (Canada-Centric)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. CANADIAN STUDIOS DATA & INTERACTIVE MAP
     ------------------------------------------------------------------------ */
  const canadianStudios = [
    {
      id: 'yorkville',
      city: 'Toronto',
      name: 'Yorkville (Bloor St)',
      rating: '4.9',
      address: '220 Bloor St W, Toronto, ON M5S 1V9',
      hours: 'Open Daily 9:30 AM – 8:30 PM',
      reviews: '410+ reviews',
      lat: 43.6684,
      lng: -79.3963,
      mapsUrl: 'https://maps.google.com/?q=220+Bloor+St+W+Toronto+ON'
    },
    {
      id: 'queenwest',
      city: 'Toronto',
      name: 'Queen West',
      rating: '4.8',
      address: '642 Queen St W, Toronto, ON M6J 1E4',
      hours: 'Open Daily 10:00 AM – 8:00 PM',
      reviews: '320+ reviews',
      lat: 43.6476,
      lng: -79.4068,
      mapsUrl: 'https://maps.google.com/?q=642+Queen+St+W+Toronto+ON'
    },
    {
      id: 'liberty',
      city: 'Toronto',
      name: 'Liberty Village',
      rating: '4.8',
      address: '171 E Liberty St, Toronto, ON M6K 3P6',
      hours: 'Open Daily 10:00 AM – 8:00 PM',
      reviews: '245+ reviews',
      lat: 43.6384,
      lng: -79.4177,
      mapsUrl: 'https://maps.google.com/?q=171+E+Liberty+St+Toronto+ON'
    },
    {
      id: 'yaletown',
      city: 'Vancouver',
      name: 'Yaletown',
      rating: '4.9',
      address: '1088 Mainland St, Vancouver, BC V6B 2T4',
      hours: 'Open Daily 9:30 AM – 8:00 PM',
      reviews: '380+ reviews',
      lat: 49.2756,
      lng: -123.1204,
      mapsUrl: 'https://maps.google.com/?q=1088+Mainland+St+Vancouver+BC'
    },
    {
      id: 'kitsilano',
      city: 'Vancouver',
      name: 'Kitsilano (W 4th)',
      rating: '4.8',
      address: '2145 W 4th Ave, Vancouver, BC V6K 1N7',
      hours: 'Open Daily 10:00 AM – 7:30 PM',
      reviews: '215+ reviews',
      lat: 49.2683,
      lng: -123.1536,
      mapsUrl: 'https://maps.google.com/?q=2145+W+4th+Ave+Vancouver+BC'
    },
    {
      id: 'plateau',
      city: 'Montreal',
      name: 'Plateau-Mont-Royal',
      rating: '4.9',
      address: '4120 Rue Saint-Denis, Montreal, QC H2W 2M5',
      hours: 'Open Daily 10:00 AM – 8:00 PM',
      reviews: '295+ reviews',
      lat: 45.5217,
      lng: -73.5761,
      mapsUrl: 'https://maps.google.com/?q=4120+Rue+Saint-Denis+Montreal+QC'
    },
    {
      id: 'griffintown',
      city: 'Montreal',
      name: 'Griffintown',
      rating: '4.7',
      address: '1340 Rue Notre-Dame O, Montreal, QC H3C 1K7',
      hours: 'Open Daily 10:00 AM – 8:00 PM',
      reviews: '190+ reviews',
      lat: 45.4932,
      lng: -73.5628,
      mapsUrl: 'https://maps.google.com/?q=1340+Rue+Notre-Dame+O+Montreal+QC'
    },
    {
      id: 'calgary17',
      city: 'Calgary & Ottawa',
      name: '17th Ave, Calgary',
      rating: '4.9',
      address: '815 17 Ave SW, Calgary, AB T2T 0A1',
      hours: 'Open Daily 9:30 AM – 8:00 PM',
      reviews: '260+ reviews',
      lat: 51.0379,
      lng: -114.0802,
      mapsUrl: 'https://maps.google.com/?q=815+17+Ave+SW+Calgary+AB'
    },
    {
      id: 'byward',
      city: 'Calgary & Ottawa',
      name: 'ByWard Market, Ottawa',
      rating: '4.8',
      address: '55 ByWard Market Sq, Ottawa, ON K1N 9C3',
      hours: 'Open Daily 10:00 AM – 7:30 PM',
      reviews: '230+ reviews',
      lat: 45.4275,
      lng: -75.6924,
      mapsUrl: 'https://maps.google.com/?q=55+ByWard+Market+Sq+Ottawa+ON'
    }
  ];

  let selectedStudio = canadianStudios[0];
  let leafletMap = null;
  const markersById = {};

  const studioListContainer = document.getElementById('studioListContainer');
  const studioDetailCard = document.getElementById('studioDetailCard');
  const bookStudioSelect = document.getElementById('bookStudio');

  function renderStudios() {
    const cities = [...new Set(canadianStudios.map((s) => s.city))];
    studioListContainer.innerHTML = cities
      .map((city) => {
        const items = canadianStudios.filter((s) => s.city === city);
        return `
          <div class="city-group">
            <h3>${city}</h3>
            <div class="studio-grid">
              ${items
                .map(
                  (s) => `
                <button type="button" class="studio-btn ${s.id === selectedStudio.id ? 'active' : ''}" data-studio-id="${s.id}">
                  <span class="studio-name">${s.name}</span>
                  <span class="studio-rating">★ ${s.rating}</span>
                </button>`
                )
                .join('')}
            </div>
          </div>
        `;
      })
      .join('');

    if (bookStudioSelect) {
      bookStudioSelect.innerHTML = canadianStudios
        .map((s) => `<option value="${s.name} (${s.city})">${s.city} — ${s.name}</option>`)
        .join('');
    }
  }

  function selectStudio(studioId, panMap = true) {
    const found = canadianStudios.find((s) => s.id === studioId);
    if (!found) return;
    selectedStudio = found;

    document.querySelectorAll('.studio-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.studioId === studioId);
    });

    studioDetailCard.innerHTML = `
      <h4>Bolvita Alpha Nail — ${found.name}</h4>
      <p>${found.address} • ${found.hours} • ★ ${found.rating} (${found.reviews})</p>
      <div class="studio-detail-actions">
        <button type="button" class="btn-crimson-pill" id="bookSelectedStudioBtn">Book at This Studio</button>
        <a href="${found.mapsUrl}" target="_blank" rel="noopener noreferrer" class="btn-outline-pill">Google Maps &rarr;</a>
      </div>
    `;

    document.getElementById('bookSelectedStudioBtn')?.addEventListener('click', () => {
      openBookingModal({ studio: `${found.name} (${found.city})` });
    });

    if (leafletMap && panMap) {
      leafletMap.flyTo([found.lat, found.lng], 12, { duration: 1.0 });
      if (markersById[found.id]) {
        markersById[found.id].openPopup();
      }
    }
  }

  function initCanadaMap() {
    const mapEl = document.getElementById('canadaMap');
    const fallbackEl = document.getElementById('mapFallback');

    if (typeof window.L !== 'undefined' && mapEl) {
      try {
        leafletMap = L.map('canadaMap', { scrollWheelZoom: false }).setView([49.5, -96.0], 3);
        L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
          attribution: '&copy; OpenStreetMap &copy; CARTO',
          maxZoom: 18
        }).addTo(leafletMap);

        canadianStudios.forEach((s) => {
          const marker = L.circleMarker([s.lat, s.lng], {
            radius: 8,
            fillColor: '#c81e1e',
            color: '#ffffff',
            weight: 2,
            opacity: 1,
            fillOpacity: 0.95
          }).addTo(leafletMap);

          marker.bindPopup(`<strong>${s.name}</strong><br/>${s.address}<br/>★ ${s.rating}`);
          marker.on('click', () => selectStudio(s.id, false));
          markersById[s.id] = marker;
        });
      } catch (err) {
        if (mapEl) mapEl.style.display = 'none';
        if (fallbackEl) fallbackEl.style.display = 'block';
      }
    } else {
      if (mapEl) mapEl.style.display = 'none';
      if (fallbackEl) fallbackEl.style.display = 'block';
    }

    document.querySelectorAll('.svg-pin').forEach((pin) => {
      pin.addEventListener('click', () => {
        const cityKey = pin.dataset.city;
        const match = canadianStudios.find((s) => s.city.toLowerCase().includes(cityKey) || s.id.includes(cityKey));
        if (match) selectStudio(match.id, false);
      });
    });
  }

  studioListContainer.addEventListener('click', (e) => {
    const btn = e.target.closest('.studio-btn');
    if (btn) selectStudio(btn.dataset.studioId, true);
  });

  renderStudios();
  selectStudio('yorkville', false);
  initCanadaMap();

  /* ------------------------------------------------------------------------
     2. ANIMATED NAIL CUTTING & SHAPING STUDIO
     ------------------------------------------------------------------------ */
  const shapePaths = {
    almond: {
      label: 'Almond Shape',
      d: 'M78 148 C78 102 92 34 110 26 C128 34 142 102 142 148 Q110 160 78 148 Z',
      desc: 'Tapered sides with a soft rounded tip. Ideal for lengthening fingers ($25 CAD Cut & File).'
    },
    coffin: {
      label: 'Coffin Shape',
      d: 'M78 148 L88 32 L132 32 L142 148 Q110 160 78 148 Z',
      desc: 'Sleek tapered walls with a crisp squared-off tip for modern Gel-X or French sets ($25 CAD Cut & File).'
    },
    square: {
      label: 'Square Shape',
      d: 'M78 148 L78 46 Q78 36 88 36 L132 36 Q142 36 142 46 L142 148 Q110 160 78 148 Z',
      desc: 'Structured straight edges with clean 90-degree corners. Classic & durable ($25 CAD Cut & File).'
    },
    stiletto: {
      label: 'Stiletto Shape',
      d: 'M78 148 C82 95 102 38 110 16 C118 38 138 95 142 148 Q110 160 78 148 Z',
      desc: 'Dramatic pointed peak sculpted for statement chrome & editorial nail art ($25 CAD Cut & File).'
    },
    natural: {
      label: 'Short Natural',
      d: 'M78 148 L78 96 C78 72 142 72 142 96 L142 148 Q110 160 78 148 Z',
      desc: 'Clean, practical active-length trim following your natural smile line ($25 CAD Cut & File).'
    }
  };

  const stepLabels = {
    cut: 'Step 1: Precision Cut',
    file: 'Step 2: Diamond File & Buff',
    cure: 'Step 3: Cuticle & Gloss Cure'
  };

  let currentShape = 'almond';
  let currentStep = 'cut';

  const craftStage = document.getElementById('craftStage');
  const craftStageTag = document.getElementById('craftStageTag');
  const craftShapeLabel = document.getElementById('craftShapeLabel');
  const nailTipPath = document.getElementById('nailTipPath');
  const craftSummaryTitle = document.getElementById('craftSummaryTitle');
  const craftSummaryDesc = document.getElementById('craftSummaryDesc');

  function updateCraftStage() {
    const shapeInfo = shapePaths[currentShape];
    nailTipPath.setAttribute('d', shapeInfo.d);
    craftShapeLabel.textContent = shapeInfo.label;
    craftStageTag.textContent = stepLabels[currentStep];
    craftStage.classList.remove('anim-cut', 'anim-file', 'anim-cure');
    craftStage.classList.add(`anim-${currentStep}`);
    craftSummaryTitle.textContent = `${shapeInfo.label} — Precision Cut & File`;
    craftSummaryDesc.textContent = shapeInfo.desc;
  }

  document.getElementById('shapeSelector')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.shape-btn');
    if (!btn) return;
    currentShape = btn.dataset.shape;
    document.querySelectorAll('.shape-btn').forEach((b) => b.classList.toggle('active', b === btn));
    updateCraftStage();
  });

  document.getElementById('stepSelector')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.step-btn');
    if (!btn) return;
    currentStep = btn.dataset.step;
    document.querySelectorAll('.step-btn').forEach((b) => b.classList.toggle('active', b === btn));
    updateCraftStage();
  });

  document.getElementById('bookShapeBtn')?.addEventListener('click', () => {
    openBookingModal({
      service: 'Cut & File ($25 CAD)',
      shape: shapePaths[currentShape].label.replace(' Shape', '')
    });
  });

  /* ------------------------------------------------------------------------
     3. BOLVITA ALPHA NAIL SHOP & SLIDE-OVER BAG (CAD)
     ------------------------------------------------------------------------ */
  const shopProducts = [
    {
      id: 'clipper-pro',
      title: 'Alpha Precision Stainless Nail Clipper',
      cat: 'tools',
      catLabel: 'Clippers & Tools',
      tag: 'Bestseller',
      price: 28.0,
      desc: 'Surgical-grade curved blade for clean, splinter-free nail cutting.',
      img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'cuticle-elixir',
      title: 'Canadian Botanical Cuticle Elixir',
      cat: 'care',
      catLabel: 'Cuticle & Oils',
      tag: 'Vegan',
      price: 24.0,
      desc: 'Cold-pressed jojoba & rosehip oil to hydrate dry winter cuticles.',
      img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'glass-file',
      title: 'Czech Crystal Glass Nail File',
      cat: 'tools',
      catLabel: 'Clippers & Tools',
      tag: 'Washable',
      price: 19.0,
      desc: 'Micro-etched glass seals the keratin edge to prevent peeling.',
      img: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'french-presson',
      title: 'Yorkville Velvet French Press-On Set',
      cat: 'presson',
      catLabel: 'Press-On Sets',
      tag: '24 Tips',
      price: 34.0,
      desc: 'Reusable almond French tips with adhesive tabs & mini buffer.',
      img: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'crimson-gel',
      title: 'Bolvita Signature Crimson Gel Polish',
      cat: 'polish',
      catLabel: 'Gel & Polish',
      tag: 'HEMA-Free',
      price: 26.0,
      desc: 'High-pigment salon crimson shade with 21-day mirror shine.',
      img: 'https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'chrome-presson',
      title: 'Silver Swirl Chrome Press-On Kit',
      cat: 'presson',
      catLabel: 'Press-On Sets',
      tag: 'Limited',
      price: 38.0,
      desc: 'Hand-painted 3D silver chrome swirls in medium coffin length.',
      img: 'https://images.unsplash.com/photo-1610992015732-2449b76344bc?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'base-top-duo',
      title: 'Strengthening Base & Glass Top Duo',
      cat: 'polish',
      catLabel: 'Gel & Polish',
      tag: 'Save $8',
      price: 42.0,
      desc: 'No-wipe top coat and keratin-infused base for chip-free wear.',
      img: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'cuticle-nipper',
      title: 'Studio Cobalt Cuticle Nipper',
      cat: 'tools',
      catLabel: 'Clippers & Tools',
      tag: 'Pro Grade',
      price: 36.0,
      desc: 'Precision 4mm jaw for clean, effortless salon cuticle prep at home.',
      img: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=600&q=80'
    }
  ];

  let activeShopCat = 'all';
  let cart = [];
  let promoDiscount = 0;

  const shopGrid = document.getElementById('shopGrid');
  const bagCount = document.getElementById('bagCount');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartItemsEl = document.getElementById('cartItems');

  function renderShop() {
    const filtered = activeShopCat === 'all' ? shopProducts : shopProducts.filter((p) => p.cat === activeShopCat);
    shopGrid.innerHTML = filtered
      .map(
        (p) => `
      <article class="product-card">
        <div>
          <div class="product-img-wrap">
            <img src="${p.img}" alt="${p.title}" loading="lazy" />
            <span class="product-tag">${p.tag}</span>
          </div>
          <div class="product-body">
            <span class="product-cat">${p.catLabel}</span>
            <h3 class="product-title">${p.title}</h3>
            <p class="product-desc">${p.desc}</p>
          </div>
        </div>
        <div class="product-foot">
          <span class="product-price">$${p.price.toFixed(2)} CAD</span>
          <button type="button" class="add-cart-btn" data-add-id="${p.id}">Add to Bag</button>
        </div>
      </article>`
      )
      .join('');
  }

  function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    bagCount.textContent = totalQty;

    const rawSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const subtotal = rawSubtotal * (1 - promoDiscount);
    const tax = subtotal * 0.13;

    document.getElementById('cartSubtotal').textContent = `$${subtotal.toFixed(2)} CAD`;
    document.getElementById('cartTax').textContent = `$${tax.toFixed(2)} CAD`;

    const freeThreshold = 75;
    const pct = Math.min(100, (subtotal / freeThreshold) * 100);
    document.getElementById('shippingFill').style.width = `${pct}%`;
    document.getElementById('shippingMsg').textContent =
      subtotal >= freeThreshold
        ? 'Unlocked: Free Canada-Wide Express Shipping!'
        : `Add $${(freeThreshold - subtotal).toFixed(2)} CAD for Free Canada-Wide Shipping`;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = `<p style="color: var(--text-muted); font-size: 0.88rem;">Your bag is empty. Add nail care essentials from the Bolvita Alpha Shop.</p>`;
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.title}" />
        <div>
          <strong style="font-size: 0.86rem; display: block;">${item.title}</strong>
          <span style="font-size: 0.82rem; color: var(--text-muted);">$${item.price.toFixed(2)} CAD</span>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty-delta="-1" data-item-id="${item.id}">-</button>
            <span style="font-size: 0.84rem; font-weight: 600;">${item.qty}</span>
            <button type="button" class="qty-btn" data-qty-delta="1" data-item-id="${item.id}">+</button>
          </div>
        </div>
      </div>`
      )
      .join('');
  }

  function openCart() {
    cartDrawer.classList.add('open');
    cartBackdrop.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeCart() {
    cartDrawer.classList.remove('open');
    cartBackdrop.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('shopFilters')?.addEventListener('click', (e) => {
    const btn = e.target.closest('.shop-filter-btn');
    if (!btn) return;
    activeShopCat = btn.dataset.cat;
    document.querySelectorAll('.shop-filter-btn').forEach((b) => b.classList.toggle('active', b === btn));
    renderShop();
  });

  shopGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.add-cart-btn');
    if (!btn) return;
    const prod = shopProducts.find((p) => p.id === btn.dataset.addId);
    if (!prod) return;
    const existing = cart.find((c) => c.id === prod.id);
    if (existing) existing.qty += 1;
    else cart.push({ ...prod, qty: 1 });
    updateCartUI();
    openCart();
  });

  cartItemsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.qty-btn');
    if (!btn) return;
    const id = btn.dataset.itemId;
    const delta = parseInt(btn.dataset.qtyDelta, 10);
    const item = cart.find((c) => c.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter((c) => c.id !== id);
    updateCartUI();
  });

  document.getElementById('applyPromoBtn')?.addEventListener('click', () => {
    const code = document.getElementById('promoInput').value.trim().toUpperCase();
    if (code === 'ALPHA10' || code === 'BOLVITA10') {
      promoDiscount = 0.1;
      updateCartUI();
    }
  });

  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (cart.length === 0) return;
    const msg = document.getElementById('checkoutSuccess');
    msg.style.display = 'block';
    msg.textContent = 'Order confirmed! Your Bolvita Alpha Nail parcel ships from Toronto within 24 hours.';
    cart = [];
    promoDiscount = 0;
    updateCartUI();
  });

  document.getElementById('openCartBtn')?.addEventListener('click', openCart);
  document.getElementById('closeCartBtn')?.addEventListener('click', closeCart);
  cartBackdrop?.addEventListener('click', closeCart);

  renderShop();
  updateCartUI();

  /* ------------------------------------------------------------------------
     4. MOBILE DRAWER, BOOKING MODAL & GALLERY/MENU TRIGGERS
     ------------------------------------------------------------------------ */
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  function toggleDrawer(open) {
    mobileDrawer.classList.toggle('open', open);
    drawerBackdrop.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
  }

  document.getElementById('openDrawerBtn')?.addEventListener('click', () => toggleDrawer(true));
  document.getElementById('closeDrawerBtn')?.addEventListener('click', () => toggleDrawer(false));
  drawerBackdrop?.addEventListener('click', () => toggleDrawer(false));
  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => toggleDrawer(false));
  });

  const bookingModal = document.getElementById('bookingModal');
  const bookingForm = document.getElementById('bookingForm');
  const bookingSuccess = document.getElementById('bookingSuccess');

  function openBookingModal(opts = {}) {
    toggleDrawer(false);
    bookingSuccess.style.display = 'none';
    bookingForm.style.display = 'grid';

    if (opts.service) {
      const sel = document.getElementById('bookService');
      const match = [...sel.options].find((o) => o.value.includes(opts.service.split('(')[0].trim()));
      if (match) sel.value = match.value;
    }
    if (opts.shape) {
      const shapeSel = document.getElementById('bookShape');
      const match = [...shapeSel.options].find((o) => o.value.toLowerCase() === opts.shape.toLowerCase());
      if (match) shapeSel.value = match.value;
    }
    if (opts.studio && bookStudioSelect) {
      const match = [...bookStudioSelect.options].find((o) => o.value === opts.studio);
      if (match) bookStudioSelect.value = match.value;
    }

    const dateInput = document.getElementById('bookDate');
    if (dateInput && !dateInput.value) {
      const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0];
      dateInput.value = tomorrow;
    }
    bookingModal.classList.add('open');
  }

  document.querySelectorAll('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', () => openBookingModal());
  });

  document.querySelectorAll('[data-book-service]').forEach((el) => {
    el.addEventListener('click', () => openBookingModal({ service: el.dataset.bookService }));
  });

  document.querySelectorAll('.gallery-card').forEach((card) => {
    card.addEventListener('click', () => openBookingModal({ service: 'Chrome & Nail Art ($35 CAD)' }));
  });

  document.getElementById('closeBookingModal')?.addEventListener('click', () => bookingModal.classList.remove('open'));
  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) bookingModal.classList.remove('open');
  });

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bookName').value;
    const studio = document.getElementById('bookStudio').value;
    const service = document.getElementById('bookService').value;
    const date = document.getElementById('bookDate').value;

    bookingForm.style.display = 'none';
    bookingSuccess.style.display = 'block';
    bookingSuccess.innerHTML = `
      <strong style="color: var(--crimson); display: block; margin-bottom: 6px;">Appointment Confirmed!</strong>
      Thank you, <strong>${name}</strong>. Your <strong>${service}</strong> at <strong>${studio}</strong> is reserved for <strong>${date}</strong>. An SMS confirmation has been sent.
    `;
  });

  /* ------------------------------------------------------------------------
     5. FAQ ACCORDION, ARTICLE READER & LIVE CHAT
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-a');
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach((i) => {
        i.classList.remove('open');
        i.querySelector('.faq-a').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });

  const articles = [
    {
      tag: 'NAIL TRENDS',
      title: '6 Best Nail Trends To Try This Season',
      body: '<p>Across our Toronto, Vancouver, and Montreal studios, sheer aura blush gradients, floating French micro-tips, and liquid silver chrome swirls are leading requests this season. Pair any trend with a precision Cut &amp; File prep so the cuticle line stays crisp for up to three weeks.</p><p>Ask your Bolvita Alpha Nail artist for Builder Gel (BIAB) underneath if you want extra winter protection against cold Canadian air.</p>'
    },
    {
      tag: 'BRIDAL',
      title: 'Bridal Nail & Hand Care Before Your Wedding',
      body: '<p>Start cuticle oil hydration 4 weeks before your wedding day using our Canadian Botanical Cuticle Elixir. Schedule your trial shape—Almond or Soft Square—two weeks out, and book your final bridal Gel-X or French set 24–48 hours before the ceremony.</p>'
    }
  ];

  const articleModal = document.getElementById('articleModal');
  document.querySelectorAll('[data-open-article]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const art = articles[parseInt(btn.dataset.openArticle, 10) || 0];
      document.getElementById('articleModalTag').textContent = art.tag;
      document.getElementById('articleModalTitle').textContent = art.title;
      document.getElementById('articleModalBody').innerHTML = art.body;
      articleModal.classList.add('open');
    });
  });

  document.getElementById('closeArticleModal')?.addEventListener('click', () => articleModal.classList.remove('open'));

  const chatBox = document.getElementById('chatBox');
  const chatMessages = document.getElementById('chatMessages');
  const chatReplies = {
    'Cut & File price?': 'Precision Cut & File is $25 CAD across all 12 Canadian studios, including stainless trim, diamond shaping & cuticle oil.',
    'Toronto locations': 'We have 3 Toronto studios: Yorkville (220 Bloor St W), Queen West (642 Queen St W), and Liberty Village (171 E Liberty St).',
    'Shipping in Canada': 'Bolvita Alpha Nail Shop ships Canada-wide from Toronto! Free Express Shipping on orders over $75 CAD (use code ALPHA10 for 10% off).'
  };

  function toggleChat() {
    chatBox.classList.toggle('open');
  }

  document.getElementById('toggleChatBtn')?.addEventListener('click', toggleChat);
  document.getElementById('chatBubbleHint')?.addEventListener('click', toggleChat);
  document.getElementById('closeChatBtn')?.addEventListener('click', () => chatBox.classList.remove('open'));

  document.querySelectorAll('[data-chat-q]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const q = btn.dataset.chatQ;
      const userMsg = document.createElement('div');
      userMsg.className = 'chat-msg user';
      userMsg.textContent = q;
      chatMessages.appendChild(userMsg);

      setTimeout(() => {
        const botMsg = document.createElement('div');
        botMsg.className = 'chat-msg bot';
        botMsg.textContent = chatReplies[q] || 'Our Canadian concierge is ready to help you book!';
        chatMessages.appendChild(botMsg);
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }, 280);
    });
  });

  /* ------------------------------------------------------------------------
     6. SCROLL REVEAL OBSERVER
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
});
