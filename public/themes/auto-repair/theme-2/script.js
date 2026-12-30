/* ==========================================================================
   Gondis Auto Repair — Theme 2 Interactive Script (Canada)
   ========================================================================== */

(() => {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Data Stores (Canada Only, CAD Pricing)
  // --------------------------------------------------------------------------
  const MEGA_MENUS = {
    tires: {
      img: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=500&q=80',
      title: 'SHOP TIRES FOR CANADIAN ROADS',
      links: [
        { icon: '❄️', label: 'Winter & Ice Tires', href: '#shop' },
        { icon: '🛞', label: 'All-Season Touring', href: '#shop' },
        { icon: '🏔️', label: 'All-Weather (3PMSF)', href: '#shop' },
        { icon: '🚙', label: 'SUV & Truck Tires', href: '#shop' },
        { icon: '🔧', label: 'Flat Tire Repair', href: '#repair-services' },
        { icon: '📡', label: 'TPMS Sensor Service', href: '#repair-services' }
      ],
      ctaTitle: 'BOOK TIRE INSTALLATION',
      ctaCopy: 'Order tires online and schedule same-day mounting & road-force balancing at your nearest Canadian Gondis shop.',
      ctaBtn: 'SHOP TIRES NOW'
    },
    repair: {
      img: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=500&q=80',
      title: 'FIND REPAIR SERVICES',
      links: [
        { icon: '🛞', label: 'Tire Repair', href: '#repair-services' },
        { icon: '📏', label: 'Wheel Alignment', href: '#repair-services' },
        { icon: '🛑', label: 'Brakes & Rotors', href: '#repair-services' },
        { icon: '⚙️', label: 'Engine Repair Services', href: '#repair-services' },
        { icon: '🔩', label: 'Steering & Suspension Repair', href: '#repair-services' },
        { icon: '⚠️', label: 'Tire Pressure Monitoring (TPMS)', href: '#repair-services' }
      ],
      ctaTitle: 'SCHEDULE REPAIR SERVICES ONLINE',
      ctaCopy: "Save time in the shop by pre-booking your repair appointment online today. We'll take it from there.",
      ctaBtn: 'SCHEDULE AN APPOINTMENT'
    },
    maintenance: {
      img: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?auto=format&fit=crop&w=500&q=80',
      title: 'FIND MAINTENANCE SERVICES',
      links: [
        { icon: '🛢️', label: 'Synthetic Oil Change', href: '#complimentary' },
        { icon: '🔋', label: 'Cold-Weather Batteries', href: '#shop' },
        { icon: '🔍', label: 'Free Vehicle Inspections', href: '#complimentary' },
        { icon: '⚡', label: 'Electric & Hybrid Services', href: '#complimentary' },
        { icon: '❄️', label: 'A/C & Heating Service', href: '#complimentary' },
        { icon: '🚘', label: 'Transmission & Drivetrain', href: '#repair-services' }
      ],
      ctaTitle: 'SCHEDULE MAINTENANCE ONLINE',
      ctaCopy: 'Stay on top of essential Canadian seasonal maintenance with Red Seal certified technicians.',
      ctaBtn: 'SCHEDULE AN APPOINTMENT'
    }
  };

  const SYMPTOMS = {
    ac: {
      symptom: 'Car overheating or A/C not cooling',
      service: 'A/C & Cooling System Repair',
      note: 'Our technicians pressure-test your cooling system, inspect thermostat & radiator hoses, and recharge refrigerant.'
    },
    brakes: {
      symptom: 'Squealing, grinding, or soft brake pedal',
      service: 'Brake Repair',
      note: 'Includes digital pad thickness measurement, coated rotor inspection, and brake fluid moisture testing.'
    },
    engine: {
      symptom: 'Check engine light is on or rough idling',
      service: 'Engine Diagnostics',
      note: 'Full OBD-II computer diagnostic scan, sensor testing, and misfire or emissions troubleshooting.'
    },
    vibration: {
      symptom: 'Steering wheel shaking or vehicle pulls to one side',
      service: 'Wheel Alignment',
      note: '4-wheel laser alignment calibration and road-force tire balancing after Canadian pothole impacts.'
    },
    battery: {
      symptom: 'Slow engine crank on cold Canadian mornings',
      service: 'Battery & Electrical Service',
      note: 'Free cold-cranking amp (CCA) battery load test, alternator output check, and terminal cleaning.'
    }
  };

  const SHOP_PRODUCTS = [
    {
      id: 'p1',
      name: 'Bridgestone Blizzak WS90 Winter Tire',
      category: 'tires',
      catLabel: 'Winter Tires',
      badge: '3PMSF WINTER',
      price: 219.99,
      desc: 'Superior ice & snow traction engineered for Canadian winters. 225/65R17.',
      img: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'p2',
      name: 'Gondis WeatherPeak All-Weather Tire',
      category: 'tires',
      catLabel: 'All-Weather Tires',
      badge: 'YEAR-ROUND',
      price: 189.99,
      desc: 'Severe snow rated all-weather touring tire with 110,000 km treadwear warranty.',
      img: 'https://images.unsplash.com/photo-1558981852-426c6c22a060?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'p3',
      name: 'ProStop Ceramic Front Brake Pad Set',
      category: 'brakes',
      catLabel: 'Brakes & Rotors',
      badge: 'LOW DUST',
      price: 114.50,
      desc: 'Quiet, salt-resistant ceramic brake pads with stainless hardware included.',
      img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'p4',
      name: 'ArcticShield Coated Brake Rotor (Pair)',
      category: 'brakes',
      catLabel: 'Brakes & Rotors',
      badge: 'RUST-DEFENSE',
      price: 168.00,
      desc: 'Geomet zinc-coated vented rotors built to resist Canadian road salt corrosion.',
      img: 'https://images.unsplash.com/photo-1632823471565-1ecdf5c6da35?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'p5',
      name: 'NorthStar AGM -40°C ProPower Battery',
      category: 'batteries',
      catLabel: 'Batteries',
      badge: '800 CCA',
      price: 259.99,
      desc: 'High cold-cranking amps for reliable starts in sub-zero Alberta & Ontario winters.',
      img: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'p6',
      name: 'SmartSense Universal TPMS Sensor (4-Pack)',
      category: 'batteries',
      catLabel: 'Electrical & TPMS',
      badge: 'OEM FIT',
      price: 149.00,
      desc: 'Pre-programmable 315/433 MHz tire pressure sensors for winter wheel sets.',
      img: 'https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'p7',
      name: 'Gondis 0W-20 Full Synthetic Oil & Filter Kit',
      category: 'maintenance',
      catLabel: 'Fluids & Filters',
      badge: '5L + FILTER',
      price: 64.99,
      desc: 'Cold-flow full synthetic motor oil plus high-efficiency spin-on oil filter.',
      img: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'p8',
      name: 'IceBlade Heated Silicone Wiper Pair',
      category: 'maintenance',
      catLabel: 'Wiper Blades',
      badge: 'WINTER BEAM',
      price: 49.99,
      desc: 'Aerodynamic ice-shedding beam blades. Free installation at any Gondis shop.',
      img: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const COUPONS = [
    {
      id: 'c1',
      category: 'tires',
      featured: true,
      icon: '🛞',
      eyebrow: 'INSTANT SAVINGS',
      value: '$80 OFF',
      title: 'SET OF 4 WINTER OR ALL-SEASON TIRES',
      desc: 'Valid on eligible Bridgestone, Blizzak, or Gondis touring tires in Canada.',
      exp: 'Exp. Dec 31, 2026'
    },
    {
      id: 'c2',
      category: 'battery',
      featured: true,
      icon: '🔋',
      eyebrow: 'GET UP TO',
      value: '$55 IN SAVINGS',
      title: 'ON A NORTHSTAR PROPOWER BATTERY',
      desc: 'Free battery installation ($35 CAD value) + $20 instant winter rebate.',
      exp: 'Exp. Dec 31, 2026'
    },
    {
      id: 'c3',
      category: 'oil',
      featured: true,
      icon: '🛢️',
      eyebrow: 'SAVE NOW',
      value: '$15 OFF',
      title: 'ANY FULL SYNTHETIC OIL CHANGE',
      desc: 'Includes new OEM oil filter, 5L synthetic oil, and free courtesy inspection.',
      exp: 'Exp. Dec 31, 2026'
    },
    {
      id: 'c4',
      category: 'alignment',
      featured: true,
      icon: '📏',
      eyebrow: 'LIMITED OFFER',
      value: '$40 OFF',
      title: 'LIFETIME WHEEL ALIGNMENT',
      desc: 'When you purchase two or more eligible winter or all-season tires.',
      exp: 'Exp. Dec 31, 2026'
    },
    {
      id: 'c5',
      category: 'brakes',
      featured: false,
      icon: '🛑',
      eyebrow: 'AXLE SPECIAL',
      value: '$50 OFF',
      title: 'STANDARD OR CERAMIC BRAKE SERVICE',
      desc: 'Valid per axle on pads + coated rotor replacement at participating Canadian shops.',
      exp: 'Exp. Dec 31, 2026'
    },
    {
      id: 'c6',
      category: 'tires',
      featured: false,
      icon: '❄️',
      eyebrow: 'SEASONAL SWAP',
      value: '$25 OFF',
      title: 'WINTER TIRE MOUNT & BALANCE',
      desc: 'Includes TPMS sensor relearn and torque check after 100 km.',
      exp: 'Exp. Dec 31, 2026'
    },
    {
      id: 'c7',
      category: 'brakes',
      featured: false,
      icon: '💧',
      eyebrow: 'SAFETY SPECIAL',
      value: '$20 OFF',
      title: 'BRAKE FLUID EXCHANGE',
      desc: 'Remove moisture and restore crisp pedal response for icy Canadian roads.',
      exp: 'Exp. Dec 31, 2026'
    },
    {
      id: 'c8',
      category: 'oil',
      featured: false,
      icon: '🌧️',
      eyebrow: 'BUNDLE DEAL',
      value: '$15 OFF',
      title: 'ICEBLADE WINTER WIPERS + OIL SERVICE',
      desc: '$5 off per wiper blade plus free installation with any oil change.',
      exp: 'Exp. Dec 31, 2026'
    }
  ];

  const GALLERY_ITEMS = [
    {
      cat: 'diagnostics',
      tag: 'Engine & Diagnostics',
      title: 'Computerized OBD-II Engine Bay Scan — Toronto',
      img: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80'
    },
    {
      cat: 'tires',
      tag: 'Tires & Alignment',
      title: 'Road-Force Winter Tire Balancing — Calgary',
      img: 'https://images.unsplash.com/photo-1578844251758-2f71da64c96f?auto=format&fit=crop&w=900&q=80'
    },
    {
      cat: 'brakes',
      tag: 'Brakes & Undercarriage',
      title: 'Ceramic Brake Pad & Rotor Upgrade — Vancouver',
      img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=900&q=80'
    },
    {
      cat: 'shop',
      tag: 'Shop Bays',
      title: 'Multi-Lift Service Bay — Mississauga, ON',
      img: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=900&q=80'
    },
    {
      cat: 'diagnostics',
      tag: 'Engine & Diagnostics',
      title: 'Cold-Weather Battery & Alternator Testing — Edmonton',
      img: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=900&q=80'
    },
    {
      cat: 'tires',
      tag: 'Tires & Alignment',
      title: '4-Wheel Laser Alignment Calibration — Ottawa',
      img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80'
    },
    {
      cat: 'brakes',
      tag: 'Brakes & Undercarriage',
      title: 'AWD Suspension & Strut Inspection — Montreal',
      img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80'
    },
    {
      cat: 'shop',
      tag: 'Shop Bays',
      title: 'Digital Courtesy Check & Customer Handover — Halifax',
      img: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=900&q=80'
    }
  ];

  const CANADIAN_SHOPS = [
    {
      id: 's1',
      name: 'Gondis Auto Repair — Downtown Toronto',
      city: 'Toronto',
      province: 'ON',
      postal: 'M5V 2T6',
      address: '412 Spadina Ave, Toronto, ON M5V 2T6',
      phone: '(416) 555-0142',
      hours: 'Mon–Sat: 7:30 AM – 7:00 PM',
      pinX: 68,
      pinY: 68
    },
    {
      id: 's2',
      name: 'Gondis Auto Repair — Mississauga Square',
      city: 'Mississauga',
      province: 'ON',
      postal: 'L5B 1M2',
      address: '295 Burnhamthorpe Rd W, Mississauga, ON L5B 1M2',
      phone: '(905) 555-0188',
      hours: 'Mon–Sat: 7:30 AM – 7:00 PM',
      pinX: 64,
      pinY: 72
    },
    {
      id: 's3',
      name: 'Gondis Auto Repair — Ottawa Central',
      city: 'Ottawa',
      province: 'ON',
      postal: 'K1P 1J1',
      address: '880 Bank St, Ottawa, ON K1P 1J1',
      phone: '(613) 555-0134',
      hours: 'Mon–Sat: 8:00 AM – 6:30 PM',
      pinX: 74,
      pinY: 60
    },
    {
      id: 's4',
      name: 'Gondis Auto Repair — Vancouver Broadway',
      city: 'Vancouver',
      province: 'BC',
      postal: 'V6B 1A1',
      address: '1450 W Broadway, Vancouver, BC V6B 1A1',
      phone: '(604) 555-0191',
      hours: 'Mon–Sat: 7:30 AM – 7:00 PM',
      pinX: 14,
      pinY: 54
    },
    {
      id: 's5',
      name: 'Gondis Auto Repair — Calgary Trail',
      city: 'Calgary',
      province: 'AB',
      postal: 'T2P 1J9',
      address: '3210 Macleod Trail SW, Calgary, AB T2P 1J9',
      phone: '(403) 555-0176',
      hours: 'Mon–Sat: 7:30 AM – 6:30 PM',
      pinX: 28,
      pinY: 56
    },
    {
      id: 's6',
      name: 'Gondis Auto Repair — Edmonton North',
      city: 'Edmonton',
      province: 'AB',
      postal: 'T5J 2Z2',
      address: '10420 109 St NW, Edmonton, AB T5J 2Z2',
      phone: '(780) 555-0165',
      hours: 'Mon–Sat: 8:00 AM – 6:30 PM',
      pinX: 31,
      pinY: 42
    },
    {
      id: 's7',
      name: 'Gondis Auto Repair — Montreal Westmount',
      city: 'Montreal',
      province: 'QC',
      postal: 'H3B 2Y5',
      address: '1180 Rue Saint-Jacques, Montreal, QC H3B 2Y5',
      phone: '(514) 555-0129',
      hours: 'Mon–Sat: 7:30 AM – 6:30 PM',
      pinX: 80,
      pinY: 58
    },
    {
      id: 's8',
      name: 'Gondis Auto Repair — Halifax Harbour',
      city: 'Halifax',
      province: 'NS',
      postal: 'B3J 2K9',
      address: '2150 Robie St, Halifax, NS B3J 2K9',
      phone: '(902) 555-0153',
      hours: 'Mon–Sat: 8:00 AM – 6:00 PM',
      pinX: 91,
      pinY: 52
    }
  ];

  // --------------------------------------------------------------------------
  // 2. State & Helpers
  // --------------------------------------------------------------------------
  let cart = JSON.parse(localStorage.getItem('gondis_cart') || '[]');
  let myVehicle = localStorage.getItem('gondis_vehicle') || '';
  let myShopId = localStorage.getItem('gondis_shop_id') || 's1';
  let currentGalleryList = [...GALLERY_ITEMS];
  let lightboxIndex = 0;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function showToast(msg) {
    const toast = $('#toast');
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toast.classList.remove('is-visible'), 3200);
  }

  function formatCAD(num) {
    return `$${Number(num).toFixed(2)} CAD`;
  }

  // --------------------------------------------------------------------------
  // 3. Desktop Mega-Menu & Mobile Drawer
  // --------------------------------------------------------------------------
  const megaMenu = $('#megaMenu');
  const megaMenuContent = $('#megaMenuContent');
  const megaTriggers = $$('.nav-item.has-mega');
  let megaCloseTimer = null;

  function openMega(key) {
    const data = MEGA_MENUS[key];
    if (!data) return;
    megaTriggers.forEach(el => el.classList.toggle('is-active', el.dataset.mega === key));
    megaMenuContent.innerHTML = `
      <div class="mega-menu__media"><img src="${data.img}" alt="${data.title}" /></div>
      <div class="mega-menu__center">
        <h4>${data.title}</h4>
        <div class="mega-links-grid">
          ${data.links.map(l => `
            <a href="${l.href}" class="mega-link-item">
              <span class="mega-link-icon">${l.icon}</span>
              <span>${l.label}</span>
            </a>
          `).join('')}
        </div>
      </div>
      <div class="mega-menu__right">
        <h4>${data.ctaTitle}</h4>
        <p>${data.ctaCopy}</p>
        <button class="btn-red btn-block" data-modal="booking-modal">${data.ctaBtn}</button>
      </div>
    `;
    megaMenu.classList.add('is-open');
    megaMenu.setAttribute('aria-hidden', 'false');
  }

  function closeMega() {
    megaMenu.classList.remove('is-open');
    megaMenu.setAttribute('aria-hidden', 'true');
    megaTriggers.forEach(el => el.classList.remove('is-active'));
  }

  megaTriggers.forEach(item => {
    item.addEventListener('mouseenter', () => {
      clearTimeout(megaCloseTimer);
      openMega(item.dataset.mega);
    });
    item.addEventListener('mouseleave', () => {
      megaCloseTimer = setTimeout(closeMega, 180);
    });
  });

  megaMenu.addEventListener('mouseenter', () => clearTimeout(megaCloseTimer));
  megaMenu.addEventListener('mouseleave', () => {
    megaCloseTimer = setTimeout(closeMega, 180);
  });
  megaMenu.addEventListener('click', e => {
    if (e.target.closest('a')) closeMega();
  });

  // Mobile Drawer
  const mobileMenuBtn = $('#mobileMenuBtn');
  const mobileDrawer = $('#mobileDrawer');
  const mobileDrawerBackdrop = $('#mobileDrawerBackdrop');
  const mobileDrawerClose = $('#mobileDrawerClose');

  function toggleMobileDrawer(open) {
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawerBackdrop.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
  }

  mobileMenuBtn.addEventListener('click', () => toggleMobileDrawer(true));
  mobileDrawerClose.addEventListener('click', () => toggleMobileDrawer(false));
  mobileDrawerBackdrop.addEventListener('click', () => toggleMobileDrawer(false));

  $$('.mobile-acc-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const panel = btn.nextElementSibling;
      const isOpen = panel.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
      btn.querySelector('span').textContent = isOpen ? '−' : '+';
    });
  });

  $$('.mobile-drawer a').forEach(link => {
    link.addEventListener('click', () => toggleMobileDrawer(false));
  });

  // --------------------------------------------------------------------------
  // 4. Hero Location Card & City Chips
  // --------------------------------------------------------------------------
  const heroForm = $('#heroLocationForm');
  const heroInput = $('#heroPostalInput');
  const heroTip = $('#heroValidationTip');

  heroForm.addEventListener('submit', e => {
    e.preventDefault();
    const val = heroInput.value.trim();
    if (val.length < 2) {
      heroTip.classList.add('is-visible');
      heroInput.focus();
      return;
    }
    heroTip.classList.remove('is-visible');
    filterShops(val);
    $('#locator').scrollIntoView({ behavior: 'smooth' });
    showToast(`Showing Canadian Gondis shops near "${val}"`);
  });

  heroInput.addEventListener('input', () => heroTip.classList.remove('is-visible'));

  $('#heroUseLocationBtn').addEventListener('click', () => {
    heroInput.value = 'Toronto, ON M5V 2T6';
    heroTip.classList.remove('is-visible');
    filterShops('Toronto');
    $('#locator').scrollIntoView({ behavior: 'smooth' });
    showToast('Location set to Toronto, ON (M5V 2T6)');
  });

  $$('.city-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      const city = chip.dataset.city;
      heroInput.value = city;
      filterShops(city);
      $('#locator').scrollIntoView({ behavior: 'smooth' });
      showToast(`Filtered shops in ${city}, Canada`);
    });
  });

  // --------------------------------------------------------------------------
  // 5. Responsive Carousels
  // --------------------------------------------------------------------------
  function initCarousel(wrapperSelector, trackId, dotsId) {
    const wrapper = $(wrapperSelector);
    const track = $(trackId);
    const dotsContainer = $(dotsId);
    if (!wrapper || !track) return;

    const cards = Array.from(track.children);
    let currentIndex = 0;

    function getPerView() {
      if (window.innerWidth <= 767) return 1;
      if (window.innerWidth <= 1023) return 2;
      return 3;
    }

    function update() {
      const perView = getPerView();
      const maxIndex = Math.max(0, cards.length - perView);
      if (currentIndex > maxIndex) currentIndex = maxIndex;

      const cardWidth = cards[0].getBoundingClientRect().width;
      const gap = 22;
      track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;

      // Render dots
      const dotCount = maxIndex + 1;
      dotsContainer.innerHTML = '';
      for (let i = 0; i < dotCount; i++) {
        const dot = document.createElement('button');
        dot.className = `carousel-dot ${i === currentIndex ? 'is-active' : ''}`;
        dot.setAttribute('aria-label', `Slide ${i + 1}`);
        dot.addEventListener('click', () => {
          currentIndex = i;
          update();
        });
        dotsContainer.appendChild(dot);
      }
    }

    $('.carousel-arrow--prev', wrapper).addEventListener('click', () => {
      const maxIndex = Math.max(0, cards.length - getPerView());
      currentIndex = currentIndex <= 0 ? maxIndex : currentIndex - 1;
      update();
    });

    $('.carousel-arrow--next', wrapper).addEventListener('click', () => {
      const maxIndex = Math.max(0, cards.length - getPerView());
      currentIndex = currentIndex >= maxIndex ? 0 : currentIndex + 1;
      update();
    });

    window.addEventListener('resize', update);
    update();
  }

  initCarousel('[data-carousel="repair"]', '#repairCarouselTrack', '#repairCarouselDots');
  initCarousel('[data-carousel="complimentary"]', '#compCarouselTrack', '#compCarouselDots');

  // --------------------------------------------------------------------------
  // 6. Symptom Checker
  // --------------------------------------------------------------------------
  $$('.symptom-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.symptom-tab').forEach(t => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      const data = SYMPTOMS[tab.dataset.symptom];
      $('#symptomResult').innerHTML = `
        <p><strong>Symptom:</strong> ${data.symptom}</p>
        <p><strong>Possible Service:</strong> <button class="link-red" data-modal="booking-modal" data-service="${data.service}">${data.service} &rsaquo;</button></p>
        <p class="symptom-note">${data.note}</p>
      `;
    });
  });

  // --------------------------------------------------------------------------
  // 7. Combined Shop Feature & Cart Drawer
  // --------------------------------------------------------------------------
  const shopGrid = $('#shopProductGrid');

  function renderProducts(category = 'all') {
    const items = category === 'all' ? SHOP_PRODUCTS : SHOP_PRODUCTS.filter(p => p.category === category);
    shopGrid.innerHTML = items.map(p => `
      <article class="product-card">
        <div class="product-card__img">
          <img src="${p.img}" alt="${p.name}" loading="lazy" />
          <span class="product-badge">${p.badge}</span>
        </div>
        <div class="product-card__body">
          <span class="product-card__cat">${p.catLabel}</span>
          <h3 class="product-card__title">${p.name}</h3>
          <p class="product-card__desc">${p.desc}</p>
          <div class="product-card__footer">
            <span class="product-price">$${p.price.toFixed(2)}</span>
            <button class="btn-red btn-sm add-to-cart-btn" data-id="${p.id}">ADD TO CART</button>
          </div>
        </div>
      </article>
    `).join('');
  }

  $$('.shop-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.shop-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderProducts(btn.dataset.category);
    });
  });

  function updateCartUI() {
    localStorage.setItem('gondis_cart', JSON.stringify(cart));
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    $('#cartCountBadge').textContent = totalQty;
    $('#drawerCartCount').textContent = totalQty;
    $('#shopToolbarCartCount').textContent = totalQty;
    $('#cartSubtotal').textContent = formatCAD(subtotal);

    const container = $('#cartItemsContainer');
    if (cart.length === 0) {
      container.innerHTML = '<p style="color:#666;text-align:center;margin-top:40px;">Your Gondis Parts &amp; Tire Cart is empty.</p>';
      return;
    }

    container.innerHTML = cart.map(item => `
      <div class="cart-item">
        <img src="${item.img}" alt="${item.name}" />
        <div class="cart-item__info">
          <h4>${item.name}</h4>
          <div><strong>$${item.price.toFixed(2)} CAD</strong></div>
          <div class="cart-item__qty">
            <button data-cart-op="dec" data-id="${item.id}" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button data-cart-op="inc" data-id="${item.id}" aria-label="Increase quantity">+</button>
            <button data-cart-op="rm" data-id="${item.id}" style="margin-left:8px;width:auto;padding:0 6px;font-size:11px;">Remove</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  shopGrid.addEventListener('click', e => {
    const btn = e.target.closest('.add-to-cart-btn');
    if (!btn) return;
    const prod = SHOP_PRODUCTS.find(p => p.id === btn.dataset.id);
    if (!prod) return;
    const existing = cart.find(c => c.id === prod.id);
    if (existing) existing.qty += 1;
    else cart.push({ ...prod, qty: 1 });
    updateCartUI();
    showToast(`Added "${prod.name}" to cart`);
  });

  $('#cartItemsContainer').addEventListener('click', e => {
    const btn = e.target.closest('[data-cart-op]');
    if (!btn) return;
    const id = btn.dataset.id;
    const op = btn.dataset.cartOp;
    const idx = cart.findIndex(c => c.id === id);
    if (idx === -1) return;
    if (op === 'inc') cart[idx].qty += 1;
    else if (op === 'dec') {
      cart[idx].qty -= 1;
      if (cart[idx].qty <= 0) cart.splice(idx, 1);
    } else if (op === 'rm') {
      cart.splice(idx, 1);
    }
    updateCartUI();
  });

  const cartDrawer = $('#cartDrawer');
  const cartBackdrop = $('#cartBackdrop');

  function toggleCart(open) {
    cartDrawer.classList.toggle('is-open', open);
    cartBackdrop.classList.toggle('is-open', open);
    cartDrawer.setAttribute('aria-hidden', String(!open));
  }

  $('#cartTriggerBtn').addEventListener('click', () => toggleCart(true));
  $('#openCartFromShop').addEventListener('click', () => toggleCart(true));
  $('#cartCloseBtn').addEventListener('click', () => toggleCart(false));
  cartBackdrop.addEventListener('click', () => toggleCart(false));

  $('#cartCheckoutBtn').addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Add a tire or part to your cart first!');
      return;
    }
    toggleCart(false);
    openModal('booking-modal', { service: 'Parts / Tire Pickup & Installation' });
  });

  renderProducts('all');
  updateCartUI();

  // --------------------------------------------------------------------------
  // 8. Coupons & Deals
  // --------------------------------------------------------------------------
  const couponsGrid = $('#couponsGrid');

  function renderCoupons(cat = 'all') {
    const list = cat === 'all' ? COUPONS.filter(c => c.featured) : COUPONS.filter(c => c.category === cat);
    const titles = {
      all: 'ACT FAST - FEATURED OFFERS',
      tires: 'TIRE COUPONS & DEALS (CANADA)',
      oil: 'OIL CHANGE & WIPER OFFERS',
      brakes: 'BRAKE REPAIR COUPONS',
      battery: 'BATTERY & ELECTRICAL OFFERS',
      alignment: 'WHEEL ALIGNMENT DEALS'
    };
    $('#offersBandTitle').textContent = titles[cat] || 'FEATURED OFFERS';

    couponsGrid.innerHTML = list.map(c => `
      <article class="coupon-card">
        <div class="coupon-card__tab">${c.icon}</div>
        <span class="coupon-card__eyebrow">${c.eyebrow}</span>
        <div class="coupon-card__value">${c.value}</div>
        <h4 class="coupon-card__title">${c.title}</h4>
        <p class="coupon-card__desc">${c.desc}</p>
        <div class="coupon-card__tear"></div>
        <div class="coupon-card__actions">
          <button class="btn-red btn-sm" data-modal="coupon-send-modal" data-coupon="${c.id}">SEND TO ME</button>
          <button class="btn-outline-dark btn-sm print-coupon-btn" data-coupon="${c.id}">PRINT</button>
        </div>
        <button class="coupon-card__details-btn" data-modal="offer-details-modal" data-coupon="${c.id}">SEE DETAILS</button>
        <span class="coupon-card__exp">🕒 ${c.exp}</span>
      </article>
    `).join('');
  }

  $$('.offer-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      $$('.offer-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderCoupons(tab.dataset.offerCat);
    });
  });

  couponsGrid.addEventListener('click', e => {
    const printBtn = e.target.closest('.print-coupon-btn');
    if (printBtn) {
      const c = COUPONS.find(x => x.id === printBtn.dataset.coupon);
      showToast(`Coupon "${c.value} — ${c.title}" ready for print/in-store scan!`);
    }
  });

  renderCoupons('all');

  // --------------------------------------------------------------------------
  // 9. Photo Gallery & Lightbox
  // --------------------------------------------------------------------------
  const galleryGrid = $('#galleryGrid');
  const lightboxBackdrop = $('#lightboxBackdrop');

  function renderGallery(cat = 'all') {
    currentGalleryList = cat === 'all' ? [...GALLERY_ITEMS] : GALLERY_ITEMS.filter(g => g.cat === cat);
    galleryGrid.innerHTML = currentGalleryList.map((g, idx) => `
      <div class="gallery-item" data-gidx="${idx}" tabindex="0" role="button" aria-label="View ${g.title}">
        <img src="${g.img}" alt="${g.title}" loading="lazy" />
        <div class="gallery-item__overlay">
          <span>${g.tag}</span>
          <h4>${g.title}</h4>
        </div>
      </div>
    `).join('');
  }

  $$('.gallery-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      $$('.gallery-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.gallery);
    });
  });

  function openLightbox(index) {
    lightboxIndex = index;
    const item = currentGalleryList[lightboxIndex];
    if (!item) return;
    $('#lightboxImg').src = item.img;
    $('#lightboxImg').alt = item.title;
    $('#lightboxCaption').textContent = `${item.tag} — ${item.title}`;
    lightboxBackdrop.classList.add('is-open');
    lightboxBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeLightbox() {
    lightboxBackdrop.classList.remove('is-open');
    lightboxBackdrop.setAttribute('aria-hidden', 'true');
  }

  galleryGrid.addEventListener('click', e => {
    const item = e.target.closest('.gallery-item');
    if (item) openLightbox(Number(item.dataset.gidx));
  });

  $('#lightboxClose').addEventListener('click', closeLightbox);
  lightboxBackdrop.addEventListener('click', e => {
    if (e.target === lightboxBackdrop) closeLightbox();
  });
  $('#lightboxPrev').addEventListener('click', () => {
    openLightbox((lightboxIndex - 1 + currentGalleryList.length) % currentGalleryList.length);
  });
  $('#lightboxNext').addEventListener('click', () => {
    openLightbox((lightboxIndex + 1) % currentGalleryList.length);
  });

  renderGallery('all');

  // --------------------------------------------------------------------------
  // 10. Canadian Shop Locator
  // --------------------------------------------------------------------------
  function selectShop(shopId) {
    myShopId = shopId;
    localStorage.setItem('gondis_shop_id', shopId);
    const shop = CANADIAN_SHOPS.find(s => s.id === shopId) || CANADIAN_SHOPS[0];
    $('#myStoreDisplay').textContent = `${shop.city}, ${shop.province}`;

    $$('.shop-row').forEach(r => r.classList.toggle('is-selected', r.dataset.shopId === shopId));
    $$('.map-pin').forEach(p => p.classList.toggle('is-active', p.dataset.shopId === shopId));

    $('#mapSelectedCard').innerHTML = `
      <h4>${shop.name}</h4>
      <p>${shop.address} &bull; ${shop.phone}</p>
      <p style="margin-top:4px;"><strong>${shop.hours}</strong></p>
    `;
  }

  function renderShops(list) {
    const listEl = $('#locatorShopList');
    const pinsEl = $('#mapPinsContainer');

    if (list.length === 0) {
      listEl.innerHTML = '<p style="padding:18px;color:#666;">No Canadian Gondis shop matched that query. Try Toronto, Vancouver, Calgary, Ottawa, Montreal, or Halifax.</p>';
      pinsEl.innerHTML = '';
      return;
    }

    listEl.innerHTML = list.map(s => `
      <div class="shop-row ${s.id === myShopId ? 'is-selected' : ''}" data-shop-id="${s.id}">
        <div class="shop-row__top">
          <h4>${s.name}</h4>
          <span class="shop-status">OPEN TODAY</span>
        </div>
        <p>${s.address}</p>
        <p>${s.phone} &bull; ${s.hours}</p>
        <div class="shop-row__actions">
          <button class="btn-red btn-sm" data-modal="booking-modal" data-shop="${s.name}">BOOK HERE</button>
          <button class="btn-outline-dark btn-sm set-my-shop-btn" data-shop-id="${s.id}">SET AS MY SHOP</button>
        </div>
      </div>
    `).join('');

    pinsEl.innerHTML = list.map(s => `
      <button class="map-pin ${s.id === myShopId ? 'is-active' : ''}" style="left:${s.pinX}%;top:${s.pinY}%;" data-shop-id="${s.id}" title="${s.name}">
        ${s.city}
      </button>
    `).join('');

    const activeInList = list.find(s => s.id === myShopId) || list[0];
    selectShop(activeInList.id);
  }

  function filterShops(query) {
    const q = (query || '').trim().toLowerCase();
    if (!q || q === 'all') {
      renderShops(CANADIAN_SHOPS);
      return;
    }
    const filtered = CANADIAN_SHOPS.filter(s =>
      s.city.toLowerCase().includes(q) ||
      s.province.toLowerCase().includes(q) ||
      s.postal.toLowerCase().includes(q) ||
      s.name.toLowerCase().includes(q)
    );
    renderShops(filtered);
  }

  $('#locatorSearchForm').addEventListener('submit', e => {
    e.preventDefault();
    filterShops($('#locatorSearchInput').value);
  });

  $('#locatorResetBtn').addEventListener('click', () => {
    $('#locatorSearchInput').value = '';
    $$('.city-pill').forEach(p => p.classList.toggle('active', p.dataset.locCity === 'all'));
    filterShops('all');
  });

  $$('.city-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      $$('.city-pill').forEach(p => p.classList.remove('active'));
      pill.classList.add('active');
      const city = pill.dataset.locCity;
      $('#locatorSearchInput').value = city === 'all' ? '' : city;
      filterShops(city);
    });
  });

  $('#locatorShopList').addEventListener('click', e => {
    const setBtn = e.target.closest('.set-my-shop-btn');
    if (setBtn) {
      selectShop(setBtn.dataset.shopId);
      showToast('Preferred Canadian Gondis shop updated!');
      return;
    }
    const row = e.target.closest('.shop-row');
    if (row && !e.target.closest('button')) selectShop(row.dataset.shopId);
  });

  $('#mapPinsContainer').addEventListener('click', e => {
    const pin = e.target.closest('.map-pin');
    if (pin) selectShop(pin.dataset.shopId);
  });

  renderShops(CANADIAN_SHOPS);

  // --------------------------------------------------------------------------
  // 11. FAQs, Cookie Bar, Footer Form & Modals
  // --------------------------------------------------------------------------
  $$('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // Cookie Bar
  const cookieBar = $('#cookieBar');
  if (localStorage.getItem('gondis_cookie_ok') === '1') {
    cookieBar.classList.add('is-hidden');
  }
  $('#cookieAcceptBtn').addEventListener('click', () => {
    localStorage.setItem('gondis_cookie_ok', '1');
    cookieBar.classList.add('is-hidden');
  });
  $('#cookieCloseBtn').addEventListener('click', () => cookieBar.classList.add('is-hidden'));

  // Footer Coupon Form
  $('#footerCouponForm').addEventListener('submit', e => {
    e.preventDefault();
    const email = $('#footerCouponEmail').value.trim();
    if (email) {
      showToast(`Coupons sent to ${email}!`);
      e.target.reset();
    }
  });

  // My Garage Init
  if (myVehicle) $('#myGarageDisplay').textContent = myVehicle;

  // Universal Modal System
  const modalBackdrop = $('#modalBackdrop');
  const modalTitle = $('#modalTitle');
  const modalBody = $('#modalBody');

  function openModal(type, meta = {}) {
    const currentShop = CANADIAN_SHOPS.find(s => s.id === myShopId) || CANADIAN_SHOPS[0];

    if (type === 'booking-modal') {
      modalTitle.textContent = 'SCHEDULE APPOINTMENT — GONDIS CANADA';
      modalBody.innerHTML = `
        <form id="modalBookingForm">
          <div class="form-group">
            <label>Canadian Shop Location</label>
            <select id="bookShop">
              ${CANADIAN_SHOPS.map(s => `<option value="${s.name}" ${(meta.shop === s.name || s.id === myShopId) ? 'selected' : ''}>${s.name} (${s.postal})</option>`).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>Service Needed</label>
            <select id="bookService">
              ${['Tire Repair', 'Brake Repair', 'Transmission Service & Repair', 'Engine Diagnostics', 'Wheel Alignment', 'Steering & Suspension', 'A/C & Cooling System Repair', 'Parts / Tire Pickup & Installation'].map(srv =>
                `<option value="${srv}" ${meta.service === srv ? 'selected' : ''}>${srv}</option>`
              ).join('')}
            </select>
          </div>
          <div class="form-group">
            <label>Your Vehicle (Year / Make / Model)</label>
            <input type="text" id="bookVehicle" value="${myVehicle || '2022 Toyota RAV4 AWD'}" required />
          </div>
          <div class="form-group">
            <label>Preferred Date</label>
            <input type="date" id="bookDate" required />
          </div>
          <div class="form-group">
            <label>Full Name &amp; Canadian Phone</label>
            <input type="text" id="bookContact" placeholder="e.g. Alex Patel — (416) 555-0190" required />
          </div>
          <button type="submit" class="btn-red btn-block">CONFIRM APPOINTMENT</button>
        </form>
      `;
      const dateInput = $('#bookDate');
      dateInput.valueAsDate = new Date(Date.now() + 86400000);
      $('#modalBookingForm').addEventListener('submit', e => {
        e.preventDefault();
        closeModal();
        showToast(`Appointment confirmed at ${$('#bookShop').value}!`);
      });
    } else if (type === 'garage-modal') {
      modalTitle.textContent = 'MY GARAGE — ADD YOUR VEHICLE';
      modalBody.innerHTML = `
        <form id="modalGarageForm">
          <div class="form-group">
            <label>Year</label>
            <select id="vehYear">
              <option>2026</option><option>2025</option><option selected>2024</option><option>2023</option><option>2022</option><option>2021</option><option>2020</option>
            </select>
          </div>
          <div class="form-group">
            <label>Make</label>
            <input type="text" id="vehMake" placeholder="e.g. Honda, Toyota, Ford, Subaru" value="Honda" required />
          </div>
          <div class="form-group">
            <label>Model</label>
            <input type="text" id="vehModel" placeholder="e.g. CR-V AWD, F-150, Civic" value="CR-V AWD" required />
          </div>
          <button type="submit" class="btn-red btn-block">SAVE TO MY GARAGE</button>
        </form>
      `;
      $('#modalGarageForm').addEventListener('submit', e => {
        e.preventDefault();
        myVehicle = `${$('#vehYear').value} ${$('#vehMake').value.trim()} ${$('#vehModel').value.trim()}`;
        localStorage.setItem('gondis_vehicle', myVehicle);
        $('#myGarageDisplay').textContent = myVehicle;
        closeModal();
        showToast(`Saved "${myVehicle}" to My Garage!`);
      });
    } else if (type === 'financing-modal') {
      modalTitle.textContent = 'GONDIS CANADA FINANCING & WARRANTY';
      modalBody.innerHTML = `
        <p><strong>6, 9, or 12-Months Special Financing*</strong> on purchases of $299 CAD or more at all Gondis Complete Auto Care locations across Canada.</p>
        <ul>
          <li>Save 5% on your first tire or repair purchase†</li>
          <li>Nationwide Canadian Service Warranty: 24 months / 40,000 km</li>
          <li>Accepted in Toronto, Vancouver, Calgary, Edmonton, Ottawa, Montreal &amp; Halifax</li>
        </ul>
        <button class="btn-red btn-block" id="modalApplyFinBtn">APPLY IN 60 SECONDS</button>
      `;
      $('#modalApplyFinBtn').addEventListener('click', () => {
        closeModal();
        showToast('Pre-qualification request started — check your email!');
      });
    } else if (type === 'signin-modal') {
      modalTitle.textContent = 'SIGN IN TO MY GONDIS ACCOUNT';
      modalBody.innerHTML = `
        <form id="modalSignInForm">
          <div class="form-group">
            <label>Email Address</label>
            <input type="email" placeholder="driver@example.ca" required />
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" required />
          </div>
          <button type="submit" class="btn-red btn-block">SIGN IN</button>
        </form>
      `;
      $('#modalSignInForm').addEventListener('submit', e => {
        e.preventDefault();
        $('#accountLabel').textContent = 'My Account';
        closeModal();
        showToast('Signed in to Gondis Canada!');
      });
    } else if (type === 'coupon-send-modal') {
      const c = COUPONS.find(x => x.id === meta.coupon) || COUPONS[0];
      modalTitle.textContent = `SEND COUPON: ${c.value}`;
      modalBody.innerHTML = `
        <p>Receive <strong>${c.value} — ${c.title}</strong> by email or SMS to show at ${currentShop.name}.</p>
        <form id="sendCouponForm">
          <div class="form-group">
            <label>Email or Canadian Mobile Number</label>
            <input type="text" placeholder="you@example.ca or (416) 555-0199" required />
          </div>
          <button type="submit" class="btn-red btn-block">SEND COUPON NOW</button>
        </form>
      `;
      $('#sendCouponForm').addEventListener('submit', e => {
        e.preventDefault();
        closeModal();
        showToast(`Coupon "${c.value}" sent!`);
      });
    } else if (type === 'offer-details-modal') {
      const c = COUPONS.find(x => x.id === meta.coupon) || COUPONS[0];
      modalTitle.textContent = `${c.value} — OFFER DETAILS`;
      modalBody.innerHTML = `
        <p><strong>${c.title}</strong></p>
        <p>${c.desc}</p>
        <p style="font-size:13px;color:#555;">Valid at all participating Gondis Complete Auto Care locations in Canada through December 31, 2026. Cannot be combined with other tire rebates. Plus applicable provincial environmental fees &amp; taxes.</p>
        <button class="btn-red btn-block" data-modal="booking-modal">BOOK WITH THIS OFFER</button>
      `;
    } else if (type === 'service-info-modal') {
      const title = meta.info || 'Auto Repair Service';
      modalTitle.textContent = title.toUpperCase();
      modalBody.innerHTML = `
        <p>At <strong>Gondis Auto Repair Canada</strong>, our Red Seal certified technicians perform ${title} using OEM-grade parts and digital inspection reporting.</p>
        <ul>
          <li>Transparent written CAD estimate before work begins</li>
          <li>Backed by our 24-month / 40,000 km Nationwide Canadian Warranty</li>
          <li>Complimentary Courtesy Check included with every visit</li>
        </ul>
        <button class="btn-red btn-block" data-modal="booking-modal" data-service="${title}">SCHEDULE ${title.toUpperCase()}</button>
      `;
    }

    modalBackdrop.classList.add('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeModal() {
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.setAttribute('aria-hidden', 'true');
  }

  document.addEventListener('click', e => {
    const trigger = e.target.closest('[data-modal]');
    if (trigger) {
      e.preventDefault();
      openModal(trigger.dataset.modal, {
        service: trigger.dataset.service,
        shop: trigger.dataset.shop,
        coupon: trigger.dataset.coupon,
        info: trigger.dataset.info
      });
    }
    const scrollBtn = e.target.closest('[data-scroll]');
    if (scrollBtn) {
      const target = $(scrollBtn.dataset.scroll);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    }
  });

  $('#modalCloseBtn').addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', e => {
    if (e.target === modalBackdrop) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeModal();
      closeLightbox();
      closeMega();
      toggleCart(false);
      toggleMobileDrawer(false);
    }
  });

  // --------------------------------------------------------------------------
  // 12. Scroll Reveal Animations (IntersectionObserver)
  // --------------------------------------------------------------------------
  const animElements = $$('.animate-on-scroll');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    animElements.forEach(el => observer.observe(el));
  } else {
    animElements.forEach(el => el.classList.add('is-visible'));
  }
})();
