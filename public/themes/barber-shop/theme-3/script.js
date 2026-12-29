/* ==========================================================================
   Boris Barber Shop — Theme 3 Interactive Script (Vanilla JS)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Set current year
  const yearSpan = document.getElementById('yearSpan');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Toast helper
  const toastEl = document.getElementById('toast');
  let toastTimer;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  // 1. Promo Banner Dismiss
  const promoBanner = document.getElementById('promoBanner');
  const closePromo = document.getElementById('closePromo');
  if (closePromo && promoBanner) {
    closePromo.addEventListener('click', () => {
      promoBanner.classList.add('is-hidden');
    });
  }

  // 2. Sticky Header & Active Nav Link
  const siteHeader = document.getElementById('siteHeader');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  window.addEventListener('scroll', () => {
    if (siteHeader) {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 30);
    }

    let currentId = 'home';
    sections.forEach((sec) => {
      const top = sec.offsetTop - 130;
      if (window.scrollY >= top) {
        currentId = sec.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`);
    });
  });

  // 3. Mobile / Tablet Drawer Navigation
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function setDrawerOpen(open) {
    if (!mobileDrawer || !hamburgerBtn) return;
    mobileDrawer.classList.toggle('is-open', open);
    hamburgerBtn.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    hamburgerBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  hamburgerBtn?.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.contains('is-open');
    setDrawerOpen(!isOpen);
  });

  closeDrawerBtn?.addEventListener('click', () => setDrawerOpen(false));
  drawerBackdrop?.addEventListener('click', () => setDrawerOpen(false));
  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  // 4. Animated Barber Craft Mode Switcher
  const craftStage = document.getElementById('craftStage');
  const craftCaption = document.getElementById('craftCaption');
  const modeTabs = document.querySelectorAll('.mode-tab');

  const craftCaptions = {
    scissors: '<strong>Now Showing:</strong> Precision Scissor-Over-Comb Cut &amp; Texture Detailing',
    clipper: '<strong>Now Showing:</strong> Zero-Gap Foil Skin Fade &amp; Taper Blending',
    shave: '<strong>Now Showing:</strong> Steamed Eucalyptus Hot Towel &amp; Straight-Razor Shave'
  };

  modeTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const mode = tab.dataset.mode;
      modeTabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      if (craftStage) craftStage.dataset.mode = mode;
      if (craftCaption && craftCaptions[mode]) {
        craftCaption.innerHTML = craftCaptions[mode];
      }
    });
  });

  // 5. Services Category Filter
  const serviceTabs = document.querySelectorAll('.service-tab');
  const serviceCards = document.querySelectorAll('.service-card');

  serviceTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const cat = tab.dataset.serviceCat;
      serviceTabs.forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');

      serviceCards.forEach((card) => {
        const match = cat === 'all' || card.dataset.cat === cat;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // 6. Grooming Shop Category Filter
  const shopFilterBtns = document.querySelectorAll('.shop-filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  shopFilterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.dataset.shopCat;
      shopFilterBtns.forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');

      productCards.forEach((card) => {
        const match = cat === 'all' || card.dataset.cat === cat;
        card.classList.toggle('is-hidden', !match);
      });
    });
  });

  // 7. Shopping Cart Drawer
  const cartDrawer = document.getElementById('cartDrawer');
  const openCartBtn = document.getElementById('openCartBtn');
  const mobileCartBtn = document.getElementById('mobileCartBtn');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartItemsEl = document.getElementById('cartItems');
  const cartCountEl = document.getElementById('cartCount');
  const mobileCartCountEl = document.getElementById('mobileCartCount');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const checkoutBtn = document.getElementById('checkoutBtn');

  let cart = [];

  function setCartOpen(open) {
    if (!cartDrawer) return;
    cartDrawer.classList.toggle('is-open', open);
    cartDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  function renderCart() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cartCountEl) cartCountEl.textContent = totalQty;
    if (mobileCartCountEl) mobileCartCountEl.textContent = totalQty;
    if (cartSubtotalEl) cartSubtotalEl.textContent = `$${subtotal.toFixed(2)}`;

    if (!cartItemsEl) return;
    if (cart.length === 0) {
      cartItemsEl.innerHTML = '<p style="color: var(--text-muted); text-align: center; margin-top: 2rem;">Your bag is currently empty.</p>';
      return;
    }

    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div class="cart-item-info">
          <h4>${item.name}</h4>
          <span>$${(item.price * item.qty).toFixed(2)}</span>
        </div>
        <div class="cart-qty">
          <button class="qty-btn" type="button" data-action="dec" data-id="${item.id}" aria-label="Decrease quantity">-</button>
          <span>${item.qty}</span>
          <button class="qty-btn" type="button" data-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
        </div>
      </div>`
      )
      .join('');
  }

  document.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const name = btn.dataset.name;
      const price = parseFloat(btn.dataset.price);
      const img = btn.dataset.img;

      const existing = cart.find((item) => item.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id, name, price, img, qty: 1 });
      }
      renderCart();
      showToast(`Added "${name}" to your bag`);
    });
  });

  cartItemsEl?.addEventListener('click', (e) => {
    const btn = e.target.closest('.qty-btn');
    if (!btn) return;
    const { action, id } = btn.dataset;
    const item = cart.find((i) => i.id === id);
    if (!item) return;

    if (action === 'inc') {
      item.qty += 1;
    } else if (action === 'dec') {
      item.qty -= 1;
      if (item.qty <= 0) {
        cart = cart.filter((i) => i.id !== id);
      }
    }
    renderCart();
  });

  openCartBtn?.addEventListener('click', () => setCartOpen(true));
  mobileCartBtn?.addEventListener('click', () => {
    setDrawerOpen(false);
    setCartOpen(true);
  });
  closeCartBtn?.addEventListener('click', () => setCartOpen(false));
  cartBackdrop?.addEventListener('click', () => setCartOpen(false));

  checkoutBtn?.addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Add grooming items to your bag first!');
      return;
    }
    cart = [];
    renderCart();
    setCartOpen(false);
    showToast('Order placed! Your Boris goods are being packed.');
  });

  // 8. Location Switcher (Split Section & Navbar)
  const locPills = document.querySelectorAll('.loc-pill');
  const locationDetails = document.getElementById('locationDetails');
  const floatingAddressCard = document.getElementById('floatingAddressCard');
  const navLocationLabel = document.getElementById('navLocationLabel');
  const navLocationBtn = document.getElementById('navLocationBtn');
  const bookLocationSelect = document.getElementById('bookLocation');

  const locationsData = {
    downtown: {
      short: 'Downtown • 5th Ave',
      selectVal: 'Downtown 5th Ave',
      title: 'Boris Barber Shop — Downtown Flagship',
      address: '412 5th Avenue, Suite 100',
      hours: 'Mon–Fri: 9:00 AM – 8:00 PM • Sat–Sun: 9:00 AM – 6:00 PM',
      phone: '(555) 234-8910',
      cardTitle: 'Boris Barber Shop Downtown',
      cardStatus: 'Open Today • 9 AM – 8 PM'
    },
    midtown: {
      short: 'Midtown • Lounge',
      selectVal: 'Midtown Lounge',
      title: 'Boris Barber Shop — Midtown Lounge',
      address: '890 Oakwood Blvd, Ground Floor',
      hours: 'Mon–Sat: 10:00 AM – 8:00 PM • Sun: 10:00 AM – 5:00 PM',
      phone: '(555) 234-9940',
      cardTitle: 'Boris Barber Shop Midtown',
      cardStatus: 'Open Today • 10 AM – 8 PM'
    },
    westside: {
      short: 'Westside • Studio',
      selectVal: 'Westside Studio',
      title: 'Boris Barber Shop — Westside Studio',
      address: '2150 Harbor District Way',
      hours: 'Tue–Fri: 9:00 AM – 7:00 PM • Sat–Sun: 9:00 AM – 6:00 PM',
      phone: '(555) 234-7712',
      cardTitle: 'Boris Barber Shop Westside',
      cardStatus: 'Open Today • 9 AM – 7 PM'
    }
  };

  locPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const key = pill.dataset.loc;
      const info = locationsData[key];
      if (!info) return;

      locPills.forEach((p) => p.classList.remove('is-active'));
      pill.classList.add('is-active');

      if (locationDetails) {
        locationDetails.innerHTML = `
          <strong>${info.title}</strong><br />
          ${info.address}<br />
          ${info.hours}<br />
          Phone: ${info.phone}
        `;
      }
      if (floatingAddressCard) {
        floatingAddressCard.innerHTML = `
          <strong>${info.cardTitle}</strong>
          <p>${info.address}</p>
          <span>${info.cardStatus}</span>
        `;
      }
      if (navLocationLabel) navLocationLabel.textContent = info.short;
      if (bookLocationSelect) bookLocationSelect.value = info.selectVal;
    });
  });

  navLocationBtn?.addEventListener('click', () => {
    document.getElementById('locations')?.scrollIntoView({ behavior: 'smooth' });
  });

  // 9. Inline Booking Modal (No Page Redirect)
  const bookingModal = document.getElementById('bookingModal');
  const closeBookingModal = document.getElementById('closeBookingModal');
  const bookingFormWrap = document.getElementById('bookingFormWrap');
  const bookingConfirmation = document.getElementById('bookingConfirmation');
  const bookingForm = document.getElementById('bookingForm');
  const bookingSummaryText = document.getElementById('bookingSummaryText');
  const bookAnotherBtn = document.getElementById('bookAnotherBtn');
  const bookServiceSelect = document.getElementById('bookService');
  const bookDateInput = document.getElementById('bookDate');
  const timeSlotBtns = document.querySelectorAll('.time-slot-btn');

  let selectedTime = '10:30 AM';

  if (bookDateInput) {
    const today = new Date().toISOString().split('T')[0];
    bookDateInput.value = today;
    bookDateInput.min = today;
  }

  function openBookingModal(preselectedService) {
    setDrawerOpen(false);
    if (preselectedService && bookServiceSelect) {
      const optionExists = Array.from(bookServiceSelect.options).some(
        (opt) => opt.value === preselectedService
      );
      if (optionExists) bookServiceSelect.value = preselectedService;
    }
    bookingFormWrap?.classList.remove('is-hidden');
    bookingConfirmation?.classList.add('is-hidden');
    bookingModal?.classList.add('is-open');
    bookingModal?.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeBooking() {
    bookingModal?.classList.remove('is-open');
    bookingModal?.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.open-booking-btn, .book-service-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openBookingModal(btn.dataset.service || '');
    });
  });

  closeBookingModal?.addEventListener('click', closeBooking);
  bookingModal?.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeBooking();
  });

  timeSlotBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      timeSlotBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      selectedTime = btn.dataset.time;
    });
  });

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const loc = bookLocationSelect?.value;
    const svc = bookServiceSelect?.value;
    const barber = document.getElementById('bookBarber')?.value;
    const date = bookDateInput?.value;
    const name = document.getElementById('bookName')?.value;

    if (bookingSummaryText) {
      bookingSummaryText.innerHTML = `Thanks, <strong>${name}</strong>! Your chair for <strong>${svc}</strong> with <strong>${barber}</strong> at <strong>${loc}</strong> is confirmed for <strong>${date}</strong> at <strong>${selectedTime}</strong>. Your complimentary drink will be waiting.`;
    }
    bookingFormWrap?.classList.add('is-hidden');
    bookingConfirmation?.classList.remove('is-hidden');
    showToast('Appointment confirmed!');
  });

  bookAnotherBtn?.addEventListener('click', closeBooking);

  // Close overlays on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setDrawerOpen(false);
      setCartOpen(false);
      closeBooking();
    }
  });

  // 10. Newsletter Form
  const newsletterForm = document.getElementById('newsletterForm');
  newsletterForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    newsletterForm.reset();
    showToast('Welcome to The Boris Dispatch! Use code BORIS10.');
  });

  // 11. Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
});
