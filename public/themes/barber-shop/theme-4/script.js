/* =========================================================
   Boris Barber Shop — Theme 4 Interactive Script
   ========================================================= */
(() => {
  'use strict';

  // Data: Services
  const SERVICES = [
    {
      id: 'charcoal-facial',
      title: 'CHARCOAL FACIAL',
      sub: 'DEEP DETOX & STEAM',
      price: '$45',
      duration: '40 mins',
      rating: '5.0 (48)',
      img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80',
      desc: 'Activated bamboo charcoal mask paired with eucalyptus steam and cold-stone soothing to clear pores and revive tired skin.'
    },
    {
      id: 'hair-cut',
      title: 'HAIR CUT',
      sub: 'SCISSOR & FADE',
      price: '$38',
      duration: '45 mins',
      rating: '5.0 (124)',
      img: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=700&q=80',
      desc: 'Tailored consultation, precision scissor or skin-fade cut, invigorating shampoo, hot-towel neck shave, and blow-dry style.'
    },
    {
      id: 'shaving',
      title: 'SHAVING',
      sub: 'HOT TOWEL STRAIGHT RAZOR',
      price: '$35',
      duration: '35 mins',
      rating: '5.0 (89)',
      img: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=700&q=80',
      desc: 'Three steamed towels, sandalwood lather, two-pass straight-razor shave, alum block finish, and cooling aftershave balm.'
    },
    {
      id: 'beard-sculpt',
      title: 'BEARD SCULPT',
      sub: 'LINEUP & CONDITIONING',
      price: '$28',
      duration: '30 mins',
      rating: '4.9 (76)',
      img: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=700&q=80',
      desc: 'Crisp cheek and neckline razor definition, graduated beard shaping, and organic cedarwood oil hydration.'
    },
    {
      id: 'royal-package',
      title: 'ROYAL GROOMING',
      sub: 'CUT, SHAVE & MASSAGE',
      price: '$78',
      duration: '75 mins',
      rating: '5.0 (62)',
      img: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=700&q=80',
      desc: 'Our signature all-in-one experience: bespoke haircut, hot-towel straight-razor shave, and relaxing scalp massage.'
    },
    {
      id: 'grey-blending',
      title: 'GREY BLENDING',
      sub: 'NATURAL TONE REFRESH',
      price: '$42',
      duration: '35 mins',
      rating: '4.9 (34)',
      img: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=700&q=80',
      desc: 'Ammonia-free 10-minute tone blending that softens silver strands while keeping a completely natural grow-out.'
    }
  ];

  // Data: Memberships
  const MEMBERSHIPS = {
    classic: [
      {
        name: 'BASIC',
        price: '$29',
        period: '/ Monthly',
        features: ['1 Classic Haircut', 'Invigorating Hair Wash', 'Conditioning Rinse', 'Neck & Shoulder Massage']
      },
      {
        name: 'STANDARD PLAN',
        price: '$59',
        period: '/ Monthly',
        features: ['2 Precision Haircuts', 'Beard Trim & Lineup', 'Hair Wash & Conditioning', 'Hot Towel Neck Shave']
      },
      {
        name: 'PREMIUM PLAN',
        price: '$89',
        period: '/ Monthly',
        features: ['Unlimited Haircuts', '2 Hot-Towel Shaves', '1 Charcoal Detox Facial', '15% Off Grooming Shop']
      }
    ],
    vip: [
      {
        name: 'VIP SILVER',
        price: '$75',
        period: '/ Monthly',
        features: ['2 Master Barber Cuts', '2 Beard Sculpting Sessions', 'Priority Weekend Booking', 'Complimentary Espresso']
      },
      {
        name: 'VIP GOLD',
        price: '$119',
        period: '/ Monthly',
        features: ['Unlimited Master Cuts', 'Unlimited Beard & Shaves', 'Monthly Charcoal Facial', '1 Free Pomade Per Quarter']
      },
      {
        name: 'SAVILE BLACK',
        price: '$169',
        period: '/ Monthly',
        features: ['Dedicated Chair with Boris', 'Full Grooming & Spa Access', 'Private Locker & Razor Kit', '25% Off All Shop Orders']
      }
    ]
  };

  // Data: Shop Products
  const PRODUCTS = [
    {
      id: 'matte-clay',
      name: 'Boris Matte Grooming Clay',
      category: 'hair',
      tag: 'Best Seller',
      price: 24.00,
      img: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?auto=format&fit=crop&w=600&q=80',
      desc: 'Strong, pliable hold with a natural zero-shine finish for textured crops and quiffs.'
    },
    {
      id: 'cedar-beard-oil',
      name: 'Cedarwood & Bergamot Beard Oil',
      category: 'beard',
      tag: 'Organic',
      price: 22.00,
      img: 'https://images.unsplash.com/photo-1517832606299-7ae9b720a186?auto=format&fit=crop&w=600&q=80',
      desc: 'Cold-pressed jojoba and argan oils to soften coarse beards and nourish skin underneath.'
    },
    {
      id: 'classic-pomade',
      name: 'Savile Water-Soluble Pomade',
      category: 'hair',
      tag: 'Classic',
      price: 21.00,
      img: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=600&q=80',
      desc: 'Medium-high sheen with effortless wash-out. Ideal for slick backs and side parts.'
    },
    {
      id: 'boar-brush',
      name: 'Boar Bristle Beard Brush',
      category: 'tools',
      tag: 'Walnut',
      price: 28.00,
      img: 'https://images.unsplash.com/photo-1512690459411-b9245aed614b?auto=format&fit=crop&w=600&q=80',
      desc: 'Ergonomic oiled walnut handle with firm natural bristles to exfoliate and train facial hair.'
    },
    {
      id: 'shave-balm',
      name: 'Sandalwood Post-Shave Balm',
      category: 'beard',
      tag: 'Soothing',
      price: 26.00,
      img: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=600&q=80',
      desc: 'Alcohol-free botanical formula that calms razor irritation and locks in moisture.'
    },
    {
      id: 'razor-kit',
      name: 'Master Straight-Razor Kit',
      category: 'tools',
      tag: 'Pro Grade',
      price: 64.00,
      img: 'https://images.unsplash.com/photo-1593702288056-7927b442d0fa?auto=format&fit=crop&w=600&q=80',
      desc: 'Balanced stainless-steel shavette with leather travel pouch and 20 platinum blades.'
    }
  ];

  // State
  let cart = [];
  try {
    const saved = localStorage.getItem('boris_barber_cart');
    if (saved) cart = JSON.parse(saved);
  } catch (_) {
    cart = [];
  }
  let promoApplied = false;
  let activePlanType = 'classic';
  let activeShopCategory = 'all';
  let servicePage = 0;

  // Helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function showToast(msg) {
    const toast = $('#toastBanner');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3200);
  }

  // 1. Mobile & Tablet Drawer
  const mobileDrawer = $('#mobileDrawer');
  const drawerBackdrop = $('#drawerBackdrop');
  const hamburgerBtn = $('#hamburgerBtn');
  const drawerCloseBtn = $('#drawerCloseBtn');

  function setDrawer(open) {
    mobileDrawer.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    hamburgerBtn.setAttribute('aria-expanded', String(open));
    drawerBackdrop.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  }

  hamburgerBtn?.addEventListener('click', () => setDrawer(true));
  drawerCloseBtn?.addEventListener('click', () => setDrawer(false));
  drawerBackdrop?.addEventListener('click', () => setDrawer(false));
  $$('.drawer-link').forEach((link) => {
    link.addEventListener('click', () => setDrawer(false));
  });

  // 2. Animated Barber Cutting Hair Mode Switcher
  const craftCaptions = {
    scissors: '<strong>Scissor Over Comb:</strong> Textured crown layering with zero harsh lines.',
    clipper: '<strong>Skin Fade Precision:</strong> High-speed tapered blending down to the skin.',
    shave: '<strong>Hot-Towel Straight Razor:</strong> Smooth two-pass shave with warm sandalwood lather.'
  };

  $$('.mode-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.mode-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.dataset.craftMode;
      const stage = $('#barberStage');
      if (stage) stage.dataset.mode = mode;
      const caption = $('#craftCaption');
      if (caption) caption.innerHTML = craftCaptions[mode] || craftCaptions.scissors;
    });
  });

  // 3. Top Services Carousel
  function getPerPage() {
    if (window.innerWidth <= 767) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }

  function renderServices() {
    const track = $('#servicesTrack');
    const dotsWrap = $('#serviceDots');
    if (!track || !dotsWrap) return;

    const perPage = getPerPage();
    const totalPages = Math.ceil(SERVICES.length / perPage);
    if (servicePage >= totalPages) servicePage = 0;

    const slice = SERVICES.slice(servicePage * perPage, servicePage * perPage + perPage);
    track.innerHTML = slice.map((svc) => `
      <article class="service-card">
        <img src="${svc.img}" alt="${svc.title}" loading="lazy" />
        <div class="service-stars">&#9733;&#9733;&#9733;&#9733;&#9733; <span>(${svc.rating})</span></div>
        <h3>${svc.title}</h3>
        <p class="service-sub">${svc.sub} &bull; ${svc.price}</p>
        <button type="button" class="btn-blue" data-service-detail="${svc.id}">LEARN MORE &rsaquo;</button>
      </article>
    `).join('');

    dotsWrap.innerHTML = Array.from({ length: totalPages }, (_, idx) => `
      <button type="button" class="carousel-dot ${idx === servicePage ? 'active' : ''}" data-page="${idx}" aria-label="Services page ${idx + 1}"></button>
    `).join('');
  }

  $('#servicePrevBtn')?.addEventListener('click', () => {
    const totalPages = Math.ceil(SERVICES.length / getPerPage());
    servicePage = (servicePage - 1 + totalPages) % totalPages;
    renderServices();
  });

  $('#serviceNextBtn')?.addEventListener('click', () => {
    const totalPages = Math.ceil(SERVICES.length / getPerPage());
    servicePage = (servicePage + 1) % totalPages;
    renderServices();
  });

  $('#serviceDots')?.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-page]');
    if (!dot) return;
    servicePage = Number(dot.dataset.page);
    renderServices();
  });

  window.addEventListener('resize', renderServices);

  // 4. Membership Plans
  function renderMemberships() {
    const grid = $('#membershipGrid');
    if (!grid) return;
    const plans = MEMBERSHIPS[activePlanType];
    grid.innerHTML = plans.map((plan) => `
      <article class="plan-card">
        <div class="plan-header">
          <h3>${plan.name}</h3>
          <div class="plan-price">${plan.price} <small>${plan.period}</small></div>
        </div>
        <ul class="plan-features">
          ${plan.features.map((f) => `<li>${f}</li>`).join('')}
        </ul>
        <div class="plan-footer">
          <button type="button" class="btn-amber btn-full" data-open-booking="${plan.name} Membership">CHOOSE PLAN</button>
        </div>
      </article>
    `).join('');
  }

  $$('.toggle-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.toggle-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activePlanType = btn.dataset.planType;
      renderMemberships();
    });
  });

  // 5. Animated Stat Counters
  const statEls = $$('.stat-value');
  let statsAnimated = false;
  if ('IntersectionObserver' in window && statEls.length) {
    const obs = new IntersectionObserver((entries) => {
      if (statsAnimated) return;
      if (entries.some((e) => e.isIntersecting)) {
        statsAnimated = true;
        statEls.forEach((el) => {
          const target = Number(el.dataset.target || 0);
          let current = 0;
          const step = Math.max(1, Math.ceil(target / 40));
          const timer = setInterval(() => {
            current += step;
            if (current >= target) {
              el.textContent = String(target);
              clearInterval(timer);
            } else {
              el.textContent = String(current);
            }
          }, 26);
        });
      }
    }, { threshold: 0.3 });
    statEls.forEach((el) => obs.observe(el));
  }

  // 6. Shop & Cart System
  function saveCart() {
    try {
      localStorage.setItem('boris_barber_cart', JSON.stringify(cart));
    } catch (_) {
      // Ignore storage errors in restricted modes
    }
  }

  function renderShop() {
    const grid = $('#shopGrid');
    if (!grid) return;
    const filtered = activeShopCategory === 'all'
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeShopCategory);

    grid.innerHTML = filtered.map((p) => `
      <article class="product-card">
        <div class="product-img-box">
          <img src="${p.img}" alt="${p.name}" loading="lazy" />
          <span class="product-tag">${p.tag}</span>
        </div>
        <div class="product-body">
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="product-foot">
            <span class="product-price">$${p.price.toFixed(2)}</span>
            <button type="button" class="btn-amber" data-add-cart="${p.id}">ADD TO CART</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  function updateCartUI() {
    const count = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = promoApplied ? subtotal * 0.1 : 0;
    const total = Math.max(0, subtotal - discount);

    if ($('#cartBadge')) $('#cartBadge').textContent = String(count);
    if ($('#drawerCartCount')) $('#drawerCartCount').textContent = String(count);
    if ($('#shopCartCount')) $('#shopCartCount').textContent = String(count);
    if ($('#shopCartTotal')) $('#shopCartTotal').textContent = `$${total.toFixed(2)}`;
    if ($('#cartSubtotal')) $('#cartSubtotal').textContent = `$${subtotal.toFixed(2)}`;
    if ($('#cartGrandTotal')) $('#cartGrandTotal').textContent = `$${total.toFixed(2)}`;

    const discountRow = $('#cartDiscountRow');
    if (discountRow) {
      discountRow.hidden = !promoApplied || subtotal === 0;
      if ($('#cartDiscount')) $('#cartDiscount').textContent = `-$${discount.toFixed(2)}`;
    }

    const container = $('#cartItemsContainer');
    if (!container) return;
    if (!cart.length) {
      container.innerHTML = '<div class="cart-empty">Your grooming cart is empty. Add pomades, oils, or kits from our shop.</div>';
      return;
    }

    container.innerHTML = cart.map((item) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span>$${(item.price * item.qty).toFixed(2)}</span>
        </div>
        <div class="cart-qty-controls">
          <button type="button" class="qty-btn" data-qty-delta="-1" data-id="${item.id}" aria-label="Decrease quantity">-</button>
          <strong>${item.qty}</strong>
          <button type="button" class="qty-btn" data-qty-delta="1" data-id="${item.id}" aria-label="Increase quantity">+</button>
          <button type="button" class="remove-item-btn" data-remove-id="${item.id}" aria-label="Remove item">&times;</button>
        </div>
      </div>
    `).join('');
  }

  function addToCart(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product) return;
    const existing = cart.find((i) => i.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: product.id, name: product.name, price: product.price, img: product.img, qty: 1 });
    }
    saveCart();
    updateCartUI();
    showToast(`Added "${product.name}" to your cart.`);
  }

  $$('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeShopCategory = btn.dataset.category;
      renderShop();
    });
  });

  // Cart Drawer Open / Close
  const cartDrawer = $('#cartDrawer');
  const cartBackdrop = $('#cartBackdrop');

  function setCartDrawer(open) {
    cartDrawer.classList.toggle('open', open);
    cartDrawer.setAttribute('aria-hidden', String(!open));
    cartBackdrop.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  }

  $('#openCartBtn')?.addEventListener('click', () => setCartDrawer(true));
  $('#shopCartSummaryBtn')?.addEventListener('click', () => setCartDrawer(true));
  $('#drawerCartBtn')?.addEventListener('click', () => {
    setDrawer(false);
    setCartDrawer(true);
  });
  $('#closeCartBtn')?.addEventListener('click', () => setCartDrawer(false));
  cartBackdrop?.addEventListener('click', () => setCartDrawer(false));

  $('#cartItemsContainer')?.addEventListener('click', (e) => {
    const qtyBtn = e.target.closest('[data-qty-delta]');
    if (qtyBtn) {
      const item = cart.find((i) => i.id === qtyBtn.dataset.id);
      if (!item) return;
      item.qty += Number(qtyBtn.dataset.qtyDelta);
      if (item.qty <= 0) cart = cart.filter((i) => i.id !== item.id);
      saveCart();
      updateCartUI();
      return;
    }
    const remBtn = e.target.closest('[data-remove-id]');
    if (remBtn) {
      cart = cart.filter((i) => i.id !== remBtn.dataset.removeId);
      saveCart();
      updateCartUI();
    }
  });

  $('#applyPromoBtn')?.addEventListener('click', () => {
    const code = ($('#promoInput')?.value || '').trim().toUpperCase();
    if (code === 'BORIS10') {
      promoApplied = true;
      updateCartUI();
      showToast('Promo code BORIS10 applied (10% off)!');
    } else {
      showToast('Try promo code BORIS10 for 10% off.');
    }
  });

  $('#checkoutBtn')?.addEventListener('click', () => {
    if (!cart.length) {
      showToast('Your cart is empty — add a product first.');
      return;
    }
    cart = [];
    promoApplied = false;
    saveCart();
    updateCartUI();
    setCartDrawer(false);
    showToast('Order confirmed! Your Boris Apothecary order is being prepared.');
  });

  // 7. Modals (Booking, Service Detail, Search)
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    document.body.style.overflow = '';
  }

  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add-cart]');
    if (addBtn) {
      addToCart(addBtn.dataset.addCart);
      return;
    }

    const svcBtn = e.target.closest('[data-service-detail]');
    if (svcBtn) {
      const svc = SERVICES.find((s) => s.id === svcBtn.dataset.serviceDetail);
      if (!svc) return;
      $('#serviceModalImg').src = svc.img;
      $('#serviceModalImg').alt = svc.title;
      $('#serviceModalTitle').textContent = svc.title;
      $('#serviceModalDesc').textContent = svc.desc;
      $('#serviceModalDuration').textContent = `Duration: ${svc.duration}`;
      $('#serviceModalPrice').textContent = svc.price;
      $('#serviceModalBookBtn').dataset.openBooking = svc.title;
      openModal('serviceModal');
      return;
    }

    const bookTrigger = e.target.closest('[data-open-booking]');
    if (bookTrigger) {
      closeModal('serviceModal');
      setDrawer(false);
      const serviceVal = bookTrigger.dataset.openBooking;
      const barberVal = bookTrigger.dataset.barber;
      const serviceSelect = $('#bookService');
      const barberSelect = $('#bookBarber');

      if (serviceVal && serviceSelect) {
        const match = Array.from(serviceSelect.options).find((o) =>
          o.value.toLowerCase().includes(serviceVal.toLowerCase())
        );
        if (match) serviceSelect.value = match.value;
      }
      if (barberVal && barberSelect) {
        barberSelect.value = barberVal;
      }
      openModal('bookingModal');
      return;
    }

    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) {
      closeModal(closeBtn.dataset.closeModal);
      return;
    }

    if (e.target.classList.contains('modal-overlay')) {
      e.target.hidden = true;
      document.body.style.overflow = '';
    }
  });

  // Set default booking date to today
  const dateInput = $('#bookDate');
  if (dateInput) {
    dateInput.value = new Date().toISOString().split('T')[0];
  }

  $('#bookingForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#bookName').value.trim();
    const svc = $('#bookService').value;
    const date = $('#bookDate').value;
    const time = $('#bookTime').value;
    closeModal('bookingModal');
    e.target.reset();
    if (dateInput) dateInput.value = new Date().toISOString().split('T')[0];
    showToast(`Confirmed for ${name}: ${svc} on ${date} at ${time}.`);
  });

  // Search Modal
  $('#openSearchBtn')?.addEventListener('click', () => {
    openModal('searchModal');
    setTimeout(() => $('#searchInput')?.focus(), 50);
    renderSearchResults('');
  });

  function renderSearchResults(query) {
    const q = query.trim().toLowerCase();
    const resultsEl = $('#searchResults');
    if (!resultsEl) return;

    const svcMatches = SERVICES.filter((s) => s.title.toLowerCase().includes(q) || s.sub.toLowerCase().includes(q))
      .map((s) => `<div class="search-result-item" data-service-detail="${s.id}"><span>Service: <strong>${s.title}</strong></span><span>${s.price}</span></div>`);

    const prodMatches = PRODUCTS.filter((p) => p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q))
      .map((p) => `<div class="search-result-item" data-add-cart="${p.id}"><span>Shop: <strong>${p.name}</strong></span><span>$${p.price.toFixed(2)} +</span></div>`);

    const combined = [...svcMatches, ...prodMatches];
    resultsEl.innerHTML = combined.length
      ? combined.join('')
      : '<p style="color:#64748b;font-size:13px;">No matching services or products found.</p>';
  }

  $('#searchInput')?.addEventListener('input', (e) => renderSearchResults(e.target.value));

  // Contact Form
  $('#contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('Message received! Boris Barber Shop will reply shortly.');
  });

  // Escape key closes active drawers/modals
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    setDrawer(false);
    setCartDrawer(false);
    $$('.modal-overlay').forEach((m) => { m.hidden = true; });
    document.body.style.overflow = '';
  });

  // Initial Render
  renderServices();
  renderMemberships();
  renderShop();
  updateCartUI();
})();
