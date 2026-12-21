/* ==========================================================================
   ROBISON INSURANCE CANADA × ROMIEES UK INSURANCE COMPANY
   THEME 4: MINIMAL LUXE — END-TO-END INTERACTIVE APPLICATION (VANILLA JS)
   ========================================================================== */

(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. DOMAIN DATA (CANADA PRIMARY + ROMIEES UK UNDERWRITING PARTNER)
     ------------------------------------------------------------------------ */
  const PROVINCE_CITIES = {
    'Ontario': ['Toronto', 'Ottawa', 'Mississauga', 'Hamilton', 'London ON'],
    'British Columbia': ['Vancouver', 'Victoria', 'Burnaby', 'Kelowna'],
    'Alberta': ['Calgary', 'Edmonton', 'Red Deer', 'Lethbridge'],
    'Quebec': ['Montreal', 'Quebec City', 'Laval', 'Gatineau'],
    'Manitoba': ['Winnipeg', 'Brandon'],
    'United Kingdom (Romiees UK Desk)': ['London', 'Manchester', 'Edinburgh', 'Birmingham']
  };

  const HERO_TABS = [
    {
      id: 'complete-health',
      label: 'Complete Healthcare',
      heading: 'Give your family calm, borderless health coverage across Canada & the UK.',
      baseAnnual: 1480,
      coverage: 'CAD $1,000,000 Family Floater',
      field2Label: 'Gender / Tier',
      field2Options: ['Individual — Standard', 'Couple — Dual Shield', 'Family (2 Adults + 2 Children)', 'Senior Executive Tier'],
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s-7-4.5-9-9.5C1.5 7.5 4.2 4 7.8 4c2 0 3.4 1 4.2 2.2C12.8 5 14.2 4 16.2 4 19.8 4 22.5 7.5 21 11.5 19 16.5 12 21 12 21z"/></svg>'
    },
    {
      id: 'health-boost',
      label: 'A+ Health Booster',
      heading: 'Give your existing provincial health plan the boost it needs with A+ Health.',
      baseAnnual: 760,
      coverage: 'CAD $500,000 Top-Up + Critical Illness',
      field2Label: 'Existing Plan',
      field2Options: ['OHIP / Provincial Base', 'Employer Group Plan', 'No Prior Private Plan', 'UK-Canada Expat Policy'],
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 2l7 4v6c0 5-3.5 9.2-7 10-3.5-.8-7-5-7-10V6l7-4z"/><path d="M12 8v8M8 12h8"/></svg>'
    },
    {
      id: 'motor-car',
      label: 'Motor Private Car',
      heading: 'Zero-depreciation auto & EV protection with guaranteed OEM repair centres.',
      baseAnnual: 1620,
      coverage: 'CAD $2,000,000 Third-Party + All-Perils',
      field2Label: 'Vehicle Class',
      field2Options: ['Sedan / Compact EV', 'Luxury SUV / Crossover', 'Hybrid Touring Vehicle', 'Classic Collector (Romiees UK)'],
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 17h14M6 12l2-5h8l2 5M4 12h16v5H4z"/><circle cx="7.5" cy="17" r="1.5"/><circle cx="16.5" cy="17" r="1.5"/></svg>'
    },
    {
      id: 'two-wheeler',
      label: 'Two-Wheeler & E-Bike',
      heading: 'Instant urban commuter, touring motorcycle & electric two-wheeler shield.',
      baseAnnual: 440,
      coverage: 'CAD $500,000 Collision & Theft Cover',
      field2Label: 'Ride Type',
      field2Options: ['Touring Motorcycle (>500cc)', 'Urban Scooter / Commuter', 'Class-3 E-Bike Fleet', 'Seasonal Weekend Rider'],
      icon: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="6.5" cy="16.5" r="3"/><circle cx="17.5" cy="16.5" r="3"/><path d="M6.5 16.5L10 10h4l2 6.5M14 10l1.5-2.5H18"/></svg>'
    }
  ];

  const EASY_ACCESS_SLIDES = [
    [
      { label: 'Commercial Insurance', action: 'category:Commercial', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18"/><path d="M9 21V9h6v12"/></svg>' },
      { label: 'Bancassurance', action: 'nav:about', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 10h18M5 10v8M9 10v8M15 10v8M19 10v8M2 20h20M12 3l10 5H2l10-5z"/></svg>' },
      { label: 'Self Help Portal', action: 'support:selfhelp', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5M12 16.5h.01"/></svg>' },
      { label: 'Romiees UK Desk', action: 'support:branches', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>' }
    ],
    [
      { label: 'Track Live Claims', action: 'claims:tracker', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>' },
      { label: 'Withdrawn UINs', action: 'nav:withdrawn', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/></svg>' },
      { label: 'Agri-Shield Crop', action: 'claims:agri', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 22V8M12 12c-4 0-7-3-7-7 4 0 7 3 7 7zM12 14c4 0 7-3 7-7-4 0-7 3-7 7z"/></svg>' },
      { label: 'Ask Clara 24/7', action: 'concierge', icon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>' }
    ]
  ];

  const QUICK_POLICY_MAP = {
    'Health Insurance': ['Self & Spouse', 'Family (Up to 4 Members)', 'Senior Parents (60+)', 'UK-Canada Expat Executive'],
    'Motor Private Car': ['Personal Sedan / SUV', 'Electric Vehicle (EV)', 'Luxury / Imported Vehicle', 'Commercial Fleet (3+ Units)'],
    'Home & Condo Luxe': ['Primary Residence', 'Downtown Luxury Condo', 'Heritage / Vacation Property', 'High-Value Contents & Fine Art'],
    'Pet Protection': ['Dog — Comprehensive Care', 'Cat — Wellness & Surgery', 'Multi-Pet Household'],
    'Commercial & Cyber': ['SME General Liability', 'Tech & Cyber Shield (Romiees UK)', 'Cross-Border Transit Cargo']
  };

  const QR_SLIDES = [
    { caption: 'Scan & Share Your Feedback!', sub: 'Client Experience NPS' },
    { caption: 'Scan for Instant Claim Upload', sub: 'Motor & Health Fast-Track' },
    { caption: 'Scan for Robison Vault App', sub: 'iOS & Android Policy Wallet' },
    { caption: 'Romiees UK Assistance Pass', sub: 'Cross-Border Emergency Card' }
  ];

  const SHAREHOLDERS = [
    { name: 'Romiees UK Insurance Co.', role: 'Lead UK Underwriting Partner (32%)', uk: true },
    { name: 'Maple Crest Bancorp', role: 'Canadian Banking Partner (26%)', uk: false },
    { name: 'NorthStar Reinsurance', role: 'Treaty Reinsurer (18%)', uk: false },
    { name: 'Caledonia Asset Trust', role: 'Institutional Equity (14%)', uk: false },
    { name: 'Pacific Mutual Holdings', role: 'Strategic Capital (10%)', uk: false }
  ];

  const PLANS = [
    {
      slug: 'complete-healthcare-shield',
      category: 'Health',
      title: 'Complete Healthcare Insurance',
      sumInsured: 'CAD $250K to $2.5M',
      annualBase: 1480,
      badge: 'Signature Health',
      underwriter: 'Robison Canada & Romiees UK',
      features: [
        '1,800+ Cashless hospitals across Canada & UK partner clinics',
        'Zero room-rent capping & annual preventive executive screening',
        '100% restoration of sum insured on unrelated hospitalizations'
      ]
    },
    {
      slug: 'a-plus-health-booster',
      category: 'Health',
      title: 'A+ Health Booster',
      sumInsured: 'CAD $500K to $5M',
      annualBase: 760,
      badge: 'Top-Up Favorite',
      underwriter: 'Robison Insurance Canada',
      features: [
        'Designed to augment provincial OHIP / MSP & employer coverage',
        'Global critical illness second-opinion via Romiees UK specialists',
        'Tax-advantaged Health Spending Account compatibility'
      ]
    },
    {
      slug: 'motor-private-car-luxe',
      category: 'Motor',
      title: 'Motor Private Car Luxe',
      sumInsured: 'Up to CAD $2M Liability',
      annualBase: 1620,
      badge: 'EV & Luxury Ready',
      underwriter: 'Robison Insurance Canada',
      features: [
        'Zero-depreciation cover including EV battery & home wall-charger',
        '4-hour digital survey & 940+ OEM-certified collision garages',
        'Complimentary winter-tire & 24/7 flat-bed roadside assistance'
      ]
    },
    {
      slug: 'two-wheeler-commute',
      category: 'Motor',
      title: 'Two-Wheeler & E-Bike Shield',
      sumInsured: 'Up to CAD $500K Cover',
      annualBase: 440,
      badge: 'Urban Mobility',
      underwriter: 'Robison Insurance Canada',
      features: [
        'Covers touring motorcycles, scooters & Class 1–3 electric bikes',
        'Protective riding gear & helmet replacement up to CAD $3,500',
        'Theft, vandalism & year-round seasonal storage endorsement'
      ]
    },
    {
      slug: 'home-condo-fine-art',
      category: 'Home & Pet',
      title: 'Private Residence & Fine Art',
      sumInsured: 'CAD $750K to $10M',
      annualBase: 1890,
      badge: 'Minimal Luxe Estate',
      underwriter: 'Robison Canada & Romiees UK',
      features: [
        'Guaranteed rebuild replacement without arbitrary depreciation',
        'Scheduled jewelry, horology & fine art valuation by Romiees UK',
        'Overland water, sewer backup & luxury hotel displacement'
      ]
    },
    {
      slug: 'pet-wellness-shield',
      category: 'Home & Pet',
      title: 'Companion Pet Insurance',
      sumInsured: 'CAD $15K to $50K / yr',
      annualBase: 540,
      badge: 'Veterinary Care',
      underwriter: 'Robison Insurance Canada',
      features: [
        'Direct vet billing for accidents, diagnostics & hereditary conditions',
        'Includes dental illness & holistic rehabilitation therapy',
        'Valid across all licensed clinics in Canada, US & UK'
      ]
    },
    {
      slug: 'commercial-general-liability',
      category: 'Commercial',
      title: 'Commercial General Liability',
      sumInsured: 'CAD $2M to $25M',
      annualBase: 2450,
      badge: 'Enterprise Risk',
      underwriter: 'Robison Canada & Romiees UK',
      features: [
        'Premises, operations, product liability & legal defence costs',
        'Instant bilingual certificates of insurance (COI) via Self Help',
        'Cross-border North America & UK contract endorsements'
      ]
    },
    {
      slug: 'cyber-directors-uk-syndicate',
      category: 'Commercial',
      title: 'Cyber & Directors Indemnity',
      sumInsured: 'CAD $1M to $15M',
      annualBase: 2980,
      badge: 'Romiees UK Syndicate',
      underwriter: 'Romiees UK Insurance Company',
      features: [
        '24/7 forensic incident response & ransomware negotiation desk',
        'PIPEDA & UK GDPR regulatory defence coverage',
        'Backed directly by Romiees UK London Specialty Syndicate'
      ]
    },
    {
      slug: 'canadian-agri-shield',
      category: 'Agri & Rural',
      title: 'Canadian Agri-Shield Crop Plan',
      sumInsured: 'Up to CAD $5M Harvest',
      annualBase: 1320,
      badge: 'Climate Resilience',
      underwriter: 'Robison Canada & Romiees UK Re',
      features: [
        'Parametric hail, early frost, drought & excess moisture protection',
        'Satellite NDVI yield telemetry for 10-day claim settlement',
        'Covers grain storage, precision tractors & irrigation assets'
      ]
    }
  ];

  const AWARDS_SETS = [
    [
      { badge: 'Great Place To Work', title: 'Certified Culture', sub: 'CANADA & UK DESK', year: '2026–2027' },
      { badge: 'Best Brands', title: 'Financial Excellence', sub: 'NORTH AMERICA AWARDS', year: '2025' },
      { badge: 'Great Place To Work', title: 'Employer of Choice', sub: 'TORONTO & LONDON', year: '2025–2026' }
    ],
    [
      { badge: 'Claims SLA Gold', title: '98.4% Settlement', sub: 'AUDIT VERIFIED', year: '2026' },
      { badge: 'Minimal Luxe UX', title: 'Digital Vault Award', sub: 'INSURTECH CANADA', year: '2025' },
      { badge: 'Cross-Border Shield', title: 'Romiees UK Alliance', sub: 'TRANSATLANTIC RISK', year: '2025–2026' }
    ]
  ];

  const WITHDRAWN_PRODUCTS = [
    { name: 'Maple Heritage Health Guard', uin: 'ROBHLIP11001V021011', status: 'Withdrawn', lob: 'HEALTH', date: 'May 16, 2019', wording: true, prospectus: true, rate: 'Schedule H-19' },
    { name: 'Romiees Transatlantic Family Care', uin: 'ROM/CA/USGI/H/1826/V.1', status: 'Withdrawn', lob: 'HEALTH', date: 'May 16, 2019', wording: true, prospectus: false, rate: 'Schedule H-18' },
    { name: 'Individual Essential Health', uin: 'ROBHLIP08003V020708', status: 'Withdrawn', lob: 'HEALTH', date: 'Sep 28, 2020', wording: true, prospectus: true, rate: 'Schedule H-20' },
    { name: 'All Risk Commercial Asset Policy', uin: 'ROBOSFI134RP0015V01', status: 'Withdrawn', lob: 'MISCELLANEOUS', date: 'Jan 10, 2024', wording: true, prospectus: true, rate: 'Schedule M-24' },
    { name: 'Fidelity Guarantee Enterprise', uin: 'ROBOSFI134CP0017V01', status: 'Withdrawn', lob: 'MISCELLANEOUS', date: 'Jan 10, 2024', wording: true, prospectus: true, rate: 'Schedule M-24' },
    { name: 'Erection All Risk Engineering', uin: 'ROMUK134CP0012V0120', status: 'Withdrawn', lob: 'ENGINEERING', date: 'Jan 10, 2024', wording: true, prospectus: true, rate: 'Schedule E-24' },
    { name: 'Contractors All Risk Infrastructure', uin: 'ROMUK134CP0013V0120', status: 'Withdrawn', lob: 'ENGINEERING', date: 'Jan 10, 2024', wording: true, prospectus: true, rate: 'Schedule E-24' },
    { name: 'Business Shield Classic Policy', uin: 'ROBOSFI134CP0006V01', status: 'Withdrawn', lob: 'MISCELLANEOUS', date: 'Jan 10, 2024', wording: true, prospectus: true, rate: 'Schedule M-23' },
    { name: 'Boiler & Pressure Vessel Cover', uin: 'ROMUK134CP0021V0120', status: 'Withdrawn', lob: 'ENGINEERING', date: 'Jan 10, 2024', wording: true, prospectus: true, rate: 'Schedule E-23' },
    { name: 'Public Liability (Industrial) Legacy', uin: 'ROBOSFI134CP0023V01', status: 'Withdrawn', lob: 'LIABILITY', date: 'Jan 10, 2024', wording: true, prospectus: true, rate: 'Schedule L-24' },
    { name: 'Event Cancellation (Commercial)', uin: 'ROMUK134CP0004V0120', status: 'Withdrawn', lob: 'MISCELLANEOUS', date: 'Jan 10, 2024', wording: true, prospectus: true, rate: 'Schedule M-22' },
    { name: 'Trade Credit Export Assurance', uin: 'ROMUK134CP1160V0121', status: 'Withdrawn', lob: 'CREDIT', date: 'Jan 10, 2024', wording: true, prospectus: true, rate: 'Schedule C-24' }
  ];

  const SUPPORT_ITEMS = [
    { id: 'hospitals', title: 'Cashless Hospitals', desc: 'Search 1,800+ network clinics across Canada & Romiees UK.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="4" width="18" height="16"/><path d="M12 8v8M8 12h8"/></svg>' },
    { id: 'garages', title: 'Cashless Garages', desc: 'Locate 940+ OEM-certified auto & EV repair centres.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 9l9-6 9 6v11H3V9z"/><path d="M7 20v-7h10v7"/></svg>' },
    { id: 'branches', title: 'Robison & Romiees Branches', desc: 'Regional advisory hubs in Toronto, Vancouver, Calgary & London.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 22s7-6.5 7-12a7 7 0 1 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>' },
    { id: 'roadside', title: 'Roadside Assistance', desc: '24/7 winter towing, EV mobile boost & lockout dispatch.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/></svg>' },
    { id: 'selfhelp', title: 'Self Help Portal', desc: 'Update address, download digital policy certificates & tax receipts.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5M12 16.5h.01"/></svg>' },
    { id: 'expert', title: 'Ask a Health & Risk Expert', desc: 'Book a 15-minute complimentary underwriting or medical review.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/></svg>' },
    { id: 'grievance', title: 'Grievance Redressal', desc: 'OSFI & FCA-aligned escalation desk with 48-hour SLA.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 2l7 4v6c0 5-3.5 9.2-7 10-3.5-.8-7-5-7-10V6l7-4z"/></svg>' },
    { id: 'glossary', title: 'Insurance Glossary & FAQs', desc: 'Clear, plain-language definitions of deductibles, riders & UINs.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>' },
    { id: 'claimstatus', title: 'Claim Status & Tracker', desc: 'Real-time milestone tracking for Motor, Health & Agri claims.', icon: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M9 11l3 3L22 4"/><rect x="3" y="3" width="18" height="18"/></svg>' }
  ];

  const NETWORK_DIRECTORY = {
    hospitals: [
      { name: 'Mount Sinai Cashless Wing', city: 'Toronto, ON', type: 'Multi-Specialty • 24/7 Direct Billing' },
      { name: 'Vancouver Coastal Private Suite', city: 'Vancouver, BC', type: 'Surgical & Cardiac • Robison Direct' },
      { name: 'Foothills Executive Care', city: 'Calgary, AB', type: 'Diagnostics & Oncology • Cashless' },
      { name: 'Romiees Harley Street Partner Clinic', city: 'London, UK', type: 'Expat & Cross-Border Direct Billing' }
    ],
    garages: [
      { name: 'Bayview Precision Collision & EV', city: 'Toronto, ON', type: 'Tesla / BMW / Mercedes OEM Certified' },
      { name: 'Pacific Coast Auto Studio', city: 'Vancouver, BC', type: 'Zero-Dep Direct Settlement' },
      { name: 'Chinook Luxury Bodyworks', city: 'Calgary, AB', type: '4-Hour Express Digital Inspection' },
      { name: 'Mayfair Motorcraft (Romiees UK)', city: 'London, UK', type: 'European Collector & EV Specialist' }
    ],
    branches: [
      { name: 'Robison Canada National HQ', city: '181 Bay Street, Suite 2400, Toronto, ON', type: 'Mon–Sat • 08:30–19:00 EST' },
      { name: 'Robison Western Region Hub', city: '1055 W Georgia St, Vancouver, BC', type: 'Mon–Fri • 09:00–18:00 PST' },
      { name: 'Robison Prairie & Agri-Shield Desk', city: '225 6th Ave SW, Calgary, AB', type: 'Mon–Fri • 08:30–17:30 MST' },
      { name: 'Romiees UK Insurance Company (Partner HQ)', city: '30 St Mary Axe, London EC3A 8EP, UK', type: 'Lloyd’s & Cross-Border Desk' }
    ]
  };

  const CLAIMS_DB = {
    'ROB-2026-8841': {
      id: 'ROB-2026-8841',
      type: 'Motor Private Car',
      holder: 'Eleanor Vance',
      vehicleOrClinic: '2025 Polestar 2 • Bayview Precision Collision',
      amount: 'CAD $4,820',
      stage: 'Approved — Cashless Garage Settlement Issued',
      updated: 'Dec 21, 2026 • 07:40 EST',
      steps: ['Intimated Online', 'AI Photo Survey Cleared', 'OEM Parts Approved', 'Direct Payment Released']
    },
    'ROM-UK-4102': {
      id: 'ROM-UK-4102',
      type: 'Health Cross-Border',
      holder: 'Marcus Sterling',
      vehicleOrClinic: 'Romiees Harley Street Partner Clinic, London',
      amount: 'CAD $11,400 (£6,520)',
      stage: 'Pre-Authorized — Cashless Discharge Active',
      updated: 'Dec 20, 2026 • 16:15 GMT',
      steps: ['Hospital Desk Verified', 'Romiees UK Medical Review', 'Cashless Guarantee Sent', 'Final Billing In Progress']
    },
    'ROB-2026-5520': {
      id: 'ROB-2026-5520',
      type: 'Agri-Shield Climate Crop',
      holder: 'Prairie Ridge Farms Ltd.',
      vehicleOrClinic: 'Saskatchewan & Alberta Parcel #408',
      amount: 'CAD $42,600',
      stage: 'Satellite Telemetry Verified — Payout Scheduled',
      updated: 'Dec 19, 2026 • 11:20 MST',
      steps: ['Weather Trigger Logged', 'NDVI Telemetry Confirmed', 'Adjuster Sign-off', 'EFT Disbursement Queued']
    }
  };

  const BLOG_POSTS = [
    {
      slug: 'cross-border-canada-uk-coverage',
      tag: 'Cross-Border Risk',
      date: 'Dec 18, 2026',
      title: 'How Robison Canada & Romiees UK Simplify Dual-Residency Protection',
      summary: 'A practical guide for Canadian executives, students, and property owners maintaining active ties in the United Kingdom.',
      body: 'Through our strategic underwriting alliance with Romiees UK Insurance Company, Robison policyholders receive seamless cashless hospital access in London alongside Canadian provincial top-up protection—eliminating duplicate deductibles and policy gaps.'
    },
    {
      slug: 'ev-battery-zero-depreciation',
      tag: 'Motor & EV',
      date: 'Dec 11, 2026',
      title: 'Winter EV Ownership: Why Standard Auto Policies Miss Battery Pack Endorsements',
      summary: 'Understand thermal impact exclusions, home charger liability, and zero-depreciation coverage across Canadian winters.',
      body: 'Modern electric vehicles concentrate up to 42% of replacement value inside the high-voltage battery assembly. Robison Motor Private Car Luxe covers sub-zero thermal incidents, rodent harness damage, and Level-2 home wallbox installations automatically.'
    },
    {
      slug: 'parametric-agri-shield-2026',
      tag: 'Agri-Shield',
      date: 'Nov 29, 2026',
      title: 'Parametric Satellite Triggers: Cutting Crop Claim Settlements from 60 Days to 10',
      summary: 'How automated meteorological indices and Romiees UK reinsurance treaties protect Canadian growers.',
      body: 'Traditional field inspections delay seasonal liquidity when growers need it most. Canadian Agri-Shield pairs Environment Canada station telemetry with European Space Agency imagery to settle verified hail and drought deficits within 10 business days.'
    }
  ];

  const CAREERS = [
    { title: 'Senior Commercial Underwriter', location: 'Toronto, ON (Hybrid)', team: 'Commercial & Specialty', type: 'Full-Time' },
    { title: 'Cross-Border Claims Specialist (Canada–UK)', location: 'London, UK • Romiees UK Desk', team: 'Global Claims', type: 'Full-Time' },
    { title: 'Principal Actuarial Data Scientist', location: 'Vancouver, BC (Hybrid)', team: 'Agri-Shield & Telemetry', type: 'Full-Time' },
    { title: 'Private Client Risk Concierge', location: 'Calgary, AB', team: 'Minimal Luxe Estates', type: 'Full-Time' }
  ];

  /* ------------------------------------------------------------------------
     2. APPLICATION STATE
     ------------------------------------------------------------------------ */
  const state = {
    view: 'home',
    heroTab: HERO_TABS[0].id,
    easySlide: 0,
    qrSlide: 0,
    awardSlide: 0,
    planFilter: 'All',
    withdrawnLob: 'ALL',
    withdrawnSearch: '',
    claimTab: 'motor-intimation',
    activeClaimId: 'ROB-2026-8841',
    supportFilter: 'all',
    loggedInUser: null,
    heroQuoteResult: null,
    quickQuoteResult: null,
    a11yScaleIdx: 1,
    highContrast: false
  };

  /* ------------------------------------------------------------------------
     3. DOM HELPERS & UTILITIES
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function showToast(msg) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => el.classList.remove('show'), 3200);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatCAD(num) {
    return 'CAD $' + Number(num).toLocaleString('en-CA');
  }

  function closeAllMenus() {
    $$('.nav-dropdown.open').forEach((d) => {
      d.classList.remove('open');
      const btn = $('.nav-trigger', d);
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
    const loginDrop = $('#loginDropdown');
    if (loginDrop) {
      loginDrop.classList.remove('open');
      $('#loginDropdownBtn')?.setAttribute('aria-expanded', 'false');
    }
  }

  function openMobileDrawer(open) {
    const drawer = $('#mobileDrawer');
    const btn = $('#mobileMenuBtn');
    if (!drawer || !btn) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    btn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  /* ------------------------------------------------------------------------
     4. NAVIGATION & ROUTER
     ------------------------------------------------------------------------ */
  function navigate(view, opts = {}) {
    state.view = view;
    if (opts.planFilter) state.planFilter = opts.planFilter;
    if (opts.claimTab) state.claimTab = opts.claimTab;
    if (opts.sampleClaim) state.activeClaimId = opts.sampleClaim;
    if (opts.supportFocus) state.supportFilter = opts.supportFocus;

    closeAllMenus();
    openMobileDrawer(false);
    renderApp();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function updateActiveNav() {
    $$('.main-nav .nav-link').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.nav === state.view);
    });
  }

  /* ------------------------------------------------------------------------
     5. QR CODE SVG GENERATOR (CRISP ARCHITECTURAL QR)
     ------------------------------------------------------------------------ */
  function renderQrSvg(seedIndex = 0) {
    const pattern = [
      [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
      [1,0,0,0,0,0,1,0,0,1,1,0,0,0,0,0,1],
      [1,0,1,1,1,0,1,0,1,0,1,0,1,1,1,0,1],
      [1,0,1,1,1,0,1,0,1,1,1,0,1,1,1,0,1],
      [1,0,1,1,1,0,1,0,0,1,1,0,1,1,1,0,1],
      [1,0,0,0,0,0,1,0,1,0,1,0,0,0,0,0,1],
      [1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1],
      [0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0],
      [1,0,1,1,0,1,1,1,0,1,1,0,1,0,1,1,0],
      [0,1,0,1,1,0,0,1,1,0,0,1,0,1,1,0,1],
      [1,1,1,1,1,1,1,0,1,0,1,0,1,1,0,1,0],
      [1,0,0,0,0,0,1,0,0,1,1,1,0,0,1,0,1],
      [1,0,1,1,1,0,1,0,1,1,0,0,1,1,0,1,1],
      [1,0,1,1,1,0,1,0,1,0,1,1,0,0,1,0,0],
      [1,0,1,1,1,0,1,0,0,1,0,1,1,1,0,1,1],
      [1,0,0,0,0,0,1,0,1,0,1,0,0,1,1,0,0],
      [1,1,1,1,1,1,1,0,1,1,0,1,1,0,1,1,1]
    ];
    let rects = '';
    pattern.forEach((row, r) => {
      row.forEach((cell, c) => {
        const flipped = (r > 7 && r < 11 && c > 7 && c < 11) ? ((cell + seedIndex) % 2) : cell;
        if (flipped) {
          rects += `<rect x="${c * 6}" y="${r * 6}" width="6" height="6" fill="#141413"/>`;
        }
      });
    });
    return `<svg viewBox="0 0 102 102" width="126" height="126" role="img" aria-label="Interactive Feedback QR Code">${rects}</svg>`;
  }

  /* ------------------------------------------------------------------------
     6. RENDERERS FOR EACH VIEW
     ------------------------------------------------------------------------ */
  function renderHomeView() {
    const activeTab = HERO_TABS.find((t) => t.id === state.heroTab) || HERO_TABS[0];
    const easyTiles = EASY_ACCESS_SLIDES[state.easySlide];
    const qrMeta = QR_SLIDES[state.qrSlide];
    const awardItems = AWARDS_SETS[state.awardSlide];
    const featuredPlans = PLANS.slice(0, 3);

    return `
      <!-- HERO SECTION -->
      <section class="hero-section">
        <div class="container">
          <div class="hero-top-grid">
            <div class="hero-copy">
              <span class="eyebrow-pill">Robison Insurance Canada × Romiees UK</span>
              <h1 class="hero-title serif">Protection, <em>Quietly</em> Engineered Around Your Life.</h1>
              <p class="hero-subtitle">Understated Minimal Luxe underwriting for Health, Motor, Estates, and Enterprise Risk across all 13 Canadian provinces &amp; territories—backed by our London partner, Romiees UK Insurance Company.</p>
              <div class="hero-meta-bar">
                <div class="hero-meta-item">
                  <strong>98.4%</strong>
                  <span class="mono-label">Claim Settlement</span>
                </div>
                <div class="hero-meta-item">
                  <strong>1,800+</strong>
                  <span class="mono-label">Cashless Clinics</span>
                </div>
                <div class="hero-meta-item">
                  <strong>CA + UK</strong>
                  <span class="mono-label">Dual Underwriting</span>
                </div>
              </div>
            </div>

            <div class="hero-visual-frame">
              <div class="hero-portrait-card">
                <img
                  src="https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&w=1000&q=85"
                  alt="Protected family outdoors with Robison Insurance Canada"
                  onerror="this.style.display='none'"
                />
                <div class="hero-portrait-caption">
                  <span><strong>Canada &amp; UK Desk</strong> — 24/7 Advisor Access</span>
                  <span class="mono-label">OSFI • FCA</span>
                </div>
              </div>
            </div>
          </div>

          <!-- HERO WORKBENCH: CATEGORY TABS + INLINE QUOTE + EASY ACCESS -->
          <div class="hero-workbench-wrap">
            <div class="hero-workbench">
              <div class="quote-card">
                <div class="hero-category-tabs" role="tablist" aria-label="Insurance Quote Categories">
                  ${HERO_TABS.map((tab) => `
                    <button
                      type="button"
                      role="tab"
                      aria-selected="${tab.id === state.heroTab}"
                      class="cat-tab ${tab.id === state.heroTab ? 'active' : ''}"
                      data-hero-tab="${tab.id}"
                    >
                      <span class="cat-tab-icon">${tab.icon}</span>
                      <span>${escapeHtml(tab.label)}</span>
                    </button>
                  `).join('')}
                </div>

                <h2 class="quote-card-heading">${escapeHtml(activeTab.heading)}</h2>

                <form id="heroQuoteForm" novalidate>
                  <div class="quote-form-grid">
                    <div class="field-group">
                      <label for="hqName">Full Name <span class="req">*</span></label>
                      <input id="hqName" class="field-input" type="text" placeholder="Enter your full name" required />
                    </div>
                    <div class="field-group">
                      <label for="hqTier">${escapeHtml(activeTab.field2Label)} <span class="req">*</span></label>
                      <select id="hqTier" class="field-select" required>
                        ${activeTab.field2Options.map((o) => `<option value="${escapeHtml(o)}">${escapeHtml(o)}</option>`).join('')}
                      </select>
                    </div>
                    <div class="field-group">
                      <label for="hqPhone">Phone Number (Optional)</label>
                      <input id="hqPhone" class="field-input" type="tel" placeholder="+1 (416) 555-0190" />
                    </div>
                    <div class="field-group">
                      <label for="hqPostal">Postal / Postcode <span class="req">*</span></label>
                      <input id="hqPostal" class="field-input" type="text" placeholder="e.g. M5J 2N8 or EC3A 8EP" required />
                    </div>
                    <div class="field-group">
                      <label for="hqProvince">Province / Region <span class="req">*</span></label>
                      <select id="hqProvince" class="field-select" required>
                        ${Object.keys(PROVINCE_CITIES).map((p) => `<option value="${escapeHtml(p)}">${escapeHtml(p)}</option>`).join('')}
                      </select>
                    </div>
                    <div class="field-group">
                      <label for="hqCity">City <span class="req">*</span></label>
                      <select id="hqCity" class="field-select" required>
                        ${PROVINCE_CITIES['Ontario'].map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('')}
                      </select>
                    </div>
                  </div>

                  <div class="quote-form-footer">
                    <label class="checkbox-inline">
                      <input type="checkbox" id="hqConsent" checked required />
                      <span>I agree that Robison Insurance Canada &amp; Romiees UK may contact me regarding this policy quote.</span>
                    </label>
                    <button type="submit" class="btn btn-peach">Get Instant Estimate</button>
                  </div>
                </form>

                ${state.heroQuoteResult ? `
                  <div class="inline-quote-result">
                    <div>
                      <p class="mono-label">${escapeHtml(state.heroQuoteResult.plan)} • ${escapeHtml(state.heroQuoteResult.city)}</p>
                      <strong>Estimated Annual Premium: ${formatCAD(state.heroQuoteResult.annual)}</strong>
                      <span style="display:block;font-size:0.8rem;color:var(--ink-soft);">Coverage: ${escapeHtml(state.heroQuoteResult.coverage)} (or ${formatCAD(Math.round(state.heroQuoteResult.annual / 12))}/mo)</span>
                    </div>
                    <button type="button" class="btn btn-ink btn-sm" data-open-action="buy" data-plan-title="${escapeHtml(state.heroQuoteResult.plan)}">Proceed to Buy</button>
                  </div>
                ` : ''}
              </div>

              <!-- EASY ACCESS PANEL -->
              <aside class="easy-access-card" aria-label="Easy Access Services">
                <div>
                  <h2 class="easy-access-title">Easy Access</h2>
                  <div class="easy-access-grid">
                    ${easyTiles.map((tile) => `
                      <button type="button" class="easy-tile" data-easy-action="${escapeHtml(tile.action)}">
                        <span class="easy-tile-icon">${tile.icon}</span>
                        <span>${escapeHtml(tile.label)}</span>
                      </button>
                    `).join('')}
                  </div>
                </div>
                <div class="carousel-controls">
                  <button type="button" class="carousel-arrow" id="easyPrevBtn" aria-label="Previous shortcuts">&lsaquo;</button>
                  <div class="carousel-dots">
                    ${EASY_ACCESS_SLIDES.map((_, i) => `<button type="button" class="carousel-dot ${i === state.easySlide ? 'active' : ''}" data-easy-dot="${i}" aria-label="Slide ${i + 1}"></button>`).join('')}
                  </div>
                  <button type="button" class="carousel-arrow" id="easyNextBtn" aria-label="Next shortcuts">&rsaquo;</button>
                </div>
              </aside>
            </div>
          </div>
        </div>
      </section>

      <!-- QUICK QUOTE BAR + QR FEEDBACK CARD -->
      <section class="section">
        <div class="container">
          <div class="quick-strip-card">
            <div class="quick-strip-form-pane">
              <form id="quickQuoteForm">
                <div class="quick-strip-inputs">
                  <div class="field-group">
                    <label for="qqType">Policy Type <span class="req">*</span></label>
                    <select id="qqType" class="field-select">
                      ${Object.keys(QUICK_POLICY_MAP).map((k) => `<option value="${escapeHtml(k)}">${escapeHtml(k)}</option>`).join('')}
                    </select>
                  </div>
                  <div class="field-group">
                    <label for="qqTarget">Who do you want to insure? <span class="req">*</span></label>
                    <select id="qqTarget" class="field-select">
                      ${QUICK_POLICY_MAP['Health Insurance'].map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('')}
                    </select>
                  </div>
                  <button type="submit" class="btn btn-peach">Get Quote</button>
                </div>

                <div style="margin-top:14px;">
                  <label class="checkbox-inline">
                    <input type="checkbox" id="qqTerms" checked required />
                    <span>I agree to <button type="button" style="color:var(--peach-deep);text-decoration:underline;font-size:inherit;" data-open-legal="terms">terms and conditions</button></span>
                  </label>
                </div>
              </form>

              ${state.quickQuoteResult ? `
                <div class="inline-quote-result" style="margin-top:0;">
                  <div>
                    <p class="mono-label">${escapeHtml(state.quickQuoteResult.type)} — ${escapeHtml(state.quickQuoteResult.target)}</p>
                    <strong>Tailored Rate: ${formatCAD(state.quickQuoteResult.monthly)}/month</strong>
                  </div>
                  <button type="button" class="btn btn-ink btn-sm" data-open-action="buy" data-plan-title="${escapeHtml(state.quickQuoteResult.type)}">Lock Rate</button>
                </div>
              ` : ''}

              <div class="quick-strip-banner">
                Go for protection that gives you complete peace of mind.
              </div>
            </div>

            <div class="qr-feedback-pane">
              <div class="qr-box" id="openQrModalBtn" role="button" tabindex="0" aria-label="Open QR Feedback Survey">
                <div class="qr-box-inner">${renderQrSvg(state.qrSlide)}</div>
                <p>${escapeHtml(qrMeta.caption)}</p>
              </div>
              <span class="mono-label">${escapeHtml(qrMeta.sub)}</span>
              <div class="carousel-dots">
                ${QR_SLIDES.map((_, i) => `<button type="button" class="carousel-dot ${i === state.qrSlide ? 'active' : ''}" data-qr-dot="${i}" aria-label="QR view ${i + 1}"></button>`).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- WHY ROBISON INSURANCE CANADA -->
      <section class="section section-white">
        <div class="container">
          <div class="section-header-center">
            <span class="eyebrow-pill">Minimal Luxe Standard</span>
            <h2 class="serif">Why <span>Robison Insurance Canada</span></h2>
            <p>Precision underwriting in Canada combined with three decades of London specialty expertise from Romiees UK Insurance Company.</p>
          </div>
          <div class="pillars-grid">
            <article class="pillar-card">
              <div class="pillar-hex">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
              </div>
              <h3>Quick Claim Process</h3>
              <p>AI-assisted motor surveys in 4 hours and instant cashless pre-authorization across 1,800+ clinics.</p>
            </article>
            <article class="pillar-card">
              <div class="pillar-hex">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></svg>
              </div>
              <h3>Pan-Canadian &amp; UK Presence</h3>
              <p>Regional advisors from Vancouver to Toronto, paired directly with Romiees UK for transatlantic coverage.</p>
            </article>
            <article class="pillar-card">
              <div class="pillar-hex">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/></svg>
              </div>
              <h3>We Keep Our Promise</h3>
              <p>98.4% audited claim settlement ratio with plain-language policy wordings and zero hidden sub-limits.</p>
            </article>
          </div>
        </div>
      </section>

      <!-- OUR SHAREHOLDERS & STRATEGIC PARTNERS -->
      <section class="section">
        <div class="container">
          <div class="section-header-center">
            <span class="eyebrow-pill">Institutional Capital &amp; Governance</span>
            <h2 class="serif">Our <span>Shareholders &amp; Partners</span></h2>
          </div>
          <div class="shareholders-grid">
            ${SHAREHOLDERS.map((s) => `
              <div class="shareholder-card ${s.uk ? 'highlight-uk' : ''}">
                <strong>${escapeHtml(s.name)}</strong>
                <span>${escapeHtml(s.role)}</span>
              </div>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- INSURANCE PLANS THAT ARE MADE FOR YOU -->
      <section class="section section-white">
        <div class="container">
          <div class="section-header-center">
            <span class="eyebrow-pill">Curated Portfolio</span>
            <h2 class="serif">Insurance Plans That Are <span>Made For You</span></h2>
            <div style="margin-top:14px;">
              <button type="button" class="btn btn-soft btn-sm" data-nav="plans">View all plans &rarr;</button>
            </div>
          </div>

          <div class="plans-grid">
            ${featuredPlans.map((plan) => `
              <article class="plan-card">
                <div>
                  <div class="plan-card-head">
                    <span class="eyebrow-pill">${escapeHtml(plan.badge)}</span>
                    <span class="mono-label">${escapeHtml(plan.category)}</span>
                  </div>
                  <h3>${escapeHtml(plan.title)}</h3>
                  <p class="plan-sum">Sum insured — <strong>${escapeHtml(plan.sumInsured)}</strong></p>
                  <p style="font-size:0.75rem;color:var(--ink-muted);margin-top:4px;">Underwriter: ${escapeHtml(plan.underwriter)}</p>
                  <ul class="plan-bullets" style="margin-top:14px;">
                    ${plan.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
                  </ul>
                </div>
                <div class="plan-card-actions">
                  <button type="button" class="btn btn-outline btn-sm" data-preview-plan="${escapeHtml(plan.slug)}">Preview plan in 2 mins</button>
                  <button type="button" class="btn btn-ink btn-sm" data-open-action="buy" data-plan-title="${escapeHtml(plan.title)}">Buy Now</button>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>

      <!-- WHAT WOULD YOU LIKE TO PROTECT TODAY? + YOU CAN ALWAYS TRUST US -->
      <section class="section">
        <div class="container">
          <div class="section-header-center">
            <h2 class="serif">What Would You Like To <span>Protect Today?</span></h2>
          </div>
          <div class="protect-today-grid">
            <button type="button" class="protect-tile" data-plan-category="Health">
              <span class="protect-tile-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M12 21s-7-4.5-9-9.5C1.5 7.5 4.2 4 7.8 4c2 0 3.4 1 4.2 2.2C12.8 5 14.2 4 16.2 4 19.8 4 22.5 7.5 21 11.5 19 16.5 12 21 12 21z"/></svg>
              </span>
              <div>
                <strong>Health Insurance</strong>
                <span>Family, Executive &amp; UK-Canada Expat</span>
              </div>
            </button>
            <button type="button" class="protect-tile" data-plan-category="Motor">
              <span class="protect-tile-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M5 17h14M6 12l2-5h8l2 5M4 12h16v5H4z"/></svg>
              </span>
              <div>
                <strong>Motor Insurance</strong>
                <span>Private Auto, EV &amp; Two-Wheeler</span>
              </div>
            </button>
            <button type="button" class="protect-tile" data-plan-category="Home & Pet">
              <span class="protect-tile-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><path d="M3 10l9-7 9 7v10H3V10z"/><path d="M9 20v-6h6v6"/></svg>
              </span>
              <div>
                <strong>Home &amp; Pet Insurance</strong>
                <span>Private Estates &amp; Companion Care</span>
              </div>
            </button>
          </div>

          <div class="trust-split" style="margin-top:64px;">
            <div class="trust-image-box">
              <img
                src="https://images.unsplash.com/photo-1556742049-0a67c5574f73?auto=format&fit=crop&w=900&q=85"
                alt="Robison Insurance Canada advisory team"
                onerror="this.style.display='none'"
              />
              <div class="trust-badge-float">
                <span class="mono-label" style="color:var(--peach);">Advisory Footprint</span>
                <strong style="display:block;font-size:1rem;">28 Canadian &amp; UK Hubs</strong>
              </div>
            </div>
            <div>
              <span class="eyebrow-pill">You Can Always Trust Us</span>
              <h2 class="serif" style="font-size:clamp(1.85rem,3.2vw,2.65rem);margin:14px 0 12px;">Never too far away from you!</h2>
              <p style="color:var(--ink-soft);margin-bottom:18px;">You will never find it difficult to reach a senior underwriter. With a Pan-Canadian advisory presence and direct coordination with Romiees UK Insurance Company in London, we guide every policy and claim with calm accountability.</p>
              <div style="display:flex;flex-wrap:wrap;gap:12px;">
                <button type="button" class="btn btn-ink" data-nav="support">Explore Support Hub</button>
                <button type="button" class="btn btn-outline" data-open-action="callback">Schedule Advisor Call</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- MOBILE APP SHOWCASE -->
      <section class="section section-peach">
        <div class="container">
          <div class="app-showcase-grid">
            <div>
              <span class="eyebrow-pill">Digital Policy Wallet</span>
              <h2 class="serif" style="font-size:clamp(1.9rem,3.4vw,2.8rem);margin:14px 0 8px;">Download <em style="color:var(--peach-deep);">Robison Vault</em> App</h2>
              <p style="color:var(--ink-soft);">Get control of all your Canadian &amp; Romiees UK insurance needs anywhere, anytime.</p>
              <ul class="app-feature-list">
                <li><span>&#9733;</span> Compare and customize insurance policies in seconds</li>
                <li><span>&#9733;</span> Buy, store &amp; share encrypted policy PDFs offline</li>
                <li><span>&#9733;</span> Initiate cashless claims &amp; locate nearby OEM garages</li>
              </ul>
              <div class="store-badges">
                <button type="button" class="btn btn-ink" data-app-modal="android">Google Play</button>
                <button type="button" class="btn btn-outline" data-app-modal="ios">App Store</button>
              </div>
            </div>

            <div>
              <div class="phone-mockup">
                <div class="phone-topbar">
                  <span>ROBISON VAULT</span>
                  <span>CANADA • UK</span>
                </div>
                <div class="phone-screen">
                  <div class="phone-card accent">
                    <span class="mono-label">Location-Based Services</span>
                    <strong>3 Cashless Garages within 4.2 km</strong>
                  </div>
                  <div class="phone-card">
                    <strong>Active Policy • ROB-HL-9021</strong>
                    <span style="color:var(--ink-muted);">Complete Healthcare • CAD $1.5M</span>
                  </div>
                  <div class="phone-card">
                    <strong>Romiees UK Travel Pass</strong>
                    <span style="color:var(--ink-muted);">Active • London Syndicate Verified</span>
                  </div>
                  <button type="button" class="btn btn-peach btn-sm" style="width:100%;" data-nav="claims">File or Track Claim</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- AWARDS CAROUSEL & AGRI-SHIELD PUBLIC SCHEME -->
      <section class="section section-white">
        <div class="container">
          <div class="section-header-center">
            <span class="eyebrow-pill">Recognized Excellence</span>
            <h2 class="serif">Certifications &amp; <span>Industry Honours</span></h2>
          </div>
          <div class="awards-carousel-wrap">
            <button type="button" class="carousel-arrow" id="awardPrevBtn" aria-label="Previous awards">&lsaquo;</button>
            <div class="awards-grid">
              ${awardItems.map((a) => `
                <article class="award-card">
                  <div class="award-crest">
                    <strong>${escapeHtml(a.badge)}</strong>
                    <span>${escapeHtml(a.sub)}</span>
                  </div>
                  <h3 style="font-size:1.05rem;margin-bottom:4px;">${escapeHtml(a.title)}</h3>
                  <p class="award-year">${escapeHtml(a.year)}</p>
                </article>
              `).join('')}
            </div>
            <button type="button" class="carousel-arrow" id="awardNextBtn" aria-label="Next awards">&rsaquo;</button>
          </div>

          <div class="agri-grid" style="margin-top:64px;padding-top:48px;border-top:1px solid var(--hairline);">
            <div class="agri-emblem-card">
              <svg width="72" height="72" viewBox="0 0 72 72" fill="none" aria-hidden="true">
                <circle cx="36" cy="36" r="34" fill="#F7EAE3" stroke="#B96B49" stroke-width="1.5"/>
                <path d="M36 52V20M36 30c-7 0-12-5-12-12 7 0 12 5 12 12zM36 36c7 0 12-5 12-12-7 0-12 5-12 12zM24 52h24" stroke="#141413" stroke-width="1.8" stroke-linecap="round"/>
              </svg>
              <span class="mono-label">Public &amp; Climate Mandate</span>
              <h3 class="serif" style="font-size:1.6rem;">Canadian Agri-Shield</h3>
              <p style="font-size:0.82rem;color:var(--ink-soft);">Co-reinsured with Romiees UK Specialty Treaties</p>
            </div>
            <div>
              <span class="eyebrow-pill">Rural &amp; Climate Resilience</span>
              <h2 class="serif" style="font-size:clamp(1.85rem,3vw,2.55rem);margin:12px 0;">Canadian Agri-Shield Climate Program</h2>
              <p style="color:var(--ink-soft);margin-bottom:14px;">An institutional protection initiative by Robison Insurance Canada and Romiees UK Insurance Company supporting family farms, orchards, and grain producers against volatile weather.</p>
              <ul class="plan-bullets">
                <li>Financial relief for growers facing unforeseen hail, drought, or early frost losses</li>
                <li>Automated satellite NDVI yield verification for 10-day electronic payouts</li>
                <li>Stabilizes farm credit and encourages sustainable crop diversification</li>
              </ul>
              <div style="margin-top:20px;display:flex;gap:12px;flex-wrap:wrap;">
                <button type="button" class="btn btn-ink" data-open-action="buy" data-plan-title="Canadian Agri-Shield Crop Plan">Enroll Farm Parcel</button>
                <button type="button" class="btn btn-outline" data-nav="claims" data-claim-tab="agri">Agri-Shield Claim Desk</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderSupportView() {
    return `
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow-pill">Client Concierge &amp; Network</span>
          <h1 class="serif">Support</h1>
          <p>Instant access to Robison Insurance Canada cashless hospitals, certified repair garages, branch hubs (including Romiees UK London), and self-help services.</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="support-grid">
            ${SUPPORT_ITEMS.map((item) => `
              <button type="button" class="support-card" data-support-tool="${escapeHtml(item.id)}">
                <span class="support-icon">${item.icon}</span>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.desc)}</p>
              </button>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderWithdrawnView() {
    const lobs = ['ALL', 'HEALTH', 'ENGINEERING', 'MISCELLANEOUS', 'LIABILITY', 'CREDIT'];
    const filtered = WITHDRAWN_PRODUCTS.filter((p) => {
      const matchLob = state.withdrawnLob === 'ALL' || p.lob === state.withdrawnLob;
      const q = state.withdrawnSearch.trim().toLowerCase();
      const matchSearch = !q || p.name.toLowerCase().includes(q) || p.uin.toLowerCase().includes(q) || p.lob.toLowerCase().includes(q);
      return matchLob && matchSearch;
    });

    return `
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow-pill">Regulatory &amp; Compliance Registry</span>
          <h1 class="serif">Withdrawn Products</h1>
          <p>Archived historical insurance plans across Robison Insurance Canada and legacy Romiees UK cross-border filings. Existing active renewals remain serviced under policy wording terms.</p>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="withdrawn-toolbar">
            <span class="mono-label">Last Updated on 21/12/2026 • Showing ${filtered.length} of ${WITHDRAWN_PRODUCTS.length} records</span>
            <div class="withdrawn-controls">
              <input type="search" id="withdrawnSearchInput" class="field-input" style="width:min(260px,100%);" placeholder="Search product or UIN..." value="${escapeHtml(state.withdrawnSearch)}" />
              <select id="withdrawnLobSelect" class="field-select" style="width:auto;min-width:170px;" aria-label="Filter by Line of Business">
                ${lobs.map((l) => `<option value="${l}" ${state.withdrawnLob === l ? 'selected' : ''}>${l}</option>`).join('')}
              </select>
            </div>
          </div>

          <div class="table-card">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Product Name / Add on</th>
                  <th>UIN of Product</th>
                  <th>Status</th>
                  <th>LOB</th>
                  <th>Date of Withdrawal</th>
                  <th>Policy Wording</th>
                  <th>Prospectus / Sales Lit</th>
                  <th>Rate</th>
                </tr>
              </thead>
              <tbody>
                ${filtered.length ? filtered.map((row) => `
                  <tr>
                    <td data-label="Product Name"><strong>${escapeHtml(row.name)}</strong></td>
                    <td data-label="UIN"><span class="mono-label" style="color:var(--ink);">${escapeHtml(row.uin)}</span></td>
                    <td data-label="Status"><span class="status-pill status-withdrawn">&minus; ${escapeHtml(row.status)}</span></td>
                    <td data-label="LOB">${escapeHtml(row.lob)}</td>
                    <td data-label="Withdrawal Date">${escapeHtml(row.date)}</td>
                    <td data-label="Policy Wording">
                      <button type="button" class="pdf-btn" data-doc-preview="Policy Wording" data-doc-name="${escapeHtml(row.name)}" data-doc-uin="${escapeHtml(row.uin)}">
                        <span>PDF</span><small>View</small>
                      </button>
                    </td>
                    <td data-label="Prospectus">
                      ${row.prospectus ? `
                        <button type="button" class="pdf-btn" data-doc-preview="Prospectus & Sales Literature" data-doc-name="${escapeHtml(row.name)}" data-doc-uin="${escapeHtml(row.uin)}">
                          <span>PDF</span><small>View</small>
                        </button>
                      ` : '<span class="mono-label">—</span>'}
                    </td>
                    <td data-label="Rate"><span class="mono-label">${escapeHtml(row.rate)}</span></td>
                  </tr>
                `).join('') : `
                  <tr><td colspan="8" style="text-align:center;padding:32px;color:var(--ink-muted);">No withdrawn products match your filter criteria.</td></tr>
                `}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    `;
  }

  function renderPlansView() {
    const categories = ['All', 'Health', 'Motor', 'Home & Pet', 'Commercial', 'Agri & Rural'];
    const list = state.planFilter === 'All' ? PLANS : PLANS.filter((p) => p.category === state.planFilter);

    return `
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow-pill">Complete Product Portfolio</span>
          <h1 class="serif">Insurance Plans</h1>
          <p>Compare coverage limits, Romiees UK cross-border endorsements, and instant premiums tailored for Canadian individuals and enterprises.</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="tabs-bar">
            ${categories.map((cat) => `
              <button type="button" class="tab-pill ${state.planFilter === cat ? 'active' : ''}" data-filter-plan="${escapeHtml(cat)}">${escapeHtml(cat)}</button>
            `).join('')}
          </div>
          <div class="plans-grid">
            ${list.map((plan) => `
              <article class="plan-card">
                <div>
                  <div class="plan-card-head">
                    <span class="eyebrow-pill">${escapeHtml(plan.badge)}</span>
                    <span class="mono-label">${escapeHtml(plan.category)}</span>
                  </div>
                  <h3>${escapeHtml(plan.title)}</h3>
                  <p class="plan-sum">Sum insured — <strong>${escapeHtml(plan.sumInsured)}</strong></p>
                  <p style="font-size:0.75rem;color:var(--ink-muted);margin-top:4px;">From ${formatCAD(plan.annualBase)}/yr • ${escapeHtml(plan.underwriter)}</p>
                  <ul class="plan-bullets" style="margin-top:14px;">
                    ${plan.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
                  </ul>
                </div>
                <div class="plan-card-actions">
                  <button type="button" class="btn btn-outline btn-sm" data-preview-plan="${escapeHtml(plan.slug)}">Preview in 2 mins</button>
                  <button type="button" class="btn btn-ink btn-sm" data-open-action="buy" data-plan-title="${escapeHtml(plan.title)}">Buy Now</button>
                </div>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderClaimsView() {
    const tabs = [
      { id: 'motor-intimation', label: 'Motor Claim Intimation' },
      { id: 'health-intimation', label: 'Health Claim Intimation' },
      { id: 'tracker', label: 'Live Claim Tracker' },
      { id: 'agri', label: 'Agri-Shield Claim' },
      { id: 'forms', label: 'Claim Forms & Process' },
      { id: 'tpa', label: 'TPA Group Health' },
      { id: 'rates', label: 'Standardized Emergency Rates' }
    ];
    const tracked = CLAIMS_DB[state.activeClaimId] || Object.values(CLAIMS_DB)[0];

    let bodyHtml = '';
    if (state.claimTab === 'motor-intimation' || state.claimTab === 'health-intimation' || state.claimTab === 'agri') {
      const claimKind = state.claimTab === 'motor-intimation' ? 'Motor Private Car / EV' : state.claimTab === 'health-intimation' ? 'Health / Cross-Border Care' : 'Agri-Shield Climate Loss';
      bodyHtml = `
        <div class="two-col-panel">
          <div class="surface-panel">
            <span class="eyebrow-pill">Instant Digital Filing</span>
            <h2 class="serif" style="font-size:1.9rem;margin:10px 0 16px;">${escapeHtml(claimKind)} Intimation</h2>
            <form id="newClaimForm" style="display:grid;gap:14px;">
              <div class="field-group">
                <label>Policy Number *</label>
                <input class="field-input" id="ncPolicy" value="ROB-2026-99142" required />
              </div>
              <div class="field-group">
                <label>Policyholder Name *</label>
                <input class="field-input" id="ncHolder" placeholder="Enter insured name" required />
              </div>
              <div class="field-group">
                <label>Hospital / Garage / Farm Location *</label>
                <input class="field-input" id="ncLocation" placeholder="e.g. Toronto Mount Sinai or Bayview Garage" required />
              </div>
              <div class="field-group">
                <label>Estimated Claim Amount (CAD) *</label>
                <input class="field-input" id="ncAmount" type="number" min="100" value="3200" required />
              </div>
              <button type="submit" class="btn btn-peach">Submit Claim &amp; Generate Tracking ID</button>
            </form>
          </div>
          <div class="surface-panel" style="background:var(--peach-glow);">
            <span class="mono-label">Settlement Commitment</span>
            <h3 class="serif" style="font-size:1.65rem;margin:8px 0 12px;">Transparent 4-Step Adjudication</h3>
            <ul class="plan-bullets">
              <li>Instant reference ID generated upon submission</li>
              <li>Automated assignment to Robison Canada or Romiees UK desk</li>
              <li>Direct cashless payment to approved hospitals &amp; OEM garages</li>
              <li>Real-time SMS and email milestone notifications</li>
            </ul>
          </div>
        </div>
      `;
    } else if (state.claimTab === 'tracker') {
      bodyHtml = `
        <div class="surface-panel">
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:14px;padding-bottom:20px;border-bottom:1px solid var(--hairline);">
            <div>
              <span class="eyebrow-pill">Real-Time Status</span>
              <h2 class="serif" style="font-size:1.9rem;margin-top:8px;">Track Claim Reference</h2>
            </div>
            <form id="claimSearchForm" style="display:flex;gap:10px;flex-wrap:wrap;">
              <input id="claimRefInput" class="field-input" style="width:220px;" value="${escapeHtml(state.activeClaimId)}" placeholder="e.g. ROB-2026-8841" />
              <button type="submit" class="btn btn-ink btn-sm">Track Status</button>
            </form>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin:14px 0;">
            <span class="mono-label" style="align-self:center;">Sample IDs:</span>
            ${Object.keys(CLAIMS_DB).map((id) => `<button type="button" class="tab-pill ${id === state.activeClaimId ? 'active' : ''}" data-pick-claim="${id}">${id}</button>`).join('')}
          </div>
          <div style="padding:20px;background:var(--peach-glow);border:1px solid var(--hairline-strong);margin-top:12px;">
            <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;">
              <div>
                <span class="mono-label">${escapeHtml(tracked.id)} • ${escapeHtml(tracked.type)}</span>
                <h3 class="serif" style="font-size:1.6rem;margin:4px 0;">${escapeHtml(tracked.stage)}</h3>
                <p style="font-size:0.86rem;color:var(--ink-soft);">${escapeHtml(tracked.holder)} — ${escapeHtml(tracked.vehicleOrClinic)}</p>
              </div>
              <div style="text-align:right;">
                <span class="mono-label">Assessed Value</span>
                <strong style="display:block;font-size:1.25rem;">${escapeHtml(tracked.amount)}</strong>
                <span style="font-size:0.75rem;color:var(--ink-muted);">${escapeHtml(tracked.updated)}</span>
              </div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(160px,1fr));gap:10px;margin-top:18px;">
              ${tracked.steps.map((s, idx) => `
                <div style="background:var(--surface);border:1px solid var(--hairline);padding:12px;">
                  <span class="mono-label" style="color:var(--peach-deep);">Step 0${idx + 1}</span>
                  <strong style="display:block;font-size:0.84rem;margin-top:4px;">${escapeHtml(s)}</strong>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="two-col-panel">
          <div class="surface-panel">
            <span class="eyebrow-pill">Documentation &amp; TPA Desk</span>
            <h2 class="serif" style="font-size:1.85rem;margin:10px 0;">Standardized Claim Forms &amp; Tariffs</h2>
            <p style="color:var(--ink-soft);margin-bottom:16px;">Download bilingual Canadian &amp; Romiees UK claim forms, TPA employer group schedules, and standardized emergency medical rates.</p>
            <div style="display:grid;gap:10px;">
              <button type="button" class="btn btn-outline" data-doc-preview="Motor Accident Claim Form" data-doc-name="Robison Motor & EV Claim Form" data-doc-uin="FORM-CA-MOT-01">Download Motor Claim Form (PDF)</button>
              <button type="button" class="btn btn-outline" data-doc-preview="Health & Cross-Border Claim Form" data-doc-name="Robison & Romiees UK Health Form" data-doc-uin="FORM-UKCA-HLT-04">Download Health &amp; UK Form (PDF)</button>
              <button type="button" class="btn btn-outline" data-doc-preview="Standardized Emergency Medical Tariff" data-doc-name="2026 Hospital Package Schedule" data-doc-uin="TARIFF-2026-CA">View Standardized Emergency Rates</button>
            </div>
          </div>
          <div class="surface-panel" style="background:var(--peach-glow);">
            <span class="mono-label">Romiees UK TPA Desk</span>
            <h3 class="serif" style="font-size:1.6rem;margin:8px 0 12px;">Group Health &amp; Corporate Servicing</h3>
            <p style="font-size:0.9rem;color:var(--ink-soft);margin-bottom:14px;">Dedicated employer portal for Canadian &amp; UK multinational teams covered under Robison Group Health and Romiees UK Expat riders.</p>
            <button type="button" class="btn btn-ink" data-open-login="corporate">Access Corporate Portal</button>
          </div>
        </div>
      `;
    }

    return `
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow-pill">98.4% Settlement Ratio</span>
          <h1 class="serif">Claims Centre</h1>
          <p>File new Motor, Health, or Agri-Shield claims online and track real-time adjudication across Robison Canada &amp; Romiees UK.</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="tabs-bar">
            ${tabs.map((t) => `<button type="button" class="tab-pill ${state.claimTab === t.id ? 'active' : ''}" data-claim-switch="${t.id}">${escapeHtml(t.label)}</button>`).join('')}
          </div>
          ${bodyHtml}
        </div>
      </section>
    `;
  }

  function renderAboutView() {
    return `
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow-pill">Canada × United Kingdom</span>
          <h1 class="serif">About Robison Insurance Canada</h1>
          <p>Founded in Toronto with strategic equity &amp; specialty underwriting from Romiees UK Insurance Company in London.</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="two-col-panel">
            <div class="surface-panel">
              <span class="mono-label">Our Structure</span>
              <h2 class="serif" style="font-size:2rem;margin:8px 0 12px;">Dual-Market Stability</h2>
              <p style="color:var(--ink-soft);margin-bottom:12px;">Robison Insurance Canada Inc. serves over 420,000 personal, estate, and commercial policyholders across Ontario, British Columbia, Alberta, Quebec, and Atlantic Canada.</p>
              <p style="color:var(--ink-soft);">Our 32% strategic shareholder and specialty treaty partner, <strong>Romiees UK Insurance Company</strong>, provides London market capacity for cyber liability, marine transit, fine art, and cross-border executive health.</p>
            </div>
            <div class="surface-panel" style="background:var(--peach-glow);">
              <span class="mono-label">Financial &amp; ESG Disclosures</span>
              <h3 class="serif" style="font-size:1.7rem;margin:8px 0 14px;">Key Parameters (FY 2026)</h3>
              <ul class="plan-bullets">
                <li>Minimum Capital Test (MCT) Solvency Ratio: <strong>248%</strong></li>
                <li>Audited Claim Settlement Ratio: <strong>98.4%</strong></li>
                <li>Green &amp; EV Fleet Underwriting Allocation: <strong>34% of Motor Book</strong></li>
                <li>OSFI Canada &amp; FCA UK Dual-Compliance Governance</li>
              </ul>
            </div>
          </div>
          <div style="margin-top:32px;">
            <h3 class="serif" style="font-size:1.75rem;margin-bottom:16px;">Shareholders &amp; Backing</h3>
            <div class="shareholders-grid">
              ${SHAREHOLDERS.map((s) => `
                <div class="shareholder-card ${s.uk ? 'highlight-uk' : ''}">
                  <strong>${escapeHtml(s.name)}</strong>
                  <span>${escapeHtml(s.role)}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderCareersView() {
    return `
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow-pill">Great Place To Work 2026–2027</span>
          <h1 class="serif">Careers</h1>
          <p>Join underwriters, actuaries, and client concierges across Toronto, Vancouver, Calgary, and our Romiees UK London desk.</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="plans-grid">
            ${CAREERS.map((job) => `
              <article class="plan-card">
                <div>
                  <span class="eyebrow-pill">${escapeHtml(job.team)}</span>
                  <h3 style="margin-top:12px;">${escapeHtml(job.title)}</h3>
                  <p style="font-size:0.86rem;color:var(--ink-soft);margin-top:6px;">${escapeHtml(job.location)} • ${escapeHtml(job.type)}</p>
                </div>
                <button type="button" class="btn btn-ink btn-sm" data-apply-job="${escapeHtml(job.title)}">Apply Now</button>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderBlogsView() {
    return `
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow-pill">Knowledge Center</span>
          <h1 class="serif">Blogs &amp; Risk Journal</h1>
          <p>Editorial perspectives on Canadian personal protection, EV underwriting, Agri-Shield telemetry, and UK cross-border cover.</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="plans-grid">
            ${BLOG_POSTS.map((post) => `
              <article class="plan-card">
                <div>
                  <div class="plan-card-head">
                    <span class="eyebrow-pill">${escapeHtml(post.tag)}</span>
                    <span class="mono-label">${escapeHtml(post.date)}</span>
                  </div>
                  <h3 style="font-size:1.35rem;margin-top:12px;">${escapeHtml(post.title)}</h3>
                  <p style="font-size:0.86rem;color:var(--ink-soft);margin-top:10px;">${escapeHtml(post.summary)}</p>
                </div>
                <button type="button" class="btn btn-outline btn-sm" data-read-blog="${escapeHtml(post.slug)}">Read Article</button>
              </article>
            `).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function renderContactView() {
    return `
      <section class="page-hero">
        <div class="container">
          <span class="eyebrow-pill">24/7 Advisor Desk</span>
          <h1 class="serif">Contact Us</h1>
          <p>Reach Robison Insurance Canada in Toronto, Vancouver, or Calgary, or connect directly with Romiees UK Insurance Company in London.</p>
        </div>
      </section>
      <section class="section">
        <div class="container">
          <div class="two-col-panel">
            <div class="surface-panel">
              <h2 class="serif" style="font-size:1.85rem;margin-bottom:14px;">Send an Advisory Inquiry</h2>
              <form id="contactPageForm" style="display:grid;gap:14px;">
                <div class="field-group"><label>Full Name *</label><input class="field-input" required placeholder="Your name" /></div>
                <div class="field-group"><label>Email *</label><input class="field-input" type="email" required placeholder="you@domain.ca" /></div>
                <div class="field-group"><label>Desk</label>
                  <select class="field-select">
                    <option>Robison Canada — Personal &amp; Health</option>
                    <option>Robison Canada — Motor &amp; Fleet</option>
                    <option>Romiees UK — Cross-Border &amp; Commercial</option>
                  </select>
                </div>
                <div class="field-group"><label>Message *</label><textarea class="field-textarea" rows="4" required placeholder="How can our advisors assist?"></textarea></div>
                <button type="submit" class="btn btn-peach">Dispatch Message</button>
              </form>
            </div>
            <div class="surface-panel" style="background:var(--peach-glow);">
              <span class="mono-label">Direct Offices</span>
              <h3 class="serif" style="font-size:1.7rem;margin:8px 0 16px;">Canadian &amp; UK Hubs</h3>
              <div style="display:grid;gap:14px;font-size:0.88rem;">
                <div><strong>Toronto HQ (Robison Canada)</strong><br/>181 Bay Street, Suite 2400, Toronto, ON M5J 2T3<br/>Tel: 1-800-555-0194</div>
                <div><strong>London Partner HQ (Romiees UK Insurance Co.)</strong><br/>30 St Mary Axe, London EC3A 8EP, United Kingdom<br/>Tel: +44 20 7946 0192</div>
                <div><strong>Email Desks</strong><br/>care@robisoninsurance.ca • claims@robisoninsurance.ca • ukdesk@romieesinsurance.co.uk</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderApp() {
    const main = $('#main-content');
    if (!main) return;
    let html = '';
    switch (state.view) {
      case 'support': html = renderSupportView(); break;
      case 'withdrawn': html = renderWithdrawnView(); break;
      case 'plans': html = renderPlansView(); break;
      case 'claims': html = renderClaimsView(); break;
      case 'about': html = renderAboutView(); break;
      case 'careers': html = renderCareersView(); break;
      case 'blogs': html = renderBlogsView(); break;
      case 'contact': html = renderContactView(); break;
      default: html = renderHomeView(); break;
    }
    main.innerHTML = html;
    updateActiveNav();
    bindViewEvents();
  }

  /* ------------------------------------------------------------------------
     7. MODAL SYSTEM (BUY, RENEW, CALLBACK, PLAN PREVIEW, LOGIN, PDF, SUPPORT)
     ------------------------------------------------------------------------ */
  function openModal(kicker, title, bodyHtml) {
    $('#modalKicker').textContent = kicker;
    $('#modalTitle').textContent = title;
    $('#modalBody').innerHTML = bodyHtml;
    $('#modalBackdrop').classList.add('open');
    $('#modalBackdrop').setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    $('#modalBackdrop').classList.remove('open');
    $('#modalBackdrop').setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function openActionModal(action, prefillTitle = '') {
    if (action === 'buy') {
      openModal('Instant Issuance', 'Buy Policy Online', `
        <form id="modalBuyForm" style="display:grid;gap:14px;">
          <div class="field-group">
            <label>Select Insurance Plan *</label>
            <select class="field-select" id="mbPlan">
              ${PLANS.map((p) => `<option value="${escapeHtml(p.title)}" ${p.title === prefillTitle ? 'selected' : ''}>${escapeHtml(p.title)} (${formatCAD(p.annualBase)}/yr)</option>`).join('')}
            </select>
          </div>
          <div class="field-group"><label>Applicant Full Name *</label><input class="field-input" required placeholder="Full legal name" /></div>
          <div class="field-group"><label>Email for Policy Vault PDF *</label><input class="field-input" type="email" required placeholder="name@domain.ca" /></div>
          <div class="field-group"><label>Province / Territory *</label>
            <select class="field-select">${Object.keys(PROVINCE_CITIES).map((p) => `<option>${escapeHtml(p)}</option>`).join('')}</select>
          </div>
          <button type="submit" class="btn btn-ink">Generate Digital Policy</button>
        </form>
      `);
      $('#modalBuyForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const planName = $('#mbPlan').value;
        const ref = 'ROB-' + Math.floor(100000 + Math.random() * 900000);
        $('#modalBody').innerHTML = `
          <div style="text-align:center;padding:12px 0;">
            <span class="eyebrow-pill">Policy Issued</span>
            <h4 class="serif" style="font-size:1.75rem;margin:12px 0 8px;">${escapeHtml(planName)}</h4>
            <p style="color:var(--ink-soft);margin-bottom:14px;">Digital Certificate Reference: <strong>${ref}</strong><br/>Underwritten by Robison Insurance Canada &amp; Romiees UK.</p>
            <button type="button" class="btn btn-peach" id="closeAfterBuy">Done</button>
          </div>
        `;
        $('#closeAfterBuy').addEventListener('click', closeModal);
      });
    } else if (action === 'renew') {
      openModal('Flash Policy Renewal', 'Renew Your Policy in 60 Seconds', `
        <form id="modalRenewForm" style="display:grid;gap:14px;">
          <div class="field-group"><label>Existing Policy Number *</label><input class="field-input" value="ROB-2025-77412" required /></div>
          <div class="field-group"><label>Postal Code or Licence Plate *</label><input class="field-input" placeholder="e.g. M5J 2N8 or ABCD-123" required /></div>
          <div class="field-group"><label>No-Claim Bonus Eligibility</label>
            <select class="field-select"><option>20% Renewal Discount Applied</option><option>35% Senior Claim-Free Tier</option></select>
          </div>
          <button type="submit" class="btn btn-peach">Verify &amp; Renew Instantly</button>
        </form>
      `);
      $('#modalRenewForm').addEventListener('submit', (e) => {
        e.preventDefault();
        closeModal();
        showToast('Policy renewed for 12 months. Receipt sent to your Robison Vault.');
      });
    } else if (action === 'callback') {
      openModal('Concierge Callback', 'Get a Call from Our Advisor Desk', `
        <form id="modalCallForm" style="display:grid;gap:14px;">
          <div class="field-group"><label>Full Name *</label><input class="field-input" required placeholder="Your name" /></div>
          <div class="field-group"><label>Phone Number *</label><input class="field-input" type="tel" required placeholder="+1 (416) 555-0194" /></div>
          <div class="field-group"><label>Preferred Desk</label>
            <select class="field-select">
              <option>Robison Canada Personal Lines</option>
              <option>Robison Commercial &amp; Agri-Shield</option>
              <option>Romiees UK Cross-Border Underwriting</option>
            </select>
          </div>
          <button type="submit" class="btn btn-ink">Request 15-Minute Callback</button>
        </form>
      `);
      $('#modalCallForm').addEventListener('submit', (e) => {
        e.preventDefault();
        closeModal();
        showToast('Advisor callback scheduled. Expect a call within 15 minutes.');
      });
    }
  }

  function openPlanPreview(slug) {
    const plan = PLANS.find((p) => p.slug === slug) || PLANS[0];
    openModal('2-Minute Plan Preview', plan.title, `
      <p style="font-size:0.86rem;color:var(--ink-soft);margin-bottom:14px;">Underwriter: <strong>${escapeHtml(plan.underwriter)}</strong> • Sum Insured: <strong>${escapeHtml(plan.sumInsured)}</strong></p>
      <div style="background:var(--peach-glow);border:1px solid var(--hairline-strong);padding:16px;margin-bottom:16px;">
        <div class="field-group">
          <label for="simDeductible">Adjust Coverage Tier / Deductible</label>
          <input type="range" id="simDeductible" min="1" max="3" step="1" value="2" style="accent-color:var(--peach-deep);" />
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px;">
          <span class="mono-label" id="simTierLabel">Standard Tier</span>
          <strong id="simPriceOut" style="font-size:1.25rem;">${formatCAD(plan.annualBase)} / yr</strong>
        </div>
      </div>
      <ul class="plan-bullets" style="margin-bottom:18px;">
        ${plan.features.map((f) => `<li>${escapeHtml(f)}</li>`).join('')}
      </ul>
      <button type="button" class="btn btn-ink" id="previewProceedBuy" style="width:100%;">Buy ${escapeHtml(plan.title)}</button>
    `);

    const slider = $('#simDeductible');
    slider.addEventListener('input', () => {
      const mult = slider.value === '1' ? 0.85 : slider.value === '3' ? 1.25 : 1;
      const lbl = slider.value === '1' ? 'Essential Deductible (-15%)' : slider.value === '3' ? 'Zero-Deductible Luxe (+25%)' : 'Standard Tier';
      $('#simTierLabel').textContent = lbl;
      $('#simPriceOut').textContent = formatCAD(Math.round(plan.annualBase * mult)) + ' / yr';
    });
    $('#previewProceedBuy').addEventListener('click', () => openActionModal('buy', plan.title));
  }

  function openLoginModal(role) {
    closeAllMenus();
    const roleLabel = role === 'corporate' ? 'Corporate & Fleet Portal' : role === 'broker' ? 'Romiees UK / Broker Desk' : 'Individual Policyholder';
    openModal('Secure Vault Access', roleLabel, `
      <form id="loginForm" style="display:grid;gap:14px;">
        <div class="field-group"><label>Policyholder Email or Broker ID *</label><input class="field-input" id="loginUserField" value="alex.robison@client.ca" required /></div>
        <div class="field-group"><label>Passcode *</label><input class="field-input" type="password" value="••••••••" required /></div>
        <button type="submit" class="btn btn-ink">Sign In to Vault</button>
      </form>
    `);
    $('#loginForm').addEventListener('submit', (e) => {
      e.preventDefault();
      state.loggedInUser = $('#loginUserField').value.split('@')[0];
      $('#loginBtnLabel').textContent = state.loggedInUser;
      closeModal();
      showToast(`Signed in as ${state.loggedInUser} (${roleLabel})`);
    });
  }

  function openSupportToolModal(toolId) {
    if (toolId === 'claimstatus') {
      navigate('claims', { claimTab: 'tracker' });
      return;
    }
    if (toolId === 'hospitals' || toolId === 'garages' || toolId === 'branches') {
      const items = NETWORK_DIRECTORY[toolId];
      const titleMap = { hospitals: 'Cashless Hospitals Network', garages: 'OEM Cashless Garages', branches: 'Robison Canada & Romiees UK Hubs' };
      openModal('Verified Network Locator', titleMap[toolId], `
        <div style="display:grid;gap:10px;">
          ${items.map((it) => `
            <div style="padding:14px;border:1px solid var(--hairline);background:var(--alabaster);">
              <strong>${escapeHtml(it.name)}</strong>
              <p style="font-size:0.82rem;color:var(--peach-deep);margin-top:2px;">${escapeHtml(it.city)}</p>
              <span style="font-size:0.78rem;color:var(--ink-muted);">${escapeHtml(it.type)}</span>
            </div>
          `).join('')}
        </div>
      `);
      return;
    }
    const toolMeta = SUPPORT_ITEMS.find((s) => s.id === toolId) || SUPPORT_ITEMS[0];
    openModal('Self-Service Desk', toolMeta.title, `
      <p style="color:var(--ink-soft);margin-bottom:14px;">${escapeHtml(toolMeta.desc)}</p>
      <form id="supportQuickForm" style="display:grid;gap:12px;">
        <div class="field-group"><label>Policy Reference / Phone *</label><input class="field-input" required placeholder="e.g. ROB-2026-99142" /></div>
        <div class="field-group"><label>Request Notes</label><textarea class="field-textarea" rows="3" placeholder="Provide details for our Toronto or London desk..."></textarea></div>
        <button type="submit" class="btn btn-peach">Submit Service Request</button>
      </form>
    `);
    $('#supportQuickForm').addEventListener('submit', (e) => {
      e.preventDefault();
      closeModal();
      showToast(`Service ticket created for ${toolMeta.title}.`);
    });
  }

  /* ------------------------------------------------------------------------
     8. VIEW-SPECIFIC EVENT BINDING
     ------------------------------------------------------------------------ */
  function bindViewEvents() {
    // Hero tabs
    $$('[data-hero-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.heroTab = btn.dataset.heroTab;
        state.heroQuoteResult = null;
        renderApp();
      });
    });

    // Province -> City dynamic cascade
    const provSel = $('#hqProvince');
    const citySel = $('#hqCity');
    if (provSel && citySel) {
      provSel.addEventListener('change', () => {
        const cities = PROVINCE_CITIES[provSel.value] || ['Toronto'];
        citySel.innerHTML = cities.map((c) => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
      });
    }

    // Hero inline quote form
    const heroForm = $('#heroQuoteForm');
    if (heroForm) {
      heroForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!$('#hqName').value.trim() || !$('#hqPostal').value.trim()) {
          showToast('Please enter your Full Name and Postal / Postcode.');
          return;
        }
        const tab = HERO_TABS.find((t) => t.id === state.heroTab) || HERO_TABS[0];
        const tierIdx = $('#hqTier').selectedIndex;
        const annual = Math.round(tab.baseAnnual * (1 + tierIdx * 0.14));
        state.heroQuoteResult = {
          plan: tab.label,
          city: $('#hqCity').value,
          annual,
          coverage: tab.coverage
        };
        renderApp();
        showToast('Instant estimate calculated!');
      });
    }

    // Easy Access carousel
    $('#easyPrevBtn')?.addEventListener('click', () => {
      state.easySlide = (state.easySlide - 1 + EASY_ACCESS_SLIDES.length) % EASY_ACCESS_SLIDES.length;
      renderApp();
    });
    $('#easyNextBtn')?.addEventListener('click', () => {
      state.easySlide = (state.easySlide + 1) % EASY_ACCESS_SLIDES.length;
      renderApp();
    });
    $$('[data-easy-dot]').forEach((dot) => {
      dot.addEventListener('click', () => {
        state.easySlide = Number(dot.dataset.easyDot);
        renderApp();
      });
    });
    $$('[data-easy-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const act = btn.dataset.easyAction;
        if (act === 'concierge') {
          $('#conciergeDrawer').classList.add('open');
          $('#conciergeDrawer').setAttribute('aria-hidden', 'false');
        } else if (act.startsWith('category:')) {
          navigate('plans', { planFilter: act.split(':')[1] });
        } else if (act.startsWith('nav:')) {
          navigate(act.split(':')[1]);
        } else if (act.startsWith('claims:')) {
          navigate('claims', { claimTab: act.split(':')[1] });
        } else if (act.startsWith('support:')) {
          openSupportToolModal(act.split(':')[1]);
        }
      });
    });

    // Quick Quote Strip cascade & submit
    const qqType = $('#qqType');
    const qqTarget = $('#qqTarget');
    if (qqType && qqTarget) {
      qqType.addEventListener('change', () => {
        const list = QUICK_POLICY_MAP[qqType.value] || [];
        qqTarget.innerHTML = list.map((t) => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('');
      });
    }
    $('#quickQuoteForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const baseMap = { 'Health Insurance': 118, 'Motor Private Car': 135, 'Home & Condo Luxe': 152, 'Pet Protection': 45, 'Commercial & Cyber': 210 };
      const tVal = qqType.value;
      const idx = qqTarget.selectedIndex;
      state.quickQuoteResult = {
        type: tVal,
        target: qqTarget.value,
        monthly: Math.round((baseMap[tVal] || 120) * (1 + idx * 0.16))
      };
      renderApp();
      showToast('Tailored quote ready!');
    });

    // QR Feedback dots & modal
    $$('[data-qr-dot]').forEach((dot) => {
      dot.addEventListener('click', () => {
        state.qrSlide = Number(dot.dataset.qrDot);
        renderApp();
      });
    });
    $('#openQrModalBtn')?.addEventListener('click', () => {
      openModal('Client Feedback', 'Share Your Experience', `
        <p style="color:var(--ink-soft);margin-bottom:14px;">Rate your interaction with Robison Insurance Canada &amp; Romiees UK.</p>
        <form id="qrFeedbackForm" style="display:grid;gap:12px;">
          <div class="field-group"><label>Rating</label>
            <select class="field-select"><option>5 / 5 — Exceptional Minimal Luxe Experience</option><option>4 / 5 — Very Good</option><option>3 / 5 — Satisfactory</option></select>
          </div>
          <div class="field-group"><label>Comments</label><textarea class="field-textarea" rows="3" placeholder="Tell us how we can serve you better..."></textarea></div>
          <button type="submit" class="btn btn-peach">Submit Feedback</button>
        </form>
      `);
      $('#qrFeedbackForm').addEventListener('submit', (e) => {
        e.preventDefault();
        closeModal();
        showToast('Thank you! Your feedback has been recorded.');
      });
    });

    // Awards carousel
    $('#awardPrevBtn')?.addEventListener('click', () => {
      state.awardSlide = (state.awardSlide - 1 + AWARDS_SETS.length) % AWARDS_SETS.length;
      renderApp();
    });
    $('#awardNextBtn')?.addEventListener('click', () => {
      state.awardSlide = (state.awardSlide + 1) % AWARDS_SETS.length;
      renderApp();
    });

    // Plans filter & preview
    $$('[data-filter-plan]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.planFilter = btn.dataset.filterPlan;
        renderApp();
      });
    });
    $$('[data-preview-plan]').forEach((btn) => {
      btn.addEventListener('click', () => openPlanPreview(btn.dataset.previewPlan));
    });

    // Withdrawn products filter & search
    $('#withdrawnLobSelect')?.addEventListener('change', (e) => {
      state.withdrawnLob = e.target.value;
      renderApp();
    });
    $('#withdrawnSearchInput')?.addEventListener('input', (e) => {
      state.withdrawnSearch = e.target.value;
      renderApp();
      const inp = $('#withdrawnSearchInput');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(inp.value.length, inp.value.length);
      }
    });

    // PDF Document preview buttons (Withdrawn & Claims)
    $$('[data-doc-preview]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const docType = btn.dataset.docPreview;
        const name = btn.dataset.docName;
        const uin = btn.dataset.docUin;
        openModal(docType, name, `
          <div style="border:1px solid var(--hairline-strong);padding:18px;background:var(--alabaster);margin-bottom:16px;">
            <p class="mono-label">Regulatory ID: ${escapeHtml(uin)}</p>
            <h4 class="serif" style="font-size:1.35rem;margin:8px 0;">Robison Insurance Canada × Romiees UK</h4>
            <p style="font-size:0.86rem;color:var(--ink-soft);">This verified document summarizes policy wordings, exclusions, grace periods, and OSFI/FCA regulatory disclosures for <strong>${escapeHtml(name)}</strong>.</p>
          </div>
          <button type="button" class="btn btn-ink" id="downloadDocSummary">Download Summary (.txt)</button>
        `);
        $('#downloadDocSummary').addEventListener('click', () => {
          const blob = new Blob([`${docType}\nProduct: ${name}\nUIN: ${uin}\nIssued by: Robison Insurance Canada & Romiees UK Insurance Company\n`], { type: 'text/plain' });
          const url = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${uin.replace(/[^a-z0-9]/gi, '_')}.txt`;
          a.click();
          URL.revokeObjectURL(url);
          showToast('Document summary downloaded.');
        });
      });
    });

    // Support cards
    $$('[data-support-tool]').forEach((btn) => {
      btn.addEventListener('click', () => openSupportToolModal(btn.dataset.supportTool));
    });

    // Claims tabs, tracker & new claim
    $$('[data-claim-switch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.claimTab = btn.dataset.claimSwitch;
        renderApp();
      });
    });
    $$('[data-pick-claim]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.activeClaimId = btn.dataset.pickClaim;
        renderApp();
      });
    });
    $('#claimSearchForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = $('#claimRefInput').value.trim().toUpperCase();
      if (CLAIMS_DB[q]) {
        state.activeClaimId = q;
        renderApp();
      } else {
        showToast('Claim ID not found. Try ROB-2026-8841 or ROM-UK-4102.');
      }
    });
    $('#newClaimForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const newId = 'ROB-2026-' + Math.floor(1000 + Math.random() * 9000);
      CLAIMS_DB[newId] = {
        id: newId,
        type: state.claimTab === 'health-intimation' ? 'Health Cashless' : state.claimTab === 'agri' ? 'Agri-Shield Climate' : 'Motor Private Car',
        holder: $('#ncHolder').value,
        vehicleOrClinic: $('#ncLocation').value,
        amount: formatCAD($('#ncAmount').value),
        stage: 'Intimated — Assigned to Senior Adjuster',
        updated: 'Just now',
        steps: ['Intimated Online', 'Document Verification', 'Adjuster Assignment', 'Settlement Disbursement']
      };
      state.activeClaimId = newId;
      state.claimTab = 'tracker';
      renderApp();
      showToast(`Claim ${newId} filed and live in tracker!`);
    });

    // Careers & Blog & Contact
    $$('[data-apply-job]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openModal('Talent Concierge', `Apply: ${btn.dataset.applyJob}`, `
          <form id="jobApplyForm" style="display:grid;gap:12px;">
            <div class="field-group"><label>Full Name *</label><input class="field-input" required /></div>
            <div class="field-group"><label>Email *</label><input class="field-input" type="email" required /></div>
            <div class="field-group"><label>LinkedIn / Portfolio URL</label><input class="field-input" placeholder="https://..." /></div>
            <button type="submit" class="btn btn-ink">Submit Application</button>
          </form>
        `);
        $('#jobApplyForm').addEventListener('submit', (e) => {
          e.preventDefault();
          closeModal();
          showToast('Application received by Robison & Romiees UK Talent Desk.');
        });
      });
    });

    $$('[data-read-blog]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const post = BLOG_POSTS.find((b) => b.slug === btn.dataset.readBlog);
        if (post) {
          openModal(post.tag, post.title, `
            <p class="mono-label" style="margin-bottom:12px;">Published ${escapeHtml(post.date)}</p>
            <p style="color:var(--ink-soft);line-height:1.8;">${escapeHtml(post.body)}</p>
          `);
        }
      });
    });

    $('#contactPageForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      e.target.reset();
      showToast('Inquiry dispatched! An advisor will respond within 2 business hours.');
    });

    // Bind dynamic global triggers inside main content
    bindGlobalDelegatedTriggers($('#main-content'));
  }

  function bindGlobalDelegatedTriggers(scope = document) {
    $$('[data-nav]', scope).forEach((el) => {
      el.addEventListener('click', () => {
        navigate(el.dataset.nav, {
          claimTab: el.dataset.claimTab,
          sampleClaim: el.dataset.sampleClaim,
          supportFocus: el.dataset.supportFocus
        });
      });
    });

    $$('[data-plan-category]', scope).forEach((el) => {
      el.addEventListener('click', () => navigate('plans', { planFilter: el.dataset.planCategory }));
    });

    $$('[data-open-action]', scope).forEach((el) => {
      el.addEventListener('click', () => openActionModal(el.dataset.openAction, el.dataset.planTitle || ''));
    });

    $$('[data-open-login]', scope).forEach((el) => {
      el.addEventListener('click', () => openLoginModal(el.dataset.openLogin));
    });

    $$('[data-app-modal]', scope).forEach((el) => {
      el.addEventListener('click', () => {
        const store = el.dataset.appModal === 'ios' ? 'Apple App Store' : 'Google Play Store';
        openModal('Robison Vault App', `Get it on ${store}`, `
          <p style="color:var(--ink-soft);margin-bottom:16px;">Access digital Canadian &amp; Romiees UK policy cards, 1-tap roadside assistance, and instant claim photo uploads.</p>
          <div style="display:flex;justify-content:center;padding:18px;background:var(--peach-glow);border:1px solid var(--hairline);">
            ${renderQrSvg(2)}
          </div>
          <p class="mono-label" style="text-align:center;margin-top:12px;">Scan with your mobile camera</p>
        `);
      });
    });

    $$('[data-open-legal]', scope).forEach((el) => {
      el.addEventListener('click', () => {
        openModal('Governance', 'Terms & Conditions', `
          <p style="font-size:0.86rem;color:var(--ink-soft);line-height:1.75;">Quotes generated on this Minimal Luxe portal are indicative estimates underwritten by Robison Insurance Canada Inc. (OSFI &amp; FSRA regulated) and specialty partner Romiees UK Insurance Company Ltd. Final premiums depend on underwriting verification.</p>
        `);
      });
    });
  }

  /* ------------------------------------------------------------------------
     9. HEADER DROPDOWNS, MOBILE DRAWER, ACCESSIBILITY & CONCIERGE INIT
     ------------------------------------------------------------------------ */
  function initShell() {
    bindGlobalDelegatedTriggers(document);

    // Desktop megamenus
    $$('.nav-dropdown').forEach((drop) => {
      const trigger = $('.nav-trigger', drop);
      trigger?.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = drop.classList.contains('open');
        closeAllMenus();
        if (!isOpen) {
          drop.classList.add('open');
          trigger.setAttribute('aria-expanded', 'true');
        }
      });
    });

    // Utility login dropdown
    $('#loginDropdownBtn')?.addEventListener('click', (e) => {
      e.stopPropagation();
      const wrap = $('#loginDropdown');
      const isOpen = wrap.classList.contains('open');
      closeAllMenus();
      if (!isOpen) {
        wrap.classList.add('open');
        $('#loginDropdownBtn').setAttribute('aria-expanded', 'true');
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.nav-dropdown') && !e.target.closest('#loginDropdown')) {
        closeAllMenus();
      }
    });

    // Mobile drawer
    $('#mobileMenuBtn')?.addEventListener('click', () => openMobileDrawer(true));
    $('#mobileCloseBtn')?.addEventListener('click', () => openMobileDrawer(false));
    $$('.mobile-acc-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const acc = btn.closest('.mobile-accordion');
        const open = acc.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
        $('span', btn).textContent = open ? '−' : '+';
      });
    });

    // Modal close
    $('#modalCloseBtn')?.addEventListener('click', closeModal);
    $('#modalBackdrop')?.addEventListener('click', (e) => {
      if (e.target === $('#modalBackdrop')) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        closeAllMenus();
        openMobileDrawer(false);
        $('#a11yPanel')?.classList.remove('open');
        $('#conciergeDrawer')?.classList.remove('open');
      }
    });

    // Toast triggers
    $$('[data-toast]').forEach((el) => {
      el.addEventListener('click', () => showToast(el.dataset.toast));
    });

    // Accessibility controls
    const scales = ['sm', 'md', 'lg', 'xl'];
    $('#a11yToggleBtn')?.addEventListener('click', () => {
      const panel = $('#a11yPanel');
      const open = panel.classList.toggle('open');
      panel.setAttribute('aria-hidden', String(!open));
      $('#a11yToggleBtn').setAttribute('aria-expanded', String(open));
    });
    $('#a11yCloseBtn')?.addEventListener('click', () => $('#a11yPanel').classList.remove('open'));
    $('#a11yIncreaseFont')?.addEventListener('click', () => {
      state.a11yScaleIdx = Math.min(scales.length - 1, state.a11yScaleIdx + 1);
      document.documentElement.dataset.fontScale = scales[state.a11yScaleIdx];
      showToast('Text size increased');
    });
    $('#a11yDecreaseFont')?.addEventListener('click', () => {
      state.a11yScaleIdx = Math.max(0, state.a11yScaleIdx - 1);
      document.documentElement.dataset.fontScale = scales[state.a11yScaleIdx];
      showToast('Text size decreased');
    });
    $('#a11yContrastToggle')?.addEventListener('click', () => {
      state.highContrast = !state.highContrast;
      document.body.classList.toggle('high-contrast', state.highContrast);
      showToast(state.highContrast ? 'High contrast mode enabled' : 'Standard Minimal Luxe contrast restored');
    });
    $('#a11yReset')?.addEventListener('click', () => {
      state.a11yScaleIdx = 1;
      state.highContrast = false;
      delete document.documentElement.dataset.fontScale;
      document.body.classList.remove('high-contrast');
      showToast('Accessibility settings reset');
    });

    $('#whatsappQuickBtn')?.addEventListener('click', () => openActionModal('callback'));

    // Clara Virtual Concierge
    const chatBox = $('#conciergeMessages');
    function addChatMessage(sender, text) {
      const div = document.createElement('div');
      div.className = `chat-msg ${sender}`;
      div.textContent = text;
      chatBox.appendChild(div);
      chatBox.scrollTop = chatBox.scrollHeight;
    }

    function replyToQuery(q) {
      const lower = q.toLowerCase();
      if (lower.includes('claim') || lower.includes('rob-')) {
        return 'You can track live claims in our Claims Centre. Sample active claims: ROB-2026-8841 (Motor) and ROM-UK-4102 (Romiees UK Health).';
      }
      if (lower.includes('hospital') || lower.includes('garage') || lower.includes('toronto')) {
        return 'We partner with 1,800+ cashless clinics (including Mount Sinai Toronto & Harley Street London) and 940+ OEM garages. Open Support → Cashless Hospitals for details.';
      }
      if (lower.includes('romiees') || lower.includes('uk')) {
        return 'Romiees UK Insurance Company is our 32% equity partner and London underwriting desk, supporting UK-Canada expat health, cyber risk, and fine art coverage.';
      }
      if (lower.includes('withdrawn') || lower.includes('uin')) {
        return 'All historical UINs and policy wordings are archived under Withdrawn Products in the top utility bar and footer.';
      }
      return 'I can help estimate Health, Motor, Home, or Agri-Shield quotes, locate cashless hospitals, or open a callback with a Robison Canada / Romiees UK advisor.';
    }

    addChatMessage('bot', 'Hello — I am Clara, your Robison Insurance Canada & Romiees UK concierge. How may I assist you today?');

    $('#conciergeFab')?.addEventListener('click', () => {
      const drawer = $('#conciergeDrawer');
      const open = drawer.classList.toggle('open');
      drawer.setAttribute('aria-hidden', String(!open));
    });
    $('#conciergeCloseBtn')?.addEventListener('click', () => {
      $('#conciergeDrawer').classList.remove('open');
      $('#conciergeDrawer').setAttribute('aria-hidden', 'true');
    });

    $$('#conciergeQuickPrompts button').forEach((btn) => {
      btn.addEventListener('click', () => {
        const txt = btn.dataset.prompt;
        addChatMessage('user', txt);
        setTimeout(() => addChatMessage('bot', replyToQuery(txt)), 260);
      });
    });

    $('#conciergeForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const inp = $('#conciergeInput');
      const val = inp.value.trim();
      if (!val) return;
      addChatMessage('user', val);
      inp.value = '';
      setTimeout(() => addChatMessage('bot', replyToQuery(val)), 260);
    });
  }

  /* ------------------------------------------------------------------------
     10. BOOTSTRAP
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initShell();
    renderApp();
  });
})();
