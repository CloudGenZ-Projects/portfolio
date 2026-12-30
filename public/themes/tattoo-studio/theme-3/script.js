/* ==========================================================================
   Valoris Tattoos & Piercing Studio (Canada) - Interactive Script
   ========================================================================== */

(() => {
  'use strict';

  // --- DOM Helpers ---
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // --- Header, Scroll Progress & Scroll-to-Top ---
  const header = $('#siteHeader');
  const scrollProgress = $('#scrollProgress');
  const scrollTopBtn = $('#scrollTopBtn');
  const navLinks = $$('.nav-link');
  const sections = $$('main section[id]');

  function handleScroll() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 40);
    scrollTopBtn.classList.toggle('visible', y > 420);

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
    scrollProgress.style.width = `${pct}%`;

    // Active nav link tracking
    let currentId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 140;
      if (y >= top) currentId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // --- Mobile & Tablet Navigation Drawer ---
  const mobileMenuBtn = $('#mobileMenuBtn');
  const mobileDrawer = $('#mobileDrawer');
  const drawerBackdrop = $('#drawerBackdrop');
  const mobileDrawerClose = $('#mobileDrawerClose');

  function toggleMobileDrawer(open) {
    mobileDrawer.classList.toggle('open', open);
    drawerBackdrop.classList.toggle('open', open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  mobileMenuBtn.addEventListener('click', () => toggleMobileDrawer(true));
  mobileDrawerClose.addEventListener('click', () => toggleMobileDrawer(false));
  drawerBackdrop.addEventListener('click', () => toggleMobileDrawer(false));
  $$('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => toggleMobileDrawer(false));
  });

  // --- Toast Notification ---
  const toastEl = $('#toast');
  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 3400);
  }

  // --- Scroll Reveal Animations ---
  const revealEls = $$('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');
  if ('IntersectionObserver' in window) {
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const delay = Number(entry.target.dataset.delay || 0);
          setTimeout(() => {
            entry.target.classList.add('is-visible');
          }, delay);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -30px 0px' }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // --- Animated Counters ---
  const counters = $$('.counter');
  let countersStarted = false;

  function animateCounters() {
    if (countersStarted) return;
    countersStarted = true;
    counters.forEach((counter) => {
      const target = Number(counter.dataset.target || 0);
      const duration = 1400;
      const startTime = performance.now();

      function tick(now) {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.round(target * eased);
        if (progress < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  const statsStrip = $('#statsStrip');
  if (statsStrip && 'IntersectionObserver' in window) {
    const statsObs = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          animateCounters();
          statsObs.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    statsObs.observe(statsStrip);
  }

  // --- Hero Appointment Form ---
  const bookingForm = $('#heroBookingForm');
  const dateInput = $('#bookDate');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
  }

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#bookName').value.trim();
    const phone = $('#bookPhone').value.trim();
    const email = $('#bookEmail').value.trim();
    const city = $('#bookCity').value;
    const services = $$('input[name="service"]:checked', bookingForm).map((c) => c.value);

    if (!name || !phone || !email) {
      showToast('Please enter your name, Canadian contact number, and email.');
      return;
    }
    if (services.length === 0) {
      showToast('Please select at least one service.');
      return;
    }

    showToast(`Appointment requested in ${city} for ${name}! We'll confirm shortly.`);
    bookingForm.reset();
  });

  // Pre-select service & smooth scroll from showcase buttons
  $$('.scroll-to-booking').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const targetService = btn.dataset.service;
      if (targetService) {
        $$('input[name="service"]', bookingForm).forEach((cb) => {
          cb.checked = cb.value === targetService;
        });
      }
      setTimeout(() => $('#bookName')?.focus(), 550);
    });
  });

  // --- Gallery Filtering & Lightbox ---
  const filterTabs = $$('.filter-tab');
  const galleryCards = $$('.gallery-card');

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const filter = tab.dataset.filter;

      galleryCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden-item', !match);
      });
    });
  });

  const galleryItems = [
    { src: 'https://images.unsplash.com/photo-1542727365-19732a80dcfd?auto=format&fit=crop&w=1200&q=85', caption: 'Geometric Blackwork Wolf — Toronto Flagship' },
    { src: 'https://images.unsplash.com/photo-1612459284970-e8f027596582?auto=format&fit=crop&w=1200&q=85', caption: 'Minimalist Fine-Line Forearm — Toronto' },
    { src: 'https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?auto=format&fit=crop&w=1200&q=85', caption: 'Botanical & Floral Color Work — Vancouver' },
    { src: 'https://images.unsplash.com/photo-1571805618149-3a772570ebcd?auto=format&fit=crop&w=1200&q=85', caption: 'Precision Body Piercing — Montreal' },
    { src: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=1200&q=85', caption: 'Full Sleeve Black & Grey Realism — Toronto' },
    { src: 'https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=1200&q=85', caption: 'Delicate Botanical Script — Vancouver' },
    { src: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=1200&q=85', caption: '14k Solid Gold Ear Curation — Montreal' },
    { src: 'https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?auto=format&fit=crop&w=1200&q=85', caption: 'Custom Arm Session by Liam Vance — Toronto' },
    { src: 'https://images.unsplash.com/photo-1562962230-16e4623d36e6?auto=format&fit=crop&w=1200&q=85', caption: 'Queen Street West Studio Interior — Toronto' },
    { src: 'https://images.unsplash.com/photo-1550537687-c91072c4792d?auto=format&fit=crop&w=1200&q=85', caption: 'Micro Geometric Linework — Calgary' },
    { src: 'https://images.unsplash.com/photo-1589710751893-f9a6770ad71b?auto=format&fit=crop&w=1200&q=85', caption: 'Implant-Grade Titanium Septum — Ottawa' },
    { src: 'https://images.unsplash.com/photo-1590246814883-57c511e76523?auto=format&fit=crop&w=1200&q=85', caption: 'Gastown Sterile Piercing Suite — Vancouver' }
  ];

  const lightboxModal = $('#lightboxModal');
  const lightboxImg = $('#lightboxImg');
  const lightboxCaption = $('#lightboxCaption');
  let currentLightboxIdx = 0;

  function openLightbox(index) {
    currentLightboxIdx = (index + galleryItems.length) % galleryItems.length;
    const item = galleryItems[currentLightboxIdx];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption;
    lightboxModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxModal.hidden = true;
    document.body.style.overflow = '';
  }

  $$('.lightbox-trigger').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(Number(btn.dataset.index || 0));
    });
  });

  $('#lightboxClose').addEventListener('click', closeLightbox);
  $('#lightboxPrev').addEventListener('click', () => openLightbox(currentLightboxIdx - 1));
  $('#lightboxNext').addEventListener('click', () => openLightbox(currentLightboxIdx + 1));
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  // --- Studio Shop Data & Cart (CAD) ---
  const shopProducts = [
    {
      id: 'aftercare-balm',
      category: 'aftercare',
      categoryLabel: 'Aftercare',
      badge: 'Bestseller',
      name: 'Valoris Botanical Ink Balm',
      desc: 'Vegan shea, calendula & jojoba healing salve crafted for Canadian winters (60g).',
      price: 28,
      img: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'saline-mist',
      category: 'aftercare',
      categoryLabel: 'Aftercare',
      badge: 'Piercing Care',
      name: 'Sterile Piercing Saline Mist',
      desc: '0.9% USP isotonic sterile saline spray for gentle daily piercing hygiene (150ml).',
      price: 22,
      img: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'titanium-clicker',
      category: 'jewellery',
      categoryLabel: 'Piercing Jewellery',
      badge: 'ASTM F-136',
      name: '14k Gold & Titanium Septum Ring',
      desc: 'Hypoallergenic hinged segment clicker in 16G (8mm / 10mm) for nose & septum.',
      price: 68,
      img: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'opal-labret',
      category: 'jewellery',
      categoryLabel: 'Piercing Jewellery',
      badge: 'Curated Ear',
      name: 'Opal Threadless Flatback Stud',
      desc: 'Implant-grade titanium flatback labret ideal for helix, tragus & conch.',
      price: 54,
      img: 'https://images.unsplash.com/photo-1617038224558-28ad3fb558a7?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'valoris-hoodie',
      category: 'apparel',
      categoryLabel: 'Apparel & Merch',
      badge: 'Toronto Drop',
      name: 'Valoris Heavyweight Studio Hoodie',
      desc: '420gsm organic cotton fleece with embroidered Valoris crest & Queen West print.',
      price: 95,
      img: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'valoris-tee',
      category: 'apparel',
      categoryLabel: 'Apparel & Merch',
      badge: 'Limited',
      name: 'Fine-Line Flash Graphic Tee',
      desc: 'Boxy-fit washed charcoal tee featuring custom Liam Vance botanical flash art.',
      price: 48,
      img: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'gift-card-150',
      category: 'gift',
      categoryLabel: 'Gift Cards',
      badge: 'Canada Wide',
      name: 'Valoris Studio Gift Card ($150 CAD)',
      desc: 'Redeemable for tattoos, piercings & jewellery in Toronto, Vancouver, Montreal & Calgary.',
      price: 150,
      img: 'https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'gift-card-300',
      category: 'gift',
      categoryLabel: 'Gift Cards',
      badge: 'Session Credit',
      name: 'Valoris Session Gift Card ($300 CAD)',
      desc: 'Digital & physical matte black card for custom tattoo sessions across Canada.',
      price: 300,
      img: 'https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const shopGrid = $('#shopGrid');
  const shopTabs = $$('.shop-tab');
  let activeShopCategory = 'all';
  let cart = [];

  function renderShop() {
    const filtered = activeShopCategory === 'all'
      ? shopProducts
      : shopProducts.filter((p) => p.category === activeShopCategory);

    shopGrid.innerHTML = filtered
      .map(
        (p) => `
      <article class="product-card">
        <div class="product-img-wrap">
          <img src="${p.img}" alt="${p.name}" loading="lazy" />
          <span class="product-badge">${p.badge}</span>
        </div>
        <div class="product-body">
          <span class="product-category">${p.categoryLabel}</span>
          <h3 class="product-title">${p.name}</h3>
          <p class="product-desc">${p.desc}</p>
          <div class="product-footer">
            <span class="product-price">$${p.price.toFixed(2)} CAD</span>
            <button type="button" class="btn btn-crimson btn-sm add-to-cart-btn" data-id="${p.id}">
              Add to Cart
            </button>
          </div>
        </div>
      </article>`
      )
      .join('');
  }

  renderShop();

  shopTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      shopTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeShopCategory = tab.dataset.shopFilter;
      renderShop();
    });
  });

  // Cart Drawer Logic
  const cartDrawer = $('#cartDrawer');
  const cartBackdrop = $('#cartBackdrop');
  const cartItemsEl = $('#cartItems');
  const cartBadge = $('#cartBadge');
  const shopCartCount = $('#shopCartCount');
  const cartSubtotal = $('#cartSubtotal');

  function toggleCartDrawer(open) {
    cartDrawer.classList.toggle('open', open);
    cartBackdrop.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  function updateCartUI() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartBadge.textContent = totalQty;
    shopCartCount.textContent = totalQty;
    cartSubtotal.textContent = `$${subtotal.toFixed(2)} CAD`;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <p>Your Valoris cart is empty.</p>
          <p>Add aftercare, titanium jewellery, or a Canadian studio gift card.</p>
        </div>`;
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div>
          <h4>${item.name}</h4>
          <span class="cart-item-price">$${(item.price * item.qty).toFixed(2)} CAD</span>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <button type="button" class="remove-item-btn" data-action="remove" data-id="${item.id}" aria-label="Remove item">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>`
      )
      .join('');
  }

  updateCartUI();

  shopGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('.add-to-cart-btn');
    if (!btn) return;
    const product = shopProducts.find((p) => p.id === btn.dataset.id);
    if (!product) return;

    const existing = cart.find((c) => c.id === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    updateCartUI();
    showToast(`Added "${product.name}" to your cart.`);
  });

  cartItemsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const { action, id } = btn.dataset;
    const item = cart.find((c) => c.id === id);
    if (!item) return;

    if (action === 'inc') item.qty += 1;
    if (action === 'dec') {
      item.qty -= 1;
      if (item.qty <= 0) cart = cart.filter((c) => c.id !== id);
    }
    if (action === 'remove') {
      cart = cart.filter((c) => c.id !== id);
    }
    updateCartUI();
  });

  $('#cartTrigger').addEventListener('click', () => toggleCartDrawer(true));
  $('#openCartFromShop').addEventListener('click', () => toggleCartDrawer(true));
  $('#cartCloseBtn').addEventListener('click', () => toggleCartDrawer(false));
  cartBackdrop.addEventListener('click', () => toggleCartDrawer(false));

  $('#checkoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Your cart is empty. Add an item first!');
      return;
    }
    const city = $('#checkoutCity').value;
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0).toFixed(2);
    cart = [];
    updateCartUI();
    toggleCartDrawer(false);
    showToast(`Order confirmed ($${total} CAD) for ${city}! Confirmation sent.`);
  });

  // --- Info & Blog Modals ---
  const infoModal = $('#infoModal');
  const infoModalEyebrow = $('#infoModalEyebrow');
  const infoModalTitle = $('#infoModalTitle');
  const infoModalBody = $('#infoModalBody');

  const blogArticles = [
    {
      eyebrow: 'Toronto Studio Guide',
      title: '7-Day Tattoo Aftercare Checklist for Canadian Winters',
      body: `<p>Dry indoor heating and freezing winds across Toronto, Montreal, and Calgary can pull moisture from healing skin. Wash your new tattoo twice daily with lukewarm water and fragrance-free soap, pat dry with a clean paper towel, and apply a thin layer of Valoris Botanical Ink Balm.</p>
             <p>Avoid wool sweaters rubbing directly on fresh ink and stay out of saunas, hot tubs, and swimming pools for at least 14 days.</p>`
    },
    {
      eyebrow: 'Vancouver Piercing Guide',
      title: 'Why Implant-Grade Titanium Matters for New Piercings',
      body: `<p>At Valoris Tattoos &amp; Piercing Studio, we pierce exclusively with ASTM F-136 implant-grade titanium and 14k solid gold. Unlike mystery surgical steel, implant-grade titanium is 100% nickel-free and biocompatible.</p>
             <p>Clean twice daily with sterile 0.9% isotonic saline mist and avoid twisting or sleeping directly on your healing cartilage piercing.</p>`
    },
    {
      eyebrow: 'Montreal Ink Journal',
      title: 'Preparing for Your First Fine-Line Tattoo Consultation',
      body: `<p>Bring 2–3 visual references, a rough size estimate in centimetres or inches, and an open mind regarding placement. Our artists will custom-draw your stencil and test proportions on your skin before a single drop of ink touches you.</p>
             <p>Hydrate well, eat a full meal 90 minutes before your appointment, and bring valid government-issued photo ID (18+).</p>`
    }
  ];

  const legalDocs = {
    terms: {
      eyebrow: 'Studio Policy (Canada)',
      title: 'Terms and Conditions',
      body: '<p>All tattoo and piercing clients must be 18+ with valid Canadian government photo ID (or 16+ with parent/guardian consent for select ear/nose piercings). Deposits are applied toward your final session total and require 48 hours notice for rescheduling.</p>'
    },
    privacy: {
      eyebrow: 'PIPEDA Compliant',
      title: 'Privacy Policy',
      body: '<p>Valoris Tattoos &amp; Piercing Studio respects your privacy under Canadian PIPEDA standards. Contact details submitted via our booking form or shop are used solely to confirm appointments and fulfill studio orders.</p>'
    },
    disclaimers: {
      eyebrow: 'Health & Safety',
      title: 'Studio Disclaimers',
      body: '<p>All procedures follow Canadian public health infection-prevention protocols using single-use sterile needles and hospital-grade autoclave sterilization. Healing outcomes vary based on individual skin and aftercare compliance.</p>'
    }
  };

  function openInfoModal({ eyebrow, title, body }) {
    infoModalEyebrow.textContent = eyebrow;
    infoModalTitle.textContent = title;
    infoModalBody.innerHTML = body;
    infoModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeInfoModal() {
    infoModal.hidden = true;
    document.body.style.overflow = '';
  }

  $('#knowMoreBtn').addEventListener('click', () => {
    openInfoModal({
      eyebrow: 'Our Canadian Story',
      title: 'Valoris Tattoos & Piercing Studio',
      body: `<p>Founded in Toronto's Queen Street West creative corridor, Valoris has grown into a trusted Canadian collective with resident and guest artists serving Toronto, Vancouver, Montreal, Calgary, and Ottawa.</p>
             <p>We combine fine-art illustration, sterile medical-grade piercing suites, and curated vegan aftercare so every client feels safe, heard, and inspired.</p>`
    });
  });

  $$('.blog-read-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const article = blogArticles[Number(btn.dataset.blog)];
      if (article) openInfoModal(article);
    });
  });

  $$('.info-modal-trigger').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const doc = legalDocs[link.dataset.info];
      if (doc) openInfoModal(doc);
    });
  });

  $('#infoModalClose').addEventListener('click', closeInfoModal);
  infoModal.addEventListener('click', (e) => {
    if (e.target === infoModal) closeInfoModal();
  });

  // Global Escape Key Handler
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleMobileDrawer(false);
      toggleCartDrawer(false);
      if (!lightboxModal.hidden) closeLightbox();
      if (!infoModal.hidden) closeInfoModal();
    }
    if (!lightboxModal.hidden) {
      if (e.key === 'ArrowLeft') openLightbox(currentLightboxIdx - 1);
      if (e.key === 'ArrowRight') openLightbox(currentLightboxIdx + 1);
    }
  });
})();
