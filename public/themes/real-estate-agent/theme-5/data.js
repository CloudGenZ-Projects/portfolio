/* ==========================================================================
   LORIS MOREAU — PERSONAL REAL ESTATE ADVISOR
   Verified Property Portfolio, Gallery Strip, Neighborhoods & Reviews Data
   ========================================================================== */

window.LORIS_DATA = {
  agent: {
    name: 'Loris Moreau',
    firstName: 'Loris',
    title: 'Licensed Personal Real Estate Advisor',
    license: 'NSREC #40829-IND',
    phoneDisplay: '+1 (902) 555-0148',
    phoneHref: 'tel:+19025550148',
    whatsappNumber: '19025550148',
    email: 'loris@lorisrealty.ca',
    office: '142 Water Street, Suite 2B, Pictou & Halifax Region, NS',
    hours: 'Mon – Sun • 8:30 AM – 7:30 PM (Private Showings by Appointment)',
    portrait: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=900&q=85'
  },

  /* 4-Column Paginated Gallery Strip (4 pages x 4 photos = 16 photos) */
  galleryPages: [
    {
      page: 1,
      label: 'Bright Interiors & Kitchens',
      items: [
        {
          image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=85',
          caption: 'Harbourview Kitchen & Marble Island',
          propertyId: 'loris-01'
        },
        {
          image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85',
          caption: 'Sunlit Open-Concept Living Room',
          propertyId: 'loris-02'
        },
        {
          image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=85',
          caption: 'Downtown Heritage Loft Living',
          propertyId: 'loris-04'
        },
        {
          image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85',
          caption: 'South-Facing Dining & Terrace Access',
          propertyId: 'loris-03'
        }
      ]
    },
    {
      page: 2,
      label: 'Waterfront & Coastal Homes',
      items: [
        {
          image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=900&q=85',
          caption: 'Cedar Bay Waterfront Residence',
          propertyId: 'loris-01'
        },
        {
          image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=85',
          caption: 'Pictou Harbour Walkout Townhome',
          propertyId: 'loris-03'
        },
        {
          image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=85',
          caption: 'Maplewood Ridge Detached Home',
          propertyId: 'loris-02'
        },
        {
          image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
          caption: 'Oakridge Commons Family Residence',
          propertyId: 'loris-05'
        }
      ]
    },
    {
      page: 3,
      label: 'Coastal Land & Private Estates',
      items: [
        {
          image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85',
          caption: 'Highland Cove 3.4-Acre Coastal Parcel',
          propertyId: 'loris-07'
        },
        {
          image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=900&q=85',
          caption: 'Seaside Glass & Cedar Villa',
          propertyId: 'loris-06'
        },
        {
          image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=900&q=85',
          caption: 'Private Courtyard & Pool Deck',
          propertyId: 'loris-01'
        },
        {
          image: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=900&q=85',
          caption: 'Coastal Calm & Outdoor Lounge',
          propertyId: 'loris-06'
        }
      ]
    },
    {
      page: 4,
      label: 'Move-In Ready Rentals',
      items: [
        {
          image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=900&q=85',
          caption: 'Harbourfront Executive Condo Lease',
          propertyId: 'loris-04'
        },
        {
          image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=85',
          caption: 'Furnished South End Suite',
          propertyId: 'loris-08'
        },
        {
          image: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=85',
          caption: 'Bright Kitchenette & Breakfast Bar',
          propertyId: 'loris-08'
        },
        {
          image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=900&q=85',
          caption: 'Garden-Level Coastal Townhouse',
          propertyId: 'loris-09'
        }
      ]
    }
  ],

  /* Full Property Inventory (Buy & Rent) */
  properties: [
    {
      id: 'loris-01',
      mls: 'NS-2026-8410',
      title: '18 Cedar Bay Point Road',
      neighborhood: 'Cedar Bay Villas',
      city: 'Pictou, NS',
      intent: 'buy',
      type: 'Detached Home',
      featured: true,
      price: 1285000,
      priceLabel: '$1,285,000',
      beds: 4,
      baths: 3.5,
      sqft: 3420,
      lotSize: '0.68 Acres • 160 ft Waterfront',
      yearBuilt: 2021,
      parking: '2-Car Heated Garage + Driveway',
      taxes: '$5,420 / yr',
      heating: 'Ducted Geothermal Heat Pump & Radiant Floors',
      images: [
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85'
      ],
      summary: 'South-facing limestone and cedar home overlooking Pictou Harbour with a deep-water mooring option and bright wrap-around deck.',
      description: 'Built in 2021 with triple-pane marine-grade windows and white oak flooring throughout, 18 Cedar Bay Point Road sits quietly on a sheltered peninsula five minutes from Pictou town centre. The main level pairs an open kitchen with stone counters and pantry storage to a wood-burning hearth room facing the water. Upstairs features a primary suite with private balcony, two guest bedrooms, and a dedicated home office overlooking the cove.',
      highlights: [
        'Direct 160 ft shoreline frontage with stone seawall',
        'White oak floors & custom birch cabinetry',
        'Backup 16kW standby generator included',
        'Fiber internet installed for remote work'
      ],
      locationDetails: '4 minutes to Pictou Marina & groceries, 12 minutes to Caribou Ferry, 75 minutes to Halifax Stanfield Airport.'
    },
    {
      id: 'loris-02',
      mls: 'NS-2026-8424',
      title: '412 Maplewood Ridge Crescent',
      neighborhood: 'Maplewood Ridge',
      city: 'Halifax, NS',
      intent: 'buy',
      type: 'Detached Home',
      featured: true,
      price: 965000,
      priceLabel: '$965,000',
      beds: 4,
      baths: 3,
      sqft: 2890,
      lotSize: '9,400 Sq.Ft Landscaped Lot',
      yearBuilt: 2019,
      parking: 'Double Garage + 4 Driveway Spaces',
      taxes: '$4,780 / yr',
      heating: 'Multi-Zone Air-Source Heat Pump',
      images: [
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85'
      ],
      summary: 'Bright family home on a quiet tree-lined crescent with fenced yard, mudroom, and finished lower-level family room.',
      description: 'Positioned on a calm cul-de-sac inside one of Halifax’s strongest school catchments, this two-storey home offers practical layout flow for daily living. Highlights include a roomy tiled mudroom off the garage, a chef-friendly island kitchen, generous bedrooms, and a fully finished lower level with guest suite and gym space.',
      highlights: [
        'Top-rated elementary & French immersion school zone',
        'Private fenced cedar yard with afternoon sun',
        'Quartz kitchen island seating 4 + walk-in pantry',
        'Pre-listing inspection report available'
      ],
      locationDetails: '6-minute walk to Birch Cove trailhead, 9 minutes to Halifax Shopping Centre, 15 minutes to Downtown Halifax.'
    },
    {
      id: 'loris-03',
      mls: 'NS-2026-8451',
      title: '27 Harbour Walk Townhouse',
      neighborhood: 'Harbourfront & Cove',
      city: 'Pictou, NS',
      intent: 'buy',
      type: 'Townhome',
      featured: true,
      price: 618000,
      priceLabel: '$618,000',
      beds: 3,
      baths: 2.5,
      sqft: 2140,
      lotSize: 'End-Unit Courtyard Lot',
      yearBuilt: 2023,
      parking: 'Attached Garage + Guest Bay',
      taxes: '$3,190 / yr',
      heating: 'High-Efficiency Heat Pump + HRV',
      images: [
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85'
      ],
      summary: 'Low-maintenance end-unit townhome steps from the boardwalk, local cafés, and Saturday farmers market.',
      description: 'Ideal for downsizers or professionals wanting lock-and-leave convenience without sacrificing natural light. This 2023 end-unit features nine-foot ceilings, extra side windows, a main-floor study, and a sheltered cedar deck overlooking Pictou Harbour.',
      highlights: [
        'Low monthly HOA covers snow & exterior care',
        'Walk Score 88 — boardwalk & cafés within 300m',
        'Main-level office & powder room',
        'Energy Star certified envelope'
      ],
      locationDetails: '2 blocks from Pictou Waterfront Boardwalk, Hector Heritage Quay, and local bakeries.'
    },
    {
      id: 'loris-04',
      mls: 'NS-2026-8460',
      title: 'The Sail Loft — Suite 504, Water St',
      neighborhood: 'South End Heritage',
      city: 'Halifax, NS',
      intent: 'rent',
      type: 'Waterfront Condo',
      featured: true,
      price: 3450,
      priceLabel: '$3,450 / mo',
      beds: 2,
      baths: 2,
      sqft: 1380,
      lotSize: 'Private Balcony (140 Sq.Ft)',
      yearBuilt: 2020,
      parking: '1 Underground Heated EV Stall',
      taxes: 'Condo Fees & Heat Included',
      heating: 'Central Hydronic + AC',
      images: [
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85'
      ],
      summary: 'Quiet 5th-floor corner residence for annual lease featuring harbour views, underground EV parking, and concierge.',
      description: 'Available unfurnished or partially furnished on a 12-month or 24-month lease. Floor-to-ceiling glazing brings steady morning light across wide-plank flooring, paired with quiet concrete construction and immediate access to Point Pleasant Park.',
      highlights: [
        'Heat, water, and 1 underground EV stall included',
        'Walkable to Dalhousie, hospitals & waterfront',
        'In-suite Bosch laundry & storage locker',
        'Direct 1-on-1 lease coordination with Loris'
      ],
      locationDetails: 'Steps to Halifax Seaport Market, Pier 21 boardwalk, and South End grocery stores.'
    },
    {
      id: 'loris-05',
      mls: 'NS-2026-8473',
      title: '94 Oakridge Commons Lane',
      neighborhood: 'Oakridge Commons',
      city: 'New Glasgow, NS',
      intent: 'buy',
      type: 'Detached Home',
      featured: false,
      price: 549000,
      priceLabel: '$549,000',
      beds: 3,
      baths: 2,
      sqft: 1960,
      lotSize: '0.42 Acres Mature Treed Lot',
      yearBuilt: 2016,
      parking: 'Detached Workshop Garage',
      taxes: '$2,940 / yr',
      heating: 'Ductless Heat Pumps + Pellet Stove',
      images: [
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85'
      ],
      summary: 'Single-level bungalow living with bright sunroom, fenced garden, and insulated detached studio workshop.',
      description: 'Thoughtfully kept three-bedroom bungalow on a peaceful residential lane. Offers step-free main floor living, a vaulted three-season sunroom facing morning garden beds, and a powered 20x24 detached garage suitable for woodworking or studio use.',
      highlights: [
        'Single-level main floor accessibility',
        'Insulated 20x24 workshop with 200A subpanel',
        'New architectural shingle roof (2024)',
        'Quiet street minutes from Aberdeen Hospital'
      ],
      locationDetails: '5 minutes to Aberdeen Hospital, Samson Trail riverside path, and Trans-Canada Highway access.'
    },
    {
      id: 'loris-06',
      mls: 'NS-2026-8489',
      title: '605 Shoreline Pines Villa',
      neighborhood: 'Pictou Landing Estates',
      city: 'Pictou Landing, NS',
      intent: 'buy',
      type: 'Detached Home',
      featured: true,
      price: 1490000,
      priceLabel: '$1,490,000',
      beds: 4,
      baths: 4,
      sqft: 3780,
      lotSize: '1.35 Acres • Elevated Bluff View',
      yearBuilt: 2022,
      parking: '3-Bay Garage + Boat Pad',
      taxes: '$6,120 / yr',
      heating: 'Geothermal + Solar Net-Metered Array',
      images: [
        'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85'
      ],
      summary: 'Net-zero ready coastal residence featuring glass-walled great room, saltwater lap pool, and private beach stairs.',
      description: 'Positioned above the Northumberland Strait for warm summer waters and sunset views, 605 Shoreline Pines Villa combines low operating costs with quiet coastal privacy. Includes a self-contained guest wing for visiting family.',
      highlights: [
        '14kW roof-integrated solar array (near-zero electric)',
        'Private timber stairs to sandy tidal beach',
        'Separate guest suite with kitchenette',
        'Heated saltwater plunge pool & cedar sauna'
      ],
      locationDetails: '8 minutes to Melmerby Beach Provincial Park, 15 minutes to Pictou town amenities.'
    },
    {
      id: 'loris-07',
      mls: 'NS-2026-8502',
      title: 'Lot 14 Highland Cove Peninsula',
      neighborhood: 'Harbourfront & Cove',
      city: 'Pictou, NS',
      intent: 'buy',
      type: 'Land / Lot',
      featured: false,
      price: 295000,
      priceLabel: '$295,000',
      beds: 0,
      baths: 0,
      sqft: 148104,
      lotSize: '3.40 Acres • Surveyed Waterfront',
      yearBuilt: null,
      parking: 'Paved Municipal Road Frontage',
      taxes: '$1,180 / yr',
      heating: 'Power & High-Speed Fiber at Road',
      images: [
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85'
      ],
      summary: 'Cleared and surveyed 3.4-acre ocean-view parcel with completed perc test and gentle slope for a walkout home.',
      description: 'Ready-to-build coastal lot overlooking Pictou Harbour with completed geotechnical soil testing, driveway culvert permit, and protective covenants preserving neighbourhood sightlines and natural tree buffers.',
      highlights: [
        'Current boundary survey & septic perc test on file',
        'No build-timeline pressure — build when ready',
        'Elevated ridge keeps home well above storm surge',
        'Loris connects buyers with vetted local builders'
      ],
      locationDetails: '6 minutes to Pictou town wharf, 10 minutes to Aberdeen medical campus.'
    },
    {
      id: 'loris-08',
      mls: 'NS-2026-8518',
      title: '88 Spring Garden Terrace — Unit 3B',
      neighborhood: 'South End Heritage',
      city: 'Halifax, NS',
      intent: 'rent',
      type: 'Waterfront Condo',
      featured: false,
      price: 2750,
      priceLabel: '$2,750 / mo',
      beds: 2,
      baths: 1.5,
      sqft: 1120,
      lotSize: 'South-West Corner Balcony',
      yearBuilt: 2018,
      parking: '1 Covered Assigned Spot',
      taxes: 'Utilities & Snow Clearing Included',
      heating: 'Ductless Heat Pump',
      images: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85'
      ],
      summary: 'Move-in ready 2-bedroom suite two minutes from Halifax Public Gardens, hospitals, and independent cafés.',
      description: 'Quiet concrete building preferred by physicians, academics, and relocating professionals. Clean neutral finishes, full appliance package, quiet workspace nook, and responsive owner management overseen directly by Loris.',
      highlights: [
        'Available immediately for 12-month lease',
        'Pet-friendly building (under 30 lbs)',
        'Bike storage & fitness room included',
        'Virtual video tour available for out-of-province renters'
      ],
      locationDetails: '2-minute walk to Public Gardens, IWK, and Victoria General Hospital.'
    },
    {
      id: 'loris-09',
      mls: 'NS-2026-8530',
      title: '14 Beeches Point Garden Townhome',
      neighborhood: 'Cedar Bay Villas',
      city: 'Pictou, NS',
      intent: 'rent',
      type: 'Townhome',
      featured: false,
      price: 2550,
      priceLabel: '$2,550 / mo',
      beds: 3,
      baths: 2,
      sqft: 1680,
      lotSize: 'Private Patio & Lawn Care Included',
      yearBuilt: 2022,
      parking: 'Private Driveway (2 Cars)',
      taxes: 'Lawn & Snow Maintenance Included',
      heating: 'Dual Heat Pumps',
      images: [
        'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85',
        'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85'
      ],
      summary: 'Three-bedroom coastal townhome rental with main-floor bedroom option, sunlit kitchen, and water views.',
      description: 'Perfect for families relocating while building or exploring the North Shore before purchasing. Bright open-plan kitchen, private cedar patio, and quiet waterfront trail across the lane.',
      highlights: [
        'Flexible 6- or 12-month lease terms',
        'Lawn mowing & winter driveway clearing included',
        'Main-floor bedroom & full bath option',
        'Quiet seaside neighbourhood 5 mins from town'
      ],
      locationDetails: 'Across from Pictou Harbour trail, 5 minutes to ferry terminal and downtown shops.'
    }
  ],

  /* Interactive Color-Coded Neighborhood Coverage Map Zones */
  neighborhoods: [
    {
      id: 'harbourfront',
      name: 'Harbourfront & Cove',
      color: '#2F8F46',
      tag: 'Zone 1 • Walkable Coastal Core',
      medianPrice: '$615,000',
      rentalRange: '$2,400 – $3,100 / mo',
      vibe: 'Historic stone streets, boardwalk cafés, marina access, and newer low-maintenance harbourfront townhomes.',
      highlights: ['Walkable waterfront boardwalk', 'Marina & deep-water slips', 'Mixed heritage homes & modern townhomes']
    },
    {
      id: 'cedar-bay',
      name: 'Cedar Bay Villas',
      color: '#D94B38',
      tag: 'Zone 2 • Peninsula Waterfront',
      medianPrice: '$1,120,000',
      rentalRange: '$2,550 – $3,600 / mo',
      vibe: 'Sheltered peninsula homes with generous shoreline lots, quiet lanes, and uninterrupted sunset water views.',
      highlights: ['Large private shoreline lots', 'Low-traffic cul-de-sac streets', '5 minutes to town amenities']
    },
    {
      id: 'pictou-landing',
      name: 'Pictou Landing Estates',
      color: '#2A72B5',
      tag: 'Zone 3 • Elevated Strait Views',
      medianPrice: '$1,290,000',
      rentalRange: '$3,200+ / mo',
      vibe: 'Custom coastal estates and sandy-beach properties overlooking the Northumberland Strait toward PEI.',
      highlights: ['Warmest summer ocean swimming', 'Acreage & bluff-top privacy', 'Minutes to Melmerby Beach']
    },
    {
      id: 'maplewood',
      name: 'Maplewood Ridge',
      color: '#DF7A26',
      tag: 'Zone 4 • Family School Catchments',
      medianPrice: '$895,000',
      rentalRange: '$2,800 – $3,400 / mo',
      vibe: 'Established treed crescents in Halifax West with parks, French immersion schools, and quick commuter access.',
      highlights: ['Top-rated schools & playgrounds', 'Detached homes on wide lots', '12 mins to downtown Halifax']
    },
    {
      id: 'south-end',
      name: 'South End Heritage',
      color: '#7B3F8D',
      tag: 'Zone 5 • Urban Condos & Classics',
      medianPrice: '$780,000',
      rentalRange: '$2,600 – $3,800 / mo',
      vibe: 'Walk-everywhere peninsula neighbourhood close to universities, hospitals, parks, and concrete condo buildings.',
      highlights: ['Walk Score 92+', 'Concrete EV-ready condos', 'Steps to Public Gardens & Seaport']
    },
    {
      id: 'oakridge',
      name: 'Oakridge Commons',
      color: '#C24D87',
      tag: 'Zone 6 • Quiet Bungalows & Space',
      medianPrice: '$525,000',
      rentalRange: '$2,100 – $2,600 / mo',
      vibe: 'Peaceful residential lanes offering accessible single-level homes, detached workshops, and strong long-term value.',
      highlights: ['Single-level bungalows & workshops', 'Trail access & river parks', 'Strong price-per-sq-ft value']
    }
  ],

  /* Individual Agent Services */
  services: [
    {
      id: 'buy',
      eyebrow: '01 / For Buyers',
      title: 'Buyer Representation',
      desc: 'One-on-one walk-throughs, honest repair and resale notes, street-level pricing comps, and steady offer negotiation with zero pressure to rush.',
      bullets: ['Early notice on off-market & coming-soon homes', 'In-person or live video inspection tours', 'Contract, financing & closing timeline tracking'],
      ctaText: 'Browse Homes to Buy',
      actionType: 'filter-buy'
    },
    {
      id: 'rent',
      eyebrow: '02 / For Renters & Relocation',
      title: 'Rental & Relocation Search',
      desc: 'Whether moving for hospital residencies, remote work, or testing a coastal town before buying, I arrange vetted leases and clear tenant terms.',
      bullets: ['Verified landlords & clean lease agreements', 'Real-time FaceTime / WhatsApp walk-throughs', 'Short-term bridge & 12-month lease options'],
      ctaText: 'Browse Rentals',
      actionType: 'filter-rent'
    },
    {
      id: 'sell',
      eyebrow: '03 / For Homeowners',
      title: 'Home Valuation & Listing',
      desc: 'Accurate pricing backed by recent neighbourhood sales, daylight photography, private qualified showings, and direct representation at every step.',
      bullets: ['Complimentary walk-through & price report', 'Staging notes & architectural photography', 'Qualified buyer screening & firm negotiation'],
      ctaText: 'Request Free Valuation',
      actionType: 'open-valuation'
    },
    {
      id: 'waterfront',
      eyebrow: '04 / Coastal & Land',
      title: 'Waterfront & Land Advisory',
      desc: 'Buying shoreline homes or vacant coastal land requires extra diligence. I coordinate surveys, septic perc checks, setback rules, and builder intros.',
      bullets: ['Shoreline elevation & setback review', 'Well, septic & geotechnical records check', 'Trusted local builder & inspector referrals'],
      ctaText: 'Ask Loris via WhatsApp',
      actionType: 'whatsapp-coastal'
    }
  ],

  /* Client Testimonials */
  testimonials: [
    {
      id: 'rev-1',
      name: 'Claire & Martin Thibault',
      dealType: 'Bought Waterfront Home • Cedar Bay',
      quote: 'We were relocating from Montreal and could only fly in once. Loris walked three homes on video with us beforehand—even pointing out a damp crawlspace corner we would have missed—so when we arrived, we bought the right house calmly at $40k below ask.',
      rating: 5,
      date: 'Closed October 2025'
    },
    {
      id: 'rev-2',
      name: 'Dr. Hannah Siddiqui',
      dealType: 'Leased Condo • South End Halifax',
      quote: 'Starting a hospital fellowship with two weeks notice was stressful until Loris stepped in. He toured two concrete buildings the same afternoon, sent unedited videos on WhatsApp, and had our lease signed before our flight landed.',
      rating: 5,
      date: 'Leased August 2025'
    },
    {
      id: 'rev-3',
      name: 'Graham & Nora MacLeod',
      dealType: 'Sold Family Residence • Maplewood Ridge',
      quote: 'Loris told us the two small repairs actually worth doing before listing and saved us from spending money on renovations that wouldn’t return value. We accepted a clean offer in 11 days and never once felt passed off to an assistant.',
      rating: 5,
      date: 'Sold September 2025'
    }
  ]
};
