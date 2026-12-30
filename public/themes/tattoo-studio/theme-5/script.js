/* =========================================================
   GONDIS TATTOOS — THEME 5 (CANADA)
   Interactive Animations, Gallery, Shop Cart & Booking
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  /* ---------------------------------------------------------
     1. SCROLL PROGRESS & STICKY HEADER & ACTIVE NAV SPY
     --------------------------------------------------------- */
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const sections = document.querySelectorAll('section[id]');

  const onScroll = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress && docHeight > 0) {
      scrollProgress.style.width = `${(scrollY / docHeight) * 100}%`;
    }
    if (header) {
      header.classList.toggle('scrolled', scrollY > 40);
    }

    // Active section highlight
    let currentId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (scrollY >= top) currentId = sec.id;
    });
    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentId}`);
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------------------------------------------------
     2. MOBILE DRAWER & ACCORDIONS
     --------------------------------------------------------- */
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBackdrop = document.getElementById('mobileBackdrop');
  const mobileClose = document.getElementById('mobileClose');

  const setDrawerOpen = (open) => {
    mobileDrawer.classList.toggle('open', open);
    mobileBackdrop.classList.toggle('open', open);
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  mobileToggle?.addEventListener('click', () => setDrawerOpen(true));
  mobileClose?.addEventListener('click', () => setDrawerOpen(false));
  mobileBackdrop?.addEventListener('click', () => setDrawerOpen(false));

  document.querySelectorAll('.mobile-link').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  document.querySelectorAll('.mobile-acc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panel = btn.nextElementSibling;
      panel.classList.toggle('open');
    });
  });

  /* ---------------------------------------------------------
     3. SCROLL REVEAL ANIMATIONS & NUMBER COUNTERS
     --------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right, .reveal-scale');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = entry.target.dataset.delay || 0;
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, Number(delay));
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.14 }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  const counters = document.querySelectorAll('.counter');
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target);
        const duration = 1400;
        const start = performance.now();
        const step = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target).toLocaleString('en-CA');
          if (progress < 1) requestAnimationFrame(step);
          else el.textContent = target.toLocaleString('en-CA');
        };
        requestAnimationFrame(step);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );
  counters.forEach((c) => counterObserver.observe(c));

  /* ---------------------------------------------------------
     4. INTERACTIVE SERVICES SWITCHER
     --------------------------------------------------------- */
  const serviceData = {
    tattoos: {
      eyebrow: 'CUSTOM INK',
      title: 'Bespoke Tattoos & Custom Sleeves',
      desc: 'From hyper-realistic black & grey portraits, traditional Japanese Irezumi, and delicate fine-line botanicals to bold Neo-Traditional sleeves — every design is custom-drawn for your anatomy using vegan-friendly, Health Canada compliant inks.',
      highlights: [
        'Hospital-grade autoclave sterilization',
        'Single-use disposable needle cartridges',
        'Complimentary touch-up within 6 months'
      ]
    },
    piercings: {
      eyebrow: 'LUXURY BODY PIERCING',
      title: 'Precision Ear Curation & Body Piercings',
      desc: 'Performed exclusively with single-use hollow needles (never piercing guns) and internally threaded or threadless ASTM F-136 implant-grade titanium and 14k solid gold jewelry across our Canadian studios.',
      highlights: [
        'ASTM F-136 Titanium & 14k Solid Gold',
        'Custom ear styling & anatomy mapping',
        'Free downsize check-up after 6–8 weeks'
      ]
    },
    paramedical: {
      eyebrow: 'RESTORATIVE ARTISTRY',
      title: 'Paramedical Camouflage & Areola Restoration',
      desc: 'Compassionate, confidential paramedical micropigmentation including 3D areola restoration post-mastectomy, scar camouflage, and vitiligo blending performed in private clinical suites.',
      highlights: [
        'Private consultation & color matching',
        'Medical-grade hypoallergenic pigments',
        'Trauma-informed certified specialists'
      ]
    },
    aesthetics: {
      eyebrow: 'SEMI-PERMANENT MAKEUP',
      title: 'Microblading, Nano Brows & Lip Blush',
      desc: 'Natural, hair-stroke nano brows, soft ombré powder brows, and custom-tinted lip blush designed to enhance your natural symmetry and save time every morning.',
      highlights: [
        'Custom brow mapping for your bone structure',
        'Topical numbing for maximum comfort',
        'Includes 6-week perfecting session'
      ]
    },
    removal: {
      eyebrow: 'PICO-LASER FADING',
      title: 'Safe Laser Tattoo Removal & Cover-Up Prep',
      desc: 'Whether you want complete ink clearance or partial fading to prepare for a seamless cover-up masterpiece, our medical-grade dual-wavelength laser targets all pigment colors safely.',
      highlights: [
        'Safe for all Fitzpatrick skin tones',
        'Cryo-cooling air for minimal discomfort',
        'Custom cover-up planning with our artists'
      ]
    }
  };

  const serviceCards = document.querySelectorAll('.service-icon-card');
  const sdEyebrow = document.getElementById('sdEyebrow');
  const sdTitle = document.getElementById('sdTitle');
  const sdDesc = document.getElementById('sdDesc');
  const sdHighlights = document.getElementById('sdHighlights');

  const activateService = (key) => {
    const info = serviceData[key];
    if (!info) return;
    serviceCards.forEach((c) => c.classList.toggle('active', c.dataset.service === key));
    sdEyebrow.textContent = info.eyebrow;
    sdTitle.textContent = info.title;
    sdDesc.textContent = info.desc;
    sdHighlights.innerHTML = info.highlights
      .map((item) => `<li><i class="fa-solid fa-check"></i> ${item}</li>`)
      .join('');
  };

  serviceCards.forEach((card) => {
    card.addEventListener('click', () => activateService(card.dataset.service));
  });

  document.querySelectorAll('[data-service-jump]').forEach((link) => {
    link.addEventListener('click', () => activateService(link.dataset.serviceJump));
  });

  /* ---------------------------------------------------------
     5. GALLERY FILTERING, CAROUSEL ARROWS & LIGHTBOX
     --------------------------------------------------------- */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryCards = Array.from(document.querySelectorAll('.gallery-card'));
  const lightboxModal = document.getElementById('lightboxModal');
  const lbImg = document.getElementById('lbImg');
  const lbTag = document.getElementById('lbTag');
  const lbTitle = document.getElementById('lbTitle');
  let activeGalleryIndex = 0;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      galleryCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  const getVisibleCards = () => galleryCards.filter((c) => !c.classList.contains('hidden'));

  const openLightbox = (card) => {
    const visible = getVisibleCards();
    activeGalleryIndex = visible.indexOf(card);
    const img = card.querySelector('img');
    const tag = card.querySelector('.g-tag')?.textContent || '';
    const title = card.querySelector('h4')?.textContent || '';
    lbImg.src = img.src;
    lbImg.alt = img.alt;
    lbTag.textContent = tag;
    lbTitle.textContent = title;
    lightboxModal.classList.add('open');
    lightboxModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const stepLightbox = (dir) => {
    const visible = getVisibleCards();
    if (!visible.length) return;
    activeGalleryIndex = (activeGalleryIndex + dir + visible.length) % visible.length;
    openLightbox(visible[activeGalleryIndex]);
  };

  galleryCards.forEach((card) => {
    card.addEventListener('click', () => openLightbox(card));
  });

  document.getElementById('galleryPrev')?.addEventListener('click', () => {
    const visible = getVisibleCards();
    if (visible.length) openLightbox(visible[visible.length - 1]);
  });
  document.getElementById('galleryNext')?.addEventListener('click', () => {
    const visible = getVisibleCards();
    if (visible.length) openLightbox(visible[0]);
  });
  document.getElementById('lbPrev')?.addEventListener('click', () => stepLightbox(-1));
  document.getElementById('lbNext')?.addEventListener('click', () => stepLightbox(1));

  const closeLightbox = () => {
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.getElementById('lightboxClose')?.addEventListener('click', closeLightbox);
  lightboxModal?.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  /* ---------------------------------------------------------
     6. STUDIO SHOP FILTERING & PERSISTENT CART DRAWER
     --------------------------------------------------------- */
  const shopTabs = document.querySelectorAll('.shop-tab');
  const productCards = document.querySelectorAll('.product-card');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartItemsEl = document.getElementById('cartItems');
  const cartCountEl = document.getElementById('cartCount');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const checkoutStatus = document.getElementById('checkoutStatus');

  let cart = JSON.parse(localStorage.getItem('gondis_cart_v1') || '[]');

  shopTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      shopTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.shopCat;
      productCards.forEach((card) => {
        card.classList.toggle('hidden', cat !== 'all' && card.dataset.cat !== cat);
      });
    });
  });

  const setCartOpen = (open) => {
    cartDrawer.classList.toggle('open', open);
    cartBackdrop.classList.toggle('open', open);
    cartDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };

  const renderCart = () => {
    localStorage.setItem('gondis_cart_v1', JSON.stringify(cart));
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    cartCountEl.textContent = totalQty;
    cartSubtotalEl.textContent = `$${subtotal.toFixed(2)} CAD`;

    if (!cart.length) {
      cartItemsEl.innerHTML = '<p class="cart-empty">Your studio bag is empty. Add aftercare, titanium jewelry, or apparel.</p>';
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item-row" data-id="${item.id}">
        <img src="${item.img}" alt="${item.name}" />
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span>$${item.price} CAD</span>
        </div>
        <div class="cart-qty-ctrl">
          <button type="button" class="qty-dec" aria-label="Decrease quantity">-</button>
          <strong>${item.qty}</strong>
          <button type="button" class="qty-inc" aria-label="Increase quantity">+</button>
        </div>
      </div>`
      )
      .join('');

    cartItemsEl.querySelectorAll('.qty-dec').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.closest('.cart-item-row').dataset.id;
        const found = cart.find((i) => i.id === id);
        if (!found) return;
        found.qty -= 1;
        if (found.qty <= 0) cart = cart.filter((i) => i.id !== id);
        renderCart();
      });
    });

    cartItemsEl.querySelectorAll('.qty-inc').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.closest('.cart-item-row').dataset.id;
        const found = cart.find((i) => i.id === id);
        if (found) found.qty += 1;
        renderCart();
      });
    });
  };

  document.querySelectorAll('.btn-add-cart').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      const id = card.dataset.id;
      const name = card.dataset.name;
      const price = Number(card.dataset.price);
      const img = card.dataset.img;
      const existing = cart.find((i) => i.id === id);
      if (existing) existing.qty += 1;
      else cart.push({ id, name, price, img, qty: 1 });
      checkoutStatus.textContent = '';
      renderCart();
      setCartOpen(true);
    });
  });

  document.getElementById('openCartBtn')?.addEventListener('click', () => setCartOpen(true));
  document.getElementById('closeCartBtn')?.addEventListener('click', () => setCartOpen(false));
  cartBackdrop?.addEventListener('click', () => setCartOpen(false));

  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (!cart.length) {
      checkoutStatus.style.color = '#ef5350';
      checkoutStatus.textContent = 'Add at least one item before checking out.';
      return;
    }
    const orderNum = Math.floor(100000 + Math.random() * 900000);
    cart = [];
    renderCart();
    checkoutStatus.style.color = '#16a34a';
    checkoutStatus.textContent = `Order #GT-${orderNum} confirmed! Dispatching from our Toronto hub.`;
  });

  renderCart();

  /* ---------------------------------------------------------
     7. FAQ SMOOTH ACCORDION
     --------------------------------------------------------- */
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const answer = item.querySelector('.faq-answer');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item.open').forEach((openItem) => {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
        openItem.querySelector('.faq-answer').style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });

  /* ---------------------------------------------------------
     8. STORY, SHOWREEL & ACADEMY MODALS
     --------------------------------------------------------- */
  const infoModal = document.getElementById('infoModal');
  const infoEyebrow = document.getElementById('infoEyebrow');
  const infoTitle = document.getElementById('infoTitle');
  const infoBody = document.getElementById('infoBody');

  const openInfoModal = (eyebrow, title, html) => {
    infoEyebrow.textContent = eyebrow;
    infoTitle.textContent = title;
    infoBody.innerHTML = html;
    infoModal.classList.add('open');
    infoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  document.getElementById('openStoryModal')?.addEventListener('click', () => {
    openInfoModal(
      'OUR 20-YEAR LEGACY',
      'Two Decades of Ink Across Canada',
      `<p style="color:#555;margin-bottom:14px;">Founded in 2006, Gondis Tattoos grew from an intimate custom studio into Canada's premier multi-city tattoo &amp; piercing collective with flagship spaces in <strong>Toronto, Vancouver, Montreal, and Calgary</strong>.</p>
       <p style="color:#555;margin-bottom:18px;">Every studio operates under strict Health Canada infection-control protocols, hospital-grade Class-B autoclaves, and single-use sterile setups — pairing clinical safety with world-class artistry.</p>
       <a href="#contact" class="btn-coral" onclick="document.getElementById('infoModalClose').click()">Book Your Consultation</a>`
    );
  });

  document.getElementById('openShowreelBtn')?.addEventListener('click', () => {
    openInfoModal(
      'STUDIO SHOWREEL',
      'Inside Gondis Tattoos Canada',
      `<div style="background:#111;border-radius:8px;padding:32px 20px;text-align:center;color:#fff;margin-bottom:16px;">
         <i class="fa-solid fa-film" style="font-size:2.6rem;color:#ef5350;margin-bottom:12px;"></i>
         <p style="font-size:0.95rem;color:#ccc;">20 Years of Custom Ink, Precision Body Piercing &amp; Academy Craft across Toronto, Vancouver, Montreal &amp; Calgary.</p>
       </div>
       <a href="#gallery" class="btn-coral" onclick="document.getElementById('infoModalClose').click()">Browse 12+ Healed Works</a>`
    );
  });

  document.getElementById('openAcademyModal')?.addEventListener('click', () => {
    openInfoModal(
      'GONDIS ACADEMY CANADA',
      'Apply for the 2026 Tattoo & Piercing Cohort',
      `<p style="color:#555;margin-bottom:16px;">Intensive 12-week mentorship covering bloodborne pathogens, needle theory, machine calibration, shading, and live-model supervision in Toronto &amp; Vancouver.</p>
       <form id="academyQuickForm" style="display:flex;flex-direction:column;gap:10px;">
         <input type="text" required placeholder="Full Name" style="padding:11px;border:1px solid #ddd;border-radius:4px;" />
         <input type="email" required placeholder="Email Address" style="padding:11px;border:1px solid #ddd;border-radius:4px;" />
         <select required style="padding:11px;border:1px solid #ddd;border-radius:4px;">
           <option value="">Preferred Canadian Campus</option>
           <option>Toronto — Queen St W</option>
           <option>Vancouver — Gastown</option>
           <option>Montreal — Plateau</option>
           <option>Calgary — 17th Ave SW</option>
         </select>
         <button type="submit" class="btn-coral">Submit Academy Application</button>
       </form>`
    );
    document.getElementById('academyQuickForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      infoBody.innerHTML = '<p style="color:#16a34a;font-weight:600;">Application received! Our Academy Director will reach out within 48 hours.</p>';
    });
  });

  const closeInfoModal = () => {
    infoModal.classList.remove('open');
    infoModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  document.getElementById('infoModalClose')?.addEventListener('click', closeInfoModal);
  infoModal?.addEventListener('click', (e) => {
    if (e.target === infoModal) closeInfoModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeInfoModal();
      setCartOpen(false);
      setDrawerOpen(false);
    } else if (lightboxModal.classList.contains('open')) {
      if (e.key === 'ArrowLeft') stepLightbox(-1);
      if (e.key === 'ArrowRight') stepLightbox(1);
    }
  });

  /* ---------------------------------------------------------
     9. APPOINTMENT FORM & LIVE CHAT WIDGET
     --------------------------------------------------------- */
  const appointmentForm = document.getElementById('appointmentForm');
  const formFeedback = document.getElementById('formFeedback');

  appointmentForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(appointmentForm);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const city = String(data.get('city') || '').trim();
    const service = String(data.get('service') || '').trim();

    if (!name || !email || !city || !service) {
      formFeedback.classList.add('error');
      formFeedback.textContent = 'Please fill in your name, email, Canadian city, and desired service.';
      return;
    }

    formFeedback.classList.remove('error');
    formFeedback.textContent = `Thanks ${name}! Your ${service} request for our ${city} studio has been received. We'll reply shortly.`;
    appointmentForm.reset();
  });

  const chatPopover = document.getElementById('chatPopover');
  const openChatBtn = document.getElementById('openChatBtn');
  const closeChatBtn = document.getElementById('closeChatBtn');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatBody = document.getElementById('chatBody');

  openChatBtn?.addEventListener('click', () => {
    const isOpen = chatPopover.classList.toggle('open');
    chatPopover.setAttribute('aria-hidden', String(!isOpen));
  });
  closeChatBtn?.addEventListener('click', () => {
    chatPopover.classList.remove('open');
    chatPopover.setAttribute('aria-hidden', 'true');
  });

  chatForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = chatInput.value.trim();
    if (!msg) return;
    chatBody.insertAdjacentHTML('beforeend', `<div class="chat-msg user">${msg.replace(/</g, '&lt;')}</div>`);
    chatInput.value = '';
    chatBody.scrollTop = chatBody.scrollHeight;

    setTimeout(() => {
      chatBody.insertAdjacentHTML(
        'beforeend',
        `<div class="chat-msg bot">Thanks for reaching out! Our Toronto, Vancouver, Montreal &amp; Calgary desk is open daily 11 AM–9 PM. Use the Appointment form or call +1 (416) 555-0192.</div>`
      );
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 550);
  });
});
