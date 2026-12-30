/* ==========================================================================
   VOLORIC SPA — Interactive Storefront, Booking & Animations
   Pure Vanilla JS (No external dependencies)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Data Sets (Locations, Shop Products, Gallery)
     ------------------------------------------------------------------------ */
  const ACTIVE_LOCATIONS = [
    { city: 'TORONTO 1', phone: '416-555-0114' },
    { city: 'NORTH YORK', phone: '416-555-0192' },
    { city: 'MISSISSAUGA', phone: '905-555-0148' },
    { city: 'BRAMPTON', phone: '905-555-0177' },
    { city: 'VANCOUVER 1', phone: '604-555-0131' },
    { city: 'BURNABY', phone: '604-555-0185' },
    { city: 'SURREY', phone: '778-555-0162' },
    { city: 'RICHMOND', phone: '604-555-0129' },
    { city: 'CALGARY 1', phone: '403-555-0154' },
    { city: 'EDMONTON', phone: '780-555-0198' },
    { city: 'OTTAWA', phone: '613-555-0143' },
    { city: 'MONTREAL 1', phone: '514-555-0171' },
    { city: 'LAVAL', phone: '450-555-0119' },
    { city: 'WINNIPEG', phone: '204-555-0166' },
    { city: 'HALIFAX', phone: '902-555-0137' },
    { city: 'VICTORIA', phone: '250-555-0182' },
    { city: 'KELOWNA', phone: '250-555-0149' },
    { city: 'WATERLOO', phone: '519-555-0124' },
    { city: 'LONDON ON', phone: '519-555-0195' },
    { city: 'HAMILTON', phone: '905-555-0160' },
    { city: 'MARKHAM', phone: '905-555-0188' }
  ];

  const COMING_SOON_LOCATIONS = [
    'QUEBEC CITY', 'SASKATOON', 'REGINA', 'ST. JOHN\'S', 'MONCTON', 'BARRIE',
    'KINGSTON', 'WINDSOR', 'GUELPH', 'OAKVILLE', 'VAUGHAN', 'NIAGARA FALLS'
  ];

  const SHOP_PRODUCTS = [
    {
      id: 'oil-lavender-calm',
      name: 'Kashmiri Lavender Serenity Oil',
      category: 'Essential Oils',
      price: 1250,
      badge: 'Bestseller',
      desc: 'Cold-pressed therapeutic body & diffuser oil for deep evening calm.',
      image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'salt-himalayan-rose',
      name: 'Himalayan Rose & Pink Bath Salt',
      category: 'Bath Salts',
      price: 890,
      badge: 'Pure Mineral',
      desc: 'Mineral-rich soaking crystals infused with Damask rose petals.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'scrub-sandalwood-polish',
      name: 'Sandalwood & Almond Body Polish',
      category: 'Body Care',
      price: 1450,
      badge: 'Spa Grade',
      desc: 'Velvety exfoliating scrub that leaves skin luminous and nourished.',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'candle-amber-oud',
      name: 'Amber, Neroli & Cedar Soy Candle',
      category: 'Candles',
      price: 1100,
      badge: '45h Burn',
      desc: 'Hand-poured natural soy wax candle crafted for spa-like ambiance.',
      image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'oil-lemongrass-revive',
      name: 'Lemongrass & Eucalyptus Massage Oil',
      category: 'Essential Oils',
      price: 1320,
      badge: 'Energizing',
      desc: 'Warm botanical blend designed to ease tired muscles and uplift mood.',
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'salt-eucalyptus-detox',
      name: 'Dead Sea & Eucalyptus Detox Soak',
      category: 'Bath Salts',
      price: 950,
      badge: 'Restorative',
      desc: 'Purifying bath salts with menthol and crushed eucalyptus leaf.',
      image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'body-shea-elixir',
      name: 'Saffron & Shea Velvet Body Butter',
      category: 'Body Care',
      price: 1580,
      badge: 'Signature',
      desc: 'Deeply hydrating whipped body butter for post-bath moisture lock.',
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'gift-ritual-box',
      name: 'Voloric Tranquility Ritual Box',
      category: 'Gift Sets',
      price: 3450,
      badge: 'Luxury Set',
      desc: 'Includes Lavender Oil, Rose Bath Salts, Soy Candle, and Silk Eye Mask.',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=700&q=80'
    }
  ];

  const GALLERY_ITEMS = [
    {
      src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85',
      caption: 'Lavender & Floral Hydrotherapy Sanctuary — Voloric Spa'
    },
    {
      src: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1200&q=85',
      caption: 'Candlelit Private Massage Suite'
    },
    {
      src: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1200&q=85',
      caption: 'Deep Tissue & Hot Stone Therapy Lounge'
    },
    {
      src: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1200&q=85',
      caption: 'Voloric Botanical Apothecary & Essential Oil Bar'
    }
  ];

  /* ------------------------------------------------------------------------
     2. DOM References & State
     ------------------------------------------------------------------------ */
  const pageLoader = document.getElementById('pageLoader');
  const loaderProgressFill = document.getElementById('loaderProgressFill');
  const loaderPercent = document.getElementById('loaderPercent');
  const scrollProgressBar = document.getElementById('scrollProgressBar');
  const siteHeader = document.getElementById('siteHeader');
  const backToTopBtn = document.getElementById('backToTopBtn');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBackdrop = document.getElementById('mobileBackdrop');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');

  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const openCartBtn = document.getElementById('openCartBtn');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartCountEl = document.getElementById('cartCount');
  const cartItemsContainer = document.getElementById('cartItemsContainer');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const cartDiscountEl = document.getElementById('cartDiscount');
  const discountRowEl = document.getElementById('discountRow');
  const cartTotalEl = document.getElementById('cartTotal');
  const promoInput = document.getElementById('promoInput');
  const applyPromoBtn = document.getElementById('applyPromoBtn');
  const checkoutBtn = document.getElementById('checkoutBtn');

  const shopGrid = document.getElementById('shopGrid');
  const shopSearchInput = document.getElementById('shopSearchInput');
  const filterPills = document.querySelectorAll('.filter-pill');

  const activeLocationsGrid = document.getElementById('activeLocationsGrid');
  const comingSoonGrid = document.getElementById('comingSoonGrid');

  const bookingModal = document.getElementById('bookingModal');
  const bookingForm = document.getElementById('bookingForm');
  const bookServiceSelect = document.getElementById('bookService');
  const bookDateInput = document.getElementById('bookDate');

  const galleryModal = document.getElementById('galleryModal');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');

  const inquiryModal = document.getElementById('inquiryModal');
  const inquiryModalTitle = document.getElementById('inquiryModalTitle');
  const inquiryKicker = document.getElementById('inquiryKicker');
  const inquiryForm = document.getElementById('inquiryForm');

  const contactForm = document.getElementById('contactForm');
  const toastContainer = document.getElementById('toastContainer');

  let activeCategory = 'all';
  let searchQuery = '';
  let promoApplied = false;
  let currentGalleryIdx = 0;

  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem('voloric_spa_cart') || '[]');
  } catch {
    cart = [];
  }

  /* ------------------------------------------------------------------------
     3. Helpers (Currency, Toast, Modals)
     ------------------------------------------------------------------------ */
  const formatINR = (num) => '₹' + Number(num).toLocaleString('en-IN');

  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      toast.style.transition = 'all 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3200);
  }

  function openModal(modalEl) {
    modalEl.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     4. Page Loader (Progress + Curtain Reveal) & Sticky Header + Scroll-Spy
     ------------------------------------------------------------------------ */
  let loaderProgress = 0;
  const loaderTimer = setInterval(() => {
    loaderProgress = Math.min(loaderProgress + Math.floor(Math.random() * 14 + 8), 92);
    if (loaderProgressFill) loaderProgressFill.style.width = `${loaderProgress}%`;
    if (loaderPercent) loaderPercent.textContent = `${loaderProgress}%`;
  }, 90);

  function finishLoader() {
    clearInterval(loaderTimer);
    if (loaderProgressFill) loaderProgressFill.style.width = '100%';
    if (loaderPercent) loaderPercent.textContent = '100%';
    setTimeout(() => {
      pageLoader.classList.add('hidden');
    }, 260);
  }

  if (document.readyState === 'complete') {
    setTimeout(finishLoader, 450);
  } else {
    window.addEventListener('load', () => setTimeout(finishLoader, 450));
  }

  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const trackedSections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  function handleScroll() {
    const y = window.scrollY;
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgressBar && docH > 0) {
      scrollProgressBar.style.width = `${Math.min(100, (y / docH) * 100)}%`;
    }
    siteHeader.classList.toggle('scrolled', y > 60);
    backToTopBtn.classList.toggle('visible', y > 450);

    let currentId = '';
    for (const sec of trackedSections) {
      const top = sec.offsetTop - 130;
      if (y >= top) currentId = sec.id;
    }
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ------------------------------------------------------------------------
     5. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function toggleMobileDrawer(open) {
    mobileDrawer.classList.toggle('open', open);
    mobileBackdrop.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    hamburgerBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  hamburgerBtn.addEventListener('click', () => toggleMobileDrawer(true));
  closeDrawerBtn.addEventListener('click', () => toggleMobileDrawer(false));
  mobileBackdrop.addEventListener('click', () => toggleMobileDrawer(false));
  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => toggleMobileDrawer(false));
  });

  /* ------------------------------------------------------------------------
     6. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  function observeReveals(root = document) {
    root.querySelectorAll('.reveal:not(.is-visible)').forEach((el, idx) => {
      el.style.transitionDelay = `${(idx % 6) * 60}ms`;
      revealObserver.observe(el);
    });
  }

  observeReveals();

  /* ------------------------------------------------------------------------
     7. Render Locations Grids
     ------------------------------------------------------------------------ */
  const planeIcon = `<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" aria-hidden="true"><path d="M22 2L11 13M22 2L15 22L11 13L2 9L22 2Z"/></svg>`;

  if (activeLocationsGrid) {
    activeLocationsGrid.innerHTML = ACTIVE_LOCATIONS.map(
      (loc) => `
      <div class="location-card reveal" data-reveal="fade-up">
        <span class="loc-city">${planeIcon} ${loc.city} -</span>
        <a href="tel:+1${loc.phone.replace(/[^0-9]/g, '')}" class="loc-phone">${loc.phone}</a>
      </div>`
    ).join('');
    observeReveals(activeLocationsGrid);
  }

  if (comingSoonGrid) {
    comingSoonGrid.innerHTML = COMING_SOON_LOCATIONS.map(
      (city) => `
      <div class="location-card reveal" data-reveal="fade-up">
        <span class="loc-city">${planeIcon} ${city}</span>
      </div>`
    ).join('');
    observeReveals(comingSoonGrid);
  }

  /* ------------------------------------------------------------------------
     8. Voloric Shop Rendering & Filtering
     ------------------------------------------------------------------------ */
  function renderShop() {
    const filtered = SHOP_PRODUCTS.filter((item) => {
      const matchesCat = activeCategory === 'all' || item.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.desc.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    if (!filtered.length) {
      shopGrid.innerHTML = `
        <div class="cart-empty" style="grid-column: 1 / -1;">
          <p>No apothecary products match your search. Try another keyword or category.</p>
        </div>`;
      return;
    }

    shopGrid.innerHTML = filtered
      .map(
        (prod) => `
      <article class="product-card reveal is-visible">
        <div class="product-img-wrap">
          <img src="${prod.image}" alt="${prod.name}" loading="lazy" />
          <span class="product-badge">${prod.badge}</span>
        </div>
        <div class="product-body">
          <span class="product-cat">${prod.category}</span>
          <h3 class="product-title">${prod.name}</h3>
          <p class="product-desc">${prod.desc}</p>
          <div class="product-footer">
            <span class="product-price">${formatINR(prod.price)}</span>
            <button type="button" class="btn-outline-dark add-to-bag-btn"
              data-id="${prod.id}"
              data-name="${prod.name}"
              data-price="${prod.price}"
              data-category="${prod.category}"
              data-image="${prod.image}">
              Add to Bag
            </button>
          </div>
        </div>
      </article>`
      )
      .join('');
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      activeCategory = pill.dataset.filter;
      renderShop();
    });
  });

  shopSearchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value;
    renderShop();
  });

  renderShop();

  /* ------------------------------------------------------------------------
     9. Shopping Bag Drawer & Persistence
     ------------------------------------------------------------------------ */
  function saveCart() {
    try {
      localStorage.setItem('voloric_spa_cart', JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }

  function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCountEl.textContent = totalQty;

    if (!cart.length) {
      cartItemsContainer.innerHTML = `
        <div class="cart-empty">
          <p>Your wellness bag is currently empty.</p>
          <p style="font-size:0.82rem;margin-top:0.5rem;">Explore our botanical oils, salts, or gift vouchers.</p>
        </div>`;
      cartSubtotalEl.textContent = '₹0';
      cartTotalEl.textContent = '₹0';
      discountRowEl.hidden = true;
      return;
    }

    cartItemsContainer.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${item.image}" alt="${item.name}" />
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <div class="cart-item-price">${formatINR(item.price)}</div>
          <div class="cart-item-controls">
            <div class="qty-box">
              <button type="button" data-qty-action="dec" data-id="${item.id}" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button type="button" data-qty-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
            </div>
            <button type="button" class="remove-item-btn" data-remove-id="${item.id}">Remove</button>
          </div>
        </div>
      </div>`
      )
      .join('');

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const discount = promoApplied ? Math.round(subtotal * 0.15) : 0;
    const total = Math.max(0, subtotal - discount);

    cartSubtotalEl.textContent = formatINR(subtotal);
    if (promoApplied) {
      discountRowEl.hidden = false;
      cartDiscountEl.textContent = `-${formatINR(discount)}`;
    } else {
      discountRowEl.hidden = true;
    }
    cartTotalEl.textContent = formatINR(total);
  }

  function addToCart(product) {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    saveCart();
    updateCartUI();
    showToast(`Added "${product.name}" to your bag.`);
  }

  function toggleCartDrawer(open) {
    cartDrawer.classList.toggle('open', open);
    cartBackdrop.classList.toggle('open', open);
    cartDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  openCartBtn.addEventListener('click', () => toggleCartDrawer(true));
  closeCartBtn.addEventListener('click', () => toggleCartDrawer(false));
  cartBackdrop.addEventListener('click', () => toggleCartDrawer(false));

  // Delegate Add to Bag clicks across Shop + Other Services
  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.add-to-bag-btn');
    if (addBtn) {
      addToCart({
        id: addBtn.dataset.id,
        name: addBtn.dataset.name,
        price: Number(addBtn.dataset.price),
        image: addBtn.dataset.image
      });
      return;
    }

    const qtyBtn = e.target.closest('[data-qty-action]');
    if (qtyBtn) {
      const id = qtyBtn.dataset.id;
      const item = cart.find((i) => i.id === id);
      if (!item) return;
      if (qtyBtn.dataset.qtyAction === 'inc') item.qty += 1;
      if (qtyBtn.dataset.qtyAction === 'dec') {
        item.qty -= 1;
        if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
      }
      saveCart();
      updateCartUI();
      return;
    }

    const removeBtn = e.target.closest('[data-remove-id]');
    if (removeBtn) {
      cart = cart.filter((i) => i.id !== removeBtn.dataset.removeId);
      saveCart();
      updateCartUI();
    }
  });

  applyPromoBtn.addEventListener('click', () => {
    const code = promoInput.value.trim().toUpperCase();
    if (code === 'VOLORIC15') {
      promoApplied = true;
      updateCartUI();
      showToast('Promo code VOLORIC15 applied (15% off)!');
    } else {
      showToast('Invalid promo code. Try VOLORIC15.');
    }
  });

  checkoutBtn.addEventListener('click', () => {
    if (!cart.length) {
      showToast('Your wellness bag is empty.');
      return;
    }
    cart = [];
    promoApplied = false;
    promoInput.value = '';
    saveCart();
    updateCartUI();
    toggleCartDrawer(false);
    showToast('Thank you! Your Voloric Spa apothecary order has been received.');
  });

  updateCartUI();

  /* ------------------------------------------------------------------------
     10. Booking Modal
     ------------------------------------------------------------------------ */
  if (bookDateInput) {
    bookDateInput.valueAsDate = new Date();
  }

  function openBookingWithService(serviceName) {
    if (serviceName && bookServiceSelect) {
      const optionExists = Array.from(bookServiceSelect.options).some(
        (opt) => opt.value === serviceName
      );
      if (optionExists) bookServiceSelect.value = serviceName;
    }
    toggleMobileDrawer(false);
    openModal(bookingModal);
  }

  ['headerBookBtn', 'heroBookBtn', 'mobileBookBtn', 'refreshNowBtn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => openBookingWithService());
  });

  document.addEventListener('click', (e) => {
    const bookTileBtn = e.target.closest('.tile-book-btn');
    if (bookTileBtn) {
      openBookingWithService(bookTileBtn.dataset.bookService);
    }
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const service = bookServiceSelect.value;
    const loc = document.getElementById('bookLocation').value;
    const time = document.getElementById('bookTime').value;
    closeModal(bookingModal);
    bookingForm.reset();
    if (bookDateInput) bookDateInput.valueAsDate = new Date();
    showToast(`Reserved ${service} at Voloric ${loc} (${time}).`);
  });

  /* ------------------------------------------------------------------------
     11. Gallery Lightbox
     ------------------------------------------------------------------------ */
  function showGallerySlide(idx) {
    currentGalleryIdx = (idx + GALLERY_ITEMS.length) % GALLERY_ITEMS.length;
    const item = GALLERY_ITEMS[currentGalleryIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption;
  }

  document.getElementById('openGalleryBtn').addEventListener('click', () => {
    showGallerySlide(0);
    openModal(galleryModal);
  });

  document.querySelectorAll('.gallery-thumb').forEach((thumb) => {
    thumb.addEventListener('click', () => {
      showGallerySlide(Number(thumb.dataset.galleryIdx || 0));
      openModal(galleryModal);
    });
  });

  document.getElementById('galleryPrev').addEventListener('click', () => showGallerySlide(currentGalleryIdx - 1));
  document.getElementById('galleryNext').addEventListener('click', () => showGallerySlide(currentGalleryIdx + 1));

  /* ------------------------------------------------------------------------
     12. Career & Franchise Inquiry Modals + Contact Form
     ------------------------------------------------------------------------ */
  document.getElementById('openCareerBtn').addEventListener('click', () => {
    inquiryKicker.textContent = 'JOIN OUR TEAM';
    inquiryModalTitle.textContent = 'Career Registration Form';
    openModal(inquiryModal);
  });

  document.getElementById('openFranchiseBtn').addEventListener('click', () => {
    inquiryKicker.textContent = 'PARTNER WITH US';
    inquiryModalTitle.textContent = 'Franchise Brochure & Inquiry';
    openModal(inquiryModal);
  });

  inquiryForm.addEventListener('submit', (e) => {
    e.preventDefault();
    closeModal(inquiryModal);
    inquiryForm.reset();
    showToast('Thank you! Our Voloric Spa team will reach out within 24 hours.');
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!contactForm.checkValidity()) {
      showToast('Please complete all required contact fields.');
      return;
    }
    contactForm.reset();
    showToast('Message sent! Thank you for contacting Voloric Spa.');
  });

  /* ------------------------------------------------------------------------
     13. Modal Close & Keyboard Accessibility
     ------------------------------------------------------------------------ */
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.closeModal);
      if (target) closeModal(target);
    });
  });

  [bookingModal, galleryModal, inquiryModal].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleMobileDrawer(false);
      toggleCartDrawer(false);
      [bookingModal, galleryModal, inquiryModal].forEach((m) => {
        if (!m.hidden) closeModal(m);
      });
    }
    if (!galleryModal.hidden) {
      if (e.key === 'ArrowLeft') showGallerySlide(currentGalleryIdx - 1);
      if (e.key === 'ArrowRight') showGallerySlide(currentGalleryIdx + 1);
    }
  });
})();
