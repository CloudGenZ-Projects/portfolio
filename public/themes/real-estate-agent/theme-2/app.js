/* ==========================================================================
   POLARIS PROPERTIES CANADA — AI CLINICAL INTERACTIVE ENGINE
   ========================================================================== */

(() => {
  'use strict';

  /* -------------------- 1. CANADIAN LISTINGS DATA -------------------- */
  const PROPERTIES = [
    {
      id: 'pol-on-101',
      mls: 'W9384210',
      title: '420 Lakeshore Promenade, Oakville',
      city: 'Oakville',
      province: 'ON',
      provinceName: 'Ontario',
      category: 'Residential',
      intent: 'sale',
      goals: ['waterfront', 'family'],
      isNew: true,
      price: 2890000,
      priceDisplay: '$2,890,000',
      sqft: 4120,
      beds: 4,
      baths: 5,
      parking: 3,
      walkScore: 84,
      aiConf: '98.6% Match',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85',
      features: ['Lake Ontario Frontage', 'Heated Driveway', 'Smart Geothermal HVAC', 'Finished Wine Cellar'],
      desc: 'Architectural limestone and glass waterfront residence in South Oakville featuring private lake access, radiant limestone flooring, and a custom chef kitchen.'
    },
    {
      id: 'pol-bc-102',
      mls: 'R2910442',
      title: 'Coal Harbour Sky Penthouse, Vancouver',
      city: 'Vancouver',
      province: 'BC',
      provinceName: 'British Columbia',
      category: 'Condos',
      intent: 'sale',
      goals: ['waterfront', 'yield'],
      isNew: true,
      price: 3450000,
      priceDisplay: '$3,450,000',
      sqft: 2680,
      beds: 3,
      baths: 3.5,
      parking: 2,
      walkScore: 97,
      aiConf: '97.9% Match',
      image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85',
      features: ['270° Burrard Inlet Views', 'Private Rooftop Terrace', '24-Hr Concierge', '2 EV Stalls'],
      desc: 'Unobstructed North Shore mountain and harbour views in Vancouver’s premier LEED Gold tower with direct seawall access.'
    },
    {
      id: 'pol-ab-103',
      mls: 'A2148905',
      title: '118 Premier Way SW, Mount Royal Calgary',
      city: 'Calgary',
      province: 'AB',
      provinceName: 'Alberta',
      category: 'Residential',
      intent: 'sale',
      goals: ['family', 'yield'],
      isNew: false,
      price: 1645000,
      priceDisplay: '$1,645,000',
      sqft: 3560,
      beds: 4,
      baths: 4,
      parking: 3,
      walkScore: 78,
      aiConf: '96.4% Match',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=85',
      features: ['Triple Heated Garage', 'Zero Alberta LTT', 'South-Facing Garden', 'Home Theatre'],
      desc: 'Executive modern residence in Upper Mount Royal minutes from downtown Calgary, featuring triple-pane glazing and zero provincial land transfer tax.'
    },
    {
      id: 'pol-qc-104',
      mls: '18429031',
      title: 'Griffintown Heritage Mixed-Use Building',
      city: 'Montréal',
      province: 'QC',
      provinceName: 'Quebec',
      category: 'Commercial',
      intent: 'commercial',
      goals: ['commercial', 'yield'],
      isNew: true,
      price: 2150000,
      priceDisplay: '$2,150,000',
      sqft: 6400,
      beds: 0,
      baths: 4,
      parking: 6,
      walkScore: 95,
      aiConf: '95.8% Match',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85',
      features: ['5.8% Net Cap Rate', 'REM Station 350m', 'Retail + Studio Lofts', 'Phase I ESA Clean'],
      desc: 'Turnkey commercial-residential corner asset steps from Lachine Canal and the new REM transit corridor in Montréal.'
    },
    {
      id: 'pol-on-105',
      mls: 'C9341120',
      title: 'Yorkville Glass Atelier Suite, Toronto',
      city: 'Toronto',
      province: 'ON',
      provinceName: 'Ontario',
      category: 'Condos',
      intent: 'lease',
      goals: ['yield'],
      isNew: false,
      price: 5800,
      priceDisplay: '$5,800/mo',
      sqft: 1480,
      beds: 2,
      baths: 2,
      parking: 1,
      walkScore: 99,
      aiConf: '94.2% Match',
      image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=85',
      features: ['Furnished Corporate Lease', 'Valet Parking', 'Bloor-Yorkville Subway', 'Private Balcony'],
      desc: 'Executive lease opportunity in Toronto’s Bloor-Yorkville corridor with custom Italian millwork and full hotel-grade amenities.'
    },
    {
      id: 'pol-on-106',
      mls: 'X9410884',
      title: '14.5-Acre Logistics & Inst. Land, Milton ON',
      city: 'Milton',
      province: 'ON',
      provinceName: 'Ontario',
      category: 'Land',
      intent: 'land',
      goals: ['commercial'],
      isNew: true,
      price: 4950000,
      priceDisplay: '$4,950,000',
      sqft: 631620,
      beds: 0,
      baths: 0,
      parking: 40,
      walkScore: 45,
      aiConf: '96.1% Match',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85',
      features: ['Highway 401 Frontage', 'M2 Industrial Zoning', 'Municipal Services at Lot', 'Survey Ready'],
      desc: 'Prime shovel-ready institutional and commercial employment land parcel along Ontario’s Highway 401 innovation corridor.'
    },
    {
      id: 'pol-on-107',
      mls: '1409821',
      title: 'Rockcliffe Park Diplomat Residence, Ottawa',
      city: 'Ottawa',
      province: 'ON',
      provinceName: 'Ontario',
      category: 'Residential',
      intent: 'sale',
      goals: ['family'],
      isNew: false,
      price: 1980000,
      priceDisplay: '$1,980,000',
      sqft: 3890,
      beds: 5,
      baths: 4.5,
      parking: 4,
      walkScore: 76,
      aiConf: '97.2% Match',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85',
      features: ['0.45-Acre Treed Lot', 'Embassy District', 'Library & Study', 'Saltwater Pool'],
      desc: 'Classic limestone estate nestled on a quiet cul-de-sac in Rockcliffe Park, minutes from Parliament Hill and Ottawa River pathways.'
    },
    {
      id: 'pol-ns-108',
      mls: '20261490',
      title: 'South End Oceanfront Townhome, Halifax',
      city: 'Halifax',
      province: 'NS',
      provinceName: 'Nova Scotia',
      category: 'Residential',
      intent: 'sale',
      goals: ['waterfront', 'family'],
      isNew: true,
      price: 945000,
      priceDisplay: '$945,000',
      sqft: 2340,
      beds: 3,
      baths: 3,
      parking: 2,
      walkScore: 89,
      aiConf: '95.4% Match',
      image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=85',
      features: ['Harbour Sunrises', 'Dalhousie Campus Walk', 'Heat Pump Efficiency', 'Cedar Deck'],
      desc: 'Bright Atlantic coastal townhome in Halifax’s historic South End with triple-glazed maritime windows and low utility footprint.'
    },
    {
      id: 'pol-bc-109',
      mls: 'R2918830',
      title: 'Mount Pleasant Creative Office Retail, Vancouver',
      city: 'Vancouver',
      province: 'BC',
      provinceName: 'British Columbia',
      category: 'Commercial',
      intent: 'commercial',
      goals: ['commercial', 'yield'],
      isNew: false,
      price: 1790000,
      priceDisplay: '$1,790,000',
      sqft: 3100,
      beds: 0,
      baths: 2,
      parking: 4,
      walkScore: 96,
      aiConf: '93.8% Match',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85',
      features: ['14-Ft Exposed Timber', 'Broadway Subway Node', 'Triple-Net Tenant', 'End-of-Trip Bike Hub'],
      desc: 'Turnkey medical-clinical or tech studio strata commercial space along Vancouver’s rapidly expanding Broadway Corridor.'
    }
  ];

  const HERO_SLIDES = [
    {
      mls: 'MLS® W9384210',
      title: '420 Lakeshore Promenade, Oakville ON',
      specs: '4 Bed • 5 Bath • 4,120 Sq.Ft (383 m²) • Waterfront',
      price: '$2,890,000',
      conf: '98.6% Match',
      propId: 'pol-on-101'
    },
    {
      mls: 'MLS® R2910442',
      title: 'Coal Harbour Sky Penthouse, Vancouver BC',
      specs: '3 Bed • 3.5 Bath • 2,680 Sq.Ft (249 m²) • Harbour View',
      price: '$3,450,000',
      conf: '97.9% Match',
      propId: 'pol-bc-102'
    },
    {
      mls: 'MLS® A2148905',
      title: '118 Premier Way SW, Mount Royal Calgary AB',
      specs: '4 Bed • 4 Bath • 3,560 Sq.Ft (331 m²) • Zero LTT',
      price: '$1,645,000',
      conf: '96.4% Match',
      propId: 'pol-ab-103'
    },
    {
      mls: 'MLS® 1409821',
      title: 'Rockcliffe Park Residence, Ottawa ON',
      specs: '5 Bed • 4.5 Bath • 3,890 Sq.Ft (361 m²) • Saltwater Pool',
      price: '$1,980,000',
      conf: '97.2% Match',
      propId: 'pol-on-107'
    }
  ];

  const CITY_INTEL = {
    toronto: {
      province: 'ONTARIO • GREATER TORONTO AREA',
      name: 'Toronto Metropolitan',
      yoy: '+2.8% YoY',
      benchmark: '$1,118,400 CAD',
      psf: '$915 CAD',
      dom: '16 Days',
      yield: '4.35%',
      transit: 94,
      school: 91,
      resilience: 96,
      areas: ['Yorkville', 'Oakville South', 'Liberty Village', 'Rosedale', 'High Park'],
      months: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      series: [1082, 1091, 1098, 1104, 1112, 1118]
    },
    vancouver: {
      province: 'BRITISH COLUMBIA • METRO VANCOUVER',
      name: 'Vancouver & Coastal Hub',
      yoy: '+3.1% YoY',
      benchmark: '$1,204,900 CAD',
      psf: '$1,045 CAD',
      dom: '19 Days',
      yield: '4.10%',
      transit: 92,
      school: 93,
      resilience: 97,
      areas: ['Coal Harbour', 'Kitsilano', 'Mount Pleasant', 'West Vancouver', 'Yaletown'],
      months: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      series: [1168, 1175, 1181, 1190, 1198, 1205]
    },
    calgary: {
      province: 'ALBERTA • CREB REGION',
      name: 'Calgary Growth Corridor',
      yoy: '+6.4% YoY',
      benchmark: '$594,200 CAD',
      psf: '$438 CAD',
      dom: '12 Days',
      yield: '5.45%',
      transit: 81,
      school: 88,
      resilience: 94,
      areas: ['Mount Royal', 'Beltline', 'Bridgeland', 'Altadore', 'Aspen Woods'],
      months: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      series: [558, 566, 574, 581, 588, 594]
    },
    montreal: {
      province: 'QUEBEC • GREATER MONTRÉAL',
      name: 'Montréal Island & REM',
      yoy: '+4.2% YoY',
      benchmark: '$548,700 CAD',
      psf: '$562 CAD',
      dom: '21 Days',
      yield: '5.10%',
      transit: 95,
      school: 90,
      resilience: 93,
      areas: ['Griffintown', 'Plateau-Mont-Royal', 'Westmount', 'Old Montréal', 'Outremont'],
      months: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      series: [526, 531, 535, 540, 544, 549]
    },
    ottawa: {
      province: 'ONTARIO • NATIONAL CAPITAL',
      name: 'Ottawa & Rockcliffe',
      yoy: '+2.1% YoY',
      benchmark: '$652,100 CAD',
      psf: '$490 CAD',
      dom: '18 Days',
      yield: '4.65%',
      transit: 84,
      school: 94,
      resilience: 95,
      areas: ['Rockcliffe Park', 'The Glebe', 'Westboro', 'Kanata Lakes', 'New Edinburgh'],
      months: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
      series: [638, 640, 643, 646, 649, 652]
    }
  };

  const SERVICES = [
    {
      id: 'brokerage',
      tag: 'CORE ADVISORY',
      title: 'Real Estate Agent & Representation',
      summary: 'Dedicated buyer and seller representation across Canada with AI-verified comparable pricing and tactical offer structuring.',
      image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
      deliverables: [
        'Full CREA MLS® syndication & off-market pocket network',
        'MPAC / BC Assessment clinical CMA pricing dossier',
        'RECO / BCFSA / OACIQ compliant contract drafting',
        'Condition & deposit escrow protection until closing'
      ]
    },
    {
      id: 'management',
      tag: 'ASSET STEWARDSHIP',
      title: 'Property Management Services',
      summary: 'Turnkey residential and commercial leasing, provincial LTB/RTB compliance, tenant credit screening, and monthly CAD owner statements.',
      image: 'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=800&q=80',
      deliverables: [
        'Comprehensive Equifax credit & employment verification',
        'Provincial standard lease preparation (ON, BC, AB, QC)',
        '24/7 preventative maintenance & contractor dispatch',
        'Automated monthly EFT disbursements & T776 tax summaries'
      ]
    },
    {
      id: 'consultation',
      tag: 'INVESTMENT & EQUITY',
      title: 'Real Estate Consultant',
      summary: 'Portfolio optimization, pre-construction assignment audits, cap-rate modeling, and cross-border Canadian realty strategy.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
      deliverables: [
        'CMHC MLI Select multi-unit financing feasibility',
        'Pre-construction developer covenant & interim occupancy audit',
        '10-year cash-flow and capital appreciation projections',
        'Refinance vs. hold diagnostic modeling'
      ]
    },
    {
      id: 'commercial',
      tag: 'INSTITUTIONAL',
      title: 'Commercial & Employment Land',
      summary: 'Acquisition and disposition of industrial parcels, medical-clinical offices, retail plazas, and mixed-use development sites.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80',
      deliverables: [
        'Phase I & II Environmental Site Assessment coordination',
        'Municipal Official Plan & zoning intensification review',
        'Triple-net (NNN) lease structuring & rent-roll audits',
        'Confidential institutional buyer data rooms'
      ]
    },
    {
      id: 'staging',
      tag: 'ARCHITECTURAL MEDIA',
      title: 'Clinical Staging & 3D Twin',
      summary: 'Museum-grade interior staging, Matterport LiDAR 3D walkthroughs, architectural twilight photography, and Transport Canada drone aerials.',
      image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80',
      deliverables: [
        'Curated furniture & lighting transformation within 72 hours',
        '4K HDR editorial photography + twilight hero shots',
        'Transport Canada certified drone video showcase',
        'Interactive floor plans in both Sq. Ft. and m²'
      ]
    },
    {
      id: 'relocation',
      tag: 'NATIONAL DESK',
      title: 'Cross-Canada & Executive Relocation',
      summary: 'Coordinated corporate and family moves between Toronto, Vancouver, Calgary, Montréal, and Ottawa with school & tax orientation.',
      image: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=800&q=80',
      deliverables: [
        'Single-point coordinator across multiple provinces',
        'Live virtual HD walkthroughs & neighbourhood telemetry',
        'Bridge financing & short-term furnished condo placement',
        'Provincial health, school catchment, and LTT briefings'
      ]
    }
  ];

  const REVIEWS = [
    {
      author: 'Dr. Nathan & Priya Patel',
      city: 'Oakville, ON • $2.4M Waterfront Purchase',
      rating: 5,
      text: 'Polaris Properties treated our home search like a clinical diagnostic. Their AI + MPAC valuation audit saved us $140,000 during negotiations and closing was seamless.'
    },
    {
      author: 'Marc-Antoine Gagnon',
      city: 'Montréal, QC • Commercial Mixed-Use Sale',
      rating: 5,
      text: 'Bilingual OACIQ documentation, transparent rent-roll verification, and three qualified institutional offers within 11 days. Unmatched professionalism in Quebec.'
    },
    {
      author: 'Hannah & David Kowalski',
      city: 'Calgary, AB • Mount Royal Relocation',
      rating: 5,
      text: 'Moving from Toronto to Calgary felt effortless. Polaris ran live video inspections, walked us through Alberta closing rules, and secured our dream home below asking.'
    },
    {
      author: 'Sonia Chen, CFO',
      city: 'Vancouver, BC • Coal Harbour Penthouse',
      rating: 5,
      text: 'Their strata document scrub caught a future envelope levy before we waived subjects. That level of clinical diligence is rare in luxury real estate.'
    },
    {
      author: 'G. Promoters Canada Ltd.',
      city: 'Milton, ON • 14-Acre Industrial Acquisition',
      rating: 5,
      text: 'Honest, transparent, and deeply knowledgeable on Highway 401 employment zoning and municipal servicing timelines.'
    },
    {
      author: 'Amélie & Thomas Bouchard',
      city: 'Ottawa, ON • Rockcliffe Family Home',
      rating: 5,
      text: 'From the CMHC stress-test briefing to key handover, Claire and her team answered every question within minutes. Truly five-star service.'
    }
  ];

  const I18N = {
    en: {
      'top.canadaLicensed': 'CREA MLS® & RECO Verified Brokerage',
      'top.sendEmail': 'Send Enquiry',
      'nav.home': 'Home',
      'nav.listings': 'Listings',
      'nav.ai': 'Polaris AI',
      'nav.services': 'Services',
      'nav.sell': 'Sell / Post',
      'nav.profile': 'Profile',
      'nav.more': 'Tools',
      'nav.bookAudit': 'AI Valuation',
      'hero.pill': 'CANADA\'S CLINICAL REAL ESTATE PLATFORM • ON • BC • AB • QC',
      'hero.title': 'AI-Driven Precision Across <span class="text-gradient">Canada\'s Prime</span> Markets.',
      'hero.subtitle': 'Residential estates, urban penthouses, and institutional commercial land powered by Polaris AI™ clinical valuation, RECO/BCFSA compliance, and end-to-end digital closing.',
      'hero.exploreBtn': 'Explore Canadian Listings',
      'hero.aiBtn': 'Try Polaris AI™ Match',
      'hero.calcBtn': 'CMHC Mortgage Tool',
      'stats.volume': 'CAD Closed Volume',
      'stats.listings': 'Verified Canadian Properties',
      'stats.days': 'Avg. Offer Acceptance',
      'stats.ratio': 'Ask-to-Sale Precision',
      'listings.headingPrefix': 'Featured',
      'listings.headingSuffix': 'Properties in Canada',
      'services.prefix': 'Services',
      'services.suffix': 'We Offer'
    },
    fr: {
      'top.canadaLicensed': 'Courtier agréé CREA MLS® & OACIQ / RECO',
      'top.sendEmail': 'Envoyer un message',
      'nav.home': 'Accueil',
      'nav.listings': 'Propriétés',
      'nav.ai': 'Polaris IA',
      'nav.services': 'Services',
      'nav.sell': 'Vendre / Besoin',
      'nav.profile': 'Profil',
      'nav.more': 'Outils',
      'nav.bookAudit': 'Évaluation IA',
      'hero.pill': 'PLATEFORME IMMOBILIÈRE CLINIQUE AU CANADA • ON • BC • AB • QC',
      'hero.title': 'Précision propulsée par l\'IA sur les <span class="text-gradient">marchés canadiens</span>.',
      'hero.subtitle': 'Résidences d\'exception, penthouses urbains et terrains commerciaux appuyés par Polaris IA™, la conformité OACIQ/RECO et une clôture numérique sécurisée.',
      'hero.exploreBtn': 'Voir les propriétés',
      'hero.aiBtn': 'Essayer Polaris IA™',
      'hero.calcBtn': 'Calculateur SCHL',
      'stats.volume': 'Volume transigé (CAD)',
      'stats.listings': 'Propriétés vérifiées',
      'stats.days': 'Délai moyen de vente',
      'stats.ratio': 'Précision prix demandé',
      'listings.headingPrefix': 'Propriétés',
      'listings.headingSuffix': 'en vedette au Canada',
      'services.prefix': 'Services',
      'services.suffix': 'offerts'
    }
  };

  /* -------------------- 2. DOM HELPERS & STATE -------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const fmtCAD = (n) => '$' + Math.round(n).toLocaleString('en-CA');

  const state = {
    lang: 'en',
    heroIndex: 0,
    heroTimer: null,
    filterCat: 'all',
    filterProv: 'all',
    sortBy: 'featured',
    showAllListings: false,
    savedIds: JSON.parse(localStorage.getItem('polaris_saved_ca') || '[]'),
    compareIds: [],
    serviceSlide: 0,
    reviewSlide: 0,
    activeCity: 'toronto',
    aiGoal: 'waterfront'
  };

  function showToast(msg) {
    const stack = $('#toastStack');
    if (!stack) return;
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    stack.appendChild(t);
    setTimeout(() => {
      t.style.opacity = '0';
      t.style.transform = 'translateX(16px)';
      t.style.transition = 'all 0.25s ease';
      setTimeout(() => t.remove(), 260);
    }, 3000);
  }

  /* -------------------- 3. LOADER, SCROLL PROGRESS & REVEALS -------------------- */
  window.addEventListener('load', () => {
    setTimeout(() => $('#pageLoader')?.classList.add('is-done'), 320);
  });
  setTimeout(() => $('#pageLoader')?.classList.add('is-done'), 1400);

  function handleScroll() {
    const doc = document.documentElement;
    const scrollTop = window.scrollY || doc.scrollTop;
    const maxScroll = doc.scrollHeight - doc.clientHeight;
    const pct = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;

    const bar = $('#scrollProgress');
    if (bar) bar.style.width = `${pct.toFixed(1)}%`;

    $('#siteHeader')?.classList.toggle('is-scrolled', scrollTop > 30);

    const topBtn = $('#backToTopBtn');
    const ring = $('#scrollRingCircle');
    if (topBtn) topBtn.classList.toggle('visible', scrollTop > 360);
    if (ring) {
      const circ = 119.4;
      ring.style.strokeDashoffset = circ - (pct / 100) * circ;
    }
  }
  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  $('#backToTopBtn')?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Active nav link highlight on scroll
  const navSectionObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;
      $$('.main-nav .nav-link').forEach((link) => {
        const href = link.getAttribute('href');
        if (href && href.startsWith('#')) {
          link.classList.toggle('active', href === `#${id}`);
        }
      });
    });
  }, { rootMargin: '-40% 0px -52% 0px' });
  ['home', 'listings', 'ai-studio', 'about'].forEach((id) => {
    const sec = document.getElementById(id);
    if (sec) navSectionObserver.observe(sec);
  });

  // Scroll Reveals & Animated Counters
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      el.classList.add('is-revealed');
      $$('.counter', el).forEach((counter) => {
        if (counter.dataset.animated) return;
        counter.dataset.animated = '1';
        animateCounter(counter);
      });
      revealObserver.unobserve(el);
    });
  }, { threshold: 0.12 });

  $$('.reveal-up, .reveal-left, .reveal-right').forEach((el, idx) => {
    if (el.closest('[data-stagger]')) {
      el.style.transitionDelay = `${(idx % 5) * 75}ms`;
    }
    revealObserver.observe(el);
  });

  function animateCounter(el) {
    const target = parseFloat(el.dataset.target || '0');
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = `${prefix}${decimals ? current.toFixed(decimals) : Math.round(current).toLocaleString('en-CA')}${suffix}`;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* -------------------- 4. BILINGUAL EN / FR SWITCHER -------------------- */
  function setLanguage(lang) {
    state.lang = lang;
    $$('.lang-btn').forEach((b) => b.classList.toggle('active', b.dataset.lang === lang));
    const dict = I18N[lang] || I18N.en;
    $$('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) el.innerHTML = dict[key];
    });
    showToast(lang === 'fr' ? 'Langue changée en Français (Canada)' : 'Language switched to English (Canada)');
  }
  $$('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });

  /* -------------------- 5. RESPONSIVE MOBILE DRAWER & ACCORDIONS -------------------- */
  function toggleMobileDrawer(open) {
    const drawer = $('#mobileDrawer');
    const backdrop = $('#mobileBackdrop');
    const menuBtn = $('#mobileMenuBtn');
    if (!drawer || !backdrop) return;
    drawer.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    menuBtn?.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('drawer-open', open);
  }

  $('#mobileMenuBtn')?.addEventListener('click', () => {
    const isOpen = $('#mobileDrawer')?.classList.contains('open');
    toggleMobileDrawer(!isOpen);
  });
  $('#closeMobileDrawer')?.addEventListener('click', () => toggleMobileDrawer(false));
  $('#mobileBackdrop')?.addEventListener('click', () => toggleMobileDrawer(false));

  $$('.mobile-drawer .m-link, .mobile-drawer .m-sublink, .mobile-drawer .m-link-close').forEach((a) => {
    a.addEventListener('click', () => toggleMobileDrawer(false));
  });

  $$('.m-acc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      const panel = btn.nextElementSibling;
      if (panel) panel.hidden = expanded;
    });
  });

  // Close mobile drawer automatically if viewport widens to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1180 && $('#mobileDrawer')?.classList.contains('open')) {
      toggleMobileDrawer(false);
    }
    moveServiceSlide(state.serviceSlide);
    moveReviewSlide(state.reviewSlide);
  });

  /* -------------------- 6. HERO SLIDER & SPOTLIGHT -------------------- */
  function updateHeroSlide(index) {
    const slides = $$('.hero-slide');
    const dots = $$('#heroDots .s-dot');
    state.heroIndex = (index + slides.length) % slides.length;

    slides.forEach((s, i) => s.classList.toggle('active', i === state.heroIndex));
    dots.forEach((d, i) => d.classList.toggle('active', i === state.heroIndex));

    const info = HERO_SLIDES[state.heroIndex];
    if (info) {
      $('#heroSpotlightMls').textContent = info.mls;
      $('#heroSpotlightTitle').textContent = info.title;
      $('#heroSpotlightSpecs').textContent = info.specs;
      $('#heroSpotlightPrice').textContent = info.price;
      $('#heroSpotlightConf').textContent = info.conf;
      $('#heroSpotlightAction').dataset.propId = info.propId;
    }
  }

  function startHeroAuto() {
    clearInterval(state.heroTimer);
    state.heroTimer = setInterval(() => updateHeroSlide(state.heroIndex + 1), 6000);
  }

  $('#heroPrev')?.addEventListener('click', () => { updateHeroSlide(state.heroIndex - 1); startHeroAuto(); });
  $('#heroNext')?.addEventListener('click', () => { updateHeroSlide(state.heroIndex + 1); startHeroAuto(); });
  $$('#heroDots .s-dot').forEach((dot) => {
    dot.addEventListener('click', () => { updateHeroSlide(parseInt(dot.dataset.slide, 10)); startHeroAuto(); });
  });
  $('#heroSpotlightAction')?.addEventListener('click', (e) => {
    openPropertyModal(e.currentTarget.dataset.propId || 'pol-on-101');
  });
  updateHeroSlide(0);
  startHeroAuto();

  $$('.intent-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('.intent-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });

  $('#heroSearchForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const prov = $('#hsProvince').value;
    const type = $('#hsType').value;
    const maxBudget = $('#hsBudget').value;

    state.filterProv = prov;
    state.filterCat = type;
    state.showAllListings = true;

    $('#provinceFilter').value = prov;
    $$('#categoryFilterGroup .filter-pill').forEach((p) => {
      p.classList.toggle('active', p.dataset.cat === type);
    });

    renderProperties(maxBudget === 'all' ? null : Number(maxBudget));
    $('#listings')?.scrollIntoView({ behavior: 'smooth' });
    showToast('Filtered Canadian MLS® portfolio');
  });

  /* -------------------- 7. FEATURED PROPERTIES GRID, SAVE & COMPARE -------------------- */
  function renderProperties(maxBudgetOverride = null) {
    const grid = $('#propertiesGrid');
    const empty = $('#emptyListings');
    const toggleBtn = $('#toggleAllListingsBtn');
    if (!grid) return;

    let list = PROPERTIES.filter((p) => {
      const catOk = state.filterCat === 'all' || p.category === state.filterCat;
      const provOk = state.filterProv === 'all' || p.province === state.filterProv;
      const budgetOk = !maxBudgetOverride || p.price <= maxBudgetOverride;
      return catOk && provOk && budgetOk;
    });

    if (state.sortBy === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (state.sortBy === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (state.sortBy === 'area-desc') list.sort((a, b) => b.sqft - a.sqft);

    const visible = state.showAllListings ? list : list.slice(0, 6);

    if (list.length === 0) {
      grid.innerHTML = '';
      if (empty) empty.hidden = false;
      if (toggleBtn) toggleBtn.style.display = 'none';
      return;
    }
    if (empty) empty.hidden = true;
    if (toggleBtn) {
      toggleBtn.style.display = list.length > 6 ? 'inline-flex' : 'none';
      toggleBtn.querySelector('span').textContent = state.showAllListings
        ? 'Show Top 6 Featured Listings'
        : `View All Canadian Listings (${list.length})`;
    }

    grid.innerHTML = visible.map((p) => {
      const sqm = Math.round(p.sqft * 0.092903);
      const isSaved = state.savedIds.includes(p.id);
      const isComp = state.compareIds.includes(p.id);
      const intentLabel = p.intent === 'lease' ? 'For Lease' : 'For Sale';
      const intentClass = p.intent === 'lease' ? 'badge-lease' : 'badge-sale';

      return `
        <article class="property-card" data-prop-id="${p.id}">
          <div class="pc-media">
            <img src="${p.image}" alt="${p.title}" loading="lazy" />
            <div class="pc-top-badges">
              <div class="pc-badge-group">
                <span class="pc-badge ${intentClass}">${intentLabel}</span>
                ${p.isNew ? '<span class="pc-badge badge-new">New MLS®</span>' : ''}
              </div>
              <button type="button" class="pc-save-btn ${isSaved ? 'is-saved' : ''}" data-save-id="${p.id}" aria-label="Save ${p.title}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
              </button>
            </div>
            <div class="pc-price-tag">${p.priceDisplay}</div>
            <span class="pc-mls-pill">MLS® ${p.mls}</span>
          </div>

          <div class="pc-body">
            <div class="pc-location">${p.city}, ${p.province} • ${p.category}</div>
            <h3 class="pc-title">${p.title}</h3>

            <div class="pc-specs">
              <div class="pc-spec">
                <strong>${p.sqft.toLocaleString('en-CA')} sq.ft</strong>
                <span>${sqm.toLocaleString('en-CA')} m²</span>
              </div>
              <div class="pc-spec">
                <strong>${p.beds ? `${p.beds} Bed` : p.category}</strong>
                <span>${p.baths ? `${p.baths} Bath` : 'Commercial'}</span>
              </div>
              <div class="pc-spec">
                <strong>${p.walkScore}/100</strong>
                <span>Walk Score</span>
              </div>
            </div>

            <div class="pc-footer">
              <label class="pc-compare-lbl">
                <input type="checkbox" data-compare-id="${p.id}" ${isComp ? 'checked' : ''} />
                <span>Compare</span>
              </label>
              <button type="button" class="btn btn-primary btn-sm" data-view-id="${p.id}">Inspect Details</button>
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  $('#propertiesGrid')?.addEventListener('click', (e) => {
    const saveBtn = e.target.closest('[data-save-id]');
    if (saveBtn) {
      toggleSaveProperty(saveBtn.dataset.saveId);
      return;
    }
    const viewBtn = e.target.closest('[data-view-id]');
    if (viewBtn) openPropertyModal(viewBtn.dataset.viewId);
  });

  $('#propertiesGrid')?.addEventListener('change', (e) => {
    const compBox = e.target.closest('[data-compare-id]');
    if (!compBox) return;
    const id = compBox.dataset.compareId;
    if (compBox.checked) {
      if (state.compareIds.length >= 3) {
        compBox.checked = false;
        showToast('Maximum 3 properties can be compared at once.');
        return;
      }
      if (!state.compareIds.includes(id)) state.compareIds.push(id);
    } else {
      state.compareIds = state.compareIds.filter((x) => x !== id);
    }
    updateCompareDock();
  });

  function toggleSaveProperty(id) {
    if (state.savedIds.includes(id)) {
      state.savedIds = state.savedIds.filter((x) => x !== id);
      showToast('Removed from Saved Properties');
    } else {
      state.savedIds.push(id);
      showToast('Saved to your Canadian shortlist ♥');
    }
    localStorage.setItem('polaris_saved_ca', JSON.stringify(state.savedIds));
    updateSavedUI();
    renderProperties();
  }

  function updateSavedUI() {
    const badge = $('#savedCountBadge');
    const sdCount = $('#sdCount');
    if (badge) badge.textContent = String(state.savedIds.length);
    if (sdCount) sdCount.textContent = String(state.savedIds.length);

    const list = $('#savedDrawerList');
    if (!list) return;
    const savedProps = PROPERTIES.filter((p) => state.savedIds.includes(p.id));
    if (savedProps.length === 0) {
      list.innerHTML = '<p style="color:#64748B;font-size:0.9rem;">No saved properties yet. Tap the heart icon on any Canadian listing to shortlist it.</p>';
      return;
    }
    list.innerHTML = savedProps.map((p) => `
      <div class="sd-item">
        <img src="${p.image}" alt="${p.title}" />
        <div style="flex:1;min-width:0;">
          <strong style="display:block;font-size:0.86rem;color:#0B1F3A;">${p.title}</strong>
          <span class="mono" style="font-size:0.82rem;color:#C81E2B;font-weight:700;">${p.priceDisplay}</span>
          <div style="margin-top:6px;display:flex;gap:8px;">
            <button type="button" class="btn btn-primary btn-sm" data-sd-open="${p.id}">View</button>
            <button type="button" class="btn btn-sm" style="border:1px solid #CBD5E1;" data-sd-remove="${p.id}">Remove</button>
          </div>
        </div>
      </div>
    `).join('');
  }

  $('#savedDrawerList')?.addEventListener('click', (e) => {
    const openBtn = e.target.closest('[data-sd-open]');
    if (openBtn) {
      toggleSavedDrawer(false);
      openPropertyModal(openBtn.dataset.sdOpen);
      return;
    }
    const remBtn = e.target.closest('[data-sd-remove]');
    if (remBtn) toggleSaveProperty(remBtn.dataset.sdRemove);
  });

  function toggleSavedDrawer(open) {
    const d = $('#savedDrawer');
    const b = $('#savedBackdrop');
    if (!d || !b) return;
    d.hidden = !open;
    b.hidden = !open;
    document.body.classList.toggle('drawer-open', open);
  }
  $('#openSavedDrawer')?.addEventListener('click', () => { updateSavedUI(); toggleSavedDrawer(true); });
  $('#closeSavedDrawer')?.addEventListener('click', () => toggleSavedDrawer(false));
  $('#savedBackdrop')?.addEventListener('click', () => toggleSavedDrawer(false));

  $$('#categoryFilterGroup .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      $$('#categoryFilterGroup .filter-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      state.filterCat = btn.dataset.cat;
      renderProperties();
    });
  });

  $('#provinceFilter')?.addEventListener('change', (e) => { state.filterProv = e.target.value; renderProperties(); });
  $('#sortFilter')?.addEventListener('change', (e) => { state.sortBy = e.target.value; renderProperties(); });
  $('#toggleAllListingsBtn')?.addEventListener('click', () => { state.showAllListings = !state.showAllListings; renderProperties(); });
  $('#resetFiltersBtn')?.addEventListener('click', () => {
    state.filterCat = 'all';
    state.filterProv = 'all';
    state.sortBy = 'featured';
    $('#provinceFilter').value = 'all';
    $('#sortFilter').value = 'featured';
    $$('#categoryFilterGroup .filter-pill').forEach((b) => b.classList.toggle('active', b.dataset.cat === 'all'));
    renderProperties();
  });

  function updateCompareDock() {
    const dock = $('#compareDock');
    const lbl = $('#compareCountLabel');
    if (!dock || !lbl) return;
    dock.hidden = state.compareIds.length === 0;
    lbl.textContent = `${state.compareIds.length}/3`;
  }

  $('#clearCompareBtn')?.addEventListener('click', () => {
    state.compareIds = [];
    updateCompareDock();
    renderProperties();
  });

  $('#openCompareModalBtn')?.addEventListener('click', () => {
    const items = PROPERTIES.filter((p) => state.compareIds.includes(p.id));
    if (items.length < 2) {
      showToast('Select at least 2 Canadian properties to compare.');
      return;
    }
    $('#compareModalBody').innerHTML = `
      <h3 style="font-family:var(--font-display);color:var(--navy);margin-bottom:6px;">Side-by-Side Clinical Property Matrix</h3>
      <p style="font-size:0.86rem;color:var(--ink-muted);margin-bottom:14px;">Comparing ${items.length} MLS® verified Canadian assets.</p>
      <div class="compare-table-wrap">
        <table class="compare-table">
          <thead>
            <tr>
              <th>Metric</th>
              ${items.map((p) => `<td><strong style="color:var(--navy);">${p.title}</strong><br/><small class="mono">${p.city}, ${p.province}</small></td>`).join('')}
            </tr>
          </thead>
          <tbody>
            <tr><th>Asking Price (CAD)</th>${items.map((p) => `<td class="mono" style="font-weight:700;color:var(--crimson);">${p.priceDisplay}</td>`).join('')}</tr>
            <tr><th>MLS® Identifier</th>${items.map((p) => `<td class="mono">${p.mls}</td>`).join('')}</tr>
            <tr><th>Interior / Lot Area</th>${items.map((p) => `<td class="mono">${p.sqft.toLocaleString()} sq.ft (${Math.round(p.sqft * 0.0929)} m²)</td>`).join('')}</tr>
            <tr><th>Price / Sq.Ft (CAD)</th>${items.map((p) => `<td class="mono">${p.intent === 'lease' ? 'Lease' : fmtCAD(p.price / p.sqft)}</td>`).join('')}</tr>
            <tr><th>Beds / Baths</th>${items.map((p) => `<td>${p.beds || 'N/A'} Bed / ${p.baths || 'N/A'} Bath</td>`).join('')}</tr>
            <tr><th>Walk / Transit Score</th>${items.map((p) => `<td class="mono">${p.walkScore}/100</td>`).join('')}</tr>
            <tr><th>Highlights</th>${items.map((p) => `<td>${p.features.slice(0, 2).join(' • ')}</td>`).join('')}</tr>
          </tbody>
        </table>
      </div>
    `;
    openModal('compareModal');
  });

  /* -------------------- 8. POLARIS AI™ DIAGNOSTIC STUDIO -------------------- */
  $$('.ai-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('.ai-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const key = tab.dataset.aitab;
      $$('.ai-panel').forEach((p) => { p.hidden = p.id !== `aiPanel-${key}`; });
    });
  });

  $$('#aiGoalChips .ai-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      $$('#aiGoalChips .ai-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      state.aiGoal = chip.dataset.goal;
    });
  });

  $('#aiBudgetRange')?.addEventListener('input', (e) => {
    $('#aiBudgetOut').textContent = `${fmtCAD(e.target.value)} CAD`;
  });

  function renderAiMatches() {
    const prov = $('#aiProvSelect')?.value || 'all';
    const budget = Number($('#aiBudgetRange')?.value || 3500000);

    const scored = PROPERTIES.map((p) => {
      let score = 74;
      if (p.goals.includes(state.aiGoal)) score += 16;
      if (prov === 'all' || p.province === prov) score += 6;
      if (p.intent === 'lease' || p.price <= budget) score += 3;
      else score -= 18;
      if (p.walkScore >= 85) score += 1;
      return { prop: p, score: Math.min(99, Math.max(68, score)) };
    })
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);

    const box = $('#aiMatchResults');
    if (!box) return;
    box.innerHTML = scored.map(({ prop: p, score }) => `
      <div class="ai-match-row">
        <div class="ai-score-badge">
          <strong class="mono">${score}%</strong>
          <span>AI Match</span>
        </div>
        <div style="flex:1;min-width:0;">
          <strong style="display:block;font-size:0.9rem;color:#FFFFFF;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${p.title}</strong>
          <span style="font-size:0.76rem;color:#94A3B8;">${p.city}, ${p.province} • ${p.priceDisplay} • Walk ${p.walkScore}/100</span>
        </div>
        <button type="button" class="btn btn-sm btn-ai-primary" data-ai-inspect="${p.id}">Inspect</button>
      </div>
    `).join('');
  }

  $('#aiMatchResults')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-ai-inspect]');
    if (btn) openPropertyModal(btn.dataset.aiInspect);
  });

  $('#aiMatchForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const scanner = $('#aiMatchScanner');
    const status = $('#aiScanStatus');
    if (scanner) scanner.hidden = false;
    if (status) status.textContent = 'Scanning Canadian MLS® comparables...';
    setTimeout(() => { if (status) status.textContent = 'Scoring transit, schools & cap rates...'; }, 300);
    setTimeout(() => {
      renderAiMatches();
      if (scanner) scanner.hidden = true;
      showToast('Polaris AI™ ranked top 3 Canadian matches');
    }, 680);
  });

  // AI AVM Valuation
  $('#avmSqft')?.addEventListener('input', (e) => {
    $('#avmSqftOut').textContent = `${Number(e.target.value).toLocaleString('en-CA')} sq.ft`;
  });

  function updateAvmValues() {
    const citySel = $('#avmCity');
    const opt = citySel?.options[citySel.selectedIndex];
    const basePsf = Number(opt?.dataset.psf || 915);
    const sqft = Number($('#avmSqft')?.value || 2450);
    const cond = Number($('#avmCondition')?.value || 1.0);
    const postal = ($('#avmPostal')?.value || 'M5J').trim().toUpperCase();

    const mid = basePsf * sqft * cond;
    const low = mid * 0.95;
    const high = mid * 1.05;

    $('#avmMidVal').textContent = `${fmtCAD(mid)} CAD`;
    $('#avmLowVal').textContent = `Low: ${fmtCAD(low)}`;
    $('#avmHighVal').textContent = `High: ${fmtCAD(high)}`;
    $('#avmConfBadge').textContent = `${(95.2 + (cond > 1 ? 1.8 : 0.9)).toFixed(1)}% CONFIDENCE`;
    $('#avmStrategyBox').innerHTML = `AI Strategy (${postal || 'CANADA'}): List at <strong>${fmtCAD(mid * 0.985)}</strong> to capture peak 14-day buyer velocity at <strong>${fmtCAD(basePsf * cond)}/sq.ft</strong>.`;
  }

  $('#aiAvmForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const scanner = $('#aiAvmScanner');
    if (scanner) scanner.hidden = false;
    setTimeout(() => {
      updateAvmValues();
      if (scanner) scanner.hidden = true;
      showToast('Polaris AI™ Home Valuation report updated');
    }, 650);
  });

  /* -------------------- 9. PROPERTY DETAIL MODAL -------------------- */
  function openPropertyModal(id) {
    const p = PROPERTIES.find((x) => x.id === id) || PROPERTIES[0];
    const sqm = Math.round(p.sqft * 0.092903);
    const estMonthly = p.intent === 'lease'
      ? p.price
      : Math.round(calcCanadianPayment(p.price * 0.8, 4.29, 25, 12));

    $('#propertyModalBody').innerHTML = `
      <img class="pm-hero-img" src="${p.image}" alt="${p.title}" />
      <div class="pm-grid">
        <div>
          <span class="eyebrow">${p.city}, ${p.provinceName} • MLS® ${p.mls} • ${p.aiConf}</span>
          <h2 id="pmTitle" style="font-family:var(--font-display);font-size:1.5rem;color:var(--navy);margin-bottom:8px;">${p.title}</h2>
          <div class="mono" style="font-size:1.35rem;font-weight:700;color:var(--crimson);margin-bottom:12px;">${p.priceDisplay} <small style="font-size:0.78rem;color:var(--ink-muted);">CAD</small></div>
          <p style="color:var(--ink-soft);font-size:0.92rem;margin-bottom:14px;">${p.desc}</p>
          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-bottom:16px;">
            <div class="intel-kpi"><span class="ik-label">Area</span><strong class="ik-val mono">${p.sqft.toLocaleString()} sq.ft</strong><small style="color:var(--ink-muted);">${sqm} m²</small></div>
            <div class="intel-kpi"><span class="ik-label">Layout</span><strong class="ik-val">${p.beds || 'Commercial'} / ${p.baths || '—'}</strong><small style="color:var(--ink-muted);">Parking: ${p.parking}</small></div>
            <div class="intel-kpi"><span class="ik-label">Est. Payment</span><strong class="ik-val mono">${fmtCAD(estMonthly)}/mo</strong><small style="color:var(--ink-muted);">20% down @ 4.29%</small></div>
          </div>
          <h4 style="font-size:0.88rem;color:var(--navy);margin-bottom:8px;">Verified Clinical Highlights</h4>
          <ul class="clinical-checklist">
            ${p.features.map((f) => `<li>${f}</li>`).join('')}
          </ul>
        </div>
        <div class="pm-tour-box">
          <h3 style="font-family:var(--font-display);color:var(--navy);font-size:1.1rem;margin-bottom:6px;">Book a Private Tour</h3>
          <p style="font-size:0.81rem;color:var(--ink-muted);margin-bottom:12px;">In-person or live HD video walkthrough with our ${p.province} licensed advisor.</p>
          <form id="modalTourForm">
            <input type="text" required placeholder="Your Full Name" />
            <input type="email" required placeholder="Email (e.g. you@domain.ca)" />
            <input type="tel" required placeholder="+1 (416) 555-0190" />
            <select>
              <option>In-Person Private Showing</option>
              <option>Live HD Video Walkthrough</option>
              <option>Request Status Cert / Floor Plan</option>
            </select>
            <button type="submit" class="btn btn-primary btn-full">Confirm Showing Request</button>
          </form>
        </div>
      </div>
    `;

    $('#modalTourForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal('propertyModal');
      showToast(`Tour confirmed for ${p.title}. Advisor notified!`);
    });

    openModal('propertyModal');
  }

  /* -------------------- 10. MARKET INTELLIGENCE CHARTS -------------------- */
  function renderCityIntel(cityKey) {
    state.activeCity = cityKey;
    const d = CITY_INTEL[cityKey] || CITY_INTEL.toronto;

    $$('#intelCityTabs .city-tab').forEach((b) => b.classList.toggle('active', b.dataset.city === cityKey));
    $('#intelProvinceTag').textContent = d.province;
    $('#intelCityName').textContent = d.name;
    $('#intelYoy').textContent = d.yoy;
    $('#intelBenchmark').textContent = d.benchmark;
    $('#intelPsf').textContent = d.psf;
    $('#intelDom').textContent = d.dom;
    $('#intelYield').textContent = d.yield;

    $('#scoreTransitVal').textContent = `${d.transit}/100`;
    $('#scoreTransitBar').style.width = `${d.transit}%`;
    $('#scoreSchoolVal').textContent = `${d.school}/100`;
    $('#scoreSchoolBar').style.width = `${d.school}%`;
    $('#scoreResilienceVal').textContent = `${d.resilience}/100`;
    $('#scoreResilienceBar').style.width = `${d.resilience}%`;

    $('#intelAreaChips').innerHTML = d.areas.map((a) => `<span class="area-chip">${a}</span>`).join('');
    $('#intelChartMonths').innerHTML = d.months.map((m) => `<span>${m}</span>`).join('');

    const svg = $('#intelTrendSvg');
    if (!svg) return;
    const w = 540, h = 220, padX = 28, padY = 26;
    const min = Math.min(...d.series) * 0.985;
    const max = Math.max(...d.series) * 1.015;
    const pts = d.series.map((val, i) => {
      const x = padX + (i / (d.series.length - 1)) * (w - padX * 2);
      const y = h - padY - ((val - min) / (max - min || 1)) * (h - padY * 2);
      return { x, y, val };
    });

    const linePath = pts.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L ${pts[pts.length - 1].x.toFixed(1)} ${h - 10} L ${pts[0].x.toFixed(1)} ${h - 10} Z`;

    svg.innerHTML = `
      <defs>
        <linearGradient id="intelGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#38BDF8" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#38BDF8" stop-opacity="0.02" />
        </linearGradient>
      </defs>
      <line x1="${padX}" y1="${padY}" x2="${w - padX}" y2="${padY}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 4" />
      <line x1="${padX}" y1="${h / 2}" x2="${w - padX}" y2="${h / 2}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4 4" />
      <path d="${areaPath}" fill="url(#intelGrad)" />
      <path d="${linePath}" fill="none" stroke="#38BDF8" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
      ${pts.map((pt) => `
        <g>
          <circle cx="${pt.x}" cy="${pt.y}" r="5.5" fill="#C81E2B" stroke="#FFFFFF" stroke-width="2" />
          <text x="${pt.x}" y="${pt.y - 12}" text-anchor="middle" fill="#E2E8F0" font-size="11" font-family="JetBrains Mono, monospace">$${pt.val}k</text>
        </g>
      `).join('')}
    `;
  }

  $$('#intelCityTabs .city-tab').forEach((btn) => {
    btn.addEventListener('click', () => renderCityIntel(btn.dataset.city));
  });

  /* -------------------- 11. SERVICES CAROUSEL & DETAIL MODAL -------------------- */
  function renderServices() {
    const track = $('#servicesTrack');
    const dots = $('#servicesDots');
    if (!track || !dots) return;

    track.innerHTML = SERVICES.map((s) => `
      <article class="service-card" id="svc-${s.id}">
        <div class="sc-media">
          <img src="${s.image}" alt="${s.title}" loading="lazy" />
          <span class="sc-tag">${s.tag}</span>
        </div>
        <div class="sc-body">
          <h3>${s.title}</h3>
          <p>${s.summary}</p>
          <button type="button" class="btn btn-outline-navy btn-sm" data-service-id="${s.id}">Read More</button>
        </div>
      </article>
    `).join('');

    const pages = getServicePageCount();
    dots.innerHTML = Array.from({ length: pages }, (_, i) =>
      `<button type="button" class="${i === 0 ? 'active' : ''}" data-svc-dot="${i}" aria-label="Services page ${i + 1}"></button>`
    ).join('');
  }

  function getServicePerView() {
    if (window.innerWidth <= 780) return 1;
    if (window.innerWidth <= 1080) return 2;
    return 3;
  }

  function getServicePageCount() {
    return Math.max(1, SERVICES.length - getServicePerView() + 1);
  }

  function moveServiceSlide(nextIdx) {
    const track = $('#servicesTrack');
    if (!track) return;
    const maxIdx = getServicePageCount() - 1;
    state.serviceSlide = Math.max(0, Math.min(nextIdx, maxIdx));
    const card = track.children[0];
    const stepPx = card ? card.getBoundingClientRect().width + 24 : 0;
    track.style.transform = `translateX(-${state.serviceSlide * stepPx}px)`;
    $$('#servicesDots button').forEach((d, i) => d.classList.toggle('active', i === state.serviceSlide));
  }

  $('#servicePrevBtn')?.addEventListener('click', () => moveServiceSlide(state.serviceSlide - 1));
  $('#serviceNextBtn')?.addEventListener('click', () => moveServiceSlide(state.serviceSlide + 1));
  $('#servicesDots')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-svc-dot]');
    if (b) moveServiceSlide(parseInt(b.dataset.svcDot, 10));
  });

  $('#servicesTrack')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-service-id]');
    if (btn) openServiceModal(btn.dataset.serviceId);
  });

  function openServiceModal(serviceId) {
    const s = SERVICES.find((x) => x.id === serviceId) || SERVICES[0];
    $('#serviceModalBody').innerHTML = `
      <span class="eyebrow">${s.tag} • POLARIS CANADA</span>
      <h2 id="smTitle" style="font-family:var(--font-display);color:var(--navy);font-size:1.5rem;margin-bottom:10px;">${s.title}</h2>
      <img src="${s.image}" alt="${s.title}" style="width:100%;height:220px;object-fit:cover;border-radius:12px;margin-bottom:14px;" />
      <p style="color:var(--ink-soft);margin-bottom:16px;">${s.summary}</p>
      <h4 style="color:var(--navy);font-size:0.92rem;margin-bottom:8px;">Included Clinical Deliverables</h4>
      <ul class="clinical-checklist">
        ${s.deliverables.map((d) => `<li>${d}</li>`).join('')}
      </ul>
      <a href="#quick-enquiry" class="btn btn-primary btn-full" id="smEnquireBtn">Consult a Specialist for ${s.title}</a>
    `;
    $('#smEnquireBtn')?.addEventListener('click', () => closeModal('serviceModal'));
    openModal('serviceModal');
  }

  $$('[data-service-jump]').forEach((a) => {
    a.addEventListener('click', () => {
      const idx = SERVICES.findIndex((s) => s.id === a.dataset.serviceJump);
      if (idx >= 0) setTimeout(() => moveServiceSlide(idx), 250);
    });
  });

  /* -------------------- 12. ABOUT TABS -------------------- */
  $$('.about-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      $$('.about-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.aboutTab;
      $$('.about-panel').forEach((p) => { p.hidden = p.id !== `aboutPanel-${target}`; });
    });
  });

  /* -------------------- 13. CANADIAN CALCULATORS SUITE -------------------- */
  function calcCanadianPayment(principal, annualRatePct, years, periodsPerYear) {
    if (principal <= 0) return 0;
    const nominal = annualRatePct / 100;
    const effAnnual = Math.pow(1 + nominal / 2, 2) - 1;
    const periodicRate = Math.pow(1 + effAnnual, 1 / periodsPerYear) - 1;
    const totalPayments = years * periodsPerYear;
    if (periodicRate === 0) return principal / totalPayments;
    return (principal * periodicRate) / (1 - Math.pow(1 + periodicRate, -totalPayments));
  }

  function calcCmhcRate(downPct, price) {
    if (downPct >= 20 || price >= 1500000) return 0;
    if (downPct >= 15) return 0.028;
    if (downPct >= 10) return 0.031;
    return 0.04;
  }

  function calcProvincialLtt(price, prov, firstTime) {
    if (prov === 'AB') return 450;
    let tax = 0;
    if (prov === 'ON' || prov === 'ON_TOR') {
      const tiers = [[55000, 0.005], [250000, 0.01], [400000, 0.015], [2000000, 0.02], [Infinity, 0.025]];
      let prev = 0;
      for (const [cap, rate] of tiers) {
        if (price > prev) {
          tax += (Math.min(price, cap) - prev) * rate;
          prev = cap;
        }
      }
      if (firstTime) tax = Math.max(0, tax - 4000);
      if (prov === 'ON_TOR') {
        let muni = tax;
        if (firstTime) muni = Math.max(0, muni - 4475);
        tax += muni;
      }
      return Math.round(tax);
    }
    if (prov === 'BC') {
      tax = Math.min(price, 200000) * 0.01
        + Math.max(0, Math.min(price, 2000000) - 200000) * 0.02
        + Math.max(0, price - 2000000) * 0.03;
      if (firstTime && price <= 835000) tax = Math.max(0, tax - 8000);
      return Math.round(tax);
    }
    tax = Math.min(price, 58900) * 0.005
      + Math.max(0, Math.min(price, 294600) - 58900) * 0.01
      + Math.max(0, price - 294600) * 0.015;
    return Math.round(tax);
  }

  function updateMortgageCalc() {
    const price = Number($('#calcPrice')?.value || 950000);
    const downPct = Number($('#calcDownPct')?.value || 20);
    const rate = Number($('#calcRate')?.value || 4.29);
    const amort = Number($('#calcAmort')?.value || 25);
    const freq = $('#calcFreq')?.value || 'monthly';
    const prov = $('#calcProvince')?.value || 'ON';
    const firstTime = Boolean($('#calcFirstTime')?.checked);

    const downDollar = price * (downPct / 100);
    const baseLoan = Math.max(0, price - downDollar);
    const cmhcRate = calcCmhcRate(downPct, price);
    const cmhcAmt = baseLoan * cmhcRate;
    const totalMortgage = baseLoan + cmhcAmt;

    const monthlyPI = calcCanadianPayment(totalMortgage, rate, amort, 12);
    let displayPI = monthlyPI;
    let freqLbl = 'Monthly Est.';
    if (freq === 'biweekly') {
      displayPI = calcCanadianPayment(totalMortgage, rate, amort, 26);
      freqLbl = 'Bi-Weekly Est.';
    } else if (freq === 'accel') {
      displayPI = monthlyPI / 2;
      freqLbl = 'Accel. Bi-Weekly';
    }

    const monthlyTax = Math.round((price * 0.0062) / 12);
    const cmhcMonthlyShare = Math.round(calcCanadianPayment(cmhcAmt, rate, amort, 12));
    const ltt = calcProvincialLtt(price, prov, firstTime);
    const stressRate = Math.max(5.25, rate + 2.0);

    $('#calcPriceOut').textContent = fmtCAD(price);
    $('#calcDownPctOut').textContent = `${downPct}%`;
    $('#calcDownDollar').textContent = fmtCAD(downDollar);
    $('#calcRateOut').textContent = `${rate.toFixed(2)}%`;

    $('#cmhcHint').textContent = cmhcAmt > 0
      ? `CMHC Insurance (${(cmhcRate * 100).toFixed(1)}%): ${fmtCAD(cmhcAmt)} added to mortgage.`
      : price >= 1500000 && downPct < 20
        ? 'Canadian rule: Properties $1.5M+ CAD require at least 20% down payment.'
        : '20%+ down payment: CMHC mortgage default insurance waived.';

    $('#calcFreqLabel').textContent = freqLbl;
    $('#calcPaymentMain').textContent = fmtCAD(displayPI);
    $('#outPI').textContent = fmtCAD(displayPI);
    $('#outPropTax').textContent = fmtCAD(monthlyTax);
    $('#outCmhc').textContent = fmtCAD(cmhcAmt);
    $('#outLtt').textContent = `${fmtCAD(ltt)} CAD`;
    $('#outStress').textContent = `${stressRate.toFixed(2)}%`;

    const C = 439.82;
    const totalBar = displayPI + monthlyTax + cmhcMonthlyShare || 1;
    const pLen = (displayPI / totalBar) * C;
    const tLen = (monthlyTax / totalBar) * C;
    const cLen = (cmhcMonthlyShare / totalBar) * C;

    $('#segPrincipal')?.setAttribute('stroke-dasharray', `${pLen.toFixed(1)} ${C}`);
    $('#segTax')?.setAttribute('stroke-dasharray', `${tLen.toFixed(1)} ${C}`);
    $('#segTax')?.setAttribute('stroke-dashoffset', `${-pLen.toFixed(1)}`);
    $('#segCmhc')?.setAttribute('stroke-dasharray', `${cLen.toFixed(1)} ${C}`);
    $('#segCmhc')?.setAttribute('stroke-dashoffset', `${-(pLen + tLen).toFixed(1)}`);
  }

  ['calcPrice', 'calcDownPct', 'calcRate', 'calcAmort', 'calcFreq', 'calcProvince', 'calcFirstTime'].forEach((id) => {
    $(`#${id}`)?.addEventListener('input', updateMortgageCalc);
    $(`#${id}`)?.addEventListener('change', updateMortgageCalc);
  });

  function syncAreaFromSqft(sqft, sourceId) {
    const val = Math.max(0, Number(sqft) || 0);
    if (sourceId !== 'areaSqft') $('#areaSqft').value = val ? Number(val.toFixed(2)) : '';
    if (sourceId !== 'areaSqm') $('#areaSqm').value = val ? Number((val * 0.09290304).toFixed(2)) : '';
    if (sourceId !== 'areaAcres') $('#areaAcres').value = val ? Number((val / 43560).toFixed(4)) : '';
    if (sourceId !== 'areaHectares') $('#areaHectares').value = val ? Number((val * 0.0000092903).toFixed(4)) : '';
    if (sourceId !== 'areaSqyd') $('#areaSqyd').value = val ? Number((val / 9).toFixed(2)) : '';

    const box = $('#footprintBox');
    const lbl = $('#footprintLabel');
    const ctx = $('#footprintContext');
    if (box && lbl && ctx) {
      const size = Math.max(54, Math.min(132, Math.sqrt(val) * 1.4));
      box.style.width = `${size}px`;
      box.style.height = `${size}px`;
      lbl.textContent = `${Math.round(val).toLocaleString('en-CA')} sq.ft`;
      ctx.textContent = val < 1200
        ? `Compact urban condo footprint (~${Math.round(val * 0.0929)} m²).`
        : val < 6000
          ? `Spacious Canadian detached home (~${Math.round(val * 0.0929)} m²).`
          : `Large estate or commercial land parcel (${(val / 43560).toFixed(2)} acres).`;
    }
  }

  $('#areaSqft')?.addEventListener('input', (e) => syncAreaFromSqft(e.target.value, 'areaSqft'));
  $('#areaSqm')?.addEventListener('input', (e) => syncAreaFromSqft((Number(e.target.value) || 0) / 0.09290304, 'areaSqm'));
  $('#areaAcres')?.addEventListener('input', (e) => syncAreaFromSqft((Number(e.target.value) || 0) * 43560, 'areaAcres'));
  $('#areaHectares')?.addEventListener('input', (e) => syncAreaFromSqft((Number(e.target.value) || 0) / 0.0000092903, 'areaHectares'));
  $('#areaSqyd')?.addEventListener('input', (e) => syncAreaFromSqft((Number(e.target.value) || 0) * 9, 'areaSqyd'));

  $$('.preset-chip').forEach((chip) => {
    chip.addEventListener('click', () => syncAreaFromSqft(chip.dataset.sqft, 'preset'));
  });

  function updateProceedsCalc() {
    const price = Number($('#sellEstPrice')?.value || 1250000);
    const mort = Number($('#sellMortgage')?.value || 480000);
    const commPct = Number($('#sellComm')?.value || 5.0);
    const legal = Number($('#sellLegal')?.value || 2850);

    const commWithHst = price * (commPct / 100) * 1.13;
    const net = price - mort - commWithHst - legal;

    $('#sellEstPriceOut').textContent = fmtCAD(price);
    $('#sellMortgageOut').textContent = fmtCAD(mort);
    $('#sellGrossOut').textContent = fmtCAD(price);
    $('#sellMortDeduct').textContent = `-${fmtCAD(mort)}`;
    $('#sellCommDeduct').textContent = `-${fmtCAD(commWithHst)}`;
    $('#sellLegalDeduct').textContent = `-${fmtCAD(legal)}`;
    $('#sellNetTotal').textContent = fmtCAD(net);
  }
  ['sellEstPrice', 'sellMortgage', 'sellComm', 'sellLegal'].forEach((id) => {
    $(`#${id}`)?.addEventListener('input', updateProceedsCalc);
    $(`#${id}`)?.addEventListener('change', updateProceedsCalc);
  });

  function switchCalcTab(key) {
    $$('.calc-tab').forEach((t) => t.classList.toggle('active', t.dataset.calc === key));
    $$('.calc-panel').forEach((p) => { p.hidden = p.id !== `calcPanel-${key}`; });
  }
  $$('.calc-tab').forEach((btn) => btn.addEventListener('click', () => switchCalcTab(btn.dataset.calc)));
  $$('[data-calc-tab]').forEach((a) => a.addEventListener('click', () => switchCalcTab(a.dataset.calcTab)));

  /* -------------------- 14. SELL / REQUIREMENT WIZARD -------------------- */
  function switchWizardMode(mode) {
    $$('.w-mode-btn').forEach((b) => b.classList.toggle('active', b.dataset.wmode === mode));
    $('#wizardModeInput').value = mode;
    if (mode === 'sell') {
      $('#wizValueLabel').textContent = 'Estimated Value / Target Price (CAD)';
      $('#wizNotesLabel').textContent = 'Property Address / Key Details';
      $('#wizardSubmitBtn').textContent = 'Submit Property Valuation Request';
    } else {
      $('#wizValueLabel').textContent = 'Maximum Budget (CAD)';
      $('#wizNotesLabel').textContent = 'Desired Neighbourhoods, Sq.Ft & Closing Timeline';
      $('#wizardSubmitBtn').textContent = 'Register Buyer / Tenant Requirement';
    }
  }
  $$('.w-mode-btn').forEach((b) => b.addEventListener('click', () => switchWizardMode(b.dataset.wmode)));
  $$('[data-wizard-tab]').forEach((a) => a.addEventListener('click', () => switchWizardMode(a.dataset.wizardTab)));

  $('#wizardForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const mode = $('#wizardModeInput').value;
    const ref = `POL-CA-${Math.floor(1000 + Math.random() * 9000)}`;
    $('#wsRef').textContent = ref;
    $('#wsTitle').textContent = mode === 'sell' ? 'Property Valuation Dossier Registered' : 'Buyer Requirement Logged with Desk';
    $('#wizardForm').hidden = true;
    $('#wizardSuccess').hidden = false;
    showToast(`File ${ref} created — Advisor assigned`);
  });

  $('#wizardResetBtn')?.addEventListener('click', () => {
    $('#wizardForm').reset();
    $('#wizardForm').hidden = false;
    $('#wizardSuccess').hidden = true;
  });

  /* -------------------- 15. CLIENT REVIEWS CAROUSEL & TOUCH SWIPE -------------------- */
  function renderReviews() {
    const track = $('#reviewsTrack');
    if (!track) return;
    track.innerHTML = REVIEWS.map((r) => `
      <article class="review-card">
        <div class="rev-quote-badge" aria-hidden="true">“</div>
        <div>
          <div class="rev-stars" aria-label="${r.rating} out of 5 stars">${'★'.repeat(r.rating)}</div>
          <p class="rev-text">“${r.text}”</p>
        </div>
        <div>
          <div class="rev-author">${r.author}</div>
          <div class="rev-meta">${r.city}</div>
        </div>
      </article>
    `).join('');
  }

  function moveReviewSlide(next) {
    const track = $('#reviewsTrack');
    if (!track) return;
    const perView = getServicePerView();
    const maxIdx = Math.max(0, REVIEWS.length - perView);
    state.reviewSlide = next < 0 ? maxIdx : next > maxIdx ? 0 : next;
    const card = track.children[0];
    const step = card ? card.getBoundingClientRect().width + 24 : 0;
    track.style.transform = `translateX(-${state.reviewSlide * step}px)`;
  }

  $('#reviewPrevBtn')?.addEventListener('click', () => moveReviewSlide(state.reviewSlide - 1));
  $('#reviewNextBtn')?.addEventListener('click', () => moveReviewSlide(state.reviewSlide + 1));
  $('#reviewPrevMob')?.addEventListener('click', () => moveReviewSlide(state.reviewSlide - 1));
  $('#reviewNextMob')?.addEventListener('click', () => moveReviewSlide(state.reviewSlide + 1));

  function bindSwipe(el, onLeft, onRight) {
    if (!el) return;
    let startX = 0;
    el.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    el.addEventListener('touchend', (e) => {
      const dx = e.changedTouches[0].clientX - startX;
      if (dx < -45) onLeft();
      if (dx > 45) onRight();
    }, { passive: true });
  }
  bindSwipe($('.services-viewport'), () => moveServiceSlide(state.serviceSlide + 1), () => moveServiceSlide(state.serviceSlide - 1));
  bindSwipe($('.reviews-viewport'), () => moveReviewSlide(state.reviewSlide + 1), () => moveReviewSlide(state.reviewSlide - 1));

  $('#openAllReviewsBtn')?.addEventListener('click', () => {
    $('#reviewsModalBody').innerHTML = `
      <h3 style="font-family:var(--font-display);color:var(--navy);margin-bottom:14px;">Verified Canadian Client Reviews (${REVIEWS.length})</h3>
      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:14px;">
        ${REVIEWS.map((r) => `
          <div style="padding:16px;border:1px solid var(--border);border-radius:12px;background:var(--canvas);">
            <div style="color:#F59E0B;margin-bottom:6px;">${'★'.repeat(r.rating)}</div>
            <p style="font-size:0.86rem;color:var(--ink-soft);margin-bottom:10px;">“${r.text}”</p>
            <strong style="font-size:0.88rem;color:var(--navy);display:block;">${r.author}</strong>
            <span style="font-size:0.75rem;color:var(--sky);">${r.city}</span>
          </div>
        `).join('')}
      </div>
    `;
    openModal('reviewsModal');
  });

  /* -------------------- 16. QUICK ENQUIRY, NEWSLETTER & AI COPILOT CHAT -------------------- */
  $('#quickEnquiryForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    $('#eqSuccess').hidden = false;
    e.target.reset();
    showToast('Enquiry sent to Polaris Canada Advisory Desk');
  });

  $('#newsletterForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    e.target.reset();
    showToast('Subscribed to Polaris Weekly Canadian Market Brief!');
  });

  $('#openChatWidget')?.addEventListener('click', () => {
    const pop = $('#chatPopover');
    if (pop) pop.hidden = !pop.hidden;
  });
  $('#closeChatWidget')?.addEventListener('click', () => { $('#chatPopover').hidden = true; });

  function getAiCopilotReply(text) {
    const q = text.toLowerCase();
    if (q.includes('cmhc')) {
      return 'In Canada, down payments under 20% (up to $1.5M CAD) require CMHC insurance: 4.0% (<10%), 3.1% (10–14.9%), or 2.8% (15–19.9%). Try our Mortgage Calculator tab above!';
    }
    if (q.includes('toronto') || q.includes('calgary') || q.includes('vancouver')) {
      return 'Current Polaris AI™ benchmarks: Toronto $1.12M (+2.8% YoY), Vancouver $1.20M (+3.1% YoY), Calgary $594K (+6.4% YoY, zero provincial LTT).';
    }
    if (q.includes('tour') || q.includes('book')) {
      return 'We offer in-person and live HD walkthroughs across ON, BC, AB & QC. Click "Inspect Details" on any property or call +1 (416) 555-0194.';
    }
    return 'Polaris AI™ has logged your inquiry with our licensed Canadian REALTOR® desk. Ask about any city, LTT rebate, or book a private valuation!';
  }

  function sendChatMessage(text) {
    if (!text.trim()) return;
    const box = $('#chatMessages');
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-msg user';
    userMsg.textContent = text;
    box.appendChild(userMsg);

    setTimeout(() => {
      const botMsg = document.createElement('div');
      botMsg.className = 'chat-msg bot';
      botMsg.textContent = getAiCopilotReply(text);
      box.appendChild(botMsg);
      box.scrollTop = box.scrollHeight;
    }, 380);
    box.scrollTop = box.scrollHeight;
  }

  $('#chatForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const inp = $('#chatInput');
    sendChatMessage(inp.value);
    inp.value = '';
  });
  $$('.cp-quick-replies button').forEach((b) => {
    b.addEventListener('click', () => sendChatMessage(b.dataset.qmsg));
  });

  /* -------------------- 17. SPOTLIGHT SEARCH MODAL (CTRL+K) -------------------- */
  function renderSpotlightResults(query = '') {
    const q = query.trim().toLowerCase();
    const matches = PROPERTIES.filter((p) =>
      !q || [p.title, p.city, p.province, p.provinceName, p.category, p.mls].some((f) => f.toLowerCase().includes(q))
    );
    const box = $('#spotlightResults');
    if (!box) return;
    if (matches.length === 0) {
      box.innerHTML = '<p style="color:#64748B;font-size:0.88rem;padding:12px;">No matching Canadian properties found.</p>';
      return;
    }
    box.innerHTML = matches.map((p) => `
      <button type="button" class="sm-res-item" data-spot-id="${p.id}">
        <img src="${p.image}" alt="${p.title}" />
        <div style="flex:1;min-width:0;">
          <strong style="display:block;font-size:0.9rem;color:#0B1F3A;">${p.title}</strong>
          <span style="font-size:0.78rem;color:#64748B;">${p.city}, ${p.province} • MLS® ${p.mls}</span>
        </div>
        <strong class="mono" style="color:#C81E2B;font-size:0.88rem;flex-shrink:0;">${p.priceDisplay}</strong>
      </button>
    `).join('');
  }

  $('#openSearchModal')?.addEventListener('click', () => {
    renderSpotlightResults('');
    openModal('searchModal');
    setTimeout(() => $('#spotlightInput')?.focus(), 80);
  });
  $('#spotlightInput')?.addEventListener('input', (e) => renderSpotlightResults(e.target.value));
  $('#spotlightResults')?.addEventListener('click', (e) => {
    const item = e.target.closest('[data-spot-id]');
    if (!item) return;
    closeModal('searchModal');
    openPropertyModal(item.dataset.spotId);
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      renderSpotlightResults('');
      openModal('searchModal');
      setTimeout(() => $('#spotlightInput')?.focus(), 80);
    }
    if (e.key === 'Escape') {
      $$('.modal-overlay:not([hidden])').forEach((m) => closeModal(m.id));
      toggleSavedDrawer(false);
      toggleMobileDrawer(false);
    }
  });

  /* -------------------- 18. GENERIC MODAL HELPERS & INIT -------------------- */
  function openModal(id) {
    const m = $(`#${id}`);
    if (!m) return;
    m.hidden = false;
    document.body.classList.add('modal-open');
  }
  function closeModal(id) {
    const m = $(`#${id}`);
    if (!m) return;
    m.hidden = true;
    if ($$('.modal-overlay:not([hidden])').length === 0) {
      document.body.classList.remove('modal-open');
    }
  }
  $$('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });
  $$('.modal-overlay').forEach((overlay) => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) closeModal(overlay.id);
    });
  });

  function initVisitorOdometer() {
    const el = $('#visitorOdometer');
    if (!el) return;
    const base = 8429 + (parseInt(localStorage.getItem('polaris_visits') || '0', 10) + 1);
    localStorage.setItem('polaris_visits', String(base - 8429));
    const digits = String(base).padStart(5, '0').split('');
    el.innerHTML = digits.map((d) => `<span>${d}</span>`).join('');
  }

  // Boot all modules
  renderProperties();
  updateSavedUI();
  renderAiMatches();
  updateAvmValues();
  renderCityIntel('toronto');
  renderServices();
  renderReviews();
  updateMortgageCalc();
  syncAreaFromSqft(2400, 'init');
  updateProceedsCalc();
  initVisitorOdometer();
})();
