/* ==========================================================================
   ARJUN KAPOOR REAL ESTATE ADVISORY — THEME 4: MINIMAL LUXE
   Interactive Portfolio, Search & Filter Engine, Map, Modal, EMI & WhatsApp
   ========================================================================== */

(function () {
  'use strict';

  const AGENT_PHONE = '919832045190';
  const STORAGE_KEY = 'ak_theme4_shortlist_v1';

  const FALLBACK_IMG =
    'data:image/svg+xml;charset=UTF-8,' +
    encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="520" viewBox="0 0 800 520"><rect width="800" height="520" fill="#EAE6E1"/><path d="M220 340L400 180L580 340V420H220V340Z" fill="#141842" opacity="0.16"/><circle cx="400" cy="270" r="32" fill="#F5B800" opacity="0.45"/><text x="400" y="460" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#434B5C">Arjun Kapoor Verified Listing</text></svg>'
    );

  // =========================================================================
  // 1. VERIFIED PROPERTY PORTFOLIO DATASET
  // =========================================================================
  const PROPERTIES = [
    {
      id: 'prop-1',
      title: 'BDS Eternia Signature 3 BHK',
      intent: 'buy',
      type: 'apartment',
      segment: 'residential',
      locality: 'Shanti Nagar',
      priceDisplay: '₹55.68 Lakhs',
      priceNumeric: 5568000,
      subPrice: '₹3,680 / sq.ft • Super Built-up',
      area: '1,358 – 1,584 sq.ft',
      bhk: '3 BHK',
      developer: 'MK Group & BDS Group',
      reraId: 'WBRERA/P/DAR/2025/00112',
      possession: 'Ready to Move',
      facing: 'East & North-East',
      furnishing: 'Semi-Furnished',
      parking: '1 Covered Stilt',
      mediaLabel: '4 Photos • Video',
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85'
      ],
      amenities: ['24x7 Gated Security', 'Rooftop Lounge', 'Power Backup', 'Covered Parking', 'Vastu Compliant'],
      connectivity: ['Sevoke Road — 6 mins', 'Vega Circle Mall — 8 mins', 'Bagdogra Airport — 28 mins'],
      description:
        'A thoughtfully planned 3 BHK corner residence in Shanti Nagar offering cross-ventilated balconies, vitrified flooring, and verified RERA documentation personally inspected by Arjun Kapoor.'
    },
    {
      id: 'prop-2',
      title: 'Madhuban Courtyard 2 & 3 BHK',
      intent: 'buy',
      type: 'apartment',
      segment: 'residential',
      locality: 'Dagapur',
      priceDisplay: '₹34.76 Lakhs',
      priceNumeric: 3476000,
      subPrice: 'Starting Price • 744 – 1,449 sq.ft',
      area: '1,180 sq.ft (Super Built-up)',
      bhk: '2 BHK',
      developer: 'BKP Group',
      reraId: 'WBRERA/P/DAR/2025/00208',
      possession: 'Dec 2026',
      facing: 'South-East',
      furnishing: 'Unfurnished',
      parking: '1 Reserved Open/Covered',
      mediaLabel: '5 Photos',
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=85'
      ],
      amenities: ['Landscaped Garden', 'Children Play Zone', 'Gymnasium', 'Intercom Security', 'Lift with Backup'],
      connectivity: ['Darjeeling More — 7 mins', 'City Centre Mall — 12 mins', 'DPS Siliguri — 5 mins'],
      description:
        'Ideal starter and family residence in Dagapur surrounded by tea-garden greenery. Direct developer pricing negotiated with zero extra brokerage.'
    },
    {
      id: 'prop-3',
      title: 'The Senses Luxury Sky Residence',
      intent: 'buy',
      type: 'apartment',
      segment: 'residential',
      locality: 'Dagapur',
      priceDisplay: '₹43.23 Lakhs',
      priceNumeric: 4323000,
      subPrice: '898 – 1,271 sq.ft • Super Built-up',
      area: '1,271 sq.ft',
      bhk: '3 BHK',
      developer: 'MK Group',
      reraId: 'WBRERA/P/DAR/2025/00344',
      possession: 'Ready to Move',
      facing: 'North-Facing Hill View',
      furnishing: 'Modular Kitchen Included',
      parking: '1 Covered Garage',
      mediaLabel: '6 Photos • Tour',
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=85'
      ],
      amenities: ['Clubhouse & Pool', 'Hill-Facing Balcony', 'Solar Water Heating', 'EV Charging Point'],
      connectivity: ['ISKCON Siliguri — 11 mins', 'Sevoke Road — 10 mins', 'Neotia Hospital — 14 mins'],
      description:
        'Elevated modern living with unobstructed morning views toward the foothills. SBI & HDFC APF approved project with quick loan sanction.'
    },
    {
      id: 'prop-4',
      title: 'Anandville Duplex Villa Estate',
      intent: 'buy',
      type: 'villa',
      segment: 'residential',
      locality: 'Matigara',
      priceDisplay: '₹92.50 Lakhs',
      priceNumeric: 9250000,
      subPrice: '2,420 sq.ft • Private Lawn & Terrace',
      area: '2,420 sq.ft',
      bhk: '4+ BHK',
      developer: 'Shanti Developers',
      reraId: 'WBRERA/P/DAR/2024/00089',
      possession: 'Immediate',
      facing: 'East Facing',
      furnishing: 'Semi-Furnished',
      parking: '2 Car Porch',
      mediaLabel: '7 Photos • Drone',
      featured: true,
      images: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=85'
      ],
      amenities: ['Private Garden Lawn', 'Gated Villa Enclave', 'Servant Quarter', '24x7 Security', 'Terrace Pergola'],
      connectivity: ['City Centre Matigara — 4 mins', 'Bagdogra Airport — 15 mins', 'North Bengal University — 6 mins'],
      description:
        'Architectural 4 BHK duplex villa in a serene gated community near Matigara City Centre. Complete chain-of-title and BLRO mutation verified.'
    },
    {
      id: 'prop-5',
      title: '6 Katha Corner Residential Plot',
      intent: 'buy',
      type: 'plot',
      segment: 'plots',
      locality: 'Sevoke Road',
      priceDisplay: '₹6.8 Lakh / katha',
      priceNumeric: 4080000,
      subPrice: 'Total ₹40.80 Lakhs • 2-Side 16 ft Road',
      area: '6 Katha (4,320 sq.ft)',
      bhk: 'Plot',
      developer: 'Direct Owner Mandate',
      reraId: 'Clear Title • Bastu Land',
      possession: 'Immediate Registry',
      facing: 'North-East Corner',
      furnishing: 'Boundary Walled',
      parking: 'Wide Frontage Access',
      mediaLabel: '3 Photos • 1 Video',
      featured: false,
      images: [
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85'
      ],
      amenities: ['16 ft Two-Side Concrete Road', 'Electricity Pole Adjacent', 'Elevated Non-Flooding', 'Bastu Converted'],
      connectivity: ['Sevoke More — 14 mins', 'Vega Circle Mall — 8 mins', 'Salugara Market — 5 mins'],
      description:
        'Rare two-side corner 6 katha residential plot off Sevoke Road with clean Bastu conversion, up-to-date tax receipts, and zero encumbrance.'
    },
    {
      id: 'prop-6',
      title: '4 & 5 Katha Ready Residential Land',
      intent: 'buy',
      type: 'plot',
      segment: 'plots',
      locality: 'Rangapani',
      priceDisplay: '₹3.8 Lakh / katha',
      priceNumeric: 1900000,
      subPrice: 'Total ₹15.2L – ₹19.0L • 14 ft Wide Road',
      area: '4 & 5 Katha Options',
      bhk: 'Plot',
      developer: 'Verified Landowner',
      reraId: 'LR & Parcha Verified',
      possession: 'Immediate',
      facing: 'South & East Options',
      furnishing: 'Demarcated Pillars',
      parking: '14 ft Approach Road',
      mediaLabel: '3 Photos',
      featured: false,
      images: [
        'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=85'
      ],
      amenities: ['14 ft Wide Approach Road', 'Peaceful Residential Belt', 'High Appreciation Zone'],
      connectivity: ['NJP Railway Station — 16 mins', 'Asian Highway — 6 mins', 'Bagdogra Airport — 22 mins'],
      description:
        'High-value residential land parcels in Rangapani with clean mutation history. Ideal for building an independent home or long-term land banking.'
    },
    {
      id: 'prop-7',
      title: 'Prime Sevoke Road Showroom & Office',
      intent: 'buy',
      type: 'commercial',
      segment: 'commercial',
      locality: 'Sevoke Road',
      priceDisplay: '₹1.15 Crore',
      priceNumeric: 11500000,
      subPrice: '1,650 sq.ft • Main Highway Frontage',
      area: '1,650 sq.ft',
      bhk: 'Commercial',
      developer: 'Orbit Commercial Hub',
      reraId: 'WBRERA/C/DAR/2025/00041',
      possession: 'Ready for Fit-out',
      facing: 'Main Road Facing',
      furnishing: 'Glass Facade Bare-Shell',
      parking: 'Dedicated Visitor Bay',
      mediaLabel: '4 Photos',
      featured: false,
      images: [
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1000&q=85'
      ],
      amenities: ['Full Glass Frontage', 'High Footfall Corridor', 'DG Power Backup', 'Fire NOC Approved'],
      connectivity: ['Cosmos Mall — 3 mins', 'Sevoke More — 5 mins', 'Siliguri Junction — 8 mins'],
      description:
        'High-visibility commercial showroom unit right on Sevoke Road. Projected 7.2% annual rental yield from national retail and banking tenants.'
    },
    {
      id: 'prop-8',
      title: 'Furnished 3 BHK Executive Flat',
      intent: 'rent',
      type: 'apartment',
      segment: 'residential',
      locality: 'Pradhan Nagar',
      priceDisplay: '₹28,000 / mo',
      priceNumeric: 28000,
      subPrice: '2 Months Deposit • Zero Brokerage Renewal',
      area: '1,420 sq.ft',
      bhk: '3 BHK',
      developer: 'Private Owner Residence',
      reraId: 'Police & Deed Verified',
      possession: 'Available Immediately',
      facing: 'East Facing',
      furnishing: 'Fully Furnished (AC + Modular)',
      parking: '1 Covered Slot',
      mediaLabel: '5 Photos',
      featured: false,
      images: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=85'
      ],
      amenities: ['Split ACs in All Rooms', 'Modular Kitchen', '24x7 Security Guard', 'Lift & Backup'],
      connectivity: ['Siliguri Junction — 4 mins', 'Hill Cart Road — 2 mins', 'Champasari — 5 mins'],
      description:
        'Move-in ready luxury 3 BHK apartment in peaceful Pradhan Nagar lane, ideal for doctors, corporate executives, and families.'
    },
    {
      id: 'prop-9',
      title: 'Modern 2 BHK Garden View Apartment',
      intent: 'rent',
      type: 'apartment',
      segment: 'residential',
      locality: 'Matigara',
      priceDisplay: '₹18,500 / mo',
      priceNumeric: 18500,
      subPrice: 'Includes Maintenance • Family Preferred',
      area: '1,060 sq.ft',
      bhk: '2 BHK',
      developer: 'Private Owner Residence',
      reraId: 'Verified Owner Lease',
      possession: 'Available Next Week',
      facing: 'Park Facing',
      furnishing: 'Semi-Furnished (Wardrobes)',
      parking: 'Two-Wheeler & Car Bay',
      mediaLabel: '4 Photos',
      featured: false,
      images: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1000&q=85'
      ],
      amenities: ['Gated Society', 'Jogging Track', 'Geyser & Chimney Fitted', '24x7 Water Supply'],
      connectivity: ['City Centre Mall — 5 mins', 'Neotia Hospital — 6 mins', 'Bagdogra Airport — 14 mins'],
      description:
        'Bright, airy 2 BHK apartment overlooking landscaped lawns in Matigara with smooth connectivity to City Centre and the airport.'
    },
    {
      id: 'prop-10',
      title: 'Corporate Tech & Clinic Office Suite',
      intent: 'rent',
      type: 'commercial',
      segment: 'commercial',
      locality: 'Sevoke Road',
      priceDisplay: '₹48,000 / mo',
      priceNumeric: 48000,
      subPrice: '1,250 sq.ft • Plug & Play Workstations',
      area: '1,250 sq.ft',
      bhk: 'Commercial',
      developer: 'Commercial Plaza Floor 3',
      reraId: 'Commercial Lease Verified',
      possession: 'Immediate',
      facing: 'Sevoke Road View',
      furnishing: '18 Workstations + Cabin',
      parking: '2 Reserved Slots',
      mediaLabel: '4 Photos',
      featured: false,
      images: [
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&w=1000&q=85'
      ],
      amenities: ['Director Cabin', 'Conference Room', 'Central AC', 'High-Speed Lift', 'Pantry & Washroom'],
      connectivity: ['Cosmos Mall — 2 mins', 'Sevoke More — 4 mins', 'NJP Station — 18 mins'],
      description:
        'Fully furnished commercial suite suited for CA firms, clinics, IT teams, or wealth advisory desks with prime Sevoke Road address.'
    },
    {
      id: 'prop-11',
      title: 'Independent Heritage Bungalow',
      intent: 'buy',
      type: 'villa',
      segment: 'residential',
      locality: 'Bagdogra',
      priceDisplay: '₹78.00 Lakhs',
      priceNumeric: 7800000,
      subPrice: '4 Katha Land + 2,100 sq.ft Built-up',
      area: '2,100 sq.ft + Lawn',
      bhk: '4+ BHK',
      developer: 'Independent Owner Sale',
      reraId: 'Freehold Clear Deed',
      possession: 'Ready to Move',
      facing: 'North-East',
      furnishing: 'Semi-Furnished',
      parking: '3 Car Driveway',
      mediaLabel: '6 Photos',
      featured: false,
      images: [
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1000&q=85'
      ],
      amenities: ['Private Fruit Garden', '20 ft Wide Concrete Road', 'Borewell + Municipal Water', 'Solar Ready'],
      connectivity: ['Bagdogra Airport — 7 mins', 'Matigara — 10 mins', 'NH-31 Highway — 4 mins'],
      description:
        'Spacious independent single-story + mezzanine residence near Bagdogra Airport with manicured garden and zero shared walls.'
    },
    {
      id: 'prop-12',
      title: '2 Plots Near Hatighisa (3 Katha Each)',
      intent: 'sold',
      type: 'plot',
      segment: 'plots',
      locality: 'Naxalbari',
      priceDisplay: '₹2.0 Lakh / katha',
      priceNumeric: 600000,
      subPrice: 'Closed in 19 Days • Verified Client Deal',
      area: '3 Katha Each',
      bhk: 'Plot',
      developer: 'Closed by Arjun Kapoor',
      reraId: 'Registered & Mutated',
      possession: 'Sold & Handed Over',
      facing: 'East Facing',
      furnishing: 'Cleared Land Parcel',
      parking: '12 ft Road Access',
      mediaLabel: 'Sold Archive',
      featured: false,
      images: [
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1000&q=85',
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1000&q=85'
      ],
      amenities: ['Clean Parcha Verified', 'Fast 19-Day Closure', 'Zero Legal Dispute'],
      connectivity: ['Naxalbari Hub — 8 mins', 'Bagdogra Airport — 22 mins'],
      description:
        'Successfully negotiated and registered twin 3-katha residential plots near Hatighisa for an investor family in 19 days.'
    }
  ];

  // =========================================================================
  // 2. LOCALITY INSIGHTS & CLIENT TESTIMONIALS
  // =========================================================================
  const LOCALITY_DATA = {
    Dagapur: {
      title: 'Dagapur — North Siliguri’s Fastest-Growing Residential Hub',
      summary: 'Surrounded by lush tea gardens with premier gated apartments, top schools (DPS), and effortless access to Darjeeling More & Sevoke Road.',
      avgPrice: '₹3,600 – ₹4,400 / sq.ft',
      rentRange: '₹16,000 – ₹32,000 / mo',
      growth: '+11.4% YoY'
    },
    'Sevoke Road': {
      title: 'Sevoke Road — Commercial & Luxury Living Spine',
      summary: 'Siliguri’s flagship retail, mall, and residential corridor connecting Cosmos Mall, Vega Circle, and Salugara.',
      avgPrice: '₹4,800 – ₹6,500 / sq.ft',
      rentRange: '₹24,000 – ₹65,000 / mo',
      growth: '+9.8% YoY'
    },
    Matigara: {
      title: 'Matigara — Gated Villas, City Centre & Medical Corridor',
      summary: 'High-demand family zone anchored by City Centre Mall, Neotia Hospital, NBU, and direct airport connectivity.',
      avgPrice: '₹4,100 – ₹5,200 / sq.ft',
      rentRange: '₹18,000 – ₹38,000 / mo',
      growth: '+12.2% YoY'
    },
    'Pradhan Nagar': {
      title: 'Pradhan Nagar — Established Central Residential Belt',
      summary: 'Quiet, tree-lined residential streets steps away from Siliguri Junction, Hill Cart Road, and top coaching/hospital hubs.',
      avgPrice: '₹4,500 – ₹5,800 / sq.ft',
      rentRange: '₹20,000 – ₹35,000 / mo',
      growth: '+8.5% YoY'
    },
    Bagdogra: {
      title: 'Bagdogra — Airport Gateway & Independent Bungalow Zone',
      summary: 'Ideal for NRIs, frequent flyers, and spacious independent houses on larger katha parcels near NH-31.',
      avgPrice: '₹3,200 – ₹4,100 / sq.ft',
      rentRange: '₹15,000 – ₹28,000 / mo',
      growth: '+13.1% YoY'
    },
    'Shanti Nagar': {
      title: 'Shanti Nagar — Value-Driven Family Apartments',
      summary: 'Strong end-user community featuring well-connected 2 & 3 BHK developments close to Eastern Bypass.',
      avgPrice: '₹3,500 – ₹4,200 / sq.ft',
      rentRange: '₹14,000 – ₹25,000 / mo',
      growth: '+10.3% YoY'
    },
    Rangapani: {
      title: 'Rangapani — Affordable Clear-Title Katha Plots',
      summary: 'Smart entry point for first-time land buyers and long-term investors looking at fast-developing NJP–Asian Highway corridors.',
      avgPrice: '₹3.5L – ₹5.2L / katha',
      rentRange: '₹10,000 – ₹18,000 / mo',
      growth: '+14.6% YoY'
    },
    Naxalbari: {
      title: 'Naxalbari — High-Yield Land & Villa Farmsteads',
      summary: 'Expansive green parcels suited for weekend retreats, plotted estates, and early-stage land appreciation.',
      avgPrice: '₹1.8L – ₹3.5L / katha',
      rentRange: '₹9,000 – ₹15,000 / mo',
      growth: '+12.8% YoY'
    }
  };

  const TESTIMONIALS = [
    {
      name: 'Siddharth & Meera Roy',
      role: 'Bought 3 BHK at BDS Eternia, Shanti Nagar',
      category: 'buyer',
      dealBadge: 'Verified Buyer',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=180&q=80',
      quote:
        'Arjun saved us nearly ₹3.4 Lakhs during final negotiation and arranged our entire SBI home loan file without us visiting the bank branch twice. Unlike big portals, he personally stood with us until registration.'
    },
    {
      name: 'Dr. Anirban Sen',
      role: 'Leased 3 BHK Residence in Pradhan Nagar',
      category: 'tenant',
      dealBadge: 'Verified Rental',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=180&q=80',
      quote:
        'Moved to Siliguri for my hospital posting and needed a clean, safe apartment within 48 hours. Arjun shortlisted three exact matches on WhatsApp and handled the lease agreement smoothly.'
    },
    {
      name: 'Priyanka Agarwal',
      role: 'Sold 5 Katha Plot near Sevoke Road',
      category: 'seller',
      dealBadge: 'Verified Seller',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=180&q=80',
      quote:
        'I wanted privacy without random brokers calling all day. Arjun brought two genuinely qualified buyers, verified their bank readiness, and closed the sale at full asking value in 24 days.'
    },
    {
      name: 'Rohan & Neha Thapa',
      role: 'Bought Independent Villa in Matigara',
      category: 'buyer',
      dealBadge: 'Verified Buyer',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=180&q=80',
      quote:
        'What sets Arjun apart is his legal rigor—he spotted a missing mutation receipt on an earlier property we liked and steered us to a completely clean-title villa in Matigara instead.'
    },
    {
      name: 'Vikramjit Dasgupta',
      role: 'Commercial Showroom Investor, Sevoke Road',
      category: 'buyer',
      dealBadge: 'Commercial Deal',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=180&q=80',
      quote:
        'Transparent rental yield projections and zero fluff. Arjun helped me acquire a prime ground-floor unit on Sevoke Road that was leased within three weeks of handover.'
    },
    {
      name: 'Suman Mukherjee',
      role: 'Rented Out 2 BHK Flat in Matigara',
      category: 'seller',
      dealBadge: 'Verified Landlord',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=180&q=80',
      quote:
        'Living in Kolkata, managing a Siliguri flat felt stressful until I handed the mandate to Arjun. He found a wonderful corporate family and completed all verification digitally.'
    }
  ];

  // =========================================================================
  // 3. STATE MANAGEMENT
  // =========================================================================
  const state = {
    intent: 'all', // all | buy | rent | sold
    type: 'all', // all | apartment | villa | plot | commercial
    locality: 'all',
    bhk: 'all',
    budget: 'all',
    keyword: '',
    sort: 'featured',
    savedOnly: false,
    shortlist: loadShortlist(),
    featuredIndex: 0,
    activeLocalityInsight: 'Dagapur',
    reviewFilter: 'all'
  };

  function loadShortlist() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
      if (Array.isArray(saved) && saved.length) return saved;
    } catch (_) {
      /* ignore storage errors */
    }
    return ['prop-1', 'prop-4'];
  }

  function saveShortlist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.shortlist));
    } catch (_) {
      /* ignore storage errors */
    }
    updateShortlistBadge();
  }

  // =========================================================================
  // 4. DOM REFERENCES
  // =========================================================================
  const els = {
    scrollProgress: document.getElementById('scrollProgress'),
    siteHeader: document.getElementById('siteHeader'),
    mobileMenuBtn: document.getElementById('mobileMenuBtn'),
    mobileBackdrop: document.getElementById('mobileBackdrop'),
    mobileDrawer: document.getElementById('mobileDrawer'),
    drawerCloseBtn: document.getElementById('drawerCloseBtn'),
    shortlistCount: document.getElementById('shortlistCount'),
    openShortlistBtn: document.getElementById('openShortlistBtn'),
    closeShortlistBtn: document.getElementById('closeShortlistBtn'),
    shortlistBackdrop: document.getElementById('shortlistBackdrop'),
    shortlistDrawer: document.getElementById('shortlistDrawer'),
    shortlistBody: document.getElementById('shortlistBody'),
    shortlistFoot: document.getElementById('shortlistFoot'),
    heroSearchForm: document.getElementById('heroSearchForm'),
    heroKeyword: document.getElementById('heroKeyword'),
    heroLocality: document.getElementById('heroLocality'),
    heroBhk: document.getElementById('heroBhk'),
    heroBudget: document.getElementById('heroBudget'),
    heroClearBtn: document.getElementById('heroClearBtn'),
    featuredSpotlightMount: document.getElementById('featuredSpotlightMount'),
    featuredPrevBtn: document.getElementById('featuredPrevBtn'),
    featuredNextBtn: document.getElementById('featuredNextBtn'),
    mapActiveLabel: document.getElementById('mapActiveLabel'),
    propertiesGrid: document.getElementById('propertiesGrid'),
    propertiesEmptyState: document.getElementById('propertiesEmptyState'),
    resultsCount: document.getElementById('resultsCount'),
    pfKeywordInput: document.getElementById('pfKeywordInput'),
    pfLocalitySelect: document.getElementById('pfLocalitySelect'),
    pfBhkSelect: document.getElementById('pfBhkSelect'),
    pfSortSelect: document.getElementById('pfSortSelect'),
    pfResetBtn: document.getElementById('pfResetBtn'),
    emptyResetBtn: document.getElementById('emptyResetBtn'),
    filterSavedOnlyBtn: document.getElementById('filterSavedOnlyBtn'),
    localityInsightMount: document.getElementById('localityInsightMount'),
    testimonialsGrid: document.getElementById('testimonialsGrid'),
    propertyModal: document.getElementById('propertyModal'),
    propertyModalBody: document.getElementById('propertyModalBody'),
    closePropertyModal: document.getElementById('closePropertyModal'),
    sellPropertyForm: document.getElementById('sellPropertyForm'),
    toggleSellFormBtn: document.getElementById('toggleSellFormBtn'),
    contactInquiryForm: document.getElementById('contactInquiryForm'),
    sendContactViaWaBtn: document.getElementById('sendContactViaWaBtn'),
    backToTopBtn: document.getElementById('backToTopBtn'),
    toastStack: document.getElementById('toastStack')
  };

  // =========================================================================
  // 5. HELPERS (TOAST, WHATSAPP URL, ESCAPE HTML, IMAGE FALLBACK)
  // =========================================================================
  function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    els.toastStack.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = 'all 0.22s ease';
      setTimeout(() => toast.remove(), 240);
    }, 3400);
  }

  function buildWhatsAppUrl(text) {
    return `https://wa.me/${AGENT_PHONE}?text=${encodeURIComponent(text)}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatINR(num) {
    return '₹' + Math.round(num).toLocaleString('en-IN');
  }

  function scrollToSection(id) {
    const el = document.querySelector(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // Attach global error fallback for dynamic images
  document.addEventListener(
    'error',
    function (e) {
      if (e.target && e.target.tagName === 'IMG' && e.target.src !== FALLBACK_IMG) {
        e.target.src = FALLBACK_IMG;
      }
    },
    true
  );

  // =========================================================================
  // 6. FEATURED SPOTLIGHT + INTERACTIVE MAP
  // =========================================================================
  const featuredList = PROPERTIES.filter((p) => p.featured);

  function renderFeaturedSpotlight() {
    if (!featuredList.length || !els.featuredSpotlightMount) return;
    const item = featuredList[state.featuredIndex % featuredList.length];
    const waText = `Hi Arjun, I'm interested in your featured property: ${item.title} (${item.priceDisplay}) in ${item.locality}. Please share floor plans & visit slots.`;

    els.featuredSpotlightMount.innerHTML = `
      <div class="spotlight-img-wrap">
        <img src="${item.images[0]}" alt="${escapeHtml(item.title)}" />
        <div class="spotlight-badges">
          <span class="pill-light">${item.intent === 'rent' ? 'For Rent' : 'For Sale'} • Featured</span>
          <span class="pill-dark">${escapeHtml(item.mediaLabel)}</span>
        </div>
      </div>
      <div class="spotlight-body">
        <div class="spotlight-price-row">
          <strong>${escapeHtml(item.priceDisplay)}</strong>
          <span>${escapeHtml(item.possession)}</span>
        </div>
        <h3>${escapeHtml(item.title)}</h3>
        <div class="spotlight-loc">📍 ${escapeHtml(item.locality)}, Siliguri • ${escapeHtml(item.developer)}</div>
        <div class="spotlight-specs">
          <span>${escapeHtml(item.bhk)}</span>
          <span>${escapeHtml(item.area)}</span>
          <span>${escapeHtml(item.facing)}</span>
        </div>
        <div class="spotlight-actions">
          <button type="button" class="btn btn-primary-dark" data-open-prop="${item.id}">View Property Details</button>
          <a href="${buildWhatsAppUrl(waText)}" target="_blank" rel="noopener noreferrer" class="btn btn-wa">WhatsApp Inquiry</a>
        </div>
      </div>
    `;

    // Sync active map pin
    document.querySelectorAll('.map-pin').forEach((pin) => {
      pin.classList.toggle('active', pin.dataset.mapLocality === item.locality);
    });
    if (els.mapActiveLabel) {
      els.mapActiveLabel.textContent = `Showing: ${item.locality} (${item.title})`;
    }
  }

  function initSpotlightControls() {
    els.featuredPrevBtn?.addEventListener('click', () => {
      state.featuredIndex = (state.featuredIndex - 1 + featuredList.length) % featuredList.length;
      renderFeaturedSpotlight();
    });

    els.featuredNextBtn?.addEventListener('click', () => {
      state.featuredIndex = (state.featuredIndex + 1) % featuredList.length;
      renderFeaturedSpotlight();
    });

    document.querySelectorAll('.map-pin').forEach((pin) => {
      pin.addEventListener('click', () => {
        const loc = pin.dataset.mapLocality;
        document.querySelectorAll('.map-pin').forEach((p) => p.classList.remove('active'));
        pin.classList.add('active');

        const matchIdx = featuredList.findIndex((p) => p.locality === loc);
        if (matchIdx !== -1) {
          state.featuredIndex = matchIdx;
          renderFeaturedSpotlight();
        } else {
          state.locality = loc;
          state.intent = 'all';
          syncFilterControls();
          renderPropertiesGrid();
          els.mapActiveLabel.textContent = `Filtered listings to ${loc} below ↓`;
          scrollToSection('#properties');
        }
      });
    });
  }

  // =========================================================================
  // 7. FILTERING & RENDERING MY PROPERTIES PORTFOLIO
  // =========================================================================
  function getFilteredProperties() {
    let list = PROPERTIES.filter((p) => {
      if (state.savedOnly && !state.shortlist.includes(p.id)) return false;
      if (state.intent !== 'all' && p.intent !== state.intent) return false;
      if (state.type !== 'all' && p.type !== state.type) return false;
      if (state.locality !== 'all' && p.locality !== state.locality) return false;
      if (state.bhk !== 'all' && p.bhk !== state.bhk) return false;

      if (state.budget !== 'all') {
        if (state.budget === 'under-35' && (p.intent === 'rent' || p.priceNumeric >= 3500000)) return false;
        if (state.budget === '35-70' && (p.intent === 'rent' || p.priceNumeric < 3500000 || p.priceNumeric > 7000000)) return false;
        if (state.budget === '70-plus' && (p.intent === 'rent' || p.priceNumeric <= 7000000)) return false;
        if (state.budget === 'rent-budget' && p.intent !== 'rent') return false;
      }

      if (state.keyword.trim()) {
        const q = state.keyword.trim().toLowerCase();
        const hay = `${p.title} ${p.locality} ${p.developer} ${p.bhk} ${p.type} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (state.sort === 'price-asc') {
      list.sort((a, b) => a.priceNumeric - b.priceNumeric);
    } else if (state.sort === 'price-desc') {
      list.sort((a, b) => b.priceNumeric - a.priceNumeric);
    } else {
      list.sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }

  function renderPropertiesGrid() {
    const items = getFilteredProperties();
    els.resultsCount.textContent = `Showing ${items.length} ${items.length === 1 ? 'Property' : 'Properties'}`;

    if (!items.length) {
      els.propertiesGrid.innerHTML = '';
      els.propertiesEmptyState.classList.remove('hidden');
      return;
    }

    els.propertiesEmptyState.classList.add('hidden');
    els.propertiesGrid.innerHTML = items
      .map((p) => {
        const isSaved = state.shortlist.includes(p.id);
        const intentLabel = p.intent === 'buy' ? 'FOR SALE' : p.intent === 'rent' ? 'FOR RENT' : 'SOLD';
        const intentClass = p.intent === 'buy' ? 'badge-buy' : p.intent === 'rent' ? 'badge-rent' : 'badge-sold';
        const catLabel = p.type === 'plot' ? 'LAND' : p.type.toUpperCase();
        const waMsg = `Hi Arjun, I would like details and a site visit for "${p.title}" (${p.priceDisplay}) in ${p.locality}.`;

        return `
          <article class="property-card">
            <div class="prop-thumb">
              <img src="${p.images[0]}" alt="${escapeHtml(p.title)}" loading="lazy" />
              <div class="prop-top-badges">
                <span class="badge-intent ${intentClass}">${intentLabel}</span>
                <span class="badge-cat">${catLabel}</span>
              </div>
              <div class="prop-top-right">
                <span class="media-count-pill">${escapeHtml(p.mediaLabel)}</span>
                <button type="button" class="save-heart-btn ${isSaved ? 'saved' : ''}" data-toggle-save="${p.id}" aria-label="${isSaved ? 'Remove from shortlist' : 'Save to shortlist'}">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
                </button>
              </div>
            </div>

            <div class="prop-body">
              <div class="prop-price-head">
                <strong class="prop-price">${escapeHtml(p.priceDisplay)}</strong>
              </div>
              <div class="prop-subprice">${escapeHtml(p.subPrice)}</div>
              <h3 class="prop-title">${escapeHtml(p.title)}</h3>

              <div class="prop-meta-list">
                <div class="prop-meta-item">📍 <span>${escapeHtml(p.locality)}, Siliguri</span></div>
                <div class="prop-meta-item">🏢 <span>${escapeHtml(p.developer)}</span></div>
                <div class="prop-meta-item">📐 <span>${escapeHtml(p.area)} • ${escapeHtml(p.bhk)}</span></div>
              </div>

              <div class="prop-footer">
                <span class="prop-tag-pill">${p.intent === 'buy' ? 'Sale' : p.intent === 'rent' ? 'Rent' : 'Closed'}</span>
                <div class="prop-card-actions">
                  <button type="button" class="btn-explore-details" data-open-prop="${p.id}">Explore details →</button>
                  <a href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn-wa-mini" aria-label="WhatsApp inquiry for ${escapeHtml(p.title)}" title="Inquire on WhatsApp">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12.03 2a10 10 0 0 0-8.61 15.08L2 22l5.05-1.32A10 10 0 1 0 12.03 2Zm5.84 14.12c-.25.7-1.45 1.34-2 1.42-.51.08-1.17.11-1.88-.12-.44-.14-1-.33-1.72-.64-3.03-1.31-5-4.38-5.15-4.58-.15-.2-1.23-1.64-1.23-3.13 0-1.49.78-2.22 1.05-2.52.27-.3.6-.38.8-.38h.58c.19 0 .44-.07.69.53.25.6.86 2.1.94 2.25.07.15.12.33.02.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.32-.13.62.18.3.78 1.29 1.68 2.09 1.16 1.03 2.13 1.35 2.43 1.5.3.15.48.13.65-.08.18-.2.75-.87.95-1.17.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.07.13.07.73-.18 1.43Z"/></svg>
                  </a>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  function syncFilterControls() {
    document.querySelectorAll('[data-pf-intent]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.pfIntent === state.intent);
    });
    document.querySelectorAll('[data-pf-type]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.pfType === state.type);
    });
    if (els.pfKeywordInput) els.pfKeywordInput.value = state.keyword;
    if (els.pfLocalitySelect) els.pfLocalitySelect.value = state.locality;
    if (els.pfBhkSelect) els.pfBhkSelect.value = state.bhk;
    if (els.pfSortSelect) els.pfSortSelect.value = state.sort;
    if (els.filterSavedOnlyBtn) els.filterSavedOnlyBtn.classList.toggle('active', state.savedOnly);
  }

  function resetAllFilters() {
    state.intent = 'all';
    state.type = 'all';
    state.locality = 'all';
    state.bhk = 'all';
    state.budget = 'all';
    state.keyword = '';
    state.sort = 'featured';
    state.savedOnly = false;
    syncFilterControls();
    if (els.heroKeyword) els.heroKeyword.value = '';
    if (els.heroLocality) els.heroLocality.value = 'all';
    if (els.heroBhk) els.heroBhk.value = 'all';
    if (els.heroBudget) els.heroBudget.value = 'all';
    renderPropertiesGrid();
  }

  function initPortfolioControls() {
    // Hero Search Intent Tabs
    document.querySelectorAll('[data-hero-intent]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-hero-intent]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Hero Segment Pills
    document.querySelectorAll('[data-hero-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-hero-cat]').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Hero Search Submit
    els.heroSearchForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const activeIntent = document.querySelector('[data-hero-intent].active')?.dataset.heroIntent || 'all';
      const activeCat = document.querySelector('[data-hero-cat].active')?.dataset.heroCat || 'all';

      state.intent = activeIntent;
      state.keyword = els.heroKeyword.value || '';
      state.locality = els.heroLocality.value || 'all';
      state.bhk = els.heroBhk.value || 'all';
      state.budget = els.heroBudget.value || 'all';
      state.savedOnly = false;

      if (activeCat === 'commercial') state.type = 'commercial';
      else if (activeCat === 'plots') state.type = 'plot';
      else if (activeCat === 'residential') state.type = 'all';
      else state.type = 'all';

      syncFilterControls();
      renderPropertiesGrid();
      scrollToSection('#properties');
      showToast('Updated portfolio with your search filters.');
    });

    els.heroClearBtn?.addEventListener('click', () => {
      resetAllFilters();
      document.querySelectorAll('[data-hero-intent]').forEach((b) => b.classList.toggle('active', b.dataset.heroIntent === 'buy'));
      document.querySelectorAll('[data-hero-cat]').forEach((b) => b.classList.toggle('active', b.dataset.heroCat === 'all'));
      showToast('Search filters cleared.');
    });

    // Category Strip Cards
    document.querySelectorAll('[data-filter-type]').forEach((card) => {
      card.addEventListener('click', () => {
        state.type = card.dataset.filterType;
        state.intent = 'all';
        state.savedOnly = false;
        syncFilterControls();
        renderPropertiesGrid();
        scrollToSection('#properties');
      });
    });

    // Global Intent Jump Links (Navbar, Hero, Footer, Services)
    document.querySelectorAll('[data-intent-jump]').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        state.intent = link.dataset.intentJump;
        state.type = 'all';
        state.savedOnly = false;
        syncFilterControls();
        renderPropertiesGrid();
        scrollToSection('#properties');
        closeMobileDrawer();
      });
    });

    // Portfolio Bar Controls
    document.querySelectorAll('[data-pf-intent]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.intent = btn.dataset.pfIntent;
        syncFilterControls();
        renderPropertiesGrid();
      });
    });

    document.querySelectorAll('[data-pf-type]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.type = btn.dataset.pfType;
        syncFilterControls();
        renderPropertiesGrid();
      });
    });

    els.pfKeywordInput?.addEventListener('input', (e) => {
      state.keyword = e.target.value;
      renderPropertiesGrid();
    });

    els.pfLocalitySelect?.addEventListener('change', (e) => {
      state.locality = e.target.value;
      renderPropertiesGrid();
    });

    els.pfBhkSelect?.addEventListener('change', (e) => {
      state.bhk = e.target.value;
      renderPropertiesGrid();
    });

    els.pfSortSelect?.addEventListener('change', (e) => {
      state.sort = e.target.value;
      renderPropertiesGrid();
    });

    els.filterSavedOnlyBtn?.addEventListener('click', () => {
      state.savedOnly = !state.savedOnly;
      syncFilterControls();
      renderPropertiesGrid();
    });

    els.pfResetBtn?.addEventListener('click', resetAllFilters);
    els.emptyResetBtn?.addEventListener('click', resetAllFilters);
  }

  // =========================================================================
  // 8. SHORTLIST DRAWER & SAVE HEART TOGGLES
  // =========================================================================
  function updateShortlistBadge() {
    if (els.shortlistCount) {
      els.shortlistCount.textContent = String(state.shortlist.length);
    }
  }

  function toggleSaveProperty(propId) {
    const idx = state.shortlist.indexOf(propId);
    if (idx === -1) {
      state.shortlist.push(propId);
      showToast('Added property to your saved shortlist.');
    } else {
      state.shortlist.splice(idx, 1);
      showToast('Removed property from shortlist.');
    }
    saveShortlist();
    renderPropertiesGrid();
    renderShortlistDrawer();
  }

  function renderShortlistDrawer() {
    const savedItems = PROPERTIES.filter((p) => state.shortlist.includes(p.id));
    if (!savedItems.length) {
      els.shortlistBody.innerHTML = `<p style="color:var(--ink-muted);padding:24px 0;text-align:center;">You haven't saved any properties yet. Tap the heart icon on any listing to shortlist it.</p>`;
      els.shortlistFoot.innerHTML = '';
      return;
    }

    els.shortlistBody.innerHTML = savedItems
      .map(
        (p) => `
      <div class="shortlist-item">
        <img src="${p.images[0]}" alt="${escapeHtml(p.title)}" />
        <div class="shortlist-item-info">
          <strong>${escapeHtml(p.title)}</strong>
          <span>${escapeHtml(p.priceDisplay)} • ${escapeHtml(p.locality)}</span>
        </div>
        <button type="button" class="btn-explore-details" data-open-prop="${p.id}">View</button>
        <button type="button" class="drawer-close-btn" data-toggle-save="${p.id}" aria-label="Remove from shortlist">✕</button>
      </div>
    `
      )
      .join('');

    const waSummary =
      'Hi Arjun, I shortlisted these properties on your website and would like to schedule site visits:\n' +
      savedItems.map((p, i) => `${i + 1}. ${p.title} (${p.priceDisplay}, ${p.locality})`).join('\n');

    els.shortlistFoot.innerHTML = `
      <a href="${buildWhatsAppUrl(waSummary)}" target="_blank" rel="noopener noreferrer" class="btn btn-wa btn-block">
        Send Shortlist to Arjun on WhatsApp (${savedItems.length})
      </a>
    `;
  }

  function openShortlistDrawer() {
    renderShortlistDrawer();
    els.shortlistBackdrop.classList.add('open');
    els.shortlistDrawer.classList.add('open');
    els.shortlistDrawer.setAttribute('aria-hidden', 'false');
  }

  function closeShortlistDrawer() {
    els.shortlistBackdrop.classList.remove('open');
    els.shortlistDrawer.classList.remove('open');
    els.shortlistDrawer.setAttribute('aria-hidden', 'true');
  }

  // =========================================================================
  // 9. PROPERTY DETAILS MODAL + EMI CALCULATOR
  // =========================================================================
  function calculateMonthlyEmi(principal, annualRate, years) {
    if (principal <= 0) return 0;
    const r = annualRate / 12 / 100;
    const n = years * 12;
    return (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  }

  function openPropertyModal(propId) {
    const p = PROPERTIES.find((item) => item.id === propId);
    if (!p) return;

    const waInquiry = `Hi Arjun, I'm viewing "${p.title}" (${p.priceDisplay}, ${p.locality}) and would like to book a site visit or receive floor plans.`;
    const showEmi = p.intent === 'buy' && p.priceNumeric >= 1000000;
    const defaultDownPct = 20;
    const defaultTenure = 20;
    const defaultRate = 8.65;
    const initialLoan = p.priceNumeric * (1 - defaultDownPct / 100);
    const initialEmi = calculateMonthlyEmi(initialLoan, defaultRate, defaultTenure);

    els.propertyModalBody.innerHTML = `
      <div class="pm-layout">
        <div>
          <img src="${p.images[0]}" alt="${escapeHtml(p.title)}" class="pm-main-img" id="pmMainImage" />
          <div class="pm-thumbs">
            ${p.images
              .map(
                (img, idx) => `
              <button type="button" class="pm-thumb-btn ${idx === 0 ? 'active' : ''}" data-pm-thumb="${img}">
                <img src="${img}" alt="Gallery view ${idx + 1}" />
              </button>
            `
              )
              .join('')}
          </div>

          <h4 style="margin-bottom:8px;font-size:15px;">About This Property</h4>
          <p style="font-size:14px;color:var(--ink-secondary);margin-bottom:16px;">${escapeHtml(p.description)}</p>

          <h4 style="margin-bottom:8px;font-size:15px;">Key Highlights &amp; Amenities</h4>
          <div class="pm-amenities">
            ${p.amenities.map((a) => `<span>✓ ${escapeHtml(a)}</span>`).join('')}
          </div>

          <h4 style="margin-bottom:8px;font-size:15px;">Location Connectivity</h4>
          <ul style="list-style:none;display:flex;flex-direction:column;gap:6px;font-size:13.5px;color:var(--ink-secondary);">
            ${p.connectivity.map((c) => `<li>📍 ${escapeHtml(c)}</li>`).join('')}
          </ul>
        </div>

        <div>
          <span class="eyebrow eyebrow-emerald">${p.intent === 'rent' ? 'VERIFIED RENTAL' : p.intent === 'sold' ? 'SOLD TRACK RECORD' : 'VERIFIED FOR SALE'}</span>
          <h2 id="pmTitle" style="font-family:var(--font-serif);font-size:28px;line-height:1.15;margin-bottom:6px;">${escapeHtml(p.title)}</h2>
          <div style="font-size:14px;color:var(--ink-muted);margin-bottom:12px;">📍 ${escapeHtml(p.locality)}, Siliguri • ${escapeHtml(p.developer)}</div>
          <div style="font-size:26px;font-weight:800;color:var(--navy);">${escapeHtml(p.priceDisplay)}</div>
          <div style="font-size:12.5px;color:var(--ink-muted);margin-bottom:12px;">${escapeHtml(p.subPrice)}</div>

          <div class="pm-specs-grid">
            <div class="pm-spec-item"><small>Configuration</small><strong>${escapeHtml(p.bhk)}</strong></div>
            <div class="pm-spec-item"><small>Area</small><strong>${escapeHtml(p.area)}</strong></div>
            <div class="pm-spec-item"><small>Possession</small><strong>${escapeHtml(p.possession)}</strong></div>
            <div class="pm-spec-item"><small>Facing</small><strong>${escapeHtml(p.facing)}</strong></div>
            <div class="pm-spec-item"><small>Furnishing</small><strong>${escapeHtml(p.furnishing)}</strong></div>
            <div class="pm-spec-item"><small>Legal / RERA</small><strong>${escapeHtml(p.reraId)}</strong></div>
          </div>

          ${
            showEmi
              ? `
            <div class="emi-box">
              <h4>Estimated Monthly Home Loan EMI</h4>
              <div class="emi-result" id="pmEmiResult">${formatINR(initialEmi)} / mo</div>
              <div class="emi-sliders">
                <label>Down Payment: <strong id="pmDownLabel">${defaultDownPct}%</strong>
                  <input type="range" id="pmDownRange" min="10" max="60" step="5" value="${defaultDownPct}" />
                </label>
                <label>Loan Tenure: <strong id="pmTenureLabel">${defaultTenure} Years</strong>
                  <input type="range" id="pmTenureRange" min="5" max="30" step="1" value="${defaultTenure}" />
                </label>
              </div>
            </div>
          `
              : ''
          }

          <form id="modalVisitForm" style="display:flex;flex-direction:column;gap:10px;padding:16px;background:var(--surface-soft);border-radius:var(--radius-md);border:1px solid var(--border);">
            <strong style="font-size:14.5px;color:var(--navy);">Book a Private Site Visit With Arjun</strong>
            <input type="text" id="mvName" required placeholder="Your Name *" style="padding:9px 12px;border-radius:var(--radius-xs);border:1px solid var(--border);background:#fff;" />
            <input type="tel" id="mvPhone" required placeholder="Phone / WhatsApp Number *" style="padding:9px 12px;border-radius:var(--radius-xs);border:1px solid var(--border);background:#fff;" />
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button type="submit" class="btn btn-primary-dark" style="flex:1;">Request Site Visit</button>
              <a href="${buildWhatsAppUrl(waInquiry)}" target="_blank" rel="noopener noreferrer" class="btn btn-wa" style="flex:1;">WhatsApp Now</a>
            </div>
            <a href="tel:+919832045190" style="text-align:center;font-size:13px;font-weight:700;color:var(--navy);margin-top:4px;">Or Call Directly: +91 98320 45190</a>
          </form>
        </div>
      </div>
    `;

    // Thumbnail switching
    els.propertyModalBody.querySelectorAll('[data-pm-thumb]').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        document.getElementById('pmMainImage').src = thumb.dataset.pmThumb;
        els.propertyModalBody.querySelectorAll('[data-pm-thumb]').forEach((t) => t.classList.remove('active'));
        thumb.classList.add('active');
      });
    });

    // Live EMI calculation
    if (showEmi) {
      const downEl = document.getElementById('pmDownRange');
      const tenureEl = document.getElementById('pmTenureRange');
      const updateEmi = () => {
        const downPct = Number(downEl.value);
        const years = Number(tenureEl.value);
        document.getElementById('pmDownLabel').textContent = `${downPct}%`;
        document.getElementById('pmTenureLabel').textContent = `${years} Years`;
        const principal = p.priceNumeric * (1 - downPct / 100);
        const emi = calculateMonthlyEmi(principal, defaultRate, years);
        document.getElementById('pmEmiResult').textContent = `${formatINR(emi)} / mo`;
      };
      downEl?.addEventListener('input', updateEmi);
      tenureEl?.addEventListener('input', updateEmi);
    }

    // Visit request submit
    document.getElementById('modalVisitForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      const visitorName = document.getElementById('mvName').value.trim();
      showToast(`Thank you ${visitorName}! Arjun will call you shortly to confirm your visit for ${p.title}.`);
      closePropertyModal();
    });

    els.propertyModal.classList.add('open');
    els.propertyModal.setAttribute('aria-hidden', 'false');
    closeShortlistDrawer();
  }

  function closePropertyModal() {
    els.propertyModal.classList.remove('open');
    els.propertyModal.setAttribute('aria-hidden', 'true');
  }

  // =========================================================================
  // 10. LOCALITIES & TESTIMONIALS RENDERING
  // =========================================================================
  function renderLocalityInsight(localityName) {
    const info = LOCALITY_DATA[localityName];
    if (!info || !els.localityInsightMount) return;

    els.localityInsightMount.innerHTML = `
      <div class="loc-insight-info">
        <h3>${escapeHtml(info.title)}</h3>
        <p>${escapeHtml(info.summary)}</p>
      </div>
      <div class="loc-insight-stats">
        <div class="loc-stat-chip"><small>Avg. Buy Benchmark</small><strong>${escapeHtml(info.avgPrice)}</strong></div>
        <div class="loc-stat-chip"><small>Monthly Rent Range</small><strong>${escapeHtml(info.rentRange)}</strong></div>
        <div class="loc-stat-chip"><small>Annual Appreciation</small><strong>${escapeHtml(info.growth)}</strong></div>
        <button type="button" class="btn btn-primary-dark" data-loc-filter="${escapeHtml(localityName)}">View ${escapeHtml(localityName)} Listings →</button>
      </div>
    `;
  }

  function initLocalities() {
    renderLocalityInsight(state.activeLocalityInsight);

    document.querySelectorAll('.loc-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        const loc = pill.dataset.loc;
        state.activeLocalityInsight = loc;
        document.querySelectorAll('.loc-pill').forEach((p) => p.classList.toggle('active', p.dataset.loc === loc));
        renderLocalityInsight(loc);
      });
    });

    els.localityInsightMount?.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-loc-filter]');
      if (!btn) return;
      state.locality = btn.dataset.locFilter;
      state.intent = 'all';
      state.savedOnly = false;
      syncFilterControls();
      renderPropertiesGrid();
      scrollToSection('#properties');
    });
  }

  function renderTestimonials() {
    const filtered =
      state.reviewFilter === 'all' ? TESTIMONIALS : TESTIMONIALS.filter((t) => t.category === state.reviewFilter);

    els.testimonialsGrid.innerHTML = filtered
      .map(
        (t) => `
      <article class="testimonial-card">
        <div class="t-top">
          <span class="t-stars" aria-label="5 out of 5 stars">★★★★★</span>
          <span class="t-deal-badge">${escapeHtml(t.dealBadge)}</span>
        </div>
        <p class="t-quote">“${escapeHtml(t.quote)}”</p>
        <div class="t-author">
          <img src="${t.avatar}" alt="${escapeHtml(t.name)}" loading="lazy" />
          <div>
            <strong>${escapeHtml(t.name)}</strong>
            <span>${escapeHtml(t.role)}</span>
          </div>
        </div>
      </article>
    `
      )
      .join('');
  }

  function initTestimonials() {
    renderTestimonials();
    document.querySelectorAll('[data-rev-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.reviewFilter = btn.dataset.revFilter;
        document.querySelectorAll('[data-rev-filter]').forEach((b) => b.classList.toggle('active', b === btn));
        renderTestimonials();
      });
    });
  }

  // =========================================================================
  // 11. SELL PROPERTY & CONTACT FORMS + WHATSAPP DIRECT SUBMIT
  // =========================================================================
  function initForms() {
    els.toggleSellFormBtn?.addEventListener('click', () => {
      document.getElementById('sellName')?.focus();
      showToast('Enter your property details below for a free 24-hour valuation.');
    });

    els.sellPropertyForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('sellName').value.trim();
      const action = document.getElementById('sellAction').value;
      const locality = document.getElementById('sellLocality').value.trim();
      showToast(`Thank you ${name}! Your ${action} request for ${locality} has been sent directly to Arjun.`);
      els.sellPropertyForm.reset();
    });

    els.contactInquiryForm?.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('cName').value.trim();
      const intent = document.getElementById('cIntent').value;
      showToast(`Inquiry received! Arjun will contact ${name} regarding "${intent}" within 30 minutes.`);
      els.contactInquiryForm.reset();
    });

    els.sendContactViaWaBtn?.addEventListener('click', () => {
      const name = document.getElementById('cName').value.trim() || 'Prospective Client';
      const phone = document.getElementById('cPhone').value.trim() || 'Not specified';
      const intent = document.getElementById('cIntent').value;
      const locality = document.getElementById('cLocality').value;
      const budget = document.getElementById('cBudget').value.trim() || 'Flexible';
      const message = document.getElementById('cMessage').value.trim() || 'Looking for guidance.';

      const waBody = `Hi Arjun, I'm ${name} (${phone}).\nInquiry: ${intent}\nLocality: ${locality}\nBudget: ${budget}\nDetails: ${message}`;
      window.open(buildWhatsAppUrl(waBody), '_blank', 'noopener,noreferrer');
    });
  }

  // =========================================================================
  // 12. NAVIGATION, DRAWERS, DELEGATED CLICKS & SCROLL REVEAL
  // =========================================================================
  function openMobileDrawer() {
    els.mobileBackdrop.classList.add('open');
    els.mobileDrawer.classList.add('open');
    els.mobileDrawer.setAttribute('aria-hidden', 'false');
    els.mobileMenuBtn.setAttribute('aria-expanded', 'true');
  }

  function closeMobileDrawer() {
    els.mobileBackdrop.classList.remove('open');
    els.mobileDrawer.classList.remove('open');
    els.mobileDrawer.setAttribute('aria-hidden', 'true');
    els.mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  function initGlobalInteractions() {
    els.mobileMenuBtn?.addEventListener('click', openMobileDrawer);
    els.drawerCloseBtn?.addEventListener('click', closeMobileDrawer);
    els.mobileBackdrop?.addEventListener('click', closeMobileDrawer);

    document.querySelectorAll('.mobile-link').forEach((link) => {
      if (!link.hasAttribute('data-intent-jump')) {
        link.addEventListener('click', closeMobileDrawer);
      }
    });

    els.openShortlistBtn?.addEventListener('click', openShortlistDrawer);
    els.closeShortlistBtn?.addEventListener('click', closeShortlistDrawer);
    els.shortlistBackdrop?.addEventListener('click', closeShortlistDrawer);

    els.closePropertyModal?.addEventListener('click', closePropertyModal);
    els.propertyModal?.addEventListener('click', (e) => {
      if (e.target === els.propertyModal) closePropertyModal();
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closePropertyModal();
        closeShortlistDrawer();
        closeMobileDrawer();
      }
    });

    // Delegated click handlers for dynamic property cards, spotlight & shortlist
    document.addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-prop]');
      if (openBtn) {
        openPropertyModal(openBtn.dataset.openProp);
        return;
      }

      const saveBtn = e.target.closest('[data-toggle-save]');
      if (saveBtn) {
        toggleSaveProperty(saveBtn.dataset.toggleSave);
      }
    });

    // Scroll progress, sticky header shadow & back-to-top
    window.addEventListener(
      'scroll',
      () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (els.scrollProgress) els.scrollProgress.style.width = `${pct}%`;
        els.siteHeader?.classList.toggle('scrolled', scrollTop > 16);
        els.backToTopBtn?.classList.toggle('visible', scrollTop > 420);
      },
      { passive: true }
    );

    els.backToTopBtn?.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // IntersectionObserver Reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }

  // =========================================================================
  // 13. BOOTSTRAP
  // =========================================================================
  function init() {
    updateShortlistBadge();
    renderFeaturedSpotlight();
    initSpotlightControls();
    initPortfolioControls();
    renderPropertiesGrid();
    initLocalities();
    initTestimonials();
    initForms();
    initGlobalInteractions();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
