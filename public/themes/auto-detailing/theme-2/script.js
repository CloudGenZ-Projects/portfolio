/* ==========================================================================
   AUTO MECHS — Interactive Store, Online Booking, Packages & Animations
   Pure Vanilla JS (HTML / CSS / JS Only)
   ========================================================================== */

(() => {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. DATA: Packages, Shop Products, Blogs, Time Slots & Coupons
  // ------------------------------------------------------------------------
  const PACKAGES = [
    {
      id: 'Basic',
      name: 'Basic',
      tagline: 'Exterior wash + interior vacuum',
      duration: '1.5 Hours',
      featured: false,
      image: 'https://images.openai.com/static-rsc-4/bdItksH56T15m8QBHmJZV2HMphTGfSkI9bOuKhAZed_i6qSGPUAvSAIlYRDEzSRDh16RihxUHDc6KLfNqUN_Fhnn-6KKUAussM_UNoL_ioDgdle2vNGGjzFc3IG9ywMM4EmuS3ZZmB2U4oBRwjb30W-8YbD2NwYtIMPosDYa7j0?purpose=inline',
      fallbackImg: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=700&q=80',
      prices: { Sedan: 89, Hatchback: 79, SUV: 109, Luxury: 129 },
      features: [
        'pH-neutral snow foam hand wash',
        'Wheel, rim & tire dressing',
        'Full interior & trunk vacuum',
        'Streak-free glass & mirror wipe'
      ]
    },
    {
      id: 'Premium',
      name: 'Premium',
      tagline: 'Interior + exterior deep cleaning',
      duration: '3.5 Hours',
      featured: true,
      ribbon: 'MOST POPULAR',
      image: 'https://images.openai.com/static-rsc-4/NzjulShUcH-nDnZxe9e7ufG9F97T_FxIjl3e5mxArONXBPdhdHSQ8IUo_91VSQHpwQq1RyxoClLckbn7Rf4mIfo8wbVbDX0u6VSUKuYRjnjDYFjswAZt9SsjTmDs6jiTzumn5zHhm8117xSztjbPWb4vbAJBtT1Y2wMzMJvULqA?purpose=inline',
      fallbackImg: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=700&q=80',
      prices: { Sedan: 199, Hatchback: 179, SUV: 239, Luxury: 279 },
      features: [
        'Hand wash + iron & clay decontamination',
        'Hot-water seat & carpet shampoo',
        'Leather conditioning & UV dash care',
        'Carnauba / Graphene sealant wax'
      ]
    },
    {
      id: 'Ultimate',
      name: 'Ultimate',
      tagline: 'Full detailing + paint protection',
      duration: '5–6 Hours',
      featured: false,
      image: 'https://images.openai.com/static-rsc-4/uwaeme9qZZRoJWIyRLzG116bYoPsW7ArlQoTCe8DwmQDojilKYUi0YBZD6M-uQlC_CB-jtZi7Q60bOhSH5g4GoCQqJjQkSc81IJPIVDu86XGhsrpvu85gY7_A0aTET7JLnxU3-FdhKvZQ0JhBgxt-nRghYFcCBGUktq5TSbL6ak?purpose=inline',
      fallbackImg: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=700&q=80',
      prices: { Sedan: 399, Hatchback: 369, SUV: 459, Luxury: 529 },
      features: [
        '1-Stage machine paint correction',
        'Deep steam interior & odor neutralization',
        'Engine bay cleaning & dressing',
        '12-month hydrophobic paint sealant'
      ]
    },
    {
      id: 'Ceramic',
      name: 'Ceramic',
      tagline: 'Professional ceramic coating',
      duration: '1–2 Days',
      featured: false,
      ribbon: '5-YR WARRANTY',
      image: 'https://images.openai.com/static-rsc-4/7jzfltmXAqe10Fd1o4Y4BMbiCnwdxCD8eeyB9QKw_mkzNNPwprZ4u-qwnxZqmT7dohB4jMBUGZJqd3sYxwPdeBZAqSDjjWEX9WGCFD5B_tTAjKjVXQECExHGrvdm6zZIxfb-CPu9gGuF0PXP3H3wRRZ7ite78e_0A2fVnfzrBC0?purpose=inline',
      fallbackImg: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=700&q=80',
      prices: { Sedan: 699, Hatchback: 649, SUV: 799, Luxury: 949 },
      features: [
        'Multi-stage swirl & scratch correction',
        'NXT 10H Ceramic Coating (2 layers)',
        'Wheel face & glass hydrophobic coat',
        'Road-salt & UV shield (5-Yr Warranty)'
      ]
    },
    {
      id: 'Custom',
      name: 'Custom',
      tagline: 'Customer-selected services',
      duration: 'Flexible',
      featured: false,
      image: 'https://images.openai.com/static-rsc-4/eWy5X-HhbNnj_uWgDwPEzXzZxcAtlVZDRG_Z6el3X6DZoWS8_t4M-Ihggjxcha7RgahUGxEZ0wejLWRntXL3SFRTaS4QHi4a-M-eGtkuDxtFZXPFIwWxUN_uVgWFPD10pZu9ew-L9Ykv-XpNbDqGAefE_-qoVKSgHdP7I4W_SWA?purpose=inline',
      fallbackImg: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80',
      prices: { Sedan: 120, Hatchback: 110, SUV: 145, Luxury: 175 },
      features: [
        'Build your own service checklist',
        'Mix detailing & auto repair items',
        'Add PPF, headlight or engine care',
        'Instant live CAD quote in booking'
      ]
    }
  ];

  const PRODUCTS = [
    {
      id: 'prod-1',
      name: 'Auto Mechs NXT 10H Ceramic Coating Kit (50ml)',
      category: 'ceramic',
      price: 119.99,
      oldPrice: 159.99,
      badge: '25% OFF',
      image: 'https://images.openai.com/static-rsc-4/7jzfltmXAqe10Fd1o4Y4BMbiCnwdxCD8eeyB9QKw_mkzNNPwprZ4u-qwnxZqmT7dohB4jMBUGZJqd3sYxwPdeBZAqSDjjWEX9WGCFD5B_tTAjKjVXQECExHGrvdm6zZIxfb-CPu9gGuF0PXP3H3wRRZ7ite78e_0A2fVnfzrBC0?purpose=inline',
      fallback: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'prod-2',
      name: 'Graphene Ultramaxx Hydrophobic Wax (250g)',
      category: 'exterior',
      price: 49.99,
      oldPrice: 64.99,
      badge: 'BESTSELLER',
      image: 'https://images.openai.com/static-rsc-4/bdItksH56T15m8QBHmJZV2HMphTGfSkI9bOuKhAZed_i6qSGPUAvSAIlYRDEzSRDh16RihxUHDc6KLfNqUN_Fhnn-6KKUAussM_UNoL_ioDgdle2vNGGjzFc3IG9ywMM4EmuS3ZZmB2U4oBRwjb30W-8YbD2NwYtIMPosDYa7j0?purpose=inline',
      fallback: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'prod-3',
      name: 'Dual-Action 15mm Orbital Car Polisher',
      category: 'machines',
      price: 219.00,
      oldPrice: 349.00,
      badge: '37% OFF',
      image: 'https://images.openai.com/static-rsc-4/uwaeme9qZZRoJWIyRLzG116bYoPsW7ArlQoTCe8DwmQDojilKYUi0YBZD6M-uQlC_CB-jtZi7Q60bOhSH5g4GoCQqJjQkSc81IJPIVDu86XGhsrpvu85gY7_A0aTET7JLnxU3-FdhKvZQ0JhBgxt-nRghYFcCBGUktq5TSbL6ak?purpose=inline',
      fallback: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'prod-4',
      name: 'Leather & Alcantara Deep Conditioning Kit',
      category: 'interior',
      price: 44.50,
      oldPrice: 54.00,
      badge: 'INTERIOR PRO',
      image: 'https://images.openai.com/static-rsc-4/NzjulShUcH-nDnZxe9e7ufG9F97T_FxIjl3e5mxArONXBPdhdHSQ8IUo_91VSQHpwQq1RyxoClLckbn7Rf4mIfo8wbVbDX0u6VSUKuYRjnjDYFjswAZt9SsjTmDs6jiTzumn5zHhm8117xSztjbPWb4vbAJBtT1Y2wMzMJvULqA?purpose=inline',
      fallback: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'prod-5',
      name: 'Self-Healing TPU Paint Protection Film Roll',
      category: 'ceramic',
      price: 289.00,
      oldPrice: 340.00,
      badge: 'STUDIO GRADE',
      image: 'https://images.openai.com/static-rsc-4/AzioldWqeVJEdQjbF1FmH4KxRPDAvN7vc7Nq89O-1_SOgv5OLty3wmSahvYP_Xgq4gtzfMoBRCREmcl96OakV_3TGJrJPp5eC2WOaSK5VENw9PyYMC2kP56SSKmZPRdBn1wP1jIXHr1PXsRmKHQ9jgIrywpaKw-RQKlw4FSdo_Q?purpose=inline',
      fallback: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'prod-6',
      name: 'VacMaster 45L Wet/Dry Extraction Vacuum',
      category: 'machines',
      price: 329.00,
      oldPrice: 399.00,
      badge: 'PRO SERIES',
      image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=80',
      fallback: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'prod-7',
      name: 'pH-Neutral Snow Foam & Salt Remover (1L)',
      category: 'exterior',
      price: 26.99,
      oldPrice: 32.99,
      badge: 'WINTER SAFE',
      image: 'https://images.unsplash.com/photo-1552930294-6b595f4c2974?auto=format&fit=crop&w=600&q=80',
      fallback: 'https://images.unsplash.com/photo-1552930294-6b595f4c2974?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'prod-8',
      name: 'Enzyme Odor Eliminator & Vent Sanitizer',
      category: 'interior',
      price: 29.99,
      oldPrice: 36.00,
      badge: 'FRESH CABIN',
      image: 'https://images.openai.com/static-rsc-4/eWy5X-HhbNnj_uWgDwPEzXzZxcAtlVZDRG_Z6el3X6DZoWS8_t4M-Ihggjxcha7RgahUGxEZ0wejLWRntXL3SFRTaS4QHi4a-M-eGtkuDxtFZXPFIwWxUN_uVgWFPD10pZu9ew-L9Ykv-XpNbDqGAefE_-qoVKSgHdP7I4W_SWA?purpose=inline',
      fallback: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const BLOGS = [
    {
      title: 'Protecting Your Clear Coat From Canadian Road Salt',
      body: 'Every winter across Ontario, Quebec, Alberta, and Atlantic Canada, municipal road salt and liquid calcium chloride cling to rocker panels, wheel arches, and clear coats. Applying a 10H Ceramic Coating creates a chemically resistant barrier that prevents oxidation and makes snow and slush rinse off effortlessly. Pair this with bi-weekly pH-neutral undercarriage washes at any Auto Mechs studio.'
    },
    {
      title: 'Dual-Action vs Rotary Polishers: Complete Buyer\'s Guide',
      body: 'If you are correcting swirl marks at home or in a bay, a 15mm Dual-Action (DA) orbital polisher is the safest choice because its oscillating head prevents paint burn-through on edges. Rotary polishers cut deeper defects faster in experienced hands. Our Auto Mechs Academy recommends starting with a medium foam pad and diminishing abrasive compound.'
    },
    {
      title: 'PPF Installation vs Ceramic Coating: Which Does Your Car Need?',
      body: 'Paint Protection Film (PPF) is an 8-mil self-healing urethane film engineered to stop physical rock chips on Highway 401 or the Trans-Canada. Ceramic Coating is a liquid polymer that bonds to paint for gloss, UV defense, and hydrophobic cleaning. For ultimate peace of mind, install PPF on the front bumper, hood, and mirrors, then seal the entire vehicle with Ceramic.'
    }
  ];

  const TIME_SLOTS = [
    { time: '09:00 AM', booked: false },
    { time: '10:30 AM', booked: true },
    { time: '12:00 PM', booked: false },
    { time: '01:30 PM', booked: false },
    { time: '03:00 PM', booked: true },
    { time: '04:30 PM', booked: false },
    { time: '06:00 PM', booked: false },
    { time: '07:30 PM', booked: false }
  ];

  const COUPONS = {
    CANADA10: { type: 'percent', value: 10, label: '10% Off (CANADA10)' },
    MECHS15: { type: 'percent', value: 15, label: '15% Off (MECHS15)' },
    FIRST20: { type: 'flat', value: 20, label: '$20 CAD Off (FIRST20)' }
  };

  // ------------------------------------------------------------------------
  // 2. STATE
  // ------------------------------------------------------------------------
  let activeVehicle = 'Sedan';
  let activeShopFilter = 'all';
  let searchQuery = '';
  let appliedCoupon = null;
  let selectedTimeSlot = '';
  let cart = JSON.parse(localStorage.getItem('automechs_cart_v1') || '[]');
  let bookings = JSON.parse(localStorage.getItem('automechs_bookings_v1') || 'null');

  if (!bookings || !Array.isArray(bookings) || bookings.length === 0) {
    bookings = [
      {
        id: 'AM-CA-4821',
        city: 'Toronto, ON',
        vehicleType: 'SUV',
        vehicleModel: '2024 Honda CR-V',
        service: 'Ceramic Coating',
        pkg: 'Ceramic',
        date: getFutureDate(3),
        time: '12:00 PM',
        total: 902.87,
        payment: 'Credit / Debit Card',
        status: 'Confirmed',
        customer: 'Liam Tremblay'
      },
      {
        id: 'AM-CA-3190',
        city: 'Vancouver, BC',
        vehicleType: 'Sedan',
        vehicleModel: '2023 Tesla Model 3',
        service: 'Interior Detailing',
        pkg: 'Premium',
        date: getFutureDate(7),
        time: '04:30 PM',
        total: 224.87,
        payment: 'Interac e-Transfer',
        status: 'Confirmed',
        customer: 'Chloe Bouchard'
      }
    ];
    localStorage.setItem('automechs_bookings_v1', JSON.stringify(bookings));
  }

  function getFutureDate(daysAhead) {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return d.toISOString().split('T')[0];
  }

  // ------------------------------------------------------------------------
  // 3. DOM HELPERS & TOAST
  // ------------------------------------------------------------------------
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => document.querySelectorAll(sel);

  function showToast(msg) {
    const container = $('#toastContainer');
    const el = document.createElement('div');
    el.className = 'toast-msg';
    el.textContent = msg;
    container.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      setTimeout(() => el.remove(), 300);
    }, 3400);
  }

  function formatCAD(num) {
    return '$' + Number(num).toFixed(2);
  }

  // ------------------------------------------------------------------------
  // 4. HEADER, DRAWERS & CANADIAN CITY SYNC
  // ------------------------------------------------------------------------
  const siteHeader = $('#siteHeader');
  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('scrolled', window.scrollY > 30);
  });

  function syncCity(city) {
    $('#headerCitySelect').value = city;
    $('#mobileCitySelect').value = city;
    $('#bookingCity').value = city;
    $('#heroCityName').textContent = city;
    $('#sumCity').textContent = city;
  }

  $('#headerCitySelect').addEventListener('change', (e) => {
    syncCity(e.target.value);
    showToast(`Studio switched to ${e.target.value}`);
  });

  $('#mobileCitySelect').addEventListener('change', (e) => {
    syncCity(e.target.value);
    showToast(`Studio switched to ${e.target.value}`);
  });

  $$('.footer-city-link').forEach((link) => {
    link.addEventListener('click', () => {
      const city = link.dataset.city;
      if (city) syncCity(city);
    });
  });

  // Mobile Menu Drawer
  const mobileDrawer = $('#mobileDrawer');
  const drawerBackdrop = $('#drawerBackdrop');
  const openMobileDrawer = () => {
    mobileDrawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    $('#mobileMenuBtn').setAttribute('aria-expanded', 'true');
  };
  const closeMobileDrawer = () => {
    mobileDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    $('#mobileMenuBtn').setAttribute('aria-expanded', 'false');
  };

  $('#mobileMenuBtn').addEventListener('click', openMobileDrawer);
  $('#closeMobileDrawer').addEventListener('click', closeMobileDrawer);
  drawerBackdrop.addEventListener('click', closeMobileDrawer);
  $$('.mobile-nav-link').forEach((a) => a.addEventListener('click', closeMobileDrawer));

  // Cart Drawer
  const cartDrawer = $('#cartDrawer');
  const cartBackdrop = $('#cartBackdrop');
  const openCart = () => {
    cartDrawer.classList.add('open');
    cartBackdrop.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
  };
  const closeCart = () => {
    cartDrawer.classList.remove('open');
    cartBackdrop.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
  };

  $('#cartTriggerBtn').addEventListener('click', openCart);
  $('#shopCartOpenBtn').addEventListener('click', openCart);
  $('#closeCartBtn').addEventListener('click', closeCart);
  cartBackdrop.addEventListener('click', closeCart);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileDrawer();
      closeCart();
      closeModal();
    }
  });

  // ------------------------------------------------------------------------
  // 5. PACKAGES RENDERING (Section 5)
  // ------------------------------------------------------------------------
  function renderPackages() {
    const grid = $('#packagesGrid');
    grid.innerHTML = PACKAGES.map((pkg) => {
      const price = pkg.prices[activeVehicle];
      return `
        <article class="package-card ${pkg.featured ? 'featured' : ''}">
          ${pkg.ribbon ? `<span class="pkg-ribbon">${pkg.ribbon}</span>` : ''}
          <div class="pkg-img">
            <img src="${pkg.image}" alt="${pkg.name} Detailing Package" loading="lazy" onerror="this.src='${pkg.fallbackImg}'" />
          </div>
          <div class="pkg-body">
            <div class="pkg-header">
              <h3>${pkg.name}</h3>
              <span class="pkg-duration">&#9201; ${pkg.duration} • ${pkg.tagline}</span>
            </div>
            <div class="pkg-price">$${price} <span>CAD (${activeVehicle})</span></div>
            <div class="pkg-tier-table" aria-label="Vehicle category pricing">
              ${Object.entries(pkg.prices).map(([veh, p]) => `
                <div class="${veh === activeVehicle ? 'active-tier' : ''}">
                  <span>${veh}</span><span>$${p}</span>
                </div>
              `).join('')}
            </div>
            <ul class="pkg-features">
              ${pkg.features.map((f) => `<li>${f}</li>`).join('')}
            </ul>
            <button class="btn btn-crimson btn-full pkg-book-btn" data-pkg="${pkg.id}">Book Now &rarr;</button>
          </div>
        </article>
      `;
    }).join('');

    $$('.pkg-book-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pkgId = btn.dataset.pkg;
        $('#bookingVehicleType').value = activeVehicle;
        $('#bookingPackage').value = pkgId;
        toggleCustomServicesBox();
        updateBookingSummary();
        switchBookingMode('new-booking');
        $('#booking').scrollIntoView({ behavior: 'smooth' });
        showToast(`${pkgId} package (${activeVehicle}) selected in booking`);
      });
    });
  }

  $$('.vehicle-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('.vehicle-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeVehicle = tab.dataset.vehicle;
      renderPackages();
    });
  });

  // Service cards -> pre-fill booking
  $$('.select-service-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const svc = btn.dataset.service;
      $('#bookingService').value = svc;
      updateBookingSummary();
      switchBookingMode('new-booking');
      $('#booking').scrollIntoView({ behavior: 'smooth' });
      showToast(`Selected service: ${svc}`);
    });
  });

  // ------------------------------------------------------------------------
  // 6. SHOP & CART SYSTEM
  // ------------------------------------------------------------------------
  function renderProducts() {
    const grid = $('#productsGrid');
    const filtered = PRODUCTS.filter((p) => {
      const matchCat = activeShopFilter === 'all' || p.category === activeShopFilter;
      const matchSearch = !searchQuery || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;padding:32px;color:#666;">No detailing products matched "${searchQuery}". Try clearing the search filter.</p>`;
      return;
    }

    grid.innerHTML = filtered.map((p) => `
      <article class="product-card">
        <div class="product-thumb">
          <img src="${p.image}" alt="${p.name}" loading="lazy" onerror="this.src='${p.fallback}'" />
          <span class="product-badge">${p.badge}</span>
        </div>
        <div class="product-info">
          <span class="product-cat">${p.category}</span>
          <h3>${p.name}</h3>
          <div class="product-price-row">
            <span class="product-price">${formatCAD(p.price)} CAD</span>
            <span class="product-old-price">${formatCAD(p.oldPrice)}</span>
          </div>
          <button class="btn btn-dark btn-sm btn-full add-to-cart-btn" data-id="${p.id}">Add to Cart &rarr;</button>
        </div>
      </article>
    `).join('');

    $$('.add-to-cart-btn').forEach((btn) => {
      btn.addEventListener('click', () => addToCart(btn.dataset.id));
    });
  }

  function addToCart(productId) {
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (!prod) return;
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: prod.id, name: prod.name, price: prod.price, image: prod.image, fallback: prod.fallback, qty: 1 });
    }
    saveAndRenderCart();
    showToast(`Added "${prod.name}" to cart`);
  }

  function saveAndRenderCart() {
    localStorage.setItem('automechs_cart_v1', JSON.stringify(cart));
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    $('#headerCartCount').textContent = `(${totalQty})`;
    $('#shopCartCount').textContent = totalQty;

    const list = $('#cartItemsList');
    if (cart.length === 0) {
      list.innerHTML = `<p style="text-align:center;padding:40px 10px;color:#666;">Your cart is empty. Add ceramic coatings, polishers, or car care kits from our store!</p>`;
      $('#cartSubtotal').textContent = '$0.00';
      $('#cartShipping').textContent = 'FREE over $99';
      return;
    }

    list.innerHTML = cart.map((item) => `
      <div class="cart-item-row">
        <img src="${item.image}" alt="${item.name}" onerror="this.src='${item.fallback}'" />
        <div>
          <strong style="font-size:0.86rem;display:block;">${item.name}</strong>
          <span style="font-size:0.82rem;color:#c81e2b;font-weight:700;">${formatCAD(item.price)} CAD</span>
          <div class="cart-qty-ctrl">
            <button type="button" class="qty-dec" data-id="${item.id}" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button type="button" class="close-btn remove-cart-item" data-id="${item.id}" style="font-size:1.2rem;" aria-label="Remove item">&times;</button>
      </div>
    `).join('');

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    $('#cartSubtotal').textContent = `${formatCAD(subtotal)} CAD`;
    $('#cartShipping').textContent = subtotal >= 99 ? 'FREE (Canada-Wide)' : '$12.00 CAD';

    $$('.qty-inc').forEach((b) => b.addEventListener('click', () => updateCartQty(b.dataset.id, 1)));
    $$('.qty-dec').forEach((b) => b.addEventListener('click', () => updateCartQty(b.dataset.id, -1)));
    $$('.remove-cart-item').forEach((b) => b.addEventListener('click', () => removeCartItem(b.dataset.id)));
  }

  function updateCartQty(id, delta) {
    const item = cart.find((i) => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((i) => i.id !== id);
    }
    saveAndRenderCart();
  }

  function removeCartItem(id) {
    cart = cart.filter((i) => i.id !== id);
    saveAndRenderCart();
  }

  $('#checkoutCartBtn').addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Your cart is empty!');
      return;
    }
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const shipping = subtotal >= 99 ? 0 : 12;
    const total = (subtotal + shipping) * 1.13;
    closeCart();
    openModal(`
      <h2 id="modalTitle" style="margin-bottom:10px;color:#16a34a;">Order Confirmed!</h2>
      <p style="margin-bottom:14px;">Thank you for shopping with <strong>Auto Mechs Canada</strong>. Your detailing products are being prepared for dispatch from our ${$('#headerCitySelect').value} warehouse.</p>
      <div style="background:#f6f7f9;padding:14px;border-radius:6px;margin-bottom:16px;font-size:0.9rem;">
        <div><strong>Order ID:</strong> AM-SHOP-${Math.floor(1000 + Math.random() * 9000)}</div>
        <div><strong>Total Paid (incl. 13% HST):</strong> ${formatCAD(total)} CAD</div>
        <div><strong>Shipping:</strong> ${shipping === 0 ? 'FREE Canada-Wide' : '$12.00 CAD'}</div>
      </div>
      <button class="btn btn-dark btn-full" id="modalDoneBtn">Continue Exploring</button>
    `);
    $('#modalDoneBtn').addEventListener('click', closeModal);
    cart = [];
    saveAndRenderCart();
  });

  // Shop Filter Buttons & Category Cards
  $$('.shop-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('.shop-filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeShopFilter = btn.dataset.filter;
      renderProducts();
    });
  });

  $$('[data-shop-filter]').forEach((el) => {
    el.addEventListener('click', () => {
      const cat = el.dataset.shopFilter;
      activeShopFilter = cat;
      $$('.shop-filter-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.filter === cat);
      });
      renderProducts();
    });
  });

  // Search Inputs
  function handleSearch(val) {
    searchQuery = val.trim();
    renderProducts();
  }
  $('#globalSearchInput').addEventListener('input', (e) => {
    handleSearch(e.target.value);
    if (e.target.value.trim().length > 2) {
      $('#shop').scrollIntoView({ behavior: 'smooth' });
    }
  });
  $('#mobileSearchInput').addEventListener('input', (e) => handleSearch(e.target.value));

  // ------------------------------------------------------------------------
  // 7. ONLINE BOOKING SYSTEM & BOOKING HISTORY (Section 4)
  // ------------------------------------------------------------------------
  const bookingDateInput = $('#bookingDate');
  const tomorrow = getFutureDate(1);
  bookingDateInput.min = tomorrow;
  bookingDateInput.value = tomorrow;

  function renderTimeSlots() {
    const grid = $('#timeSlotsGrid');
    grid.innerHTML = TIME_SLOTS.map((slot) => `
      <button type="button" class="slot-btn ${selectedTimeSlot === slot.time ? 'selected' : ''}"
        ${slot.booked ? 'disabled title="Slot unavailable"' : ''}
        data-time="${slot.time}">
        ${slot.time} ${slot.booked ? '(Full)' : ''}
      </button>
    `).join('');

    $$('.slot-btn:not(:disabled)').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedTimeSlot = btn.dataset.time;
        $('#selectedSlotDisplay').value = selectedTimeSlot;
        renderTimeSlots();
        updateBookingSummary();
      });
    });
  }

  function toggleCustomServicesBox() {
    const isCustom = $('#bookingPackage').value === 'Custom';
    $('#customServicesBox').hidden = !isCustom;
  }

  function calculateBookingTotals() {
    const vehicle = $('#bookingVehicleType').value;
    const pkgId = $('#bookingPackage').value;
    const pkgObj = PACKAGES.find((p) => p.id === pkgId);

    let basePrice = pkgObj ? pkgObj.prices[vehicle] : 120;
    if (pkgId === 'Custom') {
      const customChecked = Array.from($$('.custom-svc-cb:checked'));
      if (customChecked.length > 0) {
        basePrice = customChecked.reduce((sum, cb) => sum + Number(cb.dataset.price), 0);
      }
    }

    const addonsPrice = Array.from($$('.addon-cb:checked')).reduce((sum, cb) => sum + Number(cb.dataset.price), 0);
    const subtotal = basePrice + addonsPrice;

    let discount = 0;
    if (appliedCoupon) {
      discount = appliedCoupon.type === 'percent'
        ? subtotal * (appliedCoupon.value / 100)
        : Math.min(subtotal, appliedCoupon.value);
    }

    const taxable = Math.max(0, subtotal - discount);
    const tax = taxable * 0.13;
    const total = taxable + tax;

    return { basePrice, addonsPrice, discount, tax, total };
  }

  function updateBookingSummary() {
    $('#sumCity').textContent = $('#bookingCity').value;
    $('#sumVehicle').textContent = $('#bookingVehicleType').value;
    $('#sumService').textContent = $('#bookingService').value;
    $('#sumPackage').textContent = $('#bookingPackage').value;
    $('#sumDateTime').textContent = selectedTimeSlot ? `${bookingDateInput.value} • ${selectedTimeSlot}` : `${bookingDateInput.value} (Pick slot)`;

    const { basePrice, addonsPrice, discount, tax, total } = calculateBookingTotals();
    $('#sumBasePrice').textContent = formatCAD(basePrice);
    $('#sumAddonsPrice').textContent = formatCAD(addonsPrice);

    if (discount > 0) {
      $('#discountRow').hidden = false;
      $('#sumDiscount').textContent = `-${formatCAD(discount)}`;
    } else {
      $('#discountRow').hidden = true;
    }

    $('#sumTax').textContent = formatCAD(tax);
    $('#sumTotal').textContent = formatCAD(total);
  }

  ['#bookingCity', '#bookingVehicleType', '#bookingService', '#bookingPackage', '#bookingDate'].forEach((id) => {
    $(id).addEventListener('change', () => {
      if (id === '#bookingPackage') toggleCustomServicesBox();
      updateBookingSummary();
    });
  });

  $$('.addon-cb, .custom-svc-cb').forEach((cb) => {
    cb.addEventListener('change', updateBookingSummary);
  });

  $('#applyCouponBtn').addEventListener('click', () => {
    const code = $('#couponInput').value.trim().toUpperCase();
    const feedback = $('#couponFeedback');
    if (COUPONS[code]) {
      appliedCoupon = COUPONS[code];
      feedback.style.color = '#4ade80';
      feedback.textContent = `Applied: ${appliedCoupon.label}`;
      showToast(`Coupon ${code} applied!`);
    } else {
      appliedCoupon = null;
      feedback.style.color = '#f87171';
      feedback.textContent = 'Invalid code. Try CANADA10, MECHS15, or FIRST20.';
    }
    updateBookingSummary();
  });

  // Booking Form Submit
  $('#bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!selectedTimeSlot) {
      showToast('Please select an available appointment time slot.');
      $('#timeSlotsGrid').scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const name = $('#custName').value.trim();
    const email = $('#custEmail').value.trim();
    const phone = $('#custPhone').value.trim();
    const model = $('#custVehicleModel').value.trim();

    if (!name || !email || !phone || !model) {
      showToast('Please complete all required customer & vehicle fields.');
      return;
    }

    const { total } = calculateBookingTotals();
    const paymentMethod = $('input[name="paymentMethod"]:checked').value;
    const sendEmail = $('#notifyEmail').checked;
    const sendSms = $('#notifySms').checked;

    const newBooking = {
      id: `AM-CA-${Math.floor(1000 + Math.random() * 9000)}`,
      city: $('#bookingCity').value,
      vehicleType: $('#bookingVehicleType').value,
      vehicleModel: model,
      service: $('#bookingService').value,
      pkg: $('#bookingPackage').value,
      date: bookingDateInput.value,
      time: selectedTimeSlot,
      total: Number(total.toFixed(2)),
      payment: paymentMethod,
      status: 'Confirmed',
      customer: name
    };

    bookings.unshift(newBooking);
    localStorage.setItem('automechs_bookings_v1', JSON.stringify(bookings));
    renderBookingHistory();

    const notifyText = [
      sendEmail ? `Email sent to ${email}` : null,
      sendSms ? `SMS sent to ${phone}` : null
    ].filter(Boolean).join(' & ');

    openModal(`
      <h2 id="modalTitle" style="color:#16a34a;margin-bottom:8px;">Booking Confirmed!</h2>
      <p style="margin-bottom:14px;">Your appointment at <strong>Auto Mechs (${newBooking.city})</strong> is locked in.</p>
      <div style="background:#f6f7f9;padding:16px;border-radius:6px;display:grid;gap:6px;font-size:0.9rem;margin-bottom:16px;">
        <div><strong>Booking ID:</strong> ${newBooking.id}</div>
        <div><strong>Vehicle:</strong> ${newBooking.vehicleModel} (${newBooking.vehicleType})</div>
        <div><strong>Service &amp; Package:</strong> ${newBooking.service} — ${newBooking.pkg}</div>
        <div><strong>Date &amp; Time:</strong> ${newBooking.date} at ${newBooking.time}</div>
        <div><strong>Payment:</strong> ${newBooking.payment} (${formatCAD(newBooking.total)} CAD)</div>
        ${notifyText ? `<div style="color:#166534;"><strong>Notifications:</strong> ${notifyText}</div>` : ''}
      </div>
      <button class="btn btn-crimson btn-full" id="viewHistoryAfterBook">View in Booking History</button>
    `);

    $('#viewHistoryAfterBook').addEventListener('click', () => {
      closeModal();
      switchBookingMode('booking-history');
    });

    e.target.reset();
    bookingDateInput.value = tomorrow;
    selectedTimeSlot = '';
    appliedCoupon = null;
    $('#couponFeedback').textContent = '';
    renderTimeSlots();
    updateBookingSummary();
  });

  // Booking Mode Tabs & History Management
  function switchBookingMode(mode) {
    $$('.mode-tab').forEach((t) => t.classList.toggle('active', t.dataset.mode === mode));
    $('#newBookingPanel').hidden = mode !== 'new-booking';
    $('#bookingHistoryPanel').hidden = mode !== 'booking-history';
  }

  $$('.mode-tab').forEach((tab) => {
    tab.addEventListener('click', () => switchBookingMode(tab.dataset.mode));
  });

  $('#openHistoryBtn').addEventListener('click', () => {
    switchBookingMode('booking-history');
    $('#booking').scrollIntoView({ behavior: 'smooth' });
  });

  function renderBookingHistory() {
    $('#historyBadgeCount').textContent = bookings.length;
    const list = $('#bookingHistoryList');
    if (bookings.length === 0) {
      list.innerHTML = `<p style="text-align:center;color:#666;padding:30px;">No bookings found yet.</p>`;
      return;
    }

    list.innerHTML = bookings.map((b) => {
      const statusClass = b.status === 'Confirmed'
        ? 'status-confirmed'
        : b.status === 'Rescheduled'
          ? 'status-rescheduled'
          : 'status-cancelled';

      return `
        <article class="history-card">
          <div>
            <span class="history-status ${statusClass}">${b.status}</span>
            <h4 style="font-size:1rem;margin-bottom:4px;">${b.id} • ${b.service} (${b.pkg})</h4>
            <p style="font-size:0.86rem;color:#555e6b;">
              <strong>${b.city}</strong> • ${b.vehicleModel} (${b.vehicleType})<br/>
              Date: <strong>${b.date}</strong> at <strong>${b.time}</strong> • Total: <strong>${formatCAD(b.total)} CAD</strong>
            </p>
          </div>
          <div class="history-actions">
            ${b.status !== 'Cancelled' ? `
              <button type="button" class="btn btn-dark btn-sm reschedule-btn" data-id="${b.id}">Reschedule</button>
              <button type="button" class="btn btn-crimson btn-sm cancel-booking-btn" data-id="${b.id}">Cancel</button>
            ` : `<span style="font-size:0.8rem;color:#991b1b;font-weight:600;">Appointment Cancelled</span>`}
          </div>
        </article>
      `;
    }).join('');

    $$('.reschedule-btn').forEach((btn) => {
      btn.addEventListener('click', () => openRescheduleModal(btn.dataset.id));
    });

    $$('.cancel-booking-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = bookings.find((b) => b.id === btn.dataset.id);
        if (!target) return;
        target.status = 'Cancelled';
        localStorage.setItem('automechs_bookings_v1', JSON.stringify(bookings));
        renderBookingHistory();
        showToast(`Booking ${target.id} cancelled.`);
      });
    });
  }

  function openRescheduleModal(bookingId) {
    const target = bookings.find((b) => b.id === bookingId);
    if (!target) return;
    openModal(`
      <h2 id="modalTitle" style="margin-bottom:10px;">Reschedule ${target.id}</h2>
      <p style="font-size:0.9rem;color:#555e6b;margin-bottom:16px;">${target.service} at ${target.city}</p>
      <div class="form-group" style="margin-bottom:12px;">
        <label for="rescheduleDate">New Date</label>
        <input type="date" id="rescheduleDate" min="${tomorrow}" value="${target.date}" />
      </div>
      <div class="form-group" style="margin-bottom:18px;">
        <label for="rescheduleTime">New Time Slot</label>
        <select id="rescheduleTime">
          ${TIME_SLOTS.filter((s) => !s.booked).map((s) => `<option value="${s.time}" ${s.time === target.time ? 'selected' : ''}>${s.time}</option>`).join('')}
        </select>
      </div>
      <button class="btn btn-crimson btn-full" id="saveRescheduleBtn">Save New Slot &rarr;</button>
    `);

    $('#saveRescheduleBtn').addEventListener('click', () => {
      target.date = $('#rescheduleDate').value;
      target.time = $('#rescheduleTime').value;
      target.status = 'Rescheduled';
      localStorage.setItem('automechs_bookings_v1', JSON.stringify(bookings));
      renderBookingHistory();
      closeModal();
      showToast(`Rescheduled ${target.id} to ${target.date} at ${target.time}`);
    });
  }

  // ------------------------------------------------------------------------
  // 8. MODAL, BLOGS, SUPPORT & NEWSLETTER
  // ------------------------------------------------------------------------
  const modalBackdrop = $('#appModalBackdrop');
  const modalBody = $('#modalBodyContent');

  function openModal(html) {
    modalBody.innerHTML = html;
    modalBackdrop.hidden = false;
  }

  function closeModal() {
    modalBackdrop.hidden = true;
  }

  $('#closeAppModal').addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  $$('.read-more-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const blog = BLOGS[Number(btn.dataset.blog)];
      if (!blog) return;
      openModal(`
        <span class="eyebrow">AUTO MECHS TIPS &amp; GUIDES</span>
        <h2 id="modalTitle" style="margin-bottom:12px;">${blog.title}</h2>
        <p style="color:#4b5563;line-height:1.7;margin-bottom:20px;">${blog.body}</p>
        <a href="#booking" class="btn btn-crimson btn-full" id="blogBookBtn">Book Inspection or Detailing &rarr;</a>
      `);
      $('#blogBookBtn').addEventListener('click', closeModal);
    });
  });

  $('#supportChatBtn').addEventListener('click', () => {
    openModal(`
      <span class="eyebrow">LIVE CANADIAN SUPPORT</span>
      <h2 id="modalTitle" style="margin-bottom:10px;">Auto Mechs Concierge</h2>
      <p style="color:#555e6b;margin-bottom:14px;">Need help choosing between Ceramic Coating, PPF, or Mechanical Repair in <strong>${$('#headerCitySelect').value}</strong>?</p>
      <div style="background:#f6f7f9;padding:14px;border-radius:6px;font-size:0.9rem;margin-bottom:16px;">
        <div><strong>Toll-Free Canada:</strong> +1 (416) 555-0192</div>
        <div><strong>Email:</strong> care@automechs.ca</div>
        <div><strong>Hours:</strong> Mon–Sat, 8:00 AM – 8:00 PM</div>
      </div>
      <a href="#booking" class="btn btn-dark btn-full" id="chatBookBtn">Book Now Online &rarr;</a>
    `);
    $('#chatBookBtn').addEventListener('click', closeModal);
  });

  $('#newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = $('#newsletterEmail').value.trim();
    if (!email) return;
    $('#newsletterMsg').textContent = `Subscribed ${email}! Use code CANADA10 for 10% off.`;
    e.target.reset();
    showToast('Subscribed to Auto Mechs Canada newsletter!');
  });

  // ------------------------------------------------------------------------
  // 9. SCROLL REVEAL ANIMATIONS & ANIMATED COUNTERS
  // ------------------------------------------------------------------------
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  $$('.reveal-up, .reveal-left, .reveal-right').forEach((el) => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = Number(el.dataset.target);
      const duration = 1400;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(eased * target).toLocaleString();
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
      counterObserver.unobserve(el);
    });
  }, { threshold: 0.4 });

  $$('.counter').forEach((c) => counterObserver.observe(c));

  // ------------------------------------------------------------------------
  // 10. INITIALIZE APP
  // ------------------------------------------------------------------------
  renderPackages();
  renderProducts();
  saveAndRenderCart();
  renderTimeSlots();
  updateBookingSummary();
  renderBookingHistory();
})();
