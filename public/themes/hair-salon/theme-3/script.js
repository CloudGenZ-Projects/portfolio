/* ==========================================================================
   JHONS SALON — Hair Salon Theme 3: Bold Kinetic
   Pure Vanilla JS: Responsive Navbar, Hero Carousel, Shop Tabs, Cart & Modals
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. RESPONSIVE MOBILE & TABLET DRAWER
     ------------------------------------------------------------------------ */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  const setDrawer = (open) => {
    if (!mobileDrawer || !hamburgerBtn) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    hamburgerBtn.setAttribute('aria-expanded', String(open));
    if (drawerBackdrop) drawerBackdrop.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };

  hamburgerBtn?.addEventListener('click', () => setDrawer(!mobileDrawer.classList.contains('is-open')));
  drawerCloseBtn?.addEventListener('click', () => setDrawer(false));
  drawerBackdrop?.addEventListener('click', () => setDrawer(false));
  mobileDrawer?.querySelectorAll('a, button').forEach((el) => {
    el.addEventListener('click', () => setDrawer(false));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer?.classList.contains('is-open')) setDrawer(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024 && mobileDrawer?.classList.contains('is-open')) setDrawer(false);
  });

  /* ------------------------------------------------------------------------
     2. HERO CAROUSEL
     ------------------------------------------------------------------------ */
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const heroPrev = document.getElementById('heroPrev');
  const heroNext = document.getElementById('heroNext');
  let slideIdx = 0;

  const showSlide = (idx) => {
    if (!slides.length) return;
    slideIdx = (idx + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === slideIdx));
    dots.forEach((d, i) => d.classList.toggle('active', i === slideIdx));
  };

  heroPrev?.addEventListener('click', () => showSlide(slideIdx - 1));
  heroNext?.addEventListener('click', () => showSlide(slideIdx + 1));
  dots.forEach((d) => d.addEventListener('click', () => showSlide(Number(d.dataset.slide))));
  if (slides.length > 1) setInterval(() => showSlide(slideIdx + 1), 6500);

  /* ------------------------------------------------------------------------
     3. PRODUCT SPOTLIGHT TABS, CAROUSEL, CART & WISHLIST
     ------------------------------------------------------------------------ */
  const catalog = {
    trending: [
      { id: 'p1', name: 'Jhons Reviver Hair Repair Shampoo (250ml)', price: 24, mrp: 28, off: '15%', img: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=420&q=80' },
      { id: 'p2', name: 'Jhons Reviver Hair Repair Conditioner (250ml)', price: 24, mrp: 28, off: '15%', img: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=420&q=80' },
      { id: 'p3', name: 'Pro Bond Rescue Peptide Shampoo (250ml)', price: 26, mrp: 31, off: '15%', img: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=420&q=80' },
      { id: 'p4', name: 'Jhons 3X Protein Hair Repair Duo Kit', price: 44, mrp: 52, off: '15%', img: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=420&q=80' }
    ],
    skin: [
      { id: 's1', name: 'K-Ssence Hyaluronic Glass Glow Serum', price: 38, mrp: 45, off: '15%', img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=420&q=80' },
      { id: 's2', name: 'Perfect Radiance Cica Barrier Cream', price: 32, mrp: 38, off: '16%', img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=420&q=80' },
      { id: 's3', name: 'Brightening Vitamin C Enzyme Cleanser', price: 22, mrp: 26, off: '15%', img: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=420&q=80' },
      { id: 's4', name: 'Overnight Peptide Recovery Mask', price: 40, mrp: 48, off: '17%', img: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=420&q=80' }
    ],
    hair: [
      { id: 'h1', name: 'Moroccan Argan Silk Elixir (100ml)', price: 34, mrp: 40, off: '15%', img: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=420&q=80' },
      { id: 'h2', name: 'Keratin Smooth Heat Protectant Mist', price: 25, mrp: 29, off: '14%', img: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=420&q=80' },
      { id: 'h3', name: 'Glass Shine Smoothing Masque', price: 36, mrp: 42, off: '14%', img: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=420&q=80' },
      { id: 'h4', name: 'Rosemary Scalp Vitality Tonic', price: 28, mrp: 34, off: '18%', img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&w=420&q=80' }
    ],
    makeup: [
      { id: 'm1', name: 'Maya Bridal Luminous Dew Primer', price: 30, mrp: 35, off: '14%', img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=420&q=80' },
      { id: 'm2', name: 'Velvet Matte Runway Lip Crème', price: 19, mrp: 22, off: '14%', img: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=420&q=80' },
      { id: 'm3', name: '24H Waterproof Precision Liner', price: 16, mrp: 19, off: '16%', img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=420&q=80' },
      { id: 'm4', name: 'Gold Radiance Setting Mist', price: 24, mrp: 28, off: '14%', img: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=420&q=80' }
    ]
  };

  let activeCategory = 'trending';
  const cart = [];
  const wishlist = [];

  const productsGrid = document.getElementById('productsGrid');
  const cartCount = document.getElementById('cartCount');
  const cartCountMobile = document.getElementById('cartCountMobile');

  const updateBadges = () => {
    if (cartCount) cartCount.textContent = String(cart.length);
    if (cartCountMobile) cartCountMobile.textContent = String(cart.length);
  };

  const renderProducts = (cat) => {
    if (!productsGrid) return;
    const list = catalog[cat] || catalog.trending;
    productsGrid.innerHTML = list
      .map(
        (p) => `
      <article class="product-card">
        <div class="product-media">
          <button type="button" class="wish-btn" data-wish-id="${p.id}" aria-label="Save ${p.name}">♡</button>
          <span class="badge-bestseller">BESTSELLER</span>
          <span class="badge-discount">${p.off}</span>
          <img src="${p.img}" alt="${p.name}" loading="lazy" />
          <button type="button" class="add-bag-btn" data-add-id="${p.id}" aria-label="Add ${p.name} to bag">+</button>
        </div>
        <div class="product-info">
          <h3>${p.name}</h3>
          <div class="product-price-row">
            <strong>$${p.price}</strong>
            <span>$${p.mrp}</span>
          </div>
        </div>
      </article>`
      )
      .join('');
  };

  document.querySelectorAll('.prod-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.prod-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      activeCategory = tab.dataset.prodTab;
      renderProducts(activeCategory);
    });
  });

  document.querySelectorAll('[data-tab-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetTab = document.querySelector(`.prod-tab[data-prod-tab="${link.dataset.tabJump}"]`);
      if (targetTab) targetTab.click();
    });
  });

  const tabOrder = ['trending', 'skin', 'hair', 'makeup'];
  document.getElementById('prodPrev')?.addEventListener('click', () => {
    const i = (tabOrder.indexOf(activeCategory) - 1 + tabOrder.length) % tabOrder.length;
    document.querySelector(`.prod-tab[data-prod-tab="${tabOrder[i]}"]`)?.click();
  });
  document.getElementById('prodNext')?.addEventListener('click', () => {
    const i = (tabOrder.indexOf(activeCategory) + 1) % tabOrder.length;
    document.querySelector(`.prod-tab[data-prod-tab="${tabOrder[i]}"]`)?.click();
  });

  if (productsGrid) {
    productsGrid.addEventListener('click', (e) => {
      const addBtn = e.target.closest('[data-add-id]');
      const wishBtn = e.target.closest('[data-wish-id]');
      const allItems = Object.values(catalog).flat();

      if (addBtn) {
        const prod = allItems.find((item) => item.id === addBtn.dataset.addId);
        if (prod) {
          cart.push(prod);
          updateBadges();
          addBtn.textContent = '✓';
          setTimeout(() => (addBtn.textContent = '+'), 800);
        }
      }
      if (wishBtn) {
        const prod = allItems.find((item) => item.id === wishBtn.dataset.wishId);
        if (prod && !wishlist.some((w) => w.id === prod.id)) {
          wishlist.push(prod);
          wishBtn.textContent = '♥';
        }
      }
    });
    renderProducts('trending');
  }

  /* ------------------------------------------------------------------------
     4. MODALS (Booking, Spin, Cart, Search, Locator, Wishlist)
     ------------------------------------------------------------------------ */
  const openModal = (id) => {
    const modal = document.getElementById(id);
    if (!modal) return;
    if (id === 'cartModal') renderCart();
    if (id === 'wishlistModal') renderWishlist();
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeAllModals = () => {
    document.querySelectorAll('.modal-backdrop.is-open').forEach((m) => {
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-modal]').forEach((el) => {
    el.addEventListener('click', () => {
      const target = el.dataset.openModal;
      if (el.hasAttribute('data-close-modal')) closeAllModals();
      openModal(target);
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => {
      if (!el.hasAttribute('data-open-modal')) closeAllModals();
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((b) => {
    b.addEventListener('click', (e) => {
      if (e.target === b) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  const renderCart = () => {
    const listEl = document.getElementById('cartItemsList');
    const totalEl = document.getElementById('cartTotal');
    if (!listEl || !totalEl) return;
    if (cart.length === 0) {
      listEl.innerHTML = '<p style="color:#666;font-size:0.86rem;">Your bag is empty. Add products from Product Spotlight.</p>';
      totalEl.textContent = '$0';
      return;
    }
    listEl.innerHTML = cart
      .map((item) => `<div class="cart-item-row"><span>${item.name}</span><strong>$${item.price}</strong></div>`)
      .join('');
    totalEl.textContent = `$${cart.reduce((sum, i) => sum + i.price, 0)}`;
  };

  const renderWishlist = () => {
    const el = document.getElementById('wishlistItems');
    if (!el) return;
    el.innerHTML = wishlist.length
      ? wishlist.map((i) => `<div class="cart-item-row"><span>${i.name}</span><strong>$${i.price}</strong></div>`).join('')
      : '<p style="color:#666;font-size:0.86rem;">No saved items yet.</p>';
  };

  document.getElementById('checkoutBtn')?.addEventListener('click', () => {
    if (cart.length === 0) return;
    cart.length = 0;
    updateBadges();
    renderCart();
    closeAllModals();
  });

  // Spin to Win
  const prizes = ['🎉 30% OFF Your Next Haircut!', '✨ Free K-Ssence Express Glow Peel!', '💎 $20 Off Bridal & Party Makeup!', '🌿 Free Moroccan Argan Mini!'];
  document.getElementById('spinActionBtn')?.addEventListener('click', () => {
    const box = document.getElementById('spinResult');
    if (box) box.textContent = prizes[Math.floor(Math.random() * prizes.length)];
  });

  // Booking Form
  const bookingForm = document.getElementById('bookingForm');
  const bookingSuccess = document.getElementById('bookingSuccess');
  const bookingSuccessMsg = document.getElementById('bookingSuccessMsg');
  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bookName').value;
    const svc = document.getElementById('bookService').value;
    const date = document.getElementById('bookDate').value;
    bookingForm.hidden = true;
    bookingSuccess.hidden = false;
    bookingSuccessMsg.textContent = `Confirmed for ${name}: ${svc} on ${date}. Our salon concierge will reach out shortly.`;
  });

  // Search Modal
  const searchInput = document.getElementById('siteSearchInput');
  const searchResults = document.getElementById('searchResults');
  searchInput?.addEventListener('input', () => {
    const q = searchInput.value.trim().toLowerCase();
    if (!searchResults) return;
    if (!q) {
      searchResults.innerHTML = '';
      return;
    }
    const matches = Object.values(catalog)
      .flat()
      .filter((p) => p.name.toLowerCase().includes(q));
    searchResults.innerHTML = matches.length
      ? matches.map((m) => `<div class="cart-item-row"><span>${m.name}</span><strong>$${m.price}</strong></div>`).join('')
      : '<p style="font-size:0.85rem;color:#666;">No matching products found.</p>';
  });
})();
