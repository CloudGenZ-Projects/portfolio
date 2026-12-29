/* ==========================================================================
   Boris Nail Shop — Theme 2 Interactive Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* ------------------------------------------------------------------------
     1. Sticky Header, Active Nav Link & Scroll-to-Top
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const navLinks = document.querySelectorAll('.pill-nav .nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function handleScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (siteHeader) {
      siteHeader.classList.toggle('scrolled', y > 40);
    }
    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('visible', y > 420);
    }

    let currentId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (y >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute('href') || '';
      link.classList.toggle('active', href === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ------------------------------------------------------------------------
     2. Mobile / Tablet Drawer Navigation
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBackdrop = document.getElementById('mobileBackdrop');
  const closeMobileMenuBtn = document.getElementById('closeMobileMenuBtn');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link, .mobile-cta-link');

  function toggleMobileDrawer(open) {
    if (!mobileDrawer || !mobileBackdrop || !mobileMenuBtn) return;
    mobileDrawer.classList.toggle('open', open);
    mobileBackdrop.classList.toggle('open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileBackdrop.setAttribute('aria-hidden', String(!open));
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => toggleMobileDrawer(true));
  }
  if (closeMobileMenuBtn) {
    closeMobileMenuBtn.addEventListener('click', () => toggleMobileDrawer(false));
  }
  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', () => toggleMobileDrawer(false));
  }
  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => toggleMobileDrawer(false));
  });

  /* ------------------------------------------------------------------------
     3. Animated Nail Cutting & Shape Lab
     ------------------------------------------------------------------------ */
  const nailStage = document.getElementById('nailAnimStage');
  const nailPath = document.getElementById('animatedNailPath');
  const craftCaption = document.getElementById('craftCaption');
  const stepBtns = document.querySelectorAll('.craft-step-btn');
  const shapePills = document.querySelectorAll('.shape-pill');
  const replayCutAnimBtn = document.getElementById('replayCutAnimBtn');

  const nailShapePaths = {
    almond: 'M98 156 Q130 172 162 156 L158 90 Q130 44 102 90 Z',
    coffin: 'M98 156 Q130 172 162 156 L146 66 L114 66 Z',
    square: 'M98 156 Q130 172 162 156 L160 68 L100 68 Z',
    stiletto: 'M98 156 Q130 172 162 156 L130 42 Z',
    oval: 'M98 156 Q130 172 162 156 L160 96 Q130 62 100 96 Z'
  };

  stepBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      stepBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const step = btn.dataset.step || 'cut';
      if (nailStage) nailStage.setAttribute('data-step', step);
      if (craftCaption && btn.dataset.caption) {
        craftCaption.innerHTML = btn.dataset.caption;
      }
    });
  });

  shapePills.forEach((pill) => {
    pill.addEventListener('click', () => {
      shapePills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const shape = pill.dataset.shape || 'almond';
      if (nailStage) nailStage.setAttribute('data-shape', shape);
      if (nailPath && nailShapePaths[shape]) {
        nailPath.setAttribute('d', nailShapePaths[shape]);
      }
    });
  });

  if (replayCutAnimBtn && nailStage) {
    replayCutAnimBtn.addEventListener('click', () => {
      stepBtns.forEach((b) => b.classList.remove('active'));
      const cutBtn = document.querySelector('.craft-step-btn[data-step="cut"]');
      if (cutBtn) {
        cutBtn.classList.add('active');
        if (craftCaption && cutBtn.dataset.caption) {
          craftCaption.innerHTML = cutBtn.dataset.caption;
        }
      }
      nailStage.setAttribute('data-step', 'none');
      void nailStage.offsetWidth; // trigger reflow to restart CSS keyframe animation
      nailStage.setAttribute('data-step', 'cut');
    });
  }

  /* ------------------------------------------------------------------------
     4. Boris Nail Shop — Category Filters & Slide-Out Cart Drawer
     ------------------------------------------------------------------------ */
  const filterPills = document.querySelectorAll('.filter-pill');
  const shopCards = document.querySelectorAll('.shop-card');
  const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');

  const openCartBtn = document.getElementById('openCartBtn');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartItemsEl = document.getElementById('cartItems');
  const cartBadge = document.getElementById('cartBadge');
  const cartSubtotal = document.getElementById('cartSubtotal');
  const checkoutWhatsappBtn = document.getElementById('checkoutWhatsappBtn');

  let cart = [];

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      filterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.dataset.filter || 'all';
      shopCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  function toggleCart(open) {
    if (!cartDrawer || !cartBackdrop) return;
    cartDrawer.classList.toggle('open', open);
    cartBackdrop.classList.toggle('open', open);
    cartDrawer.setAttribute('aria-hidden', String(!open));
    cartBackdrop.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  function renderCart() {
    if (!cartItemsEl || !cartBadge || !cartSubtotal) return;

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    cartBadge.textContent = String(totalQty);
    cartSubtotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;

    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<p class="cart-empty">Your bag is empty. Add nail care kits or polishes from our shop.</p>';
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item-row">
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span>₹${item.price.toLocaleString('en-IN')} × ${item.qty}</span>
        </div>
        <div class="cart-qty-ctrl">
          <button type="button" aria-label="Decrease quantity" data-action="dec" data-id="${item.id}">−</button>
          <span>${item.qty}</span>
          <button type="button" aria-label="Increase quantity" data-action="inc" data-id="${item.id}">+</button>
        </div>
      </div>`
      )
      .join('');
  }

  addToCartBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = Number(btn.dataset.price || 0);
      const existing = cart.find((i) => i.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id, name, price, qty: 1 });
      }
      renderCart();
      toggleCart(true);
    });
  });

  if (cartItemsEl) {
    cartItemsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const id = btn.dataset.id;
      const action = btn.dataset.action;
      const idx = cart.findIndex((i) => i.id === id);
      if (idx === -1) return;

      if (action === 'inc') {
        cart[idx].qty += 1;
      } else if (action === 'dec') {
        cart[idx].qty -= 1;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
      }
      renderCart();
    });
  }

  if (openCartBtn) openCartBtn.addEventListener('click', () => toggleCart(true));
  if (closeCartBtn) closeCartBtn.addEventListener('click', () => toggleCart(false));
  if (cartBackdrop) cartBackdrop.addEventListener('click', () => toggleCart(false));

  if (checkoutWhatsappBtn) {
    checkoutWhatsappBtn.addEventListener('click', () => {
      if (cart.length === 0) return;
      const lines = cart.map((i) => `• ${i.name} (x${i.qty}) — ₹${(i.price * i.qty).toLocaleString('en-IN')}`);
      const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
      const msg = `Hi Boris Nail Shop! I'd like to order:\n${lines.join('\n')}\nSubtotal: ₹${subtotal.toLocaleString('en-IN')}`;
      window.open(`https://wa.me/919082421512?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });
  }

  /* ------------------------------------------------------------------------
     5. Book in 30 Seconds Form
     ------------------------------------------------------------------------ */
  const svcPills = document.querySelectorAll('.svc-pill');
  const bookingForm = document.getElementById('bookingForm');
  const bookingFeedback = document.getElementById('bookingFeedback');
  let selectedService = 'Gel Polish';

  svcPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      svcPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      selectedService = pill.dataset.service || pill.textContent.trim();
    });
  });

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const date = document.getElementById('bookDate')?.value || 'Today';
      const slot = document.getElementById('bookSlot')?.value || 'Evening, 5–9';
      const name = document.getElementById('bookName')?.value.trim() || '';
      const firstVisit = document.getElementById('firstVisitCheck')?.checked;

      if (!name) return;

      const discountText = firstVisit ? ' (First visit 10% off applied)' : '';
      const msg = `Hi Boris Nail Shop! I'd like to book ${selectedService} for ${date} (${slot}). Name: ${name}${discountText}.`;

      if (bookingFeedback) {
        bookingFeedback.textContent = `Request prepared for ${name}: ${selectedService} · ${date} (${slot})${discountText}. Opening WhatsApp...`;
      }

      window.open(`https://wa.me/919082421512?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
    });
  }

  /* ------------------------------------------------------------------------
     6. FAQ Accordion
     ------------------------------------------------------------------------ */
  const faqQuestions = document.querySelectorAll('.faq-question');
  faqQuestions.forEach((q) => {
    q.addEventListener('click', () => {
      const expanded = q.getAttribute('aria-expanded') === 'true';
      const answer = q.nextElementSibling;
      q.setAttribute('aria-expanded', String(!expanded));
      if (answer) answer.classList.toggle('open', !expanded);
    });
  });

  /* ------------------------------------------------------------------------
     7. Gallery Lightbox & Escape Key Handler
     ------------------------------------------------------------------------ */
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const instaCards = document.querySelectorAll('.insta-card');

  instaCards.forEach((card) => {
    card.addEventListener('click', () => {
      if (!lightbox || !lightboxImg) return;
      lightboxImg.src = card.dataset.full || '';
      lightboxImg.alt = card.dataset.caption || 'Nail art preview';
      if (lightboxCaption) lightboxCaption.textContent = card.dataset.caption || '';
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleMobileDrawer(false);
      toggleCart(false);
      closeLightbox();
    }
  });
});
