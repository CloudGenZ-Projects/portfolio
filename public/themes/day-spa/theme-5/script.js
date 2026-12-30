/* ==========================================================================
   LORICS SPA — Theme 5 Interactive Script
   Pure Vanilla JS (No external dependencies)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Data Sets (Treatments, Gallery, Apothecary Shop, FAQs)
     ------------------------------------------------------------------------ */
  const TREATMENTS = [
    {
      title: 'Soothe',
      cat: 'Massages',
      price: 170,
      desc: 'A gentle relaxation ritual using warm botanical oils to calm the nervous system, ease tension, and restore deep stillness. Light to medium pressure and flowing rhythmic movements create a cocooning experience.'
    },
    {
      title: 'Deep Flow',
      cat: 'Massages',
      price: 180,
      desc: 'A deeply restorative massage designed to release built-up tension, improve circulation, and encourage full-body renewal. Using slow, flowing movements with firm pressure, this treatment targets muscular stress.'
    },
    {
      title: 'Ember Touch',
      cat: 'Massages',
      price: 190,
      desc: 'A deeply grounding heated stone ritual where warmth and flowing massage melt away tension. Smooth, warm basalt stones ease muscular stress and promote deep relaxation, restoring balance to body and mind.'
    },
    {
      title: 'Marula Radiance Facial',
      cat: 'Facials',
      price: 175,
      desc: 'Cold-pressed marula oil and botanical vitamin C brighten and deeply hydrate tired skin with lymphatic sculpting.'
    },
    {
      title: 'Mineral Rose Sculpt',
      cat: 'Facials',
      price: 195,
      desc: 'Rosewater hydrosol and rose quartz gua sha release jaw tension and visibly lift facial contours.'
    },
    {
      title: 'Calming Oat & Honey',
      cat: 'Facials',
      price: 165,
      desc: 'Soothing barrier-repair facial crafted for sensitive skin using raw wildflower honey and colloidal oat.'
    },
    {
      title: 'Soak House & Massage Journey',
      cat: 'Signature Ritual Journeys',
      price: 260,
      desc: '60-minute thermal hydrotherapy and cedarwood sauna circuit followed by a bespoke 60-minute massage.'
    },
    {
      title: 'Cedar & Clay Renewal',
      cat: 'Signature Ritual Journeys',
      price: 285,
      desc: 'Full-body mineral clay wrap, dry brush exfoliation, and warm botanical oil scalp ritual.'
    },
    {
      title: 'Twilight Serenity Escape',
      cat: 'Signature Ritual Journeys',
      price: 245,
      desc: 'Evening aromatherapy massage paired with herbal tea service and warm mineral foot soak.'
    },
    {
      title: 'Vitality Detox Ritual',
      cat: 'Signature Ritual Journeys',
      price: 270,
      desc: 'Invigorating contrast plunge, eucalyptus steam, and lymphatic drainage bodywork.'
    },
    {
      title: 'Sanctuary Duo Retreat',
      cat: 'Couples Rituals',
      price: 390,
      desc: 'Private couples suite with side-by-side Soothe or Deep Flow massages and herbal bath soak.'
    },
    {
      title: 'Lodge Horizon Couples Day',
      cat: 'Couples Rituals',
      price: 460,
      desc: 'Half-day private Soak House access, 75-minute hot stone massages, and artisan lunch.'
    },
    {
      title: 'Global Botanical Hammam',
      cat: 'Global Body Rituals',
      price: 230,
      desc: 'Traditional black soap cleanse, kessa exfoliation, and warm shea & marula oil cocoon.'
    }
  ];

  const GALLERY_ITEMS = [
    { src: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1100&q=85', title: 'Soak House Vitality Pool', cat: 'Soak House' },
    { src: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1100&q=85', title: 'Candlelit Facial Sanctuary', cat: 'Suites' },
    { src: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1100&q=85', title: 'Private Treatment Suite', cat: 'Suites' },
    { src: 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1100&q=85', title: 'Ember Touch Basalt Stones', cat: 'Botanicals' },
    { src: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1100&q=85', title: 'Marula & Cedar Oil Bar', cat: 'Botanicals' },
    { src: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=1100&q=85', title: 'Herbal Compress & Steam', cat: 'Soak House' },
    { src: 'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1100&q=85', title: 'Sanctuary Lodge Rooms', cat: 'Lodge' },
    { src: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1100&q=85', title: 'Horizon Terrace Suites', cat: 'Lodge' },
    { src: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=1100&q=85', title: 'Small-Batch Apothecary', cat: 'Botanicals' }
  ];

  const SHOP_ITEMS = [
    {
      id: 'ls-marula-oil',
      name: 'Pure Cold-Pressed Marula Elixir',
      cat: 'Oils & Serums',
      price: 74,
      badge: 'Signature',
      desc: 'Antioxidant-rich facial and body oil harvested for deep cellular nourishment.',
      image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'ls-cedar-soak',
      name: 'Cedarwood & Eucalyptus Soak',
      cat: 'Bath Soaks',
      price: 46,
      badge: 'Soak House',
      desc: 'Mineral bath crystals recreating our Vitality Pool experience at home.',
      image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'ls-clay-polish',
      name: 'Red Clay & Bamboo Body Polish',
      cat: 'Body Care',
      price: 58,
      badge: 'Exfoliant',
      desc: 'Fine bamboo stem powder and mineral clay to gently resurface skin.',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'ls-gift-retreat',
      name: 'Lorics Sanctuary Gift Box',
      cat: 'Gift Sets',
      price: 165,
      badge: 'Luxury Set',
      desc: 'Includes Marula Elixir, Cedarwood Soak, Soy Candle, and Organic Linen Robe Mist.',
      image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'ls-neroli-serum',
      name: 'Wild Neroli & Rosehip Serum',
      cat: 'Oils & Serums',
      price: 82,
      badge: 'Radiance',
      desc: 'Concentrated botanical facial serum to restore glow and elasticity overnight.',
      image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'ls-magnesium-flakes',
      name: 'Pure Magnesium Recovery Flakes',
      cat: 'Bath Soaks',
      price: 52,
      badge: 'Recovery',
      desc: 'Deep-muscle relaxation flakes harvested for post-workout or travel recovery.',
      image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'ls-shea-balm',
      name: 'Whipped Marula & Shea Body Balm',
      cat: 'Body Care',
      price: 62,
      badge: 'Hydrating',
      desc: 'Velvety botanical butter infused with sandalwood and wildflower honey.',
      image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'ls-soak-pass-gift',
      name: 'Soak House & Tea Gift Voucher',
      cat: 'Gift Sets',
      price: 195,
      badge: 'Gift Card',
      desc: 'Digital or embossed linen voucher for a 60-min thermal circuit & herbal tea.',
      image: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?auto=format&fit=crop&w=700&q=80'
    }
  ];

  const FAQS = [
    {
      q: 'Can I visit the spa for a treatment or soak session while pregnant?',
      a: 'Yes, we offer tailored prenatal massages after the first trimester. However, we advise against using our hot Vitality Pool, Cold Plunge, and Dry Cedarwood Sauna during pregnancy.'
    },
    {
      q: 'Soak House capacity',
      a: 'To preserve tranquility, our Soak House welcomes a maximum of 12 guests per hour. Advance reservations are strongly recommended.'
    },
    {
      q: 'Spa etiquette',
      a: 'Please arrive 20 minutes prior to your ritual to enjoy herbal tea and settle in. Phones and cameras are kept silent inside treatment and soak areas.'
    },
    {
      q: 'Cancellation policy',
      a: 'Changes or cancellations made at least 24 hours before your scheduled appointment incur no fee. Late cancellations within 24 hours are subject to a 50% charge.'
    },
    {
      q: 'Age limitations',
      a: 'Guests must be 18 years or older to access the Soak House thermal pools and book spa treatments.'
    },
    {
      q: 'What should I bring for hydrotherapy?',
      a: 'Robes, organic towels, slippers, and botanical shower amenities are provided. Simply bring your preferred swimwear for the Soak House.'
    }
  ];

  /* ------------------------------------------------------------------------
     2. DOM & State
     ------------------------------------------------------------------------ */
  const pageLoader = document.getElementById('pageLoader');
  const loaderFill = document.getElementById('loaderFill');
  const scrollProgress = document.getElementById('scrollProgress');

  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBackdrop = document.getElementById('mobileBackdrop');
  const closeMobileBtn = document.getElementById('closeMobileBtn');

  const treatmentsGrid = document.getElementById('treatmentsGrid');
  const galleryGrid = document.getElementById('galleryGrid');
  const shopGrid = document.getElementById('shopGrid');
  const faqGrid = document.getElementById('faqGrid');
  const headerSearchInput = document.getElementById('headerSearchInput');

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
  const bookTreatment = document.getElementById('bookTreatment');
  const bookDate = document.getElementById('bookDate');

  const lightboxModal = document.getElementById('lightboxModal');
  const lbImg = document.getElementById('lbImg');
  const lbCap = document.getElementById('lbCap');
  const toastContainer = document.getElementById('toastContainer');

  let activeTreatCat = 'Massages';
  let activeGalCat = 'all';
  let activeShopCat = 'all';
  let searchTerm = '';
  let promoPct = 0;
  let visibleGallery = [...GALLERY_ITEMS];
  let lbIndex = 0;

  let cart = [];
  try {
    cart = JSON.parse(localStorage.getItem('lorics_theme5_cart') || '[]');
  } catch {
    cart = [];
  }

  const fmt = (n) => `$${Number(n).toLocaleString('en-CA')}`;

  function showToast(msg) {
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    toastContainer.appendChild(t);
    setTimeout(() => {
      t.style.opacity = '0';
      t.style.transition = 'opacity 0.25s ease';
      setTimeout(() => t.remove(), 260);
    }, 3200);
  }

  function openModal(el) { el.hidden = false; document.body.style.overflow = 'hidden'; }
  function closeModal(el) { el.hidden = true; document.body.style.overflow = ''; }

  /* ------------------------------------------------------------------------
     3. Loader & Scroll Reveal
     ------------------------------------------------------------------------ */
  let p = 0;
  const loaderTimer = setInterval(() => {
    p = Math.min(p + 16, 92);
    if (loaderFill) loaderFill.style.width = `${p}%`;
  }, 85);

  function finishLoader() {
    clearInterval(loaderTimer);
    if (loaderFill) loaderFill.style.width = '100%';
    setTimeout(() => pageLoader.classList.add('hidden'), 240);
  }

  if (document.readyState === 'complete') setTimeout(finishLoader, 360);
  else window.addEventListener('load', () => setTimeout(finishLoader, 360));

  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && max > 0) {
      scrollProgress.style.width = `${Math.min(100, (window.scrollY / max) * 100)}%`;
    }
  }, { passive: true });

  const revealObs = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add('is-visible');
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.1 }
  );
  document.querySelectorAll('.reveal').forEach((el) => revealObs.observe(el));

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
  document.querySelectorAll('.mobile-link').forEach((a) => a.addEventListener('click', () => toggleMobile(false)));

  /* ------------------------------------------------------------------------
     5. Treatments Menu
     ------------------------------------------------------------------------ */
  if (bookTreatment) {
    bookTreatment.innerHTML = TREATMENTS.map(
      (t) => `<option value="${t.title}">${t.title} — From ${fmt(t.price)}</option>`
    ).join('') + `<option value="Soak & Sanctuary Package">Soak &amp; Sanctuary Package — From $340</option>`;
  }
  if (bookDate) bookDate.valueAsDate = new Date();

  function renderTreatments() {
    const q = searchTerm.trim().toLowerCase();
    const list = TREATMENTS.filter((t) => {
      const catOk = activeTreatCat === 'all' || t.cat === activeTreatCat;
      const qOk = !q || t.title.toLowerCase().includes(q) || t.desc.toLowerCase().includes(q);
      return catOk && qOk;
    });

    treatmentsGrid.innerHTML = list.length
      ? list.map(
          (t) => `
        <article class="treatment-item">
          <h3>${t.title}</h3>
          <div class="treatment-price">From ${fmt(t.price)} per person</div>
          <p>${t.desc}</p>
          <button type="button" class="charcoal-btn book-treat-btn" data-treat="${t.title}">BOOK RITUAL</button>
        </article>`
        ).join('')
      : `<p class="body-p">No treatments match your search.</p>`;
  }

  document.querySelectorAll('.serif-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.serif-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeTreatCat = tab.dataset.cat;
      renderTreatments();
    });
  });
  renderTreatments();

  /* ------------------------------------------------------------------------
     6. Photo Gallery & Lightbox
     ------------------------------------------------------------------------ */
  function renderGallery() {
    visibleGallery = GALLERY_ITEMS.filter((g) => activeGalCat === 'all' || g.cat === activeGalCat);
    galleryGrid.innerHTML = visibleGallery
      .map(
        (g, idx) => `
      <button type="button" class="gal-tile" data-gal-idx="${idx}" aria-label="View ${g.title}">
        <img src="${g.src}" alt="${g.title}" loading="lazy" />
        <span class="gal-cap">
          <span>${g.cat}</span>
          <strong>${g.title}</strong>
        </span>
      </button>`
      )
      .join('');
  }

  document.querySelectorAll('[data-gal-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-gal-cat]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeGalCat = btn.dataset.galCat;
      renderGallery();
    });
  });
  renderGallery();

  function showLb(idx) {
    lbIndex = (idx + visibleGallery.length) % visibleGallery.length;
    const item = visibleGallery[lbIndex];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbCap.textContent = `${item.cat} — ${item.title}`;
  }

  galleryGrid.addEventListener('click', (e) => {
    const tile = e.target.closest('[data-gal-idx]');
    if (!tile) return;
    showLb(Number(tile.dataset.galIdx));
    openModal(lightboxModal);
  });

  document.getElementById('lbPrev').addEventListener('click', () => showLb(lbIndex - 1));
  document.getElementById('lbNext').addEventListener('click', () => showLb(lbIndex + 1));

  /* ------------------------------------------------------------------------
     7. Apothecary Shop & Cart
     ------------------------------------------------------------------------ */
  function renderShop() {
    const q = searchTerm.trim().toLowerCase();
    const list = SHOP_ITEMS.filter((s) => {
      const catOk = activeShopCat === 'all' || s.cat === activeShopCat;
      const qOk = !q || s.name.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q);
      return catOk && qOk;
    });

    shopGrid.innerHTML = list.length
      ? list.map(
          (s) => `
        <article class="shop-card">
          <div class="shop-img">
            <img src="${s.image}" alt="${s.name}" loading="lazy" />
            <span class="shop-badge">${s.badge}</span>
          </div>
          <div class="shop-body">
            <span class="shop-cat">${s.cat}</span>
            <h3>${s.name}</h3>
            <p>${s.desc}</p>
            <div class="shop-foot">
              <span class="shop-price">${fmt(s.price)}</span>
              <button type="button" class="charcoal-btn add-bag-btn"
                data-id="${s.id}" data-name="${s.name}" data-price="${s.price}" data-image="${s.image}">
                ADD TO BAG
              </button>
            </div>
          </div>
        </article>`
        ).join('')
      : `<p class="body-p">No apothecary products match your search.</p>`;
  }

  document.querySelectorAll('[data-shop-cat]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-shop-cat]').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeShopCat = btn.dataset.shopCat;
      renderShop();
    });
  });
  renderShop();

  if (headerSearchInput) {
    headerSearchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value;
      renderTreatments();
      renderShop();
    });
  }

  function saveCart() {
    try { localStorage.setItem('lorics_theme5_cart', JSON.stringify(cart)); } catch {}
  }

  function updateCart() {
    cartCount.textContent = cart.reduce((s, i) => s + i.qty, 0);
    if (!cart.length) {
      cartItems.innerHTML = `<p class="body-p">Your apothecary bag is currently empty.</p>`;
      cartSubtotal.textContent = '$0';
      cartTotal.textContent = '$0';
      discountLine.hidden = true;
      return;
    }
    cartItems.innerHTML = cart.map(
      (i) => `
      <div class="cart-item">
        <img src="${i.image}" alt="${i.name}" />
        <div>
          <div class="cart-item-title">${i.name}</div>
          <div class="cart-item-price">${fmt(i.price)}</div>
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
    ).join('');

    const sub = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const disc = promoPct ? Math.round(sub * promoPct) : 0;
    cartSubtotal.textContent = fmt(sub);
    if (disc > 0) {
      discountLine.hidden = false;
      cartDiscount.textContent = `-${fmt(disc)}`;
    } else {
      discountLine.hidden = true;
    }
    cartTotal.textContent = fmt(Math.max(0, sub - disc));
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
    const add = e.target.closest('.add-bag-btn');
    if (add) {
      const id = add.dataset.id;
      const found = cart.find((i) => i.id === id);
      if (found) found.qty += 1;
      else cart.push({ id, name: add.dataset.name, price: Number(add.dataset.price), image: add.dataset.image, qty: 1 });
      saveCart();
      updateCart();
      showToast(`Added "${add.dataset.name}" to your bag.`);
      return;
    }

    const q = e.target.closest('[data-qty]');
    if (q) {
      const item = cart.find((i) => i.id === q.dataset.id);
      if (!item) return;
      if (q.dataset.qty === 'inc') item.qty += 1;
      else {
        item.qty -= 1;
        if (item.qty <= 0) cart = cart.filter((i) => i.id !== item.id);
      }
      saveCart();
      updateCart();
      return;
    }

    const rem = e.target.closest('[data-remove]');
    if (rem) {
      cart = cart.filter((i) => i.id !== rem.dataset.remove);
      saveCart();
      updateCart();
    }
  });

  document.getElementById('applyPromoBtn').addEventListener('click', () => {
    const code = promoInput.value.trim().toUpperCase();
    if (code === 'LORICS30') { promoPct = 0.3; updateCart(); showToast('LORICS30 applied (30% off)!'); }
    else if (code === 'LORICS20') { promoPct = 0.2; updateCart(); showToast('LORICS20 applied (20% off)!'); }
    else showToast('Try LORICS30 or LORICS20.');
  });

  document.getElementById('checkoutBtn').addEventListener('click', () => {
    if (!cart.length) return showToast('Your apothecary bag is empty.');
    cart = [];
    promoPct = 0;
    promoInput.value = '';
    saveCart();
    updateCart();
    toggleCart(false);
    showToast('Thank you! Your Lorics Spa order has been confirmed.');
  });
  updateCart();

  /* ------------------------------------------------------------------------
     8. FAQ Accordion (2-Column Grid)
     ------------------------------------------------------------------------ */
  faqGrid.innerHTML = FAQS.map(
    (f, i) => `
    <div class="faq-item">
      <button type="button" class="faq-trigger" aria-expanded="false" aria-controls="faq-ans-${i}">
        <span>${f.q}</span>
        <span class="faq-plus" aria-hidden="true">+</span>
      </button>
      <div class="faq-answer" id="faq-ans-${i}">
        <p>${f.a}</p>
      </div>
    </div>`
  ).join('');

  faqGrid.addEventListener('click', (e) => {
    const trig = e.target.closest('.faq-trigger');
    if (!trig) return;
    const item = trig.closest('.faq-item');
    const isOpen = item.classList.toggle('open');
    trig.setAttribute('aria-expanded', String(isOpen));
  });

  /* ------------------------------------------------------------------------
     9. Thermal Circuit Steps, Testimonials & Booking Modal Triggers
     ------------------------------------------------------------------------ */
  const CIRCUIT_TEXTS = [
    'Step 01 — Begin in our aromatic eucalyptus steam chamber to soften tension and prepare your skin for mineral absorption.',
    'Step 02 — Step into the dry cedarwood sauna (85°C) to stimulate deep circulation and release muscular fatigue.',
    'Step 03 — Awaken your senses with a crisp 2-minute glacial cold plunge (6°C) for an immediate endorphin reset.',
    'Step 04 — Float weightlessly in our heated Vitality Mineral Pool (38°C) overlooking serene botanical grounds.'
  ];

  const circuitDetailText = document.getElementById('circuitDetailText');
  document.querySelectorAll('.circuit-step').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.circuit-step').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (circuitDetailText) circuitDetailText.textContent = CIRCUIT_TEXTS[Number(btn.dataset.step)] || '';
    });
  });

  const TESTIMONIALS = [
    {
      quote: '“An unforgettable sanctuary. Moving from the cedarwood sauna into the cold plunge and finishing with the Ember Touch stone massage felt completely transformative.”',
      author: 'Elena Vance',
      role: 'Soak & Sanctuary Lodge Guest'
    },
    {
      quote: '“The Marula Radiance Facial and Pure Marula Elixir oil from the apothecary completely revitalized my skin. Calm, unhurried, and deeply restorative.”',
      author: 'Marcus Sterling',
      role: 'Kelowna Day Spa Member'
    },
    {
      quote: '“Our couples retreat at Lorics Lodge was pure magic—private hydrotherapy, warm herbal teas, and the most attentive therapists we have ever experienced.”',
      author: 'Claire & Daniel Chen',
      role: 'Banff Sanctuary Weekend Guests'
    }
  ];

  let testiIdx = 0;
  const testiQuote = document.getElementById('testiQuote');
  const testiAuthor = document.getElementById('testiAuthor');
  const testiRole = document.getElementById('testiRole');

  function showTestimonial(idx) {
    testiIdx = (idx + TESTIMONIALS.length) % TESTIMONIALS.length;
    const t = TESTIMONIALS[testiIdx];
    if (testiQuote) testiQuote.textContent = t.quote;
    if (testiAuthor) testiAuthor.textContent = t.author;
    if (testiRole) testiRole.textContent = t.role;
  }

  const testiPrev = document.getElementById('testiPrev');
  const testiNext = document.getElementById('testiNext');
  if (testiPrev) testiPrev.addEventListener('click', () => showTestimonial(testiIdx - 1));
  if (testiNext) testiNext.addEventListener('click', () => showTestimonial(testiIdx + 1));

  function openBooking(val) {
    if (val && bookTreatment) {
      const exists = Array.from(bookTreatment.options).some((o) => o.value === val);
      if (exists) bookTreatment.value = val;
    }
    toggleMobile(false);
    openModal(bookingModal);
  }

  ['headerBookBtn', 'mobileBookBtn', 'sanctuaryBookBtn', 'manageBookingsBtn', 'floatingConciergeBtn', 'footerContactBtn'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('click', () => openBooking());
  });

  document.addEventListener('click', (e) => {
    const bt = e.target.closest('.book-treat-btn');
    if (bt) openBooking(bt.dataset.treat);
    const bp = e.target.closest('.book-pkg-btn');
    if (bp) openBooking(bp.dataset.pkg);
    const sc = e.target.closest('.stay-card');
    if (sc) openBooking('Soak & Sanctuary Package');
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const tr = bookTreatment.value;
    const loc = document.getElementById('bookLocation').value;
    closeModal(bookingModal);
    bookingForm.reset();
    if (bookDate) bookDate.valueAsDate = new Date();
    showToast(`Reserved ${tr} at ${loc}.`);
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const m = document.getElementById(btn.dataset.closeModal);
      if (m) closeModal(m);
    });
  });

  [bookingModal, lightboxModal].forEach((m) => {
    m.addEventListener('click', (e) => {
      if (e.target === m) closeModal(m);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleMobile(false);
      toggleCart(false);
      [bookingModal, lightboxModal].forEach((m) => { if (!m.hidden) closeModal(m); });
    }
    if (!lightboxModal.hidden) {
      if (e.key === 'ArrowLeft') showLb(lbIndex - 1);
      if (e.key === 'ArrowRight') showLb(lbIndex + 1);
    }
  });
})();
