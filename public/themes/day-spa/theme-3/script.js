/* ==========================================================================
   VOLORIC SPA — Theme 3: Bold Kinetic Interactive Script
   Pure Vanilla JS (No external dependencies)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Data Sets (Rituals, Expanded Photo Gallery, Apothecary Shop, Policies)
     ------------------------------------------------------------------------ */
  const RITUALS = [
    {
      id: 'ritual-swedish',
      title: 'Voloric Signature Swedish Massage',
      category: 'Massages',
      duration: '60 / 90 MIN',
      price: 145,
      desc: 'Long, flowing strokes with warm organic neroli oil to release muscular tension and restore calm.',
      image: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'ritual-stone',
      title: 'Heated Basalt Stone & Shiatsu',
      category: 'Facials & Shiatsu',
      duration: '75 MIN',
      price: 175,
      desc: 'Hand-selected river stones paired with Japanese meridian acupressure for deep myofascial relief.',
      image: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'ritual-scrub',
      title: 'Himalayan Rose & Mineral Scrub',
      category: 'Scrubs & Wraps',
      duration: '60 MIN',
      price: 155,
      desc: 'Full-body exfoliation using pink Himalayan crystals, sweet almond, and botanical shea butter.',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'ritual-facial',
      title: 'Saffron & Jade Sculpting Facial',
      category: 'Facials & Shiatsu',
      duration: '60 MIN',
      price: 165,
      desc: 'Lymphatic gua sha contouring with saffron nectar and rosewater hydrosol for luminous skin.',
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'ritual-wrap',
      title: 'Warm Herbal Clay & Linen Wrap',
      category: 'Scrubs & Wraps',
      duration: '75 MIN',
      price: 180,
      desc: 'Detoxifying botanical clay cocoon with scalp acupressure and warm rain-shower rinse.',
      image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'ritual-couple',
      title: 'Artisan Sanctuary Couple Retreat',
      category: 'Couple Retreats',
      duration: '120 MIN',
      price: 360,
      desc: 'Private candlelit suite with floral foot bath, synchronized massage, and herbal tea service.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=800&q=80'
    }
  ];

  const GALLERY_PHOTOS = [
    {
      src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1100&q=85',
      title: 'Candlelit Botanical Sanctuary',
      category: 'Suites'
    },
    {
      src: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1100&q=85',
      title: 'Yorkville Private Treatment Suite',
      category: 'Suites'
    },
    {
      src: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1100&q=85',
      title: 'Basalt Stone Therapy Lounge',
      category: 'Art & Craft'
    },
    {
      src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1100&q=85',
      title: 'Warm Herbal Oil Infusion Ritual',
      category: 'Apothecary'
    },
    {
      src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1100&q=85',
      title: 'Aromatherapy Cranial Release',
      category: 'Suites'
    },
    {
      src: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=1100&q=85',
      title: 'Hydrotherapy Floral Soak Bowl',
      category: 'Hydrotherapy'
    },
    {
      src: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1100&q=85',
      title: 'Small-Batch Botanical Distillations',
      category: 'Apothecary'
    },
    {
      src: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1100&q=85',
      title: 'Sculpted Ceramic & Salt Bar',
      category: 'Art & Craft'
    },
    {
      src: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1100&q=85',
      title: 'Thermal Steam & Facial Lounge',
      category: 'Hydrotherapy'
    }
  ];

  const SHOP_PRODUCTS = [
    {
      id: 'vs-oil-neroli',
      name: 'Neroli & Cedarwood Body Oil',
      category: 'Essential Oils',
      price: 68,
      badge: 'Bestseller',
      desc: 'Cold-pressed botanical oil crafted for post-bath silkiness and calm.',
      image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'vs-salt-rose',
      name: 'Himalayan Rose & Oat Soak',
      category: 'Bath Salts',
      price: 44,
      badge: 'Pure Mineral',
      desc: 'Colloidal oat and pink salt crystals for soothing hydrotherapy at home.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'vs-polish-sandal',
      name: 'Sandalwood & Almond Polish',
      category: 'Body Polish',
      price: 58,
      badge: 'Spa Grade',
      desc: 'Fine walnut-shell & sandalwood exfoliant with raw shea butter.',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'vs-gift-sanctuary',
      name: 'Voloric Sanctuary Gift Box',
      category: 'Gift Sets',
      price: 145,
      badge: 'Curated Set',
      desc: 'Includes Neroli Oil, Rose Bath Soak, Soy Candle, and Linen Eye Pillow.',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'vs-oil-eucalyptus',
      name: 'Eucalyptus & Hinoki Diffuser Blend',
      category: 'Essential Oils',
      price: 52,
      badge: 'Forest Pure',
      desc: 'Crisp steam-distilled cedar, hinoki wood, and Canadian eucalyptus.',
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'vs-salt-deadsea',
      name: 'Dead Sea & Chamomile Crystals',
      category: 'Bath Salts',
      price: 48,
      badge: 'Restorative',
      desc: 'Magnesium-rich mineral soak with whole Roman chamomile blossoms.',
      image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'vs-polish-saffron',
      name: 'Saffron & Shea Velvet Butter',
      category: 'Body Polish',
      price: 64,
      badge: 'Signature',
      desc: 'Whipped botanical balm that locks in hydration for 24 hours.',
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'vs-gift-voucher',
      name: 'Voloric Digital Spa Gift Card',
      category: 'Gift Sets',
      price: 200,
      badge: 'Instant Gift',
      desc: 'Redeemable at all Canadian Voloric Day Spa sanctuaries & online shop.',
      image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=80'
    }
  ];

  const POLICIES = {
    'Terms & Conditions': 'All appointments at Voloric Spa require a 24-hour notice for rescheduling. Prices are listed in Canadian Dollars (CAD) and exclude applicable provincial taxes.',
    'Privacy Policy': 'Voloric Spa respects your privacy. Guest health intake forms and contact details are encrypted and never shared with third parties.',
    'Refund & Cancellation Policy': 'Cancellations made at least 24 hours prior to your ritual receive a full credit or refund. Unopened apothecary items may be returned within 14 days.',
    'Legal Business Name': 'Voloric Wellness & Botanical Hospitality Inc. — Registered in Ontario, Canada. Flagship: 148 Yorkville Avenue, Toronto, ON.'
  };

  /* ------------------------------------------------------------------------
     2. DOM References & State
     ------------------------------------------------------------------------ */
  const pageLoader = document.getElementById('pageLoader');
  const loaderBarFill = document.getElementById('loaderBarFill');
  const scrollProgress = document.getElementById('scrollProgress');
  const siteHeader = document.getElementById('siteHeader');

  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBackdrop = document.getElementById('mobileBackdrop');
  const closeMobileBtn = document.getElementById('closeMobileBtn');

  const ritualsGrid = document.getElementById('ritualsGrid');
  const photoGalleryGrid = document.getElementById('photoGalleryGrid');
  const shopGrid = document.getElementById('shopGrid');
  const shopSearch = document.getElementById('shopSearch');

  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartCount = document.getElementById('cartCount');
  const cartItems = document.getElementById('cartItems');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const cartDiscount = document.getElementById('cartDiscount');
  const discountLine = document.getElementById('discountLine');
  const cartTotal = document.getElementById('cartTotal');
  const promoInput = document.getElementById('promoInput');

  const bookingModal = document.getElementById('bookingModal');
  const bookingForm = document.getElementById('bookingForm');
  const bookRitual = document.getElementById('bookRitual');
  const bookCity = document.getElementById('bookCity');
  const bookDate = document.getElementById('bookDate');

  const lightboxModal = document.getElementById('lightboxModal');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');

  const policyModal = document.getElementById('policyModal');
  const policyTitle = document.getElementById('policyTitle');
  const policyBody = document.getElementById('policyBody');

  const contactForm = document.getElementById('contactForm');
  const toastContainer = document.getElementById('toastContainer');

  let activeRitualCat = 'all';
  let activeGalleryCat = 'all';
  let activeShopCat = 'all';
  let shopQuery = '';
  let promoApplied = false;
  let currentGalleryList = [...GALLERY_PHOTOS];
  let currentLbIdx = 0;

  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem('voloric_theme3_cart') || '[]');
  } catch {
    cart = [];
  }

  const formatCAD = (val) => `$${Number(val).toLocaleString('en-CA')}`;

  function showToast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    toastContainer.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.25s ease';
      setTimeout(() => el.remove(), 260);
    }, 3200);
  }

  function openModal(el) {
    el.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(el) {
    el.hidden = true;
    document.body.style.overflow = '';
  }

  /* ------------------------------------------------------------------------
     3. Loader & Scroll Effects
     ------------------------------------------------------------------------ */
  let prog = 0;
  const loadInterval = setInterval(() => {
    prog = Math.min(prog + Math.floor(Math.random() * 18 + 10), 94);
    if (loaderBarFill) loaderBarFill.style.width = `${prog}%`;
  }, 85);

  function dismissLoader() {
    clearInterval(loadInterval);
    if (loaderBarFill) loaderBarFill.style.width = '100%';
    setTimeout(() => pageLoader.classList.add('hidden'), 240);
  }

  if (document.readyState === 'complete') {
    setTimeout(dismissLoader, 380);
  } else {
    window.addEventListener('load', () => setTimeout(dismissLoader, 380));
  }

  const navLinks = document.querySelectorAll('.main-nav .nav-link');
  const sections = Array.from(navLinks)
    .map((l) => document.querySelector(l.getAttribute('href')))
    .filter(Boolean);

  function onScroll() {
    const y = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && maxScroll > 0) {
      scrollProgress.style.width = `${Math.min(100, (y / maxScroll) * 100)}%`;
    }
    siteHeader.classList.toggle('scrolled', y > 70);

    let activeId = 'home';
    for (const sec of sections) {
      if (y >= sec.offsetTop - 150) activeId = sec.id;
    }
    navLinks.forEach((l) => {
      l.classList.toggle('active', l.getAttribute('href') === `#${activeId}`);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------------------
     4. Mobile Drawer
     ------------------------------------------------------------------------ */
  function toggleMobile(open) {
    mobileDrawer.classList.toggle('open', open);
    mobileBackdrop.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    hamburgerBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  hamburgerBtn.addEventListener('click', () => toggleMobile(true));
  closeMobileBtn.addEventListener('click', () => toggleMobile(false));
  mobileBackdrop.addEventListener('click', () => toggleMobile(false));
  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => toggleMobile(false));
  });

  /* ------------------------------------------------------------------------
     5. Kinetic Scroll Observer
     ------------------------------------------------------------------------ */
  const kineticObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
  );

  function observeKinetic(root = document) {
    root.querySelectorAll('.kinetic-in:not(.is-visible)').forEach((el, i) => {
      el.style.transitionDelay = `${(i % 5) * 65}ms`;
      kineticObserver.observe(el);
    });
  }
  observeKinetic();

  /* ------------------------------------------------------------------------
     6. Render Rituals + Populate Booking Select
     ------------------------------------------------------------------------ */
  if (bookRitual) {
    bookRitual.innerHTML = RITUALS.map(
      (r) => `<option value="${r.title}">${r.title} (${r.duration}) — ${formatCAD(r.price)}</option>`
    ).join('');
  }
  if (bookDate) bookDate.valueAsDate = new Date();

  function renderRituals() {
    const items = RITUALS.filter((r) => activeRitualCat === 'all' || r.category === activeRitualCat);
    ritualsGrid.innerHTML = items
      .map(
        (r) => `
      <article class="ritual-card">
        <div class="ritual-img"><img src="${r.image}" alt="${r.title}" loading="lazy" /></div>
        <div class="ritual-body">
          <span class="ritual-meta">${r.category} • ${r.duration}</span>
          <h3>${r.title}</h3>
          <p>${r.desc}</p>
          <div class="ritual-foot">
            <span class="price-tag">${formatCAD(r.price)} CAD</span>
            <button type="button" class="btn-editorial-sm book-ritual-btn" data-ritual="${r.title}">Book Ritual</button>
          </div>
        </div>
      </article>`
      )
      .join('');
  }

  document.querySelectorAll('[data-ritual-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-ritual-cat]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeRitualCat = btn.dataset.ritualCat;
      renderRituals();
    });
  });
  renderRituals();

  /* ------------------------------------------------------------------------
     7. Expanded Photo Gallery & Lightbox
     ------------------------------------------------------------------------ */
  function renderGallery() {
    currentGalleryList = GALLERY_PHOTOS.filter(
      (p) => activeGalleryCat === 'all' || p.category === activeGalleryCat
    );
    photoGalleryGrid.innerHTML = currentGalleryList
      .map(
        (p, idx) => `
      <button type="button" class="gallery-tile" data-lb-idx="${idx}" aria-label="View ${p.title}">
        <img src="${p.src}" alt="${p.title}" loading="lazy" />
        <span class="gallery-tile-cap">
          <span>${p.category}</span>
          <strong>${p.title}</strong>
        </span>
      </button>`
      )
      .join('');
  }

  document.querySelectorAll('[data-gallery-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-gallery-cat]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeGalleryCat = btn.dataset.galleryCat;
      renderGallery();
    });
  });
  renderGallery();

  function showLightbox(idx) {
    currentLbIdx = (idx + currentGalleryList.length) % currentGalleryList.length;
    const item = currentGalleryList[currentLbIdx];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbCap.textContent = `${item.category} — ${item.title}`;
  }

  photoGalleryGrid.addEventListener('click', (e) => {
    const tile = e.target.closest('[data-lb-idx]');
    if (!tile) return;
    showLightbox(Number(tile.dataset.lbIdx));
    openModal(lightboxModal);
  });

  document.getElementById('lbPrev').addEventListener('click', () => showLightbox(currentLbIdx - 1));
  document.getElementById('lbNext').addEventListener('click', () => showLightbox(currentLbIdx + 1));

  /* ------------------------------------------------------------------------
     8. Apothecary Shop & Cart Drawer
     ------------------------------------------------------------------------ */
  function renderShop() {
    const q = shopQuery.trim().toLowerCase();
    const list = SHOP_PRODUCTS.filter((p) => {
      const catOk = activeShopCat === 'all' || p.category === activeShopCat;
      const qOk = !q || p.name.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (!list.length) {
      shopGrid.innerHTML = `<p class="editorial-copy" style="grid-column:1/-1;">No apothecary items match your search.</p>`;
      return;
    }

    shopGrid.innerHTML = list
      .map(
        (p) => `
      <article class="product-card">
        <div class="product-img">
          <img src="${p.image}" alt="${p.name}" loading="lazy" />
          <span class="product-badge">${p.badge}</span>
        </div>
        <div class="ritual-body">
          <span class="ritual-meta">${p.category}</span>
          <h3>${p.name}</h3>
          <p>${p.desc}</p>
          <div class="ritual-foot">
            <span class="price-tag">${formatCAD(p.price)}</span>
            <button type="button" class="btn-editorial-sm add-bag-btn"
              data-id="${p.id}" data-name="${p.name}" data-price="${p.price}" data-image="${p.image}">
              Add to Bag
            </button>
          </div>
        </div>
      </article>`
      )
      .join('');
  }

  document.querySelectorAll('[data-shop-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-shop-cat]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeShopCat = btn.dataset.shopCat;
      renderShop();
    });
  });

  shopSearch.addEventListener('input', (e) => {
    shopQuery = e.target.value;
    renderShop();
  });
  renderShop();

  function saveCart() {
    try {
      localStorage.setItem('voloric_theme3_cart', JSON.stringify(cart));
    } catch {}
  }

  function updateCartUI() {
    cartCount.textContent = cart.reduce((s, i) => s + i.qty, 0);
    if (!cart.length) {
      cartItems.innerHTML = `<p class="editorial-copy">Your apothecary bag is currently empty.</p>`;
      cartSubtotal.textContent = '$0';
      cartTotal.textContent = '$0';
      discountLine.hidden = true;
      return;
    }

    cartItems.innerHTML = cart
      .map(
        (i) => `
      <div class="cart-item">
        <img src="${i.image}" alt="${i.name}" />
        <div>
          <div class="cart-item-title">${i.name}</div>
          <div class="cart-item-price">${formatCAD(i.price)}</div>
          <div class="cart-qty-row">
            <div class="qty-ctrl">
              <button type="button" data-qty="dec" data-id="${i.id}" aria-label="Decrease">-</button>
              <span>${i.qty}</span>
              <button type="button" data-qty="inc" data-id="${i.id}" aria-label="Increase">+</button>
            </div>
            <button type="button" class="remove-btn" data-remove="${i.id}">Remove</button>
          </div>
        </div>
      </div>`
      )
      .join('');

    const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const disc = promoApplied ? Math.round(sub * 0.15) : 0;
    cartSubtotal.textContent = formatCAD(sub);
    if (promoApplied) {
      discountLine.hidden = false;
      cartDiscount.textContent = `-${formatCAD(disc)}`;
    } else {
      discountLine.hidden = true;
    }
    cartTotal.textContent = formatCAD(Math.max(0, sub - disc));
  }

  function toggleCart(open) {
    cartDrawer.classList.toggle('open', open);
    cartBackdrop.classList.toggle('open', open);
    cartDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  document.getElementById('openCartBtn').addEventListener('click', () => toggleCart(true));
  document.getElementById('closeCartBtn').addEventListener('click', () => toggleCart(false));
  cartBackdrop.addEventListener('click', () => toggleCart(false));

  document.addEventListener('click', (e) => {
    const addBtn = e.target.closest('.add-bag-btn');
    if (addBtn) {
      const id = addBtn.dataset.id;
      const existing = cart.find((i) => i.id === id);
      if (existing) existing.qty += 1;
      else {
        cart.push({
          id,
          name: addBtn.dataset.name,
          price: Number(addBtn.dataset.price),
          image: addBtn.dataset.image,
          qty: 1
        });
      }
      saveCart();
      updateCartUI();
      showToast(`Added "${addBtn.dataset.name}" to your bag.`);
      return;
    }

    const qBtn = e.target.closest('[data-qty]');
    if (qBtn) {
      const item = cart.find((i) => i.id === qBtn.dataset.id);
      if (!item) return;
      if (qBtn.dataset.qty === 'inc') item.qty += 1;
      else {
        item.qty -= 1;
        if (item.qty <= 0) cart = cart.filter((i) => i.id !== item.id);
      }
      saveCart();
      updateCartUI();
      return;
    }

    const remBtn = e.target.closest('[data-remove]');
    if (remBtn) {
      cart = cart.filter((i) => i.id !== remBtn.dataset.remove);
      saveCart();
      updateCartUI();
    }
  });

  document.getElementById('applyPromoBtn').addEventListener('click', () => {
    if (promoInput.value.trim().toUpperCase() === 'VOLORIC15') {
      promoApplied = true;
      updateCartUI();
      showToast('Promo VOLORIC15 applied (15% off).');
    } else {
      showToast('Try promo code VOLORIC15.');
    }
  });

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (!cart.length) return showToast('Your bag is empty.');
    cart = [];
    promoApplied = false;
    promoInput.value = '';
    saveCart();
    updateCartUI();
    toggleCart(false);
    showToast('Thank you! Your Voloric Spa apothecary order is confirmed.');
  });
  updateCartUI();

  /* ------------------------------------------------------------------------
     9. Booking, Policies & Contact Form
     ------------------------------------------------------------------------ */
  function openBooking(ritualName, cityName) {
    if (ritualName && bookRitual) bookRitual.value = ritualName;
    if (cityName && bookCity) bookCity.value = cityName;
    toggleMobile(false);
    openModal(bookingModal);
  }

  ['headerBookBtn', 'heroBookBtn', 'mobileBookBtn', 'floatingBookBtn'].forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => openBooking());
  });

  document.addEventListener('click', (e) => {
    const rb = e.target.closest('.book-ritual-btn');
    if (rb) openBooking(rb.dataset.ritual);
    const cb = e.target.closest('.city-link');
    if (cb) openBooking(null, cb.dataset.city);
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const ritual = bookRitual.value;
    const city = bookCity.value;
    closeModal(bookingModal);
    bookingForm.reset();
    if (bookDate) bookDate.valueAsDate = new Date();
    showToast(`Reserved ${ritual} at Voloric ${city}.`);
  });

  document.querySelectorAll('.footer-policy-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.policy;
      policyTitle.textContent = key;
      policyBody.textContent = POLICIES[key] || '';
      openModal(policyModal);
    });
  });

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!contactForm.checkValidity()) return showToast('Please complete all required fields.');
    contactForm.reset();
    showToast('Thank you! Our Voloric concierge will respond within 24 hours.');
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = document.getElementById(btn.dataset.closeModal);
      if (m) closeModal(m);
    });
  });

  [bookingModal, lightboxModal, policyModal].forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m) closeModal(m);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleMobile(false);
      toggleCart(false);
      [bookingModal, lightboxModal, policyModal].forEach((m) => {
        if (!m.hidden) closeModal(m);
      });
    }
    if (!lightboxModal.hidden) {
      if (e.key === 'ArrowLeft') showLightbox(currentLbIdx - 1);
      if (e.key === 'ArrowRight') showLightbox(currentLbIdx + 1);
    }
  });
})();
