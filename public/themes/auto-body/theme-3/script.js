'use strict';

document.addEventListener('DOMContentLoaded', () => {
  /* =========================================================
     1. SCROLL PROGRESS BAR, HEADER SHADOW & BACK TO TOP
  ========================================================== */
  const scrollProgress = document.getElementById('scrollProgress');
  const siteHeader = document.getElementById('siteHeader');
  const backToTopBtn = document.getElementById('backToTopBtn');

  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) scrollProgress.style.width = `${progress}%`;
    if (siteHeader) siteHeader.classList.toggle('scrolled', scrollTop > 20);
    if (backToTopBtn) backToTopBtn.classList.toggle('visible', scrollTop > 420);
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* =========================================================
     2. MOBILE / TABLET NAVIGATION DRAWER
  ========================================================== */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBackdrop = document.getElementById('mobileBackdrop');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function openMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add('open');
    mobileBackdrop.classList.add('open');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileDrawer() {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove('open');
    mobileBackdrop.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  if (hamburgerBtn) hamburgerBtn.addEventListener('click', openMobileDrawer);
  if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeMobileDrawer);
  if (mobileBackdrop) mobileBackdrop.addEventListener('click', closeMobileDrawer);
  mobileNavLinks.forEach((link) => link.addEventListener('click', closeMobileDrawer));

  /* =========================================================
     3. SCROLL REVEAL & ANIMATED COUNTERS
  ========================================================== */
  const revealEls = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const metricNums = document.querySelectorAll('.metric-num[data-count]');

  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10);
    if (isNaN(target) || el.dataset.animated === 'true') return;
    el.dataset.animated = 'true';

    const duration = 1400;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = current.toLocaleString('en-CA');
      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toLocaleString('en-CA');
      }
    }

    requestAnimationFrame(update);
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    metricNums.forEach((num) => counterObserver.observe(num));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
    metricNums.forEach((num) => animateCounter(num));
  }

  /* =========================================================
     4. INTERACTIVE BEFORE & AFTER COMPARISON SLIDERS
  ========================================================== */
  const baSliders = document.querySelectorAll('[data-ba-slider]');

  baSliders.forEach((slider) => {
    const beforeWrap = slider.querySelector('.ba-before-wrap');
    const divider = slider.querySelector('.ba-divider');
    let isDragging = false;

    function setSliderPosition(percent) {
      const clamped = Math.max(5, Math.min(95, percent));
      beforeWrap.style.width = `${clamped}%`;
      divider.style.left = `${clamped}%`;
      slider.setAttribute('aria-valuenow', Math.round(clamped));
    }

    function updateFromClientX(clientX) {
      const rect = slider.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setSliderPosition(pct);
    }

    slider.addEventListener('mousedown', (e) => {
      isDragging = true;
      updateFromClientX(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      updateFromClientX(e.clientX);
    });

    window.addEventListener('mouseup', () => {
      isDragging = false;
    });

    slider.addEventListener('touchstart', (e) => {
      isDragging = true;
      if (e.touches[0]) updateFromClientX(e.touches[0].clientX);
    }, { passive: true });

    slider.addEventListener('touchmove', (e) => {
      if (!isDragging || !e.touches[0]) return;
      updateFromClientX(e.touches[0].clientX);
    }, { passive: true });

    slider.addEventListener('touchend', () => {
      isDragging = false;
    });

    slider.addEventListener('keydown', (e) => {
      const current = parseInt(slider.getAttribute('aria-valuenow') || '50', 10);
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setSliderPosition(current - 5);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setSliderPosition(current + 5);
      }
    });
  });

  /* =========================================================
     5. 12-STEP PROCESS FILTER TABS
  ========================================================== */
  const stepFilterBtns = document.querySelectorAll('[data-step-filter]');
  const stepCards = document.querySelectorAll('.step-card[data-step-group]');

  stepFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.stepFilter;

      stepFilterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      stepCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.stepGroup === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) card.classList.add('is-visible');
      });
    });
  });

  /* =========================================================
     6. AUTO MECHS SHOP & SLIDE-OUT CART DRAWER
  ========================================================== */
  const shopFilterBtns = document.querySelectorAll('[data-shop-filter]');
  const productCards = document.querySelectorAll('.product-card[data-shop-category]');
  const addCartBtns = document.querySelectorAll('[data-add-cart]');

  const cartDrawer = document.getElementById('cartDrawer');
  const cartOverlay = document.getElementById('cartOverlay');
  const cartTriggerBtn = document.getElementById('cartTriggerBtn');
  const mobileCartBtn = document.getElementById('mobileCartBtn');
  const shopOpenCartBtn = document.getElementById('shopOpenCartBtn');
  const cartCloseBtn = document.getElementById('cartCloseBtn');

  const cartItemsWrap = document.getElementById('cartItemsWrap');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const cartTaxEl = document.getElementById('cartTax');
  const cartTotalEl = document.getElementById('cartTotal');
  const cartCountBadge = document.getElementById('cartCountBadge');
  const mobileCartCountBadge = document.getElementById('mobileCartCountBadge');
  const shopCartInlineCount = document.getElementById('shopCartInlineCount');
  const checkoutBtn = document.getElementById('checkoutBtn');

  let cart = [];
  try {
    const saved = localStorage.getItem('automechs_theme3_cart');
    if (saved) cart = JSON.parse(saved);
  } catch (_) {
    cart = [];
  }

  function saveCart() {
    try {
      localStorage.setItem('automechs_theme3_cart', JSON.stringify(cart));
    } catch (_) {
      // ignore storage errors
    }
  }

  function openCartDrawer() {
    cartDrawer.classList.add('open');
    cartOverlay.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    cartDrawer.classList.remove('open');
    cartOverlay.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    if (cartCountBadge) cartCountBadge.textContent = totalQty;
    if (mobileCartCountBadge) mobileCartCountBadge.textContent = totalQty;
    if (shopCartInlineCount) shopCartInlineCount.textContent = totalQty;

    if (!cartItemsWrap) return;

    if (cart.length === 0) {
      cartItemsWrap.innerHTML = `
        <div class="cart-empty-state">
          <p><strong>Your Auto Mechs cart is empty.</strong></p>
          <p>Add parts, winter kits, or service packages from our Shop section.</p>
        </div>
      `;
    } else {
      cartItemsWrap.innerHTML = cart
        .map(
          (item) => `
          <div class="cart-item-row">
            <div class="cart-item-info">
              <strong>${item.name}</strong>
              <span>$${(item.price * item.qty).toFixed(2)} CAD</span>
            </div>
            <div class="cart-qty-controls">
              <button type="button" class="qty-btn" data-qty-delta="-1" data-item-id="${item.id}" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button type="button" class="qty-btn" data-qty-delta="1" data-item-id="${item.id}" aria-label="Increase quantity">+</button>
              <button type="button" class="remove-item-btn" data-remove-id="${item.id}" aria-label="Remove item">&times;</button>
            </div>
          </div>
        `
        )
        .join('');
    }

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const tax = subtotal * 0.13;
    const total = subtotal + tax;

    if (cartSubtotalEl) cartSubtotalEl.textContent = `$${subtotal.toFixed(2)} CAD`;
    if (cartTaxEl) cartTaxEl.textContent = `$${tax.toFixed(2)} CAD`;
    if (cartTotalEl) cartTotalEl.textContent = `$${total.toFixed(2)} CAD`;
  }

  shopFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.shopFilter;
      shopFilterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      productCards.forEach((card) => {
        const match = cat === 'all' || card.dataset.shopCategory === cat;
        card.classList.toggle('is-hidden', !match);
        if (match) card.classList.add('is-visible');
      });
    });
  });

  addCartBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.addCart;
      const name = btn.dataset.name;
      const price = parseFloat(btn.dataset.price);
      const existing = cart.find((item) => item.id === id);

      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id, name, price, qty: 1 });
      }

      saveCart();
      renderCart();
      showToast(`Added "${name}" to your Auto Mechs cart.`);
    });
  });

  if (cartItemsWrap) {
    cartItemsWrap.addEventListener('click', (e) => {
      const qtyBtn = e.target.closest('[data-qty-delta]');
      const removeBtn = e.target.closest('[data-remove-id]');

      if (qtyBtn) {
        const id = qtyBtn.dataset.itemId;
        const delta = parseInt(qtyBtn.dataset.qtyDelta, 10);
        const item = cart.find((i) => i.id === id);
        if (item) {
          item.qty += delta;
          if (item.qty <= 0) {
            cart = cart.filter((i) => i.id !== id);
          }
          saveCart();
          renderCart();
        }
      }

      if (removeBtn) {
        const id = removeBtn.dataset.removeId;
        cart = cart.filter((i) => i.id !== id);
        saveCart();
        renderCart();
      }
    });
  }

  [cartTriggerBtn, mobileCartBtn, shopOpenCartBtn].forEach((el) => {
    if (el) el.addEventListener('click', openCartDrawer);
  });
  if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCartDrawer);
  if (cartOverlay) cartOverlay.addEventListener('click', closeCartDrawer);

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        showToast('Your cart is empty. Add a part or service package first.');
        return;
      }
      cart = [];
      saveCart();
      renderCart();
      closeCartDrawer();
      showToast('Order reserved! Our Canadian parts desk will confirm pickup/bay time shortly.');
    });
  }

  renderCart();

  /* =========================================================
     7. TESTIMONIALS CAROUSEL (RESPONSIVE 3 / 2 / 1 CARDS)
  ========================================================== */
  const track = document.getElementById('testimonialTrack');
  const prevBtn = document.getElementById('testimonialPrev');
  const nextBtn = document.getElementById('testimonialNext');
  const dotsContainer = document.getElementById('testimonialDots');
  const slides = track ? Array.from(track.children) : [];

  let currentIndex = 0;
  let autoplayTimer = null;

  function getSlidesPerView() {
    if (window.innerWidth <= 700) return 1;
    if (window.innerWidth <= 960) return 2;
    return 3;
  }

  function getMaxIndex() {
    return Math.max(0, slides.length - getSlidesPerView());
  }

  function buildDots() {
    if (!dotsContainer) return;
    const totalPositions = getMaxIndex() + 1;
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalPositions; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = `carousel-dot${i === currentIndex ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Go to testimonial slide ${i + 1}`);
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    }
  }

  function goToSlide(index) {
    const maxIdx = getMaxIndex();
    currentIndex = Math.max(0, Math.min(index, maxIdx));
    if (!track || slides.length === 0) return;

    const cardWidth = slides[0].getBoundingClientRect().width;
    const gap = 20;
    track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;

    const dots = dotsContainer ? dotsContainer.querySelectorAll('.carousel-dot') : [];
    dots.forEach((dot, idx) => dot.classList.toggle('active', idx === currentIndex));
  }

  function nextSlide() {
    const maxIdx = getMaxIndex();
    goToSlide(currentIndex >= maxIdx ? 0 : currentIndex + 1);
  }

  function prevSlide() {
    const maxIdx = getMaxIndex();
    goToSlide(currentIndex <= 0 ? maxIdx : currentIndex - 1);
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(nextSlide, 5500);
  }

  function stopAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoplay(); });
  if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoplay(); });

  window.addEventListener('resize', () => {
    buildDots();
    goToSlide(Math.min(currentIndex, getMaxIndex()));
  });

  if (slides.length > 0) {
    buildDots();
    goToSlide(0);
    startAutoplay();
  }

  /* =========================================================
     8. MODALS (ESTIMATE, CONTACT, WARRANTY) & TOAST
  ========================================================== */
  const modalBackdrop = document.getElementById('modalBackdrop');
  const openModalTriggers = document.querySelectorAll('[data-open-modal]');
  const closeModalTriggers = document.querySelectorAll('[data-close-modal]');
  const estimateCitySelect = document.getElementById('estimateCitySelect');
  let activeModal = null;

  function openModal(modalId, preselectCity) {
    const modal = document.getElementById(modalId);
    if (!modal) return;

    if (activeModal && activeModal !== modal) {
      closeActiveModal();
    }

    closeMobileDrawer();

    if (preselectCity && estimateCitySelect) {
      estimateCitySelect.value = preselectCity;
    }

    activeModal = modal;
    modal.hidden = false;
    modalBackdrop.classList.add('open');
    requestAnimationFrame(() => {
      modal.classList.add('open');
    });
    document.body.style.overflow = 'hidden';
  }

  function closeActiveModal() {
    if (!activeModal) return;
    const modalToClose = activeModal;
    modalToClose.classList.remove('open');
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
    setTimeout(() => {
      modalToClose.hidden = true;
    }, 240);
    activeModal = null;
  }

  openModalTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.openModal;
      const city = btn.dataset.city || '';
      openModal(targetId, city);
    });
  });

  closeModalTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!btn.dataset.openModal) {
        closeActiveModal();
      }
    });
  });

  if (modalBackdrop) modalBackdrop.addEventListener('click', closeActiveModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeActiveModal();
      closeCartDrawer();
      closeMobileDrawer();
    }
  });

  // Form Submissions
  const estimateForm = document.getElementById('estimateForm');
  const contactForm = document.getElementById('contactForm');

  if (estimateForm) {
    estimateForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const city = estimateCitySelect ? estimateCitySelect.value : 'Canada';
      estimateForm.reset();
      closeActiveModal();
      showToast(`Estimate request received! Our ${city} estimator will contact you within 2 hours.`);
    });
  }

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      contactForm.reset();
      closeActiveModal();
      showToast('Message sent! Thank you for contacting Auto Mechs Canada.');
    });
  }

  // Toast Helper
  const toastBanner = document.getElementById('toastBanner');
  let toastTimeout = null;

  function showToast(message) {
    if (!toastBanner) return;
    toastBanner.textContent = message;
    toastBanner.classList.add('show');
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastBanner.classList.remove('show');
    }, 3600);
  }
});
