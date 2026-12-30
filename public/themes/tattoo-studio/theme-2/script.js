/* =========================================================
   TATTOO & PIERCING STUDIO — THEME 2 INTERACTIVITY
   ========================================================= */

document.addEventListener('DOMContentLoaded', () => {
  // -------------------------------------------------------
  // 1. Scroll Progress, FAB & Active Nav Tracking
  // -------------------------------------------------------
  const scrollProgress = document.getElementById('scrollProgress');
  const fabTopBtn = document.getElementById('fabTopBtn');
  const navItems = document.querySelectorAll('.nav-item');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  const updateScrollUI = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${Math.min(100, pct)}%`;

    if (scrollTop > 360) {
      fabTopBtn.classList.add('visible');
    } else {
      fabTopBtn.classList.remove('visible');
    }
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  fabTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Active nav highlight on scroll
  const trackedSections = ['home', 'gallery', 'piercings', 'shop', 'book']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navItems.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === id);
          });
          mobileNavLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        }
      });
    },
    { rootMargin: '-35% 0px -55% 0px' }
  );

  trackedSections.forEach((sec) => navObserver.observe(sec));

  // -------------------------------------------------------
  // 2. Mobile & Tablet Hamburger Drawer
  // -------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  const toggleMobileDrawer = (forceClose = false) => {
    const isOpen = forceClose ? false : !mobileDrawer.classList.contains('open');
    mobileDrawer.classList.toggle('open', isOpen);
    mobileMenuBtn.classList.toggle('open', isOpen);
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  };

  mobileMenuBtn.addEventListener('click', () => toggleMobileDrawer());
  mobileNavLinks.forEach((link) => {
    link.addEventListener('click', () => toggleMobileDrawer(true));
  });

  // -------------------------------------------------------
  // 3. Scroll Reveal Animations
  // -------------------------------------------------------
  const revealEls = document.querySelectorAll('.reveal-up');
  const revealObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealEls.forEach((el, idx) => {
    el.style.transitionDelay = `${(idx % 4) * 60}ms`;
    revealObserver.observe(el);
  });

  // -------------------------------------------------------
  // 4. Toast Helper
  // -------------------------------------------------------
  const toastMsg = document.getElementById('toastMsg');
  let toastTimer;
  const showToast = (text) => {
    toastMsg.textContent = text;
    toastMsg.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastMsg.classList.remove('show'), 2800);
  };

  // -------------------------------------------------------
  // 5. Tattoo Gallery Filters & Expand Toggle
  // -------------------------------------------------------
  const workGrid = document.getElementById('workGrid');
  const workCards = document.querySelectorAll('.work-card');
  const galleryFilterPills = document.querySelectorAll('[data-filter]');
  const toggleGalleryBtn = document.getElementById('toggleGalleryBtn');

  galleryFilterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      galleryFilterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.dataset.filter;

      // Automatically expand grid when filtering a specific style
      if (filter !== 'all') {
        workGrid.classList.add('expanded');
        toggleGalleryBtn.textContent = 'Show Compact View';
      }

      workCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden-by-filter', !match);
      });
    });
  });

  toggleGalleryBtn.addEventListener('click', () => {
    const isExpanded = workGrid.classList.toggle('expanded');
    toggleGalleryBtn.textContent = isExpanded
      ? 'Show Compact View'
      : 'Tattoo Gallery (Show All 12+)';
  });

  // -------------------------------------------------------
  // 6. Lightbox for Tattoos & Piercings
  // -------------------------------------------------------
  const lightboxModal = document.getElementById('lightboxModal');
  const closeLightboxBtn = document.getElementById('closeLightboxBtn');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxTag = document.getElementById('lightboxTag');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxArtist = document.getElementById('lightboxArtist');
  const lightboxMeta = document.getElementById('lightboxMeta');
  const lightboxBookBtn = document.getElementById('lightboxBookBtn');
  const notesField = document.getElementById('notes');

  const openLightbox = ({ imgSrc, tag, title, artist, meta }) => {
    lightboxImg.src = imgSrc;
    lightboxTag.textContent = tag;
    lightboxTitle.textContent = title;
    lightboxArtist.textContent = artist;
    lightboxMeta.textContent = meta;
    lightboxModal.classList.add('open');
    lightboxModal.setAttribute('aria-hidden', 'false');
  };

  const closeLightbox = () => {
    lightboxModal.classList.remove('open');
    lightboxModal.setAttribute('aria-hidden', 'true');
  };

  workCards.forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      openLightbox({
        imgSrc: img.src,
        tag: card.dataset.category.toUpperCase(),
        title: card.dataset.title,
        artist: `Artist: ${card.dataset.artist}`,
        meta: `Estimated Session: ${card.dataset.duration} • Custom sterile setup included`
      });
    });
  });

  document.querySelectorAll('.piercing-card').forEach((card) => {
    card.addEventListener('click', () => {
      const img = card.querySelector('img');
      openLightbox({
        imgSrc: img.src,
        tag: 'PIERCINGS BY MAYA',
        title: card.dataset.piercing,
        artist: `Starting at ${card.dataset.price} (includes ASTM F-136 Titanium)`,
        meta: `Typical Heal Time: ${card.dataset.heal} • Available in all 5 Canadian studios`
      });
    });
  });

  closeLightboxBtn.addEventListener('click', closeLightbox);
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  lightboxBookBtn.addEventListener('click', () => {
    notesField.value = `Interested in: ${lightboxTitle.textContent}`;
    closeLightbox();
  });

  // -------------------------------------------------------
  // 7. Studio Shop Filters & Interactive Cart Drawer
  // -------------------------------------------------------
  const shopFilterPills = document.querySelectorAll('[data-shop-filter]');
  const productCards = document.querySelectorAll('.product-card');

  shopFilterPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      shopFilterPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const filter = pill.dataset.shopFilter;

      productCards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.classList.toggle('hidden-by-filter', !match);
      });
    });
  });

  let cart = [];
  const cartToggleBtn = document.getElementById('cartToggleBtn');
  const cartDrawerBackdrop = document.getElementById('cartDrawerBackdrop');
  const closeCartBtn = document.getElementById('closeCartBtn');
  const cartBadge = document.getElementById('cartBadge');
  const cartDrawerCount = document.getElementById('cartDrawerCount');
  const cartItemsList = document.getElementById('cartItemsList');
  const cartSubtotalEl = document.getElementById('cartSubtotal');
  const cartTaxEl = document.getElementById('cartTax');
  const cartTotalEl = document.getElementById('cartTotal');
  const checkoutBtn = document.getElementById('checkoutBtn');

  const openCart = () => {
    cartDrawerBackdrop.classList.add('open');
    cartDrawerBackdrop.setAttribute('aria-hidden', 'false');
  };

  const closeCart = () => {
    cartDrawerBackdrop.classList.remove('open');
    cartDrawerBackdrop.setAttribute('aria-hidden', 'true');
  };

  const renderCart = () => {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    cartBadge.textContent = totalCount;
    cartDrawerCount.textContent = totalCount;

    if (cart.length === 0) {
      cartItemsList.innerHTML = '<p class="cart-empty">Your studio cart is currently empty.</p>';
      cartSubtotalEl.textContent = '$0.00 CAD';
      cartTaxEl.textContent = '$0.00 CAD';
      cartTotalEl.textContent = '$0.00 CAD';
      checkoutBtn.disabled = true;
      return;
    }

    checkoutBtn.disabled = false;
    cartItemsList.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item-row">
          <div>
            <div class="cart-item-title">${item.name}</div>
            <div class="cart-item-price">$${item.price.toFixed(2)} CAD each</div>
          </div>
          <div class="cart-qty-controls">
            <button class="qty-btn" data-qty-action="dec" data-id="${item.id}" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" data-qty-action="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `
      )
      .join('');

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    const tax = subtotal * 0.13;
    const total = subtotal + tax;

    cartSubtotalEl.textContent = `$${subtotal.toFixed(2)} CAD`;
    cartTaxEl.textContent = `$${tax.toFixed(2)} CAD`;
    cartTotalEl.textContent = `$${total.toFixed(2)} CAD`;
  };

  document.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.product-card');
      const id = card.dataset.id;
      const name = card.dataset.name;
      const price = parseFloat(card.dataset.price);

      const existing = cart.find((i) => i.id === id);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ id, name, price, qty: 1 });
      }
      renderCart();
      showToast(`Added "${name}" to cart`);
    });
  });

  cartItemsList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-qty-action]');
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.qtyAction;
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

  checkoutBtn.addEventListener('click', () => {
    const totalText = cartTotalEl.textContent;
    cart = [];
    renderCart();
    closeCart();
    showToast(`Order confirmed (${totalText})! Pickup or Canada Post tracking sent.`);
  });

  cartToggleBtn.addEventListener('click', openCart);
  closeCartBtn.addEventListener('click', closeCart);
  cartDrawerBackdrop.addEventListener('click', (e) => {
    if (e.target === cartDrawerBackdrop) closeCart();
  });

  // -------------------------------------------------------
  // 8. Global Search Modal
  // -------------------------------------------------------
  const searchToggleBtn = document.getElementById('searchToggleBtn');
  const searchModal = document.getElementById('searchModal');
  const closeSearchBtn = document.getElementById('closeSearchBtn');
  const globalSearchInput = document.getElementById('globalSearchInput');
  const searchResults = document.getElementById('searchResults');

  const searchableItems = [
    { label: 'Sacred Geometry Forearm Band (Tattoo)', href: '#gallery' },
    { label: 'Botanical Mandala Calf Piece (Tattoo)', href: '#gallery' },
    { label: 'Minimalist Botanical Spine (Fine Line)', href: '#gallery' },
    { label: 'Septum Piercing — $75 CAD', href: '#piercings' },
    { label: 'Helix & Conch Piercing — Maya', href: '#piercings' },
    { label: 'Botanical Tattoo Recovery Balm — $28 CAD', href: '#shop' },
    { label: 'Sterile Saline Piercing Mist — $18 CAD', href: '#shop' },
    { label: '14k Gold & Titanium Crescent Stud — $85 CAD', href: '#shop' },
    { label: 'Toronto, ON — Queen St. West Studio', href: '#locations' },
    { label: 'Vancouver, BC — Gastown Studio', href: '#locations' },
    { label: 'Montreal, QC — Plateau-Mont-Royal Studio', href: '#locations' },
    { label: 'Calgary, AB — Kensington Studio', href: '#locations' },
    { label: 'Ottawa, ON — ByWard Market Studio', href: '#locations' }
  ];

  const openSearch = () => {
    searchModal.classList.add('open');
    searchModal.setAttribute('aria-hidden', 'false');
    setTimeout(() => globalSearchInput.focus(), 60);
  };

  const closeSearch = () => {
    searchModal.classList.remove('open');
    searchModal.setAttribute('aria-hidden', 'true');
  };

  searchToggleBtn.addEventListener('click', openSearch);
  closeSearchBtn.addEventListener('click', closeSearch);
  searchModal.addEventListener('click', (e) => {
    if (e.target === searchModal) closeSearch();
  });

  globalSearchInput.addEventListener('input', () => {
    const q = globalSearchInput.value.trim().toLowerCase();
    if (!q) {
      searchResults.innerHTML = '<p class="search-hint">Try searching: <em>Septum, Mandala, Balm, Toronto, Vancouver, Titanium...</em></p>';
      return;
    }
    const matches = searchableItems.filter((item) => item.label.toLowerCase().includes(q));
    if (matches.length === 0) {
      searchResults.innerHTML = '<p class="search-hint">No matching services or items found.</p>';
      return;
    }
    searchResults.innerHTML = matches
      .map(
        (m) => `<a href="${m.href}" class="search-result-item"><span>${m.label}</span><i class="fa-solid fa-arrow-right"></i></a>`
      )
      .join('');

    searchResults.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', closeSearch);
    });
  });

  // -------------------------------------------------------
  // 9. Canadian Studio City Switcher
  // -------------------------------------------------------
  const canadianStudios = {
    toronto: {
      addressHtml: '412 Queen St West, Suite 201,<br />Toronto, ON M5V 2A6,<br />Canada',
      footerHtml: '<strong>412 Queen St West, Suite 201</strong><br /><strong>Toronto, ON M5V 2A6, Canada</strong>',
      mapsUrl: 'https://maps.google.com/?q=412+Queen+St+West+Toronto+ON'
    },
    vancouver: {
      addressHtml: '218 Water Street, Gastown,<br />Vancouver, BC V6B 1B2,<br />Canada',
      footerHtml: '<strong>218 Water Street, Gastown</strong><br /><strong>Vancouver, BC V6B 1B2, Canada</strong>',
      mapsUrl: 'https://maps.google.com/?q=218+Water+Street+Vancouver+BC'
    },
    montreal: {
      addressHtml: '4055 Boulevard Saint-Laurent,<br />Montréal, QC H2W 1Y4,<br />Canada',
      footerHtml: '<strong>4055 Boulevard Saint-Laurent</strong><br /><strong>Montréal, QC H2W 1Y4, Canada</strong>',
      mapsUrl: 'https://maps.google.com/?q=4055+Boulevard+Saint-Laurent+Montreal+QC'
    },
    calgary: {
      addressHtml: '1142 Kensington Road NW,<br />Calgary, AB T2N 3P3,<br />Canada',
      footerHtml: '<strong>1142 Kensington Road NW</strong><br /><strong>Calgary, AB T2N 3P3, Canada</strong>',
      mapsUrl: 'https://maps.google.com/?q=1142+Kensington+Road+NW+Calgary+AB'
    },
    ottawa: {
      addressHtml: '78 Clarence Street, ByWard Market,<br />Ottawa, ON K1N 5P5,<br />Canada',
      footerHtml: '<strong>78 Clarence Street, ByWard Market</strong><br /><strong>Ottawa, ON K1N 5P5, Canada</strong>',
      mapsUrl: 'https://maps.google.com/?q=78+Clarence+Street+Ottawa+ON'
    }
  };

  const cityPills = document.querySelectorAll('.city-pill');
  const mapStudioAddress = document.getElementById('mapStudioAddress');
  const openMapsLink = document.getElementById('openMapsLink');
  const footerAddress = document.getElementById('footerAddress');

  cityPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      cityPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const data = canadianStudios[pill.dataset.city];
      if (!data) return;
      mapStudioAddress.innerHTML = data.addressHtml;
      footerAddress.innerHTML = data.footerHtml;
      openMapsLink.href = data.mapsUrl;
    });
  });

  // -------------------------------------------------------
  // 10. Booking Form & Review Expanders
  // -------------------------------------------------------
  const bookingForm = document.getElementById('bookingForm');
  const formFeedback = document.getElementById('formFeedback');
  const appointmentExtras = document.getElementById('appointmentExtras');

  document.querySelectorAll('input[name="serviceType"]').forEach((radio) => {
    radio.addEventListener('change', (e) => {
      appointmentExtras.style.display = e.target.value === 'Book An Appointment' ? 'grid' : 'none';
    });
  });

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const first = document.getElementById('firstName').value.trim();
    const last = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const city = document.getElementById('studioCity').value;

    if (!first || !last || !email || !email.includes('@')) {
      formFeedback.style.color = '#C62828';
      formFeedback.textContent = 'Please complete your first name, last name, and a valid email address.';
      return;
    }

    formFeedback.style.color = '#3F4B37';
    formFeedback.textContent = `Thank you, ${first}! Your request for our ${city} studio has been received. We will reply within 24 hours.`;
    showToast('Request submitted successfully!');
    bookingForm.reset();
    appointmentExtras.style.display = 'grid';
  });

  document.querySelectorAll('.read-more-link').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.review-card');
      const textEl = card.querySelector('.review-text');
      textEl.textContent = btn.dataset.full;
      btn.remove();
    });
  });
});
