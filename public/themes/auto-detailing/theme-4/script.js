/* ==========================================================================
   KIMO AUTO — Auto Detailing & Auto Mechs Repair (Canada)
   Interactive Application Logic (Vanilla JS)
   ========================================================================== */

(() => {
  'use strict';

  // ------------------------------------------------------------------------
  // DATA CATALOGS
  // ------------------------------------------------------------------------
  const SERVICES_DATA = {
    exterior: [
      {
        title: 'Hand Wash & Foam Bath',
        tag: 'Exterior',
        desc: 'Two-bucket pH-neutral snow foam hand wash, plush microfiber dry, and winter salt undercarriage rinse.',
        price: '$65 CAD',
        img: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=800&q=80',
        focus: 'Exterior & Interior Detailing'
      },
      {
        title: 'Paint Decontamination & Clay Bar',
        tag: 'Exterior',
        desc: 'Iron fallout remover and fine-grade clay bar treatment to strip embedded brake dust, tar, and rail dust.',
        price: '$125 CAD',
        img: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=800&q=80',
        focus: 'Exterior & Interior Detailing'
      },
      {
        title: 'Paint Polishing & Carnauba Wax',
        tag: 'Exterior',
        desc: 'Single-stage gloss enhancement polish sealed with hydrophobic Brazilian carnauba or synthetic polymer wax.',
        price: '$165 CAD',
        img: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
        focus: 'Exterior & Interior Detailing'
      }
    ],
    interior: [
      {
        title: 'Interior Deep Cleaning',
        tag: 'Interior',
        desc: 'Compressed-air crevice blowout, steam sanitization of vents/dash, UV matte dressing, and deep carpet extraction.',
        price: '$145 CAD',
        img: 'https://images.unsplash.com/photo-1552930294-6b595f4c2974?auto=format&fit=crop&w=800&q=80',
        focus: 'Exterior & Interior Detailing'
      },
      {
        title: 'Seat Shampooing & Stain Removal',
        tag: 'Interior',
        desc: 'Hot-water extraction shampooing for cloth seats & mats, removing Canadian winter salt stains and coffee spills.',
        price: '$135 CAD',
        img: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=800&q=80',
        focus: 'Exterior & Interior Detailing'
      },
      {
        title: 'Leather Conditioning & Odor Ozone',
        tag: 'Interior',
        desc: 'pH-balanced leather pore cleanse, satin balm nourishment, and cabin ozone odor neutralization.',
        price: '$115 CAD',
        img: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80',
        focus: 'Exterior & Interior Detailing'
      }
    ],
    correction: [
      {
        title: 'Scratch & Swirl Removal',
        tag: 'Paint Correction',
        desc: 'Dual-action machine compounding to eliminate spiderwebbing, car-wash swirls, and light clear-coat scratches.',
        price: '$349 CAD',
        img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80',
        focus: 'Paint Correction & Polishing'
      },
      {
        title: 'Multi-Stage Machine Polishing',
        tag: 'Paint Correction',
        desc: '2-to-3 stage rotary and DA jeweling polish restoring up to 95% optical clarity and mirror-depth gloss.',
        price: '$549 CAD',
        img: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=800&q=80',
        focus: 'Paint Correction & Polishing'
      },
      {
        title: 'Clear-Coat Paint Restoration',
        tag: 'Paint Correction',
        desc: 'Oxidation removal, wet-sanding touch-ups, and ceramic sealant lock-in for weathered or dark-paint vehicles.',
        price: '$449 CAD',
        img: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=800&q=80',
        focus: 'Paint Correction & Polishing'
      }
    ],
    ppf: [
      {
        title: 'Full-Body PPF Shield',
        tag: 'PPF Protection',
        desc: '8-mil self-healing optical urethane wrap covering every painted panel against gravel, road salt, and rock chips.',
        price: '$4,200 CAD',
        img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80',
        focus: 'PPF (Paint Protection Film)'
      },
      {
        title: 'Partial PPF (Front Track Pack)',
        tag: 'PPF Protection',
        desc: 'Full front bumper, hood, fenders, mirror caps, and rocker panels wrapped with seamless wrapped edges.',
        price: '$1,450 CAD',
        img: 'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=800&q=80',
        focus: 'PPF (Paint Protection Film)'
      },
      {
        title: 'Headlight & Door Edge PPF',
        tag: 'PPF Protection',
        desc: 'Impact-resistant UV film for polycarbonate headlights plus invisible door edge and handle cup guards.',
        price: '$240 CAD',
        img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
        focus: 'PPF (Paint Protection Film)'
      }
    ],
    specialty: [
      {
        title: 'Engine Bay Cleaning & Dressing',
        tag: 'Specialty',
        desc: 'Safe low-pressure degreasing, sensor masking, steam rinse, and OEM satin plastic & hose conditioning.',
        price: '$65 CAD',
        img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80',
        focus: 'Exterior & Interior Detailing'
      },
      {
        title: 'Headlight Restoration',
        tag: 'Specialty',
        desc: 'Multi-grit wet sanding, optical compounding, and permanent UV ceramic clear-coat to restore night visibility.',
        price: '$85 CAD',
        img: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=800&q=80',
        focus: 'Paint Correction & Polishing'
      },
      {
        title: 'Wheel Detailing & Glass Treatment',
        tag: 'Specialty',
        desc: 'Barrel & caliper iron decontamination, tire satin gel, and hydrophobic rain-repellent windshield coating.',
        price: '$110 CAD',
        img: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
        focus: 'Exterior & Interior Detailing'
      }
    ],
    mechs: [
      {
        title: 'Red Seal Brake & Rotor Service',
        tag: 'Auto Mechs',
        desc: 'OEM-spec ceramic pads, coated anti-rust rotors for Canadian winters, caliper slide lubrication, and fluid flush.',
        price: '$320 CAD',
        img: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
        focus: 'Auto Mechs Repair & Diagnostics'
      },
      {
        title: 'Synthetic Oil & 40-Pt Inspection',
        tag: 'Auto Mechs',
        desc: 'Full synthetic 0W-20/5W-30 oil & OEM filter change plus battery, suspension, tire, and underbody rust check.',
        price: '$119 CAD',
        img: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=800&q=80',
        focus: 'Auto Mechs Repair & Diagnostics'
      },
      {
        title: 'Luxury European Diagnostics',
        tag: 'Auto Mechs',
        desc: 'Factory-level OBD-II scan, AC recharge, alternator/starter repair, and suspension alignment for BMW, Audi & MB.',
        price: '$149 CAD',
        img: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?auto=format&fit=crop&w=800&q=80',
        focus: 'Auto Mechs Repair & Diagnostics'
      }
    ]
  };

  const VEHICLE_MULTIPLIERS = {
    Sedan: 1.0,
    SUV: 1.2,
    Hatchback: 0.95,
    Luxury: 1.35
  };

  const PACKAGES_DATA = [
    {
      id: 'basic',
      name: 'Basic',
      subtitle: 'Exterior wash + interior vacuum',
      basePrice: 119,
      durationHrs: 1.5,
      img: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=800&q=80',
      badge: '',
      features: [
        'pH-neutral snow foam hand wash',
        'Wheel faces & tire satin dressing',
        'Full cabin & trunk vacuuming',
        'Interior glass & dash wipe-down'
      ]
    },
    {
      id: 'premium',
      name: 'Premium',
      subtitle: 'Interior + exterior deep cleaning',
      basePrice: 229,
      durationHrs: 3.5,
      img: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=800&q=80',
      badge: 'Most Popular',
      featured: true,
      features: [
        'Everything in Basic + clay bar decon',
        'Hot-water seat & carpet shampooing',
        'Leather clean & UV conditioning',
        '6-month SiO2 spray sealant'
      ]
    },
    {
      id: 'ultimate',
      name: 'Ultimate',
      subtitle: 'Full detailing + paint protection',
      basePrice: 449,
      durationHrs: 6.0,
      img: 'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80',
      badge: 'Best Value',
      features: [
        '1-stage machine swirl & scratch polish',
        'Full interior steam & salt extraction',
        'Engine bay clean + headlight polish',
        'Door edge PPF + hydrophobic glass'
      ]
    },
    {
      id: 'ceramic',
      name: 'Ceramic',
      subtitle: 'Professional ceramic coating',
      basePrice: 899,
      durationHrs: 8.0,
      img: 'https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&w=800&q=80',
      badge: '5-Yr Warranty',
      features: [
        '2-stage paint correction & prep wipe',
        '9H dual-layer ceramic body coating',
        'Wheel face & windshield ceramic coat',
        'Canadian winter salt-shield guarantee'
      ]
    },
    {
      id: 'custom',
      name: 'Custom',
      subtitle: 'Customer-selected services',
      basePrice: 149,
      durationHrs: 2.5,
      img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80',
      badge: 'Build Your Own',
      features: [
        'Mix Detailing + Auto Mechs services',
        'Add PPF, Engine Bay, or Brake Check',
        'Custom CAD quote in booking builder',
        'Flexible studio or mobile bay slot'
      ]
    }
  ];

  const SHOP_PRODUCTS = [
    {
      id: 'prod-1',
      category: 'ceramic',
      catLabel: 'Ceramic & Wax',
      name: 'Kimo 9H SiO2 Ceramic Spray (500ml)',
      desc: '6-month hydrophobic gloss shield formulated for Canadian rain & winter salt.',
      price: 39.99,
      img: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'prod-2',
      category: 'wash',
      catLabel: 'Wash & Towels',
      name: 'Arctic Snow Foam Shampoo (1L)',
      desc: 'Ultra-thick pH-neutral foam safe for ceramic coatings and PPF films.',
      price: 24.99,
      img: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'prod-3',
      category: 'wash',
      catLabel: 'Wash & Towels',
      name: '1200 GSM Twisted-Loop Drying Towel',
      desc: 'Edgeless ultra-plush microfiber absorbs 1 full SUV without streaks.',
      price: 29.50,
      img: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'prod-4',
      category: 'interior',
      catLabel: 'Interior',
      name: 'Matte Cabin & Leather Elixir Kit',
      desc: 'Non-greasy UV protectant + horsehair brush for OEM factory matte finish.',
      price: 34.00,
      img: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'prod-5',
      category: 'ceramic',
      catLabel: 'Ceramic & Wax',
      name: 'Iron Fallout & Wheel Decon Gel',
      desc: 'Color-changing brake dust dissolver safe for painted & forged rims.',
      price: 27.99,
      img: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'prod-6',
      category: 'mechs',
      catLabel: 'Auto Mechs',
      name: 'Full Synthetic 5W-30 Euro Spec (5L)',
      desc: 'API SP / ACEA C3 studio-grade motor oil for BMW, Audi, VW & Mercedes.',
      price: 64.99,
      img: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'prod-7',
      category: 'mechs',
      catLabel: 'Auto Mechs',
      name: 'Digital Tire Inflator & Jump Starter',
      desc: '12V 2000A winter-ready lithium booster + 150 PSI auto-stop compressor.',
      price: 119.00,
      img: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=600&q=80'
    },
    {
      id: 'prod-8',
      category: 'interior',
      catLabel: 'Interior',
      name: 'Winter Salt Stain Carpet Remover',
      desc: 'Enzyme-powered spray that dissolves crusted road salt from floor mats.',
      price: 21.99,
      img: 'https://images.unsplash.com/photo-1552930294-6b595f4c2974?auto=format&fit=crop&w=600&q=80'
    }
  ];

  const TIME_SLOTS = [
    { time: '08:30 AM', status: 'available' },
    { time: '10:30 AM', status: 'available' },
    { time: '12:30 PM', status: 'booked' },
    { time: '02:00 PM', status: 'available' },
    { time: '04:00 PM', status: 'available' },
    { time: '05:30 PM', status: 'available' }
  ];

  const COUPONS = {
    KIMO10: { type: 'percent', value: 10, label: '10% Off Applied' },
    CANADA15: { type: 'percent', value: 15, label: '15% Canadian Special Applied' },
    FIRST20: { type: 'flat', value: 20, label: '$20 CAD Off Applied' }
  };

  // ------------------------------------------------------------------------
  // STATE
  // ------------------------------------------------------------------------
  let activeServiceTab = 'exterior';
  let activePackageVehicle = 'Sedan';
  let activeShopFilter = 'all';
  let appliedCoupon = null;
  let cart = JSON.parse(localStorage.getItem('kimo_cart') || '[]');
  let bookings = JSON.parse(localStorage.getItem('kimo_bookings') || 'null') || [
    {
      id: 'KIMO-CA-8412',
      customer: 'Liam Tremblay',
      city: 'Toronto, ON',
      vehicleType: 'Luxury',
      vehicleModel: '2024 BMW M340i',
      packageName: 'Ceramic',
      date: '2027-01-05',
      timeSlot: '10:30 AM',
      total: 1371.26,
      status: 'Confirmed'
    },
    {
      id: 'KIMO-CA-7920',
      customer: 'Chloe Bouchard',
      city: 'Montreal, QC',
      vehicleType: 'SUV',
      vehicleModel: '2023 Volvo XC60',
      packageName: 'Premium',
      date: '2027-01-08',
      timeSlot: '02:00 PM',
      total: 310.52,
      status: 'Confirmed'
    }
  ];

  // ------------------------------------------------------------------------
  // DOM ELEMENTS
  // ------------------------------------------------------------------------
  const siteHeader = document.getElementById('siteHeader');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const heroCityLabel = document.getElementById('heroCityLabel');
  const bookingCity = document.getElementById('bookingCity');

  const servicesGrid = document.getElementById('servicesGrid');
  const packagesGrid = document.getElementById('packagesGrid');
  const shopGrid = document.getElementById('shopGrid');

  const bookingForm = document.getElementById('bookingForm');
  const bookingDateInput = document.getElementById('bookingDate');
  const slotsGrid = document.getElementById('slotsGrid');
  const selectedTimeSlotInput = document.getElementById('selectedTimeSlot');
  const bookingPackageSelect = document.getElementById('bookingPackage');
  const bookingServiceFocus = document.getElementById('bookingServiceFocus');

  const cartDrawer = document.getElementById('cartDrawer');
  const cartBackdrop = document.getElementById('cartBackdrop');
  const cartCount = document.getElementById('cartCount');
  const cartItemsContainer = document.getElementById('cartItemsContainer');
  const cartSubtotal = document.getElementById('cartSubtotal');

  const modalBackdrop = document.getElementById('modalBackdrop');
  const modalBody = document.getElementById('modalBody');
  const toastEl = document.getElementById('toast');

  // ------------------------------------------------------------------------
  // UTILITIES
  // ------------------------------------------------------------------------
  const formatCAD = (num) => `$${Number(num).toFixed(2)}`;

  let toastTimer;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
  }

  function syncCity(city) {
    if (heroCityLabel) heroCityLabel.textContent = city;
    if (bookingCity) bookingCity.value = city;
    updateBookingSummary();
  }

  // ------------------------------------------------------------------------
  // NAVIGATION & SCROLL REVEAL
  // ------------------------------------------------------------------------
  window.addEventListener('scroll', () => {
    siteHeader.classList.toggle('scrolled', window.scrollY > 12);
  }, { passive: true });

  hamburgerBtn.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    hamburgerBtn.classList.toggle('is-open', isOpen);
    hamburgerBtn.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
  });

  document.querySelectorAll('.mobile-nav-link, .mobile-drawer-cta a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      hamburgerBtn.classList.remove('is-open');
      hamburgerBtn.setAttribute('aria-expanded', 'false');
    });
  });

  if (bookingCity) {
    bookingCity.addEventListener('change', (e) => {
      syncCity(e.target.value);
      showToast(`Studio hub switched to ${e.target.value}`);
    });
  }

  // Scroll Reveal Observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el));

  // Animated Counters
  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseFloat(el.dataset.count);
        const isDecimal = el.dataset.decimal === 'true';
        const duration = 1200;
        const start = performance.now();

        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const val = target * (1 - Math.pow(1 - progress, 3));
          el.textContent = isDecimal ? val.toFixed(1) : Math.round(val).toLocaleString('en-CA');
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  document.querySelectorAll('.stat-num').forEach((el) => counterObserver.observe(el));

  // ------------------------------------------------------------------------
  // SERVICES RENDERING & TABS
  // ------------------------------------------------------------------------
  function renderServices(tabKey) {
    const list = SERVICES_DATA[tabKey] || [];
    servicesGrid.innerHTML = list
      .map(
        (srv) => `
      <article class="service-card">
        <div class="service-card-img">
          <img src="${srv.img}" alt="${srv.title}" loading="lazy" />
          <span class="service-tag">${srv.tag}</span>
        </div>
        <div class="service-card-body">
          <h3>${srv.title}</h3>
          <p>${srv.desc}</p>
          <div class="service-card-foot">
            <span class="service-price">From ${srv.price}</span>
            <button type="button" class="btn btn-dark btn-xs book-service-btn" data-focus="${srv.focus}">Book Service</button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    servicesGrid.querySelectorAll('.book-service-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        bookingServiceFocus.value = btn.dataset.focus;
        updateBookingSummary();
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
        showToast(`Selected: ${btn.dataset.focus}`);
      });
    });
  }

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      activeServiceTab = btn.dataset.tab;
      renderServices(activeServiceTab);
    });
  });

  // Metallic plate quick links
  document.querySelectorAll('.plate-item[data-service-tab]').forEach((item) => {
    item.addEventListener('click', () => {
      const targetTab = item.dataset.serviceTab;
      const tabBtn = document.querySelector(`.tab-btn[data-tab="${targetTab}"]`);
      if (tabBtn) tabBtn.click();
    });
  });

  // Luxury quick banner button
  const selectLuxuryQuickBtn = document.getElementById('selectLuxuryQuickBtn');
  if (selectLuxuryQuickBtn) {
    selectLuxuryQuickBtn.addEventListener('click', () => {
      setBookingVehicle('Luxury');
      bookingPackageSelect.value = 'ceramic';
      updateBookingSummary();
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
      showToast('Luxury Vehicle & Ceramic Care pre-selected');
    });
  }

  // ------------------------------------------------------------------------
  // PACKAGES RENDERING & VEHICLE PRICING
  // ------------------------------------------------------------------------
  function renderPackages(vehicleType) {
    const mult = VEHICLE_MULTIPLIERS[vehicleType] || 1;
    packagesGrid.innerHTML = PACKAGES_DATA.map((pkg) => {
      const price = Math.round(pkg.basePrice * mult);
      const duration = (pkg.durationHrs * (mult > 1.1 ? 1.15 : 1)).toFixed(1);
      return `
        <article class="package-card ${pkg.featured ? 'featured' : ''}">
          <div class="package-img">
            <img src="${pkg.img}" alt="${pkg.name} Auto Detailing Package" loading="lazy" />
            ${pkg.badge ? `<span class="package-badge">${pkg.badge}</span>` : ''}
          </div>
          <div class="package-body">
            <div class="package-top">
              <div>
                <h3>${pkg.name}</h3>
                <small style="color:#9ca3af">${pkg.subtitle}</small>
              </div>
              <span class="package-duration">${duration} hrs</span>
            </div>
            <div class="package-price-row">
              <span class="package-price">$${price}</span>
              <span class="package-tier-note">CAD • ${vehicleType}</span>
            </div>
            <ul class="package-features">
              ${pkg.features.map((f) => `<li>${f}</li>`).join('')}
            </ul>
            <button type="button" class="btn btn-primary btn-block pkg-book-btn" data-pkg="${pkg.id}">
              Book Now
            </button>
          </div>
        </article>
      `;
    }).join('');

    packagesGrid.querySelectorAll('.pkg-book-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        setBookingVehicle(activePackageVehicle);
        bookingPackageSelect.value = btn.dataset.pkg;
        updateBookingSummary();
        document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
        showToast(`${btn.dataset.pkg.toUpperCase()} package loaded into booking`);
      });
    });
  }

  document.querySelectorAll('.vehicle-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.vehicle-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      activePackageVehicle = pill.dataset.vehicle;
      renderPackages(activePackageVehicle);
    });
  });

  // ------------------------------------------------------------------------
  // AUTO CARE SHOP & CART DRAWER
  // ------------------------------------------------------------------------
  function renderShop(filter) {
    const items = filter === 'all' ? SHOP_PRODUCTS : SHOP_PRODUCTS.filter((p) => p.category === filter);
    shopGrid.innerHTML = items
      .map(
        (item) => `
      <article class="product-card">
        <div class="product-img">
          <img src="${item.img}" alt="${item.name}" loading="lazy" />
        </div>
        <div class="product-body">
          <span class="product-cat">${item.catLabel}</span>
          <h3>${item.name}</h3>
          <p>${item.desc}</p>
          <div class="product-foot">
            <span class="product-price">${formatCAD(item.price)}</span>
            <button type="button" class="btn btn-dark btn-xs add-cart-btn" data-id="${item.id}">+ Add to Cart</button>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    shopGrid.querySelectorAll('.add-cart-btn').forEach((btn) => {
      btn.addEventListener('click', () => addToCart(btn.dataset.id));
    });
  }

  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      activeShopFilter = chip.dataset.shopFilter;
      renderShop(activeShopFilter);
    });
  });

  function saveCart() {
    localStorage.setItem('kimo_cart', JSON.stringify(cart));
  }

  function addToCart(prodId) {
    const product = SHOP_PRODUCTS.find((p) => p.id === prodId);
    if (!product) return;
    const existing = cart.find((c) => c.id === prodId);
    if (existing) existing.qty += 1;
    else cart.push({ ...product, qty: 1 });
    saveCart();
    renderCart();
    showToast(`Added "${product.name}" to cart`);
  }

  function renderCart() {
    const totalQty = cart.reduce((sum, i) => sum + i.qty, 0);
    cartCount.textContent = totalQty;

    if (cart.length === 0) {
      cartItemsContainer.innerHTML = '<p style="color:#6b7280;text-align:center;margin-top:2rem;">Your Kimo Auto Shop cart is empty.</p>';
      cartSubtotal.textContent = '$0.00';
      return;
    }

    let sub = 0;
    cartItemsContainer.innerHTML = cart
      .map((item) => {
        sub += item.price * item.qty;
        return `
        <div class="cart-item">
          <div>
            <strong style="font-size:0.9rem;display:block;">${item.name}</strong>
            <small style="color:#6b7280;">${formatCAD(item.price)} CAD</small>
          </div>
          <div class="cart-qty">
            <button type="button" data-cart-dec="${item.id}" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button type="button" data-cart-inc="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `;
      })
      .join('');

    cartSubtotal.textContent = formatCAD(sub);

    cartItemsContainer.querySelectorAll('[data-cart-inc]').forEach((b) => {
      b.addEventListener('click', () => {
        const item = cart.find((c) => c.id === b.dataset.cartInc);
        if (item) item.qty += 1;
        saveCart();
        renderCart();
      });
    });

    cartItemsContainer.querySelectorAll('[data-cart-dec]').forEach((b) => {
      b.addEventListener('click', () => {
        const idx = cart.findIndex((c) => c.id === b.dataset.cartDec);
        if (idx > -1) {
          cart[idx].qty -= 1;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
        }
        saveCart();
        renderCart();
      });
    });
  }

  function openCart() {
    cartBackdrop.hidden = false;
    cartDrawer.classList.add('open');
    cartDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeCart() {
    cartBackdrop.hidden = true;
    cartDrawer.classList.remove('open');
    cartDrawer.setAttribute('aria-hidden', 'true');
  }

  document.getElementById('openCartBtn').addEventListener('click', openCart);
  document.getElementById('closeCartBtn').addEventListener('click', closeCart);
  cartBackdrop.addEventListener('click', closeCart);

  document.getElementById('checkoutCartBtn').addEventListener('click', () => {
    if (cart.length === 0) {
      showToast('Add products to your cart first!');
      return;
    }
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    const orderNum = 'SHOP-' + Math.floor(1000 + Math.random() * 9000);
    cart = [];
    saveCart();
    renderCart();
    closeCart();
    openModal(`
      <span class="badge badge-red">ORDER CONFIRMED</span>
      <h2 id="modalTitle" style="margin:0.6rem 0 0.4rem;">Thank You for Your Shop Order!</h2>
      <p style="color:#4b5563;">Order <strong>${orderNum}</strong> (${formatCAD(total * 1.13)} CAD incl. HST) is being packed for express Canadian shipping from our Toronto warehouse.</p>
      <button type="button" class="btn btn-primary btn-block" onclick="document.getElementById('closeModalBtn').click()">Done</button>
    `);
  });

  // ------------------------------------------------------------------------
  // ONLINE BOOKING SYSTEM & SLOTS
  // ------------------------------------------------------------------------
  function setDefaultDate() {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const iso = tomorrow.toISOString().split('T')[0];
    bookingDateInput.min = new Date().toISOString().split('T')[0];
    bookingDateInput.value = iso;
    document.getElementById('slotsDateLabel').textContent = iso;
  }

  function renderSlots() {
    const current = selectedTimeSlotInput.value;
    slotsGrid.innerHTML = TIME_SLOTS.map((slot) => {
      const isBooked = slot.status === 'booked';
      const isActive = slot.time === current && !isBooked;
      return `
        <button type="button" class="slot-btn ${isActive ? 'active' : ''}" data-slot="${slot.time}" ${isBooked ? 'disabled' : ''}>
          ${slot.time}${isBooked ? ' (Full)' : ''}
        </button>
      `;
    }).join('');

    slotsGrid.querySelectorAll('.slot-btn:not(:disabled)').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedTimeSlotInput.value = btn.dataset.slot;
        renderSlots();
        updateBookingSummary();
      });
    });
  }

  function setBookingVehicle(vehicle) {
    const radios = document.querySelectorAll('input[name="vehicleType"]');
    radios.forEach((r) => {
      r.checked = r.value === vehicle;
      r.closest('.choice-card').classList.toggle('active', r.checked);
    });
  }

  document.querySelectorAll('input[name="vehicleType"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      setBookingVehicle(radio.value);
      updateBookingSummary();
    });
  });

  document.querySelectorAll('input[name="paymentMethod"]').forEach((radio) => {
    radio.addEventListener('change', () => {
      document.querySelectorAll('.pay-option').forEach((p) => p.classList.remove('active'));
      radio.closest('.pay-option').classList.add('active');
    });
  });

  bookingDateInput.addEventListener('change', () => {
    document.getElementById('slotsDateLabel').textContent = bookingDateInput.value || 'Selected Date';
    updateBookingSummary();
  });

  bookingPackageSelect.addEventListener('change', updateBookingSummary);
  document.querySelectorAll('#bookingAddonsGrid input[type="checkbox"]').forEach((cb) => {
    cb.addEventListener('change', updateBookingSummary);
  });

  document.getElementById('applyCouponBtn').addEventListener('click', () => {
    const code = document.getElementById('couponInput').value.trim().toUpperCase();
    const feedback = document.getElementById('couponFeedback');
    if (COUPONS[code]) {
      appliedCoupon = { code, ...COUPONS[code] };
      feedback.textContent = `✓ ${COUPONS[code].label}`;
      feedback.style.color = '#15803d';
    } else {
      appliedCoupon = null;
      feedback.textContent = 'Invalid code. Try KIMO10, CANADA15, or FIRST20.';
      feedback.style.color = '#dc2626';
    }
    updateBookingSummary();
  });

  function calculateBookingTotals() {
    const vehicle = document.querySelector('input[name="vehicleType"]:checked')?.value || 'Sedan';
    const pkgId = bookingPackageSelect.value;
    const pkg = PACKAGES_DATA.find((p) => p.id === pkgId) || PACKAGES_DATA[1];
    const mult = VEHICLE_MULTIPLIERS[vehicle] || 1;
    const base = Math.round(pkg.basePrice * mult);

    const addons = Array.from(document.querySelectorAll('#bookingAddonsGrid input:checked'));
    const addonsTotal = addons.reduce((sum, cb) => sum + Number(cb.dataset.price || 0), 0);

    const subtotal = base + addonsTotal;
    let discount = 0;
    if (appliedCoupon) {
      discount = appliedCoupon.type === 'percent' ? (subtotal * appliedCoupon.value) / 100 : appliedCoupon.value;
      discount = Math.min(discount, subtotal);
    }

    const taxable = Math.max(0, subtotal - discount);
    const tax = taxable * 0.13;
    const total = taxable + tax;
    const duration = (pkg.durationHrs * (mult > 1.1 ? 1.15 : 1)).toFixed(1);

    return { vehicle, pkg, base, addons, addonsTotal, discount, tax, total, duration };
  }

  function updateBookingSummary() {
    const calc = calculateBookingTotals();
    document.getElementById('sumVehicle').textContent = calc.vehicle;
    document.getElementById('sumCity').textContent = bookingCity.value;
    document.getElementById('sumPackage').textContent = calc.pkg.name;
    document.getElementById('sumDuration').textContent = `${calc.duration} hrs`;
    document.getElementById('sumDateTime').textContent = `${bookingDateInput.value || 'TBD'} • ${selectedTimeSlotInput.value}`;

    document.getElementById('sumBasePrice').textContent = formatCAD(calc.base);
    document.getElementById('sumAddonCount').textContent = calc.addons.length;
    document.getElementById('sumAddonsPrice').textContent = formatCAD(calc.addonsTotal);

    const discRow = document.getElementById('sumDiscountRow');
    if (calc.discount > 0) {
      discRow.hidden = false;
      document.getElementById('sumDiscountVal').textContent = `-${formatCAD(calc.discount)}`;
    } else {
      discRow.hidden = true;
    }

    document.getElementById('sumTax').textContent = formatCAD(calc.tax);
    document.getElementById('sumTotal').textContent = formatCAD(calc.total);
    document.getElementById('submitBtnTotal').textContent = `${formatCAD(calc.total)} CAD`;
  }

  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const custName = document.getElementById('custName').value.trim();
    const custPhone = document.getElementById('custPhone').value.trim();
    const custEmail = document.getElementById('custEmail').value.trim();
    const vehicleModel = document.getElementById('bookingVehicleModel').value.trim();

    if (!custName || !custPhone || !custEmail || !vehicleModel) {
      showToast('Please complete Vehicle Model, Name, Phone, and Email.');
      return;
    }

    const calc = calculateBookingTotals();
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked')?.value || 'Credit / Debit Card';
    const notifyEmail = document.getElementById('notifyEmail').checked;
    const notifySms = document.getElementById('notifySms').checked;

    const newBooking = {
      id: 'KIMO-CA-' + Math.floor(1000 + Math.random() * 9000),
      customer: custName,
      city: bookingCity.value,
      vehicleType: calc.vehicle,
      vehicleModel,
      packageName: calc.pkg.name,
      date: bookingDateInput.value,
      timeSlot: selectedTimeSlotInput.value,
      total: Number(calc.total.toFixed(2)),
      status: 'Confirmed'
    };

    bookings.unshift(newBooking);
    localStorage.setItem('kimo_bookings', JSON.stringify(bookings));
    renderBookingHistory();

    openModal(`
      <span class="badge badge-red">BOOKING CONFIRMED</span>
      <h2 id="modalTitle" style="margin:0.6rem 0 0.35rem;">Bay Reserved: ${newBooking.id}</h2>
      <p style="color:#4b5563;margin:0 0 1rem;">Thank you, <strong>${custName}</strong>! Your ${calc.pkg.name} appointment for your <strong>${vehicleModel}</strong> (${calc.vehicle}) in <strong>${newBooking.city}</strong> is locked in.</p>
      <div style="background:#f6f7f9;padding:1rem;border-radius:12px;font-size:0.88rem;margin-bottom:1rem;">
        <div><strong>Date &amp; Slot:</strong> ${newBooking.date} at ${newBooking.timeSlot}</div>
        <div><strong>Payment:</strong> ${paymentMethod} (${formatCAD(newBooking.total)} CAD)</div>
        <div><strong>Notifications:</strong> ${notifyEmail ? '✓ Email Sent' : ''} ${notifySms ? '✓ SMS Sent' : ''}</div>
      </div>
      <button type="button" class="btn btn-primary btn-block" onclick="document.getElementById('closeModalBtn').click()">View in Booking History</button>
    `);
  });

  // ------------------------------------------------------------------------
  // BOOKING HISTORY, RESCHEDULE & CANCELLATION
  // ------------------------------------------------------------------------
  function renderBookingHistory() {
    const container = document.getElementById('bookingHistoryList');
    document.getElementById('historyCountBadge').textContent = `${bookings.length} Booking${bookings.length === 1 ? '' : 's'}`;

    container.innerHTML = bookings
      .map((b) => {
        const statusClass =
          b.status === 'Cancelled'
            ? 'status-cancelled'
            : b.status === 'Rescheduled'
            ? 'status-rescheduled'
            : 'status-confirmed';
        return `
        <article class="history-item">
          <div class="history-item-top">
            <strong>${b.id} • ${b.packageName}</strong>
            <span class="status-pill ${statusClass}">${b.status}</span>
          </div>
          <div class="history-meta">
            <div><strong>${b.vehicleModel}</strong> (${b.vehicleType}) — ${b.city}</div>
            <div>📅 ${b.date} at <strong>${b.timeSlot}</strong> • Total: <strong>${formatCAD(b.total)} CAD</strong></div>
          </div>
          <div class="history-actions">
            ${
              b.status !== 'Cancelled'
                ? `<button type="button" class="btn btn-outline-dark btn-xs reschedule-btn" data-id="${b.id}">Reschedule</button>
                   <button type="button" class="btn btn-ghost btn-xs cancel-btn" style="color:#dc2626;" data-id="${b.id}">Cancel</button>`
                : '<small style="color:#9ca3af;">Appointment cancelled</small>'
            }
          </div>
        </article>
      `;
      })
      .join('');

    container.querySelectorAll('.cancel-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const b = bookings.find((x) => x.id === btn.dataset.id);
        if (b) {
          b.status = 'Cancelled';
          localStorage.setItem('kimo_bookings', JSON.stringify(bookings));
          renderBookingHistory();
          showToast(`Booking ${b.id} cancelled.`);
        }
      });
    });

    container.querySelectorAll('.reschedule-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const b = bookings.find((x) => x.id === btn.dataset.id);
        if (!b) return;
        openModal(`
          <span class="badge badge-red">RESCHEDULE</span>
          <h2 id="modalTitle" style="margin:0.6rem 0 0.5rem;">Reschedule ${b.id}</h2>
          <p style="color:#4b5563;font-size:0.9rem;">Pick a new date and time slot for your ${b.vehicleModel} in ${b.city}.</p>
          <div class="field-group" style="margin-bottom:0.85rem;">
            <label for="reschedDate">New Date</label>
            <input type="date" id="reschedDate" value="${b.date}" min="${new Date().toISOString().split('T')[0]}" />
          </div>
          <div class="field-group" style="margin-bottom:1.1rem;">
            <label for="reschedSlot">New Time Slot</label>
            <select id="reschedSlot">
              ${TIME_SLOTS.filter((s) => s.status !== 'booked')
                .map((s) => `<option value="${s.time}" ${s.time === b.timeSlot ? 'selected' : ''}>${s.time}</option>`)
                .join('')}
            </select>
          </div>
          <button type="button" class="btn btn-primary btn-block" id="saveReschedBtn">Save New Slot</button>
        `);

        document.getElementById('saveReschedBtn').addEventListener('click', () => {
          b.date = document.getElementById('reschedDate').value || b.date;
          b.timeSlot = document.getElementById('reschedSlot').value;
          b.status = 'Rescheduled';
          localStorage.setItem('kimo_bookings', JSON.stringify(bookings));
          renderBookingHistory();
          closeModal();
          showToast(`Rescheduled ${b.id} to ${b.date} at ${b.timeSlot}`);
        });
      });
    });
  }

  // ------------------------------------------------------------------------
  // MODAL HELPERS
  // ------------------------------------------------------------------------
  function openModal(html) {
    modalBody.innerHTML = html;
    modalBackdrop.hidden = false;
  }

  function closeModal() {
    modalBackdrop.hidden = true;
  }

  document.getElementById('closeModalBtn').addEventListener('click', closeModal);
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });

  // ------------------------------------------------------------------------
  // INIT
  // ------------------------------------------------------------------------
  setDefaultDate();
  renderServices(activeServiceTab);
  renderPackages(activePackageVehicle);
  renderShop(activeShopFilter);
  renderSlots();
  renderCart();
  renderBookingHistory();
  updateBookingSummary();
})();
