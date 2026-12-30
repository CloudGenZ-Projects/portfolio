/* Auto Mechs Auto Repair — Canada | Interactive JS */

const CANADIAN_CITIES = {
  toronto: {
    name: 'Toronto, ON',
    address: '480 Queens Quay W, Toronto, ON M5V 2Z3',
    phone: '+1 (416) 555-0192',
    hours: 'Mon–Sat: 7:30 AM – 8:00 PM • Sun: 9:00 AM – 5:00 PM',
    bays: '12 Rotary Lifts • 2 Motorcycle Bays • Sim-Racing Café',
  },
  vancouver: {
    name: 'Vancouver, BC',
    address: '1120 Burrard St, Vancouver, BC V6Z 2P4',
    phone: '+1 (604) 555-0148',
    hours: 'Mon–Sat: 8:00 AM – 7:30 PM • Sun: 10:00 AM – 4:00 PM',
    bays: '10 Bays • EV Battery Lab • Ceramic Studio',
  },
  calgary: {
    name: 'Calgary, AB',
    address: '840 16 Ave SW, Calgary, AB T2R 0S9',
    phone: '+1 (403) 555-0174',
    hours: 'Mon–Sat: 7:00 AM – 7:30 PM • Winter Tire Express',
    bays: '9 Truck & SUV Bays • Heated Detailing Studio',
  },
  montreal: {
    name: 'Montreal, QC',
    address: '2250 Rue Saint-Jacques, Montréal, QC H3J 1H6',
    phone: '+1 (514) 555-0163',
    hours: 'Lun–Sam: 7:30 AM – 7:00 PM • Service bilingue',
    bays: '8 Multi-Brand Bays • Two-Wheeler Dyno',
  },
  ottawa: {
    name: 'Ottawa, ON',
    address: '610 Bank St, Ottawa, ON K1S 3T6',
    phone: '+1 (613) 555-0129',
    hours: 'Mon–Sat: 8:00 AM – 6:30 PM',
    bays: '6 Service Bays • Undercoating & Rust Shield',
  },
  edmonton: {
    name: 'Edmonton, AB',
    address: '10420 Jasper Ave, Edmonton, AB T5J 1Z3',
    phone: '+1 (780) 555-0185',
    hours: 'Mon–Sat: 7:30 AM – 7:00 PM',
    bays: '8 Heavy-Duty & Performance Bays • Espresso Lounge',
  },
};

const SHOP_PRODUCTS = [
  {
    id: 'oil-0w40',
    title: 'Liqui Moly 5W-40 Full Synthetic (5L)',
    category: 'engine',
    categoryLabel: 'Engine & Oil',
    price: 74.99,
    badge: 'BESTSELLER',
    desc: 'Cold-start Canadian winter protection for turbo & European engines.',
    img: 'https://images.unsplash.com/photo-1635784063388-1ff609731d7d?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'brake-brembo',
    title: 'Brembo Ceramic Brake Pad Set',
    category: 'brakes',
    categoryLabel: 'Brakes & Suspension',
    price: 149.5,
    badge: 'OEM+',
    desc: 'Low-dust, high-bite ceramic pads engineered for wet & icy roads.',
    img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'tire-winter',
    title: 'Michelin X-Ice Snow 225/45R18',
    category: 'tires',
    categoryLabel: 'Tires & Wheels',
    price: 268.0,
    badge: 'WINTER READY',
    desc: '3PMSF certified Canadian winter tire with deep hydroplaning grooves.',
    img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'detail-ceramic',
    title: 'Auto Mechs 9H Ceramic Shield Kit',
    category: 'detailing',
    categoryLabel: 'Detailing Kits',
    price: 89.0,
    badge: 'STUDIO GRADE',
    desc: '3-year hydrophobic paint protection against road salt and UV.',
    img: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'gear-gloves',
    title: 'Carbon-Knuckle Leather Rider Gloves',
    category: 'gear',
    categoryLabel: 'Rider Gear',
    price: 119.0,
    badge: 'TWO-WHEELER',
    desc: 'Full-grain cowhide with touchscreen fingertips and CE armor.',
    img: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'engine-filter',
    title: 'K&N High-Flow Cold Air Intake Filter',
    category: 'engine',
    categoryLabel: 'Engine & Oil',
    price: 94.99,
    badge: 'PERFORMANCE',
    desc: 'Washable, reusable cotton-gauze air filter for sharper throttle.',
    img: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'brakes-coilover',
    title: 'Adjustable Street Coilover Kit',
    category: 'brakes',
    categoryLabel: 'Brakes & Suspension',
    price: 980.0,
    badge: 'TRACK SPEC',
    desc: '32-way damping adjustment with anti-corrosion anodized bodies.',
    img: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 'detail-foam',
    title: 'Snow Foam Cannon & Microfiber Pack',
    category: 'detailing',
    categoryLabel: 'Detailing Kits',
    price: 64.5,
    badge: 'NEW',
    desc: 'Thick pH-neutral foam lance with 6 plush edgeless drying towels.',
    img: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=600&q=80',
  },
];

const GALLERY_PHOTOS = [
  {
    title: 'Toronto Queens Quay 12-Bay Hub',
    cat: 'bays',
    catLabel: 'Workshop Bays',
    img: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: '9H Ceramic Paint Correction — Calgary',
    cat: 'detailing',
    catLabel: 'Detailing Studio',
    img: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Sportbike Precision Lift & Dyno — Montreal',
    cat: 'moto',
    catLabel: 'Two-Wheelers',
    img: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Red Seal Certified Crew — Vancouver',
    cat: 'team',
    catLabel: 'Team & Hubs',
    img: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Synthetic Fluid & ECU Calibration',
    cat: 'bays',
    catLabel: 'Workshop Bays',
    img: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Interior Steam & Leather Conditioning',
    cat: 'detailing',
    catLabel: 'Detailing Studio',
    img: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Cruiser & Touring Bike Winterization',
    cat: 'moto',
    catLabel: 'Two-Wheelers',
    img: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Edmonton AWD & Suspension Alignment',
    cat: 'bays',
    catLabel: 'Workshop Bays',
    img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80',
  },
  {
    title: 'Ottawa Customer Lounge & Espresso Bar',
    cat: 'team',
    catLabel: 'Team & Hubs',
    img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=900&q=80',
  },
];

// State
let cart = [];
let promoDiscount = 0;
let activeCategory = 'all';
let activeGalleryFilter = 'all';
let currentLightboxIdx = 0;

// DOM Helpers
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

function showToast(msg) {
  const toast = $('#toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 2800);
}

// 1. Scroll Progress & Sticky Header
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  $('#scrollProgress').style.width = `${pct}%`;
  $('#siteHeader').classList.toggle('scrolled', scrollTop > 20);
});

// 2. Scroll Reveal & Counter Animation
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

$$('.reveal-up').forEach((el) => revealObserver.observe(el));

// Animated Counters
function animateCounters() {
  $$('.stat-num[data-count]').forEach((el) => {
    const target = Number(el.dataset.count);
    let current = 0;
    const step = Math.max(1, Math.ceil(target / 32));
    const timer = setInterval(() => {
      current += step;
      if (current >= target) {
        el.textContent = target;
        clearInterval(timer);
      } else {
        el.textContent = current;
      }
    }, 30);
  });
}
setTimeout(animateCounters, 350);

// Active Nav Highlighting
const sections = $$('main section[id]');
const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        $$('.nav-link').forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
        $$('.drawer-link').forEach((a) => {
          a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
        });
      }
    });
  },
  { rootMargin: '-45% 0px -45% 0px' }
);
sections.forEach((sec) => navObserver.observe(sec));

// 3. Mobile Drawer
const mobileDrawer = $('#mobileDrawer');
const drawerBackdrop = $('#drawerBackdrop');

function toggleDrawer(open) {
  mobileDrawer.classList.toggle('open', open);
  drawerBackdrop.classList.toggle('open', open);
  $('#hamburgerBtn').setAttribute('aria-expanded', String(open));
}

$('#hamburgerBtn').addEventListener('click', () => toggleDrawer(true));
$('#closeDrawerBtn').addEventListener('click', () => toggleDrawer(false));
drawerBackdrop.addEventListener('click', () => toggleDrawer(false));
$$('.drawer-link').forEach((link) => link.addEventListener('click', () => toggleDrawer(false)));

// 4. Canadian City Switcher
function selectCanadianCity(cityKey) {
  const city = CANADIAN_CITIES[cityKey] || CANADIAN_CITIES.toronto;
  $('#headerCitySelect').value = cityKey;
  $('#mobileCitySelect').value = cityKey;
  $('#heroActiveCity').textContent = city.name.toUpperCase();
  $('#footerAddress').textContent = city.address;
  $('#footerPhone').textContent = city.phone;
  $('#footerPhone').href = `tel:${city.phone.replace(/[^+\d]/g, '')}`;
  $('#modalCitySelect').value = city.name;

  $$('.hub-tab').forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.city === cityKey);
  });

  $('#hubDetailCard').innerHTML = `
    <div>
      <h3>Auto Mechs — ${city.name}</h3>
      <p><strong>Address:</strong> ${city.address}</p>
      <p><strong>Hours:</strong> ${city.hours}</p>
    </div>
    <div>
      <p><strong>Facilities:</strong> ${city.bays}</p>
      <p><strong>Direct Line:</strong> ${city.phone}</p>
    </div>
    <button class="btn-red" onclick="openBooking('${city.name}', 'Four Wheeler Services')">BOOK THIS HUB</button>
  `;
}

$('#headerCitySelect').addEventListener('change', (e) => selectCanadianCity(e.target.value));
$('#mobileCitySelect').addEventListener('change', (e) => selectCanadianCity(e.target.value));
$$('.hub-tab').forEach((tab) => {
  tab.addEventListener('click', () => selectCanadianCity(tab.dataset.city));
});
selectCanadianCity('toronto');

// 5. Auto Shop Rendering & Cart
function renderShop() {
  const query = $('#shopSearch').value.trim().toLowerCase();
  const sort = $('#shopSort').value;

  let items = SHOP_PRODUCTS.filter((p) => {
    const matchCat = activeCategory === 'all' || p.category === activeCategory;
    const matchQuery = !query || p.title.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query);
    return matchCat && matchQuery;
  });

  if (sort === 'price-asc') items.sort((a, b) => a.price - b.price);
  if (sort === 'price-desc') items.sort((a, b) => b.price - a.price);

  const grid = $('#shopGrid');
  if (!items.length) {
    grid.innerHTML = `<p style="grid-column:1/-1;color:var(--text-muted);text-align:center;padding:2rem 0;">No parts matched "${query}". Try another search.</p>`;
    return;
  }

  grid.innerHTML = items
    .map(
      (p) => `
      <article class="product-card">
        <div class="product-img-wrap">
          <img src="${p.img}" alt="${p.title}" loading="lazy" />
          <span class="product-badge">${p.badge}</span>
        </div>
        <div class="product-body">
          <span class="product-cat">${p.categoryLabel}</span>
          <h3 class="product-title">${p.title}</h3>
          <p class="product-desc">${p.desc}</p>
          <div class="product-footer">
            <span class="product-price">$${p.price.toFixed(2)} <small style="font-size:0.65rem;color:var(--text-muted)">CAD</small></span>
            <button class="btn-add-cart" data-add="${p.id}">+ ADD TO CART</button>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  $$('[data-add]').forEach((btn) => {
    btn.addEventListener('click', () => addToCart(btn.dataset.add));
  });
}

$$('#shopFilters .pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    $$('#shopFilters .pill-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.dataset.category;
    renderShop();
  });
});

$('#shopSearch').addEventListener('input', renderShop);
$('#shopSort').addEventListener('change', renderShop);
renderShop();

// Cart Logic
function addToCart(id) {
  const prod = SHOP_PRODUCTS.find((p) => p.id === id);
  if (!prod) return;
  const existing = cart.find((c) => c.id === id);
  if (existing) existing.qty += 1;
  else cart.push({ ...prod, qty: 1 });
  updateCartUI();
  showToast(`Added "${prod.title}" to cart`);
}

function updateCartUI() {
  const count = cart.reduce((sum, i) => sum + i.qty, 0);
  $('#cartCount').textContent = count;

  const container = $('#cartItems');
  if (!cart.length) {
    container.innerHTML = `<p style="color:var(--text-muted);text-align:center;margin-top:2rem;">Your cart is empty. Add OEM fluids, brakes, tires, or gear from the Auto Shop.</p>`;
  } else {
    container.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.title}" />
          <div>
            <strong style="font-size:0.88rem;display:block;">${item.title}</strong>
            <span style="font-size:0.8rem;color:var(--text-muted);">$${item.price.toFixed(2)} CAD</span>
            <div class="qty-controls">
              <button class="qty-btn" data-qty="${item.id}" data-delta="-1" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button class="qty-btn" data-qty="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <button class="qty-btn" data-remove="${item.id}" aria-label="Remove item">&times;</button>
        </div>
      `
      )
      .join('');
  }

  $$('[data-qty]').forEach((b) => {
    b.addEventListener('click', () => {
      const item = cart.find((c) => c.id === b.dataset.qty);
      if (!item) return;
      item.qty += Number(b.dataset.delta);
      if (item.qty <= 0) cart = cart.filter((c) => c.id !== item.id);
      updateCartUI();
    });
  });

  $$('[data-remove]').forEach((b) => {
    b.addEventListener('click', () => {
      cart = cart.filter((c) => c.id !== b.dataset.remove);
      updateCartUI();
    });
  });

  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discounted = subtotal * (1 - promoDiscount);
  const tax = discounted * 0.13;
  const total = discounted + tax;

  $('#cartSubtotal').textContent = `$${discounted.toFixed(2)} CAD`;
  $('#cartTax').textContent = `$${tax.toFixed(2)} CAD`;
  $('#cartTotal').textContent = `$${total.toFixed(2)} CAD`;
}

function toggleCart(open) {
  $('#cartDrawer').classList.toggle('open', open);
  $('#cartBackdrop').classList.toggle('open', open);
}

$('#openCartBtn').addEventListener('click', () => toggleCart(true));
$('#closeCartBtn').addEventListener('click', () => toggleCart(false));
$('#cartBackdrop').addEventListener('click', () => toggleCart(false));

$('#applyPromoBtn').addEventListener('click', () => {
  const code = $('#promoInput').value.trim().toUpperCase();
  if (code === 'CANADA10') {
    promoDiscount = 0.1;
    updateCartUI();
    showToast('CANADA10 applied — 10% off!');
  } else {
    showToast('Invalid code. Try CANADA10');
  }
});

$('#checkoutBtn').addEventListener('click', () => {
  if (!cart.length) {
    showToast('Add items to your cart first');
    return;
  }
  cart = [];
  promoDiscount = 0;
  $('#promoInput').value = '';
  updateCartUI();
  toggleCart(false);
  showToast('Order confirmed! Express Canadian dispatch initiated.');
});

updateCartUI();

// 6. Photo Gallery + Lightbox
function getFilteredPhotos() {
  return GALLERY_PHOTOS.filter((g) => activeGalleryFilter === 'all' || g.cat === activeGalleryFilter);
}

function renderGallery() {
  const photos = getFilteredPhotos();
  $('#galleryGrid').innerHTML = photos
    .map(
      (g, idx) => `
      <figure class="gallery-item" data-lightbox="${idx}">
        <img src="${g.img}" alt="${g.title}" loading="lazy" />
        <figcaption class="gallery-overlay">
          <span>${g.catLabel}</span>
          <h4>${g.title}</h4>
        </figcaption>
      </figure>
    `
    )
    .join('');

  $$('[data-lightbox]').forEach((el) => {
    el.addEventListener('click', () => openLightbox(Number(el.dataset.lightbox)));
  });
}

$$('#galleryFilters .pill-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    $$('#galleryFilters .pill-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeGalleryFilter = btn.dataset.gallery;
    renderGallery();
  });
});

renderGallery();

function openLightbox(idx) {
  const photos = getFilteredPhotos();
  currentLightboxIdx = (idx + photos.length) % photos.length;
  const photo = photos[currentLightboxIdx];
  $('#mediaModalBody').innerHTML = `
    <img src="${photo.img}" alt="${photo.title}" style="width:100%;max-height:62vh;object-fit:cover;border-radius:12px;margin-bottom:1rem;" />
    <div style="display:flex;justify-content:space-between;align-items:center;gap:1rem;flex-wrap:wrap;">
      <div>
        <span style="color:var(--red);font-size:0.78rem;font-weight:700;letter-spacing:0.1em;">${photo.catLabel.toUpperCase()}</span>
        <h4 style="font-family:var(--font-tech);font-size:1.2rem;">${photo.title}</h4>
      </div>
      <div style="display:flex;gap:0.5rem;">
        <button class="btn-outline-sm" id="lbPrev">&larr; Prev</button>
        <button class="btn-outline-sm" id="lbNext">Next &rarr;</button>
      </div>
    </div>
  `;
  $('#mediaModal').classList.add('open');
  $('#lbPrev').addEventListener('click', () => openLightbox(currentLightboxIdx - 1));
  $('#lbNext').addEventListener('click', () => openLightbox(currentLightboxIdx + 1));
}

// 7. Video Reels Modal
$$('.reel-card').forEach((card) => {
  card.addEventListener('click', () => {
    const title = card.dataset.reelTitle;
    const city = card.dataset.reelCity;
    const desc = card.dataset.reelDesc;
    const imgSrc = card.querySelector('img').src;

    $('#mediaModalBody').innerHTML = `
      <div style="display:grid;grid-template-columns:minmax(0,1fr);gap:1rem;">
        <img src="${imgSrc}" alt="${title}" style="width:100%;max-height:52vh;object-fit:cover;border-radius:12px;" />
        <div>
          <span style="color:var(--red);font-size:0.78rem;font-weight:700;letter-spacing:0.1em;">AUTO MECHS REEL • ${city.toUpperCase()}</span>
          <h4 style="font-family:var(--font-display);font-style:italic;font-size:1.4rem;margin:0.25rem 0 0.5rem;">${title}</h4>
          <p style="color:var(--text-muted);font-size:0.94rem;margin-bottom:1rem;">${desc}</p>
          <button class="btn-red" onclick="document.getElementById('mediaModal').classList.remove('open');openBooking('${city}','Four Wheeler Services')">BOOK AT ${city.toUpperCase()}</button>
        </div>
      </div>
    `;
    $('#mediaModal').classList.add('open');
  });
});

$('#closeMediaModal').addEventListener('click', () => $('#mediaModal').classList.remove('open'));
$('#mediaModal').addEventListener('click', (e) => {
  if (e.target === $('#mediaModal')) $('#mediaModal').classList.remove('open');
});

// 8. Booking & Services Plate Modal
window.openBooking = function (cityName, serviceName) {
  if (cityName) $('#modalCitySelect').value = cityName;
  if (serviceName) $('#modalServiceSelect').value = serviceName;
  $('#bookingModalTitle').textContent =
    serviceName === 'Franchise / Grow With Us' ? 'PARTNER & FRANCHISE INQUIRY' : 'BOOK A SERVICE BAY';
  $('#bookingModal').classList.add('open');
};

$('#openBookingBtn').addEventListener('click', () => openBooking());
$('#heroBookBtn').addEventListener('click', () => openBooking());
$('#drawerBookBtn').addEventListener('click', () => {
  toggleDrawer(false);
  openBooking();
});
$('#openFranchiseBtn').addEventListener('click', () => openBooking(null, 'Franchise / Grow With Us'));

$$('.plate-cell').forEach((cell) => {
  cell.addEventListener('click', () => openBooking(null, cell.dataset.service));
});

$('#closeBookingModal').addEventListener('click', () => $('#bookingModal').classList.remove('open'));
$('#bookingModal').addEventListener('click', (e) => {
  if (e.target === $('#bookingModal')) $('#bookingModal').classList.remove('open');
});

$('#bookingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const city = $('#modalCitySelect').value;
  const service = $('#modalServiceSelect').value;
  $('#bookingModal').classList.remove('open');
  e.target.reset();
  showToast(`Confirmed: ${service} in ${city}!`);
});

// 9. WhatsApp Quick Support & Escape Key
$('#whatsappFab').addEventListener('click', () => {
  const city = CANADIAN_CITIES[$('#headerCitySelect').value] || CANADIAN_CITIES.toronto;
  showToast(`Auto Mechs ${city.name} Live Desk: ${city.phone}`);
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    toggleDrawer(false);
    toggleCart(false);
    $('#bookingModal').classList.remove('open');
    $('#mediaModal').classList.remove('open');
  }
});
