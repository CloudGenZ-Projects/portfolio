/* ==========================================================================
   Gondis Auto Repair — Interactive Application Logic (Pure Vanilla JS)
   ========================================================================== */

(() => {
  'use strict';

  // ---------------- Data: Canadian Cities ----------------
  const CITY_DATA = {
    Toronto: { province: 'ON', vans: 14, bays: 3, eta: '~35 min dispatch', rateMod: 1.0 },
    Vancouver: { province: 'BC', vans: 11, bays: 2, eta: '~40 min dispatch', rateMod: 1.05 },
    Montreal: { province: 'QC', vans: 10, bays: 2, eta: '~40 min dispatch', rateMod: 0.98 },
    Calgary: { province: 'AB', vans: 9, bays: 2, eta: '~35 min dispatch', rateMod: 1.0 },
    Ottawa: { province: 'ON', vans: 7, bays: 2, eta: '~45 min dispatch', rateMod: 0.97 },
    Edmonton: { province: 'AB', vans: 8, bays: 2, eta: '~40 min dispatch', rateMod: 0.98 },
    Winnipeg: { province: 'MB', vans: 6, bays: 1, eta: '~45 min dispatch', rateMod: 0.95 },
    Mississauga: { province: 'ON', vans: 9, bays: 2, eta: '~35 min dispatch', rateMod: 1.0 },
    Brampton: { province: 'ON', vans: 8, bays: 2, eta: '~35 min dispatch', rateMod: 0.98 },
    Hamilton: { province: 'ON', vans: 6, bays: 1, eta: '~45 min dispatch', rateMod: 0.96 },
    Halifax: { province: 'NS', vans: 5, bays: 1, eta: '~50 min dispatch', rateMod: 0.96 },
    Victoria: { province: 'BC', vans: 5, bays: 1, eta: '~45 min dispatch', rateMod: 1.02 }
  };

  // ---------------- Data: Guides & Articles ----------------
  const ARTICLES = [
    {
      id: 'battery-signs',
      category: 'diagnostics',
      tag: 'CARS • BATTERY & ELECTRICAL',
      date: '17 December 2026',
      title: '7 Signs Your Car Battery Is About to Die in Canadian Winters',
      excerpt: 'Slow cranking, dim headlights, and a swollen case are early warnings your 12V battery is failing in sub-zero weather.',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=800&q=80',
      body: `
        <p>Cold Canadian mornings put extreme strain on your vehicle's 12V battery. At -18°C, a battery loses nearly 40% of its cranking power while your engine needs twice the current to turn over.</p>
        <h4>1. Dashboard Battery Warning Light</h4>
        <p>Modern vehicles continuously monitor the charging system. If the battery-shaped warning light appears on your dashboard, it may indicate:</p>
        <ul>
          <li>Weak or sulfated battery cells</li>
          <li>Faulty alternator or voltage regulator</li>
          <li>Loose or corroded battery terminal clamp</li>
          <li>Serpentine belt slip or charging system fault</li>
        </ul>
        <h4>2. Dim Headlights and Flickering Cabin Electronics</h4>
        <p>If your headlights dim noticeably at idle or your infotainment screen flickers when starting the heater blower, schedule a mobile load test before a no-start leaves you stranded.</p>
        <h4>3. Battery More Than Three Years Old</h4>
        <p>Most Canadian technicians recommend proactive CCA (Cold Cranking Amps) testing every fall once a battery passes the three-year mark.</p>
      `
    },
    {
      id: 'toronto-care',
      category: 'toronto',
      tag: 'TORONTO & GTA • CARE',
      date: '12 December 2026',
      title: 'Affordable Car Service in Toronto: Dealership Care Without the Markup',
      excerpt: 'How GTA drivers save 35% on synthetic oil changes, brake jobs, and MTO safety inspections with Gondis mobile vans.',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=800&q=80',
      body: `
        <p>Stop-and-go traffic on the Gardiner, DVP, and Highway 401 accelerates brake wear and oil breakdown. Waiting hours at a downtown dealership is no longer necessary.</p>
        <h4>What Drives Up Service Bills in Toronto?</h4>
        <ul>
          <li>Dealership shop rates exceeding $165/hour</li>
          <li>Unnecessary fluid flushes bundled into basic inspections</li>
          <li>Towing fees when a mobile Red Seal mechanic could fix it in your driveway</li>
        </ul>
        <h4>The Gondis Transparent Standard</h4>
        <p>Every Gondis appointment includes digital photo proof of worn parts, OEM-spec fluids, and a firm CAD quote before a single wrench turns.</p>
      `
    },
    {
      id: 'winter-tires',
      category: 'winter',
      tag: 'CANADIAN WINTER • TIRES',
      date: '05 December 2026',
      title: 'Winter Tire Swap & Rustproofing Checklist for Canadian Highways',
      excerpt: 'When to switch below 7°C, proper lug torque specs, TPMS reset, and undercarriage salt protection across Canada.',
      readTime: '4 min read',
      image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80',
      body: `
        <p>Once daytime temperatures consistently drop below 7°C, all-season rubber hardens and loses grip on wet or icy pavement.</p>
        <h4>Essential Winter Prep Steps</h4>
        <ul>
          <li>Install 4 matching winter tires (Mountain Snowflake symbol)</li>
          <li>Verify tread depth is at least 5/32" for snow traction</li>
          <li>Torque lug nuts to manufacturer spec and re-check after 100 km</li>
          <li>Apply undercarriage anti-corrosion spray to fight road salt</li>
        </ul>
      `
    },
    {
      id: 'ontario-brakes',
      category: 'toronto',
      tag: 'ONTARIO • BRAKES & SAFETY',
      date: '28 November 2026',
      title: 'Road Salt & Brake Rotor Rust: How to Spot Grinding Before It Fails',
      excerpt: 'Why Canadian winter brine seizes brake caliper pins and how a $189 mobile pad & rotor service saves your calipers.',
      readTime: '3 min read',
      image: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=800&q=80',
      body: `
        <p>Liquid brine used on Ontario and Quebec roads creeps into brake caliper slide pins, causing pads to drag and rotors to pit prematurely.</p>
        <ul>
          <li>High-pitched squealing when lightly braking</li>
          <li>Steering wheel pulsation on highway exits</li>
          <li>Pulling to one side during sudden stops</li>
        </ul>
      `
    },
    {
      id: 'engine-obd2',
      category: 'diagnostics',
      tag: 'DIAGNOSTICS • ENGINE',
      date: '19 November 2026',
      title: 'Check Engine Light On? Top 5 OBD2 Codes Canadian Drivers See',
      excerpt: 'From P0420 catalytic alerts to cold-weather P0171 lean codes — know what is urgent and what is a quick sensor fix.',
      readTime: '5 min read',
      image: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=800&q=80',
      body: `
        <p>A steady amber Check Engine Light signals an emissions or sensor fault, while a flashing light means an active engine misfire—pull over safely and book an immediate scan.</p>
        <ul>
          <li>P0455 / P0442: Loose or cracked fuel cap seal</li>
          <li>P0300–P0304: Ignition coil or spark plug misfire</li>
          <li>P0171: Vacuum leak or dirty MAF sensor in cold air</li>
        </ul>
      `
    },
    {
      id: 'ac-heating',
      category: 'winter',
      tag: 'CLIMATE • DEFROST & AC',
      date: '10 November 2026',
      title: 'Why Your Car AC Compressor Matters Even in January Defrosting',
      excerpt: 'Your AC system dehumidifies cabin air to clear foggy windshields fast. Here is how to keep it leak-free year-round.',
      readTime: '3 min read',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80',
      body: `
        <p>Many drivers don't realize the AC compressor automatically engages when you select windshield defrost—removing moisture so glass clears in seconds.</p>
        <ul>
          <li>Inspect cabin air filter every 15,000 km</li>
          <li>Test refrigerant pressure and UV dye for micro-leaks</li>
          <li>Flush coolant and check thermostat before deep freezes</li>
        </ul>
      `
    }
  ];

  // ---------------- Data: Pricing Tables ----------------
  const PRICING_DATA = {
    periodic: [
      {
        name: 'Basic Synthetic Service',
        included: 'Full synthetic oil, OEM oil filter, 32-point Canadian safety check',
        price: 89,
        time: '45 min',
        warranty: '90 days'
      },
      {
        name: 'Standard Periodic Service',
        included: 'Basic service + engine air filter, cabin filter, fluid top-ups & battery test',
        price: 149,
        time: '1.5 hr',
        warranty: '90 days'
      },
      {
        name: 'Comprehensive Winter / Annual',
        included: 'Complete periodic package, brake inspection, coolant freeze test & tire rotation',
        price: 229,
        time: '2 hr',
        warranty: '90 days'
      },
      {
        name: 'Brake Pad & Rotor Replacement',
        included: 'Ceramic pads, coated anti-rust rotors & caliper pin lubrication (per axle)',
        price: 189,
        time: '1.5 hr',
        warranty: '180 days'
      },
      {
        name: 'Engine OBD2 Diagnostics',
        included: 'Factory-level computer scan, live sensor testing & upfront repair quote',
        price: 119,
        time: '45 min',
        warranty: '90 days'
      },
      {
        name: 'Winter Tire Swap & Balance',
        included: '4-wheel seasonal swap, TPMS reset, hub cleaning & torque spec check',
        price: 139,
        time: '1 hr',
        warranty: '30 days'
      },
      {
        name: 'Battery Boost & Replacement',
        included: 'On-the-spot jump start or AGM/cold-weather battery install at your location',
        price: 99,
        time: '30 min',
        warranty: '90 days'
      }
    ],
    'ac-ev': [
      {
        name: 'AC Recharge — Sedan / Hatchback',
        included: 'R134a / R1234yf refrigerant recharge, vacuum leak test & vent temp check',
        price: 159,
        time: '1 hr',
        warranty: '90 days'
      },
      {
        name: 'AC & Heating — SUV / Pickup',
        included: 'Dual-zone AC recharge, blower motor & heater core flush inspection',
        price: 189,
        time: '1.5 hr',
        warranty: '90 days'
      },
      {
        name: 'Luxury / European Diagnostics',
        included: 'BMW, Mercedes, Audi & VW factory-grade coding, oil & brake service',
        price: 249,
        time: '2 hr',
        warranty: '90 days'
      },
      {
        name: 'Hybrid & EV Health Inspection',
        included: 'High-voltage battery state-of-health report, regenerative brake & coolant check',
        price: 169,
        time: '1 hr',
        warranty: '90 days'
      },
      {
        name: 'Rustproofing & Underbody Shield',
        included: 'Canadian winter salt barrier spray for frame, rockers & brake lines',
        price: 149,
        time: '1 hr',
        warranty: '1 year'
      }
    ]
  };

  // ---------------- Data: Shop Products (Combined Shop Feature) ----------------
  const SHOP_PRODUCTS = [
    {
      id: 'p1',
      category: 'brakes',
      brand: 'Brembo Canada',
      name: 'Ceramic Brake Pads & Coated Rotors Kit',
      desc: 'Salt-resistant GEOMET coated rotors + low-dust ceramic pads for sedans & SUVs.',
      price: 164.99,
      badge: 'Best Seller',
      image: 'https://images.unsplash.com/photo-1615906655593-ad0386982a0f?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'p2',
      category: 'engine',
      brand: 'Castrol EDGE',
      name: '0W-20 Full Synthetic Oil (5L) + OEM Filter',
      desc: 'Extreme cold-start protection rated down to -40°C for Canadian winters.',
      price: 62.50,
      badge: 'Winter Ready',
      image: 'https://images.unsplash.com/photo-1635784063388-1ff609731d7d?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'p3',
      category: 'battery',
      brand: 'ACDelco Pro',
      name: 'AGM Cold-Weather 12V Battery (760 CCA)',
      desc: 'High Cold Cranking Amps AGM battery with 36-month Canadian replacement warranty.',
      price: 229.00,
      badge: '760 CCA',
      image: 'https://images.unsplash.com/photo-1620714223084-8fcacc6dfd8d?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'p4',
      category: 'winter',
      brand: 'Bosch ClearMax',
      name: 'Heavy-Duty Winter Wiper Blades (Pair)',
      desc: 'Ice-shedding beam design engineered for sleet, freezing rain & highway snow.',
      price: 44.99,
      badge: 'OEM Fit',
      image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'p5',
      category: 'engine',
      brand: 'Bosch / NGK',
      name: 'Laser Iridium Spark Plugs (Set of 4)',
      desc: 'Improves cold-weather ignition, throttle response, and fuel economy.',
      price: 74.00,
      badge: 'OEM Spec',
      image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'p6',
      category: 'winter',
      brand: 'Gondis Pro',
      name: '12V Digital Tire Inflator & Jump Starter',
      desc: 'Compact 2000A lithium booster pack + LED emergency light for trunk peace of mind.',
      price: 129.00,
      badge: 'Emergency Kit',
      image: 'https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'p7',
      category: 'brakes',
      brand: 'Motul DOT 4',
      name: 'Synthetic Brake Fluid & Caliper Lube Pack',
      desc: 'High boiling point DOT 4 fluid + silicone pin grease to stop winter seizing.',
      price: 34.99,
      badge: 'Track & Street',
      image: 'https://images.unsplash.com/photo-1517524008697-84bbe3c3fd98?auto=format&fit=crop&w=700&q=80'
    },
    {
      id: 'p8',
      category: 'battery',
      brand: 'NOCO Genius',
      name: 'Smart 5A Trickle Battery Charger & Maintainer',
      desc: 'Automatic winter battery tender for parked cars, trucks & motorcycles.',
      price: 89.99,
      badge: 'Top Rated',
      image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=700&q=80'
    }
  ];

  // ---------------- Data: Photo Gallery ----------------
  const GALLERY_PHOTOS = [
    {
      category: 'workshop',
      label: 'Service Bays • Toronto',
      title: 'Multi-Bay Hydraulic Lift & Alignment Station',
      image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&w=900&q=80'
    },
    {
      category: 'engine',
      label: 'Engine & Diagnostics',
      title: 'Precision OBD2 Live Telemetry & Timing Inspection',
      image: 'https://images.unsplash.com/photo-1530046339160-ce3e530c7d2f?auto=format&fit=crop&w=900&q=80'
    },
    {
      category: 'mobile',
      label: 'Mobile Mechanic Fleet',
      title: 'Same-Day Driveway Brake & Oil Service Van',
      image: 'https://images.unsplash.com/photo-1487754180451-c456f719a1fc?auto=format&fit=crop&w=900&q=80'
    },
    {
      category: 'winter',
      label: 'Winter & Tires • Calgary',
      title: 'High-Speed Wheel Balancing & Winter Tire Mounting',
      image: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=900&q=80'
    },
    {
      category: 'workshop',
      label: 'Brakes & Suspension',
      title: 'Performance Rotor & Ceramic Caliper Overhaul',
      image: 'https://images.unsplash.com/photo-1625047509248-ec889cbff17f?auto=format&fit=crop&w=900&q=80'
    },
    {
      category: 'engine',
      label: 'European & Luxury',
      title: 'Twin-Turbo & Hybrid Powertrain Maintenance',
      image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=80'
    }
  ];

  // ---------------- App State ----------------
  let selectedCity = 'Toronto';
  let currentPricingTab = 'periodic';
  let cart = [];

  // ---------------- DOM Helpers ----------------
  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

  // ---------------- Header Scroll & Mobile Nav ----------------
  const siteHeader = $('#siteHeader');
  const mobileNavToggle = $('#mobileNavToggle');
  const mainNav = $('#mainNav');
  const backToTopBtn = $('#backToTopBtn');

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    siteHeader.classList.toggle('scrolled', y > 20);
    backToTopBtn.classList.toggle('visible', y > 450);
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  mobileNavToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    mobileNavToggle.classList.toggle('active', isOpen);
    mobileNavToggle.setAttribute('aria-expanded', String(isOpen));
  });

  $$('.nav-link', mainNav).forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      mobileNavToggle.classList.remove('active');
      mobileNavToggle.setAttribute('aria-expanded', 'false');
      $$('.nav-link', mainNav).forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
    });
  });

  // ---------------- City Selection Sync ----------------
  function setActiveCity(city) {
    if (!CITY_DATA[city]) return;
    selectedCity = city;
    const info = CITY_DATA[city];

    $('#activeCityLabel').textContent = `${city}, ${info.province}`;
    $('#selectedCityBadge').innerHTML = `Showing availability for <strong>${city}</strong>`;
    $('#pricingCityLabel').textContent = `${city}, ${info.province}`;
    $('#cityLiveBanner').innerHTML = `
      <i class="fa-solid fa-truck-fast"></i>
      <span>
        <strong>${city}, ${info.province}:</strong> ${info.vans} Mobile Mechanic Vans &amp; ${info.bays} Full-Service Bays active today (7:00 AM – 9:00 PM). ${info.eta}.
      </span>
    `;

    $$('#cityPills .pill-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.city === city);
    });

    const quickCity = $('#quickCity');
    const bookCity = $('#bookCity');
    if (quickCity) quickCity.value = city;
    if (bookCity) bookCity.value = city;

    updateQuickEstimate();
    renderPricingTable();
  }

  $$('#cityPills .pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => setActiveCity(btn.dataset.city));
  });

  $('#openCityQuickBtn').addEventListener('click', () => {
    $('#directory').scrollIntoView({ behavior: 'smooth' });
  });

  // Brand Pills
  $$('#brandPills .pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#brandPills .pill-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const brand = btn.dataset.brand;
      const quickMake = $('#quickMake');
      if (brand !== 'All' && quickMake) {
        const match = Array.from(quickMake.options).find((o) => o.value.includes(brand));
        if (match) quickMake.value = match.value;
      }
    });
  });

  // Service Pills -> Open Booking Modal
  $$('#servicePills .pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openBookingModal(btn.dataset.serviceBook);
    });
  });

  // ---------------- Quick Estimator ----------------
  const quickCityEl = $('#quickCity');
  const quickServiceEl = $('#quickService');

  function updateQuickEstimate() {
    const city = quickCityEl.value;
    const basePrice = Number(quickServiceEl.value || 89);
    const info = CITY_DATA[city] || CITY_DATA.Toronto;
    const finalPrice = Math.round(basePrice * info.rateMod);
    $('#quickPriceOutput').textContent = `$${finalPrice} CAD`;
    $('#quickEtaOutput').textContent = info.eta;
  }

  quickCityEl.addEventListener('change', () => setActiveCity(quickCityEl.value));
  quickServiceEl.addEventListener('change', updateQuickEstimate);

  $('#quickEstimateForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const svcText = quickServiceEl.options[quickServiceEl.selectedIndex].text.split('(')[0].trim();
    const makeText = $('#quickMake').value;
    openBookingModal(svcText, makeText);
  });

  // ---------------- Guides & Articles ----------------
  function renderArticles(filter = 'all') {
    const grid = $('#articlesGrid');
    const items = filter === 'all' ? ARTICLES : ARTICLES.filter((a) => a.category === filter);

    grid.innerHTML = items
      .map(
        (article) => `
      <article class="article-card" data-article-id="${article.id}" tabindex="0" role="button">
        <div class="article-card-banner">
          <img src="${article.image}" alt="${article.title}" loading="lazy" />
          <span class="article-brand-mark">GONDIS AUTO</span>
        </div>
        <div class="article-card-body">
          <h3>${article.title}</h3>
          <p>${article.excerpt}</p>
          <div class="article-meta">
            <span>Read Full Guide <i class="fa-solid fa-arrow-right"></i></span>
            <span>${article.readTime}</span>
          </div>
        </div>
      </article>
    `
      )
      .join('');

    $$('.article-card', grid).forEach((card) => {
      card.addEventListener('click', () => openArticleModal(card.dataset.articleId));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openArticleModal(card.dataset.articleId);
        }
      });
    });
  }

  $$('#guideFilterPills .pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#guideFilterPills .pill-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderArticles(btn.dataset.guideCat);
    });
  });

  // ---------------- Pricing Table ----------------
  function renderPricingTable() {
    const tbody = $('#pricingTableBody');
    const rows = PRICING_DATA[currentPricingTab] || [];
    const rateMod = (CITY_DATA[selectedCity] || CITY_DATA.Toronto).rateMod;

    tbody.innerHTML = rows
      .map((row) => {
        const cadPrice = Math.round(row.price * rateMod);
        return `
        <tr>
          <td class="service-name-cell">${row.name}</td>
          <td>${row.included}</td>
          <td class="price-cell">$${cadPrice} CAD</td>
          <td>${row.time}</td>
          <td>${row.warranty}</td>
          <td>
            <button type="button" class="btn btn-primary btn-sm" data-book-service="${row.name}">
              Book
            </button>
          </td>
        </tr>
      `;
      })
      .join('');

    $$('[data-book-service]', tbody).forEach((btn) => {
      btn.addEventListener('click', () => openBookingModal(btn.dataset.bookService));
    });
  }

  $$('.pricing-tabs .tab-pill').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('.pricing-tabs .tab-pill').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      currentPricingTab = tab.dataset.pricingTab;
      renderPricingTable();
    });
  });

  // ---------------- Shop Feature ----------------
  let currentShopCat = 'all';
  let currentShopSearch = '';

  function renderShop() {
    const grid = $('#shopGrid');
    const q = currentShopSearch.trim().toLowerCase();

    const filtered = SHOP_PRODUCTS.filter((p) => {
      const matchCat = currentShopCat === 'all' || p.category === currentShopCat;
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.desc.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });

    if (filtered.length === 0) {
      grid.innerHTML = `<p style="grid-column: 1 / -1; text-align:center; color:#6b7280; padding:32px 0;">No auto parts matched "${currentShopSearch}". Try searching "brake", "oil", or "battery".</p>`;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (item) => `
      <div class="product-card">
        <div class="product-img-wrap">
          <img src="${item.image}" alt="${item.name}" loading="lazy" />
          <span class="product-badge">${item.badge}</span>
        </div>
        <div class="product-body">
          <span class="product-brand">${item.brand}</span>
          <h3 class="product-title">${item.name}</h3>
          <p class="product-desc">${item.desc}</p>
          <div class="product-footer">
            <span class="product-price">$${item.price.toFixed(2)} CAD</span>
            <button type="button" class="btn btn-primary btn-sm" data-add-cart="${item.id}">
              <i class="fa-solid fa-plus"></i> Add
            </button>
          </div>
        </div>
      </div>
    `
      )
      .join('');

    $$('[data-add-cart]', grid).forEach((btn) => {
      btn.addEventListener('click', () => addToCart(btn.dataset.addCart, btn));
    });
  }

  $$('#shopFilterPills .pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#shopFilterPills .pill-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      currentShopCat = btn.dataset.shopCat;
      renderShop();
    });
  });

  $('#shopSearchInput').addEventListener('input', (e) => {
    currentShopSearch = e.target.value;
    renderShop();
  });

  // Cart Drawer Logic
  const cartBackdrop = $('#cartBackdrop');

  function openCart() {
    cartBackdrop.classList.add('open');
    cartBackdrop.setAttribute('aria-hidden', 'false');
  }

  function closeCart() {
    cartBackdrop.classList.remove('open');
    cartBackdrop.setAttribute('aria-hidden', 'true');
  }

  $('#openCartBtn').addEventListener('click', openCart);
  $('#closeCartBtn').addEventListener('click', closeCart);
  cartBackdrop.addEventListener('click', (e) => {
    if (e.target === cartBackdrop) closeCart();
  });

  function addToCart(productId, btnEl) {
    const product = SHOP_PRODUCTS.find((p) => p.id === productId);
    if (!product) return;

    const existing = cart.find((c) => c.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    renderCart();

    if (btnEl) {
      const orig = btnEl.innerHTML;
      btnEl.innerHTML = '<i class="fa-solid fa-check"></i> Added';
      setTimeout(() => {
        btnEl.innerHTML = orig;
      }, 900);
    }
  }

  function updateCartQty(productId, delta) {
    const item = cart.find((c) => c.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((c) => c.id !== productId);
    }
    renderCart();
  }

  function renderCart() {
    const list = $('#cartItemsList');
    const totalCount = cart.reduce((sum, i) => sum + i.qty, 0);
    $('#cartCountBadge').textContent = totalCount;

    if (cart.length === 0) {
      list.innerHTML = `
        <div class="cart-empty-state">
          <i class="fa-solid fa-cart-shopping"></i>
          <p>Your Gondis parts cart is empty.</p>
        </div>
      `;
    } else {
      list.innerHTML = cart
        .map(
          (item) => `
        <div class="cart-item-row">
          <img src="${item.image}" alt="${item.name}" />
          <div class="cart-item-info">
            <h4>${item.name}</h4>
            <span>$${(item.price * item.qty).toFixed(2)} CAD</span>
          </div>
          <div class="cart-qty-ctrl">
            <button type="button" data-qty-minus="${item.id}" aria-label="Decrease quantity">-</button>
            <span>${item.qty}</span>
            <button type="button" data-qty-plus="${item.id}" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `
        )
        .join('');

      $$('[data-qty-minus]', list).forEach((b) =>
        b.addEventListener('click', () => updateCartQty(b.dataset.qtyMinus, -1))
      );
      $$('[data-qty-plus]', list).forEach((b) =>
        b.addEventListener('click', () => updateCartQty(b.dataset.qtyPlus, 1))
      );
    }

    const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const tax = subtotal * 0.13;
    const total = subtotal + tax;
    $('#cartSubtotal').textContent = `$${subtotal.toFixed(2)} CAD`;
    $('#cartTax').textContent = `$${tax.toFixed(2)} CAD`;
    $('#cartTotal').textContent = `$${total.toFixed(2)} CAD`;
  }

  $('#checkoutCartBtn').addEventListener('click', () => {
    const msgEl = $('#cartCheckoutMsg');
    if (cart.length === 0) {
      msgEl.hidden = false;
      msgEl.style.color = '#b91c1c';
      msgEl.textContent = 'Please add at least one part before checking out.';
      return;
    }
    msgEl.hidden = false;
    msgEl.style.color = '#065f46';
    msgEl.textContent = `Order confirmed for ${selectedCity} dispatch! Same-day courier details sent.`;
    cart = [];
    renderCart();
  });

  // ---------------- Photo Gallery & Lightbox ----------------
  function renderGallery(filter = 'all') {
    const grid = $('#galleryGrid');
    const items = filter === 'all' ? GALLERY_PHOTOS : GALLERY_PHOTOS.filter((g) => g.category === filter);

    grid.innerHTML = items
      .map(
        (photo, idx) => `
      <div class="gallery-card" data-photo-idx="${idx}" tabindex="0" role="button">
        <img src="${photo.image}" alt="${photo.title}" loading="lazy" />
        <div class="gallery-zoom-icon"><i class="fa-solid fa-magnifying-glass-plus"></i></div>
        <div class="gallery-overlay">
          <span>${photo.label}</span>
          <h4>${photo.title}</h4>
        </div>
      </div>
    `
      )
      .join('');

    $$('.gallery-card', grid).forEach((card, i) => {
      const photo = items[i];
      card.addEventListener('click', () => openLightbox(photo));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(photo);
        }
      });
    });
  }

  $$('#galleryFilterPills .pill-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#galleryFilterPills .pill-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      renderGallery(btn.dataset.galleryCat);
    });
  });

  // ---------------- Modals (Booking, Article, Lightbox) ----------------
  const bookingModal = $('#bookingModal');
  const articleModal = $('#articleModal');
  const lightboxModal = $('#lightboxModal');

  function openModal(modal) {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeAllModals() {
    [bookingModal, articleModal, lightboxModal].forEach((m) => {
      m.classList.remove('open');
      m.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = '';
  }

  function openBookingModal(serviceName = 'Synthetic Oil & Filter Change', vehicleMake = '') {
    $('#bookingSuccess').hidden = true;
    $('#bookCity').value = selectedCity;
    if (serviceName) $('#bookService').value = serviceName;
    if (vehicleMake) $('#bookVehicle').value = `${vehicleMake} `;
    const today = new Date().toISOString().split('T')[0];
    $('#bookDate').min = today;
    if (!$('#bookDate').value) $('#bookDate').value = today;
    openModal(bookingModal);
  }

  function openArticleModal(articleId) {
    const article = ARTICLES.find((a) => a.id === articleId);
    if (!article) return;
    $('#articleModalTag').textContent = article.tag;
    $('#articleModalTitle').textContent = article.title;
    $('#articleModalDate').textContent = `${article.date} • ${article.readTime}`;
    $('#articleModalBody').innerHTML = article.body;
    openModal(articleModal);
  }

  function openLightbox(photo) {
    $('#lightboxImg').src = photo.image;
    $('#lightboxImg').alt = photo.title;
    $('#lightboxTitle').textContent = photo.title;
    $('#lightboxCat').textContent = photo.label;
    openModal(lightboxModal);
  }

  $$('[data-open-booking]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openBookingModal();
    });
  });

  $$('[data-close-modal]').forEach((btn) => btn.addEventListener('click', closeAllModals));
  [bookingModal, articleModal, lightboxModal].forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      closeCart();
    }
  });

  $('#bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = $('#bookName').value.trim();
    const city = $('#bookCity').value;
    const svc = $('#bookService').value;
    const successEl = $('#bookingSuccess');
    $('#bookingSuccessMsg').textContent = `Thank you, ${name}! Our ${city} Red Seal dispatch team received your request for "${svc}" and will text you within 10 minutes.`;
    successEl.hidden = false;
  });

  // Footer SMS Subscription
  $('#subscribeForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const phone = $('#subscribePhone').value.trim();
    const feedback = $('#subscribeFeedback');
    if (phone.length < 7) {
      feedback.style.color = '#fca5a5';
      feedback.textContent = 'Please enter a valid 10-digit Canadian phone number.';
      return;
    }
    feedback.style.color = '#86efac';
    feedback.textContent = `Subscribed +1 ${phone} for Gondis seasonal offers & winter tire alerts!`;
    $('#subscribePhone').value = '';
  });

  // ---------------- Scroll Reveal & Animated Counters ----------------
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

  $$('.reveal').forEach((el) => revealObserver.observe(el));

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target || 0);
        const duration = 1400;
        const start = performance.now();

        function step(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target).toLocaleString('en-CA');
          if (progress < 1) requestAnimationFrame(step);
        }

        requestAnimationFrame(step);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  $$('.counter').forEach((c) => counterObserver.observe(c));

  // ---------------- Initialize ----------------
  setActiveCity('Toronto');
  renderArticles('all');
  renderShop();
  renderGallery('all');
  renderCart();
})();
