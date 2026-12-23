/* ==========================================================================
   KAMAL CANADA PROPERTIES — DATA REPOSITORY & STATE STORE (Built by Kamal)
   ========================================================================== */

window.KCP_DATA = (function () {
  const FALLBACK_IMG =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='520' viewBox='0 0 800 520'%3E%3Crect width='800' height='520' fill='%231d1f6e'/%3E%3Cpath d='M180 340L400 180L620 340' stroke='%23f7c600' stroke-width='12' fill='none'/%3E%3Ctext x='400' y='405' text-anchor='middle' fill='%23ffffff' font-family='sans-serif' font-size='26' font-weight='700'%3EKAMAL CANADA PROPERTIES%3C/text%3E%3C/svg%3E";

  const PROPERTIES = [
    {
      id: 1,
      title: "Kamal Maple Enclave — 2 & 3 BHK Residences",
      purpose: "buy",
      category: "Apartment",
      location: "Trimurti Nagar, Nagpur",
      locality: "Trimurti Nagar",
      priceNum: 5850000,
      priceDisplay: "₹58.5 Lakhs",
      pricePerSqft: "₹4,680 / sq.ft.",
      beds: 3,
      baths: 2,
      area: 1250,
      parking: "1 Covered Car Parking",
      facing: "East Facing",
      floor: "5th of 9 Floors",
      furnishing: "Semi-Furnished",
      possession: "Ready to Move",
      rera: "P50500048219",
      featured: true,
      agentId: "kamal-founder",
      description:
        "Thoughtfully planned 2 & 3 BHK residences in the heart of Trimurti Nagar with cross-ventilation, marble-finish lobby, landscaped podium garden, and 5-minute connectivity to Ring Road and Metro Station.",
      amenities: [
        "24x7 CCTV Security",
        "Automated Lift",
        "Covered Stilt Parking",
        "Solar Water Heating",
        "Rooftop Terrace Lounge",
        "Rainwater Harvesting"
      ],
      nearby: [
        "Subhash Nagar Metro — 1.1 km",
        "AIIMS / Orange City Hospital — 2.4 km",
        "VNIT Campus — 1.8 km",
        "D-Mart Trimurti Nagar — 650 m"
      ],
      images: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85"
      ]
    },
    {
      id: 2,
      title: "Emerald Crest Tower — Skywalk 3 BHK",
      purpose: "buy",
      category: "Apartment",
      location: "Besa, Wardha Road, Nagpur",
      locality: "Besa",
      priceNum: 7400000,
      priceDisplay: "₹74.0 Lakhs",
      pricePerSqft: "₹4,933 / sq.ft.",
      beds: 3,
      baths: 3,
      area: 1500,
      parking: "2 Covered Parkings",
      facing: "North-East",
      floor: "8th of 14 Floors",
      furnishing: "Semi-Furnished",
      possession: "Ready to Move",
      rera: "P50500051104",
      featured: true,
      agentId: "kamal-founder",
      description:
        "Corner luxury 3 BHK apartment overlooking Besa green belt with dual balconies, modular kitchen setup, clubhouse fitness zone, and seamless Wardha Road highway access.",
      amenities: [
        "Clubhouse & Gym",
        "Swimming Pool",
        "Children's Play Park",
        "Power Backup",
        "Video Door Phone",
        "EV Charging Bay"
      ],
      nearby: [
        "Airport South Metro — 3.2 km",
        "Podar International School — 900 m",
        "MIHAN IT Park — 6.5 km",
        "VR Mall Medical Square — 7.2 km"
      ],
      images: [
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85"
      ]
    },
    {
      id: 3,
      title: "Saffron Royale Duplex Villa",
      purpose: "buy",
      category: "Villa",
      location: "Wardha Road, Nagpur",
      locality: "Wardha Road",
      priceNum: 14500000,
      priceDisplay: "₹1.45 Cr",
      pricePerSqft: "₹5,800 / sq.ft.",
      beds: 4,
      baths: 4,
      area: 2500,
      parking: "2 Private Porch Bays",
      facing: "North Facing",
      floor: "G + 1 Independent Duplex",
      furnishing: "Fully Furnished",
      possession: "Ready to Move",
      rera: "P50500039812",
      featured: true,
      agentId: "rohan-deshmukh",
      description:
        "Architectural 4 BHK duplex villa in a gated township off Wardha Road featuring a private landscaped lawn, double-height living room, Italian marble flooring, and home office suite.",
      amenities: [
        "Private Garden Lawn",
        "Gated Township Security",
        "Solar Rooftop System",
        "Modular Kitchen",
        "Clubhouse Access",
        "24x7 Water Supply"
      ],
      nearby: [
        "Dr. Babasaheb Ambedkar Airport — 4.5 km",
        "Chinchbhavan Metro — 2.1 km",
        "DPS School — 3.0 km",
        "IIM Nagpur — 5.2 km"
      ],
      images: [
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85"
      ]
    },
    {
      id: 4,
      title: "Civil Lines Heritage Penthouse",
      purpose: "buy",
      category: "Penthouse",
      location: "Civil Lines, Nagpur",
      locality: "Civil Lines",
      priceNum: 21500000,
      priceDisplay: "₹2.15 Cr",
      pricePerSqft: "₹7,166 / sq.ft.",
      beds: 4,
      baths: 5,
      area: 3000,
      parking: "3 Reserved Basement Bays",
      facing: "East Facing",
      floor: "12th Floor Penthouse",
      furnishing: "Fully Furnished",
      possession: "Ready to Move",
      rera: "P50500044102",
      featured: false,
      agentId: "rohan-deshmukh",
      description:
        "Ultra-exclusive sky penthouse in leafy Civil Lines with wraparound private deck, smart home automation, private elevator lobby, and panoramic views of Seminary Hills.",
      amenities: [
        "Private Sky Deck",
        "Smart Home Automation",
        "Concierge Lobby",
        "Infinity Edge Pool",
        "Fitness Studio",
        "Full DG Power Backup"
      ],
      nearby: [
        "Zero Mile Freedom Park — 1.4 km",
        "High Court Nagpur — 1.1 km",
        "Walkers Street — 450 m",
        "Empress Mall — 2.6 km"
      ],
      images: [
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85"
      ]
    },
    {
      id: 5,
      title: "Dharampeth Urban 2 BHK Suite",
      purpose: "rent",
      category: "Apartment",
      location: "Dharampeth, Nagpur",
      locality: "Dharampeth",
      priceNum: 28000,
      priceDisplay: "₹28,000 / mo",
      pricePerSqft: "Deposit ₹60,000",
      beds: 2,
      baths: 2,
      area: 1120,
      parking: "1 Covered Car + 2-Wheeler",
      facing: "North Facing",
      floor: "3rd of 6 Floors",
      furnishing: "Fully Furnished",
      possession: "Immediate",
      rera: "Verified Lease",
      featured: true,
      agentId: "vikram-nair",
      description:
        "Walkable to Shankar Nagar Square & Dharampeth cafes, this turnkey furnished 2 BHK flat comes with split ACs, wardrobes, washing machine, refrigerator, and high-speed fiber readiness.",
      amenities: [
        "Modular Kitchen",
        "Split ACs Installed",
        "Lift & Intercom",
        "24x7 Security Guard",
        "Reserved Stilt Parking",
        "Balcony Sit-Out"
      ],
      nearby: [
        "Shankar Nagar Metro — 400 m",
        "Traffic Park — 350 m",
        "Wockhardt Hospital — 900 m",
        "LAD College Square — 600 m"
      ],
      images: [
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85"
      ]
    },
    {
      id: 6,
      title: "MIHAN Executive 3 BHK Residence",
      purpose: "rent",
      category: "Apartment",
      location: "MIHAN, Nagpur",
      locality: "MIHAN",
      priceNum: 34000,
      priceDisplay: "₹34,000 / mo",
      pricePerSqft: "Deposit ₹70,000",
      beds: 3,
      baths: 3,
      area: 1480,
      parking: "1 Covered Parking",
      facing: "East Facing",
      floor: "7th of 12 Floors",
      furnishing: "Semi-Furnished",
      possession: "Immediate",
      rera: "Verified Lease",
      featured: false,
      agentId: "vikram-nair",
      description:
        "Ideal for IT professionals, doctors, and corporate executives working at TCS, Infosys, AIIMS, or IIM Nagpur. Bright open layout with township clubhouse access.",
      amenities: [
        "Clubhouse & Pool",
        "Jogging Track",
        "100% Power Backup",
        "Gated Community",
        "Piped Gas Line",
        "Visitor Parking"
      ],
      nearby: [
        "AIIMS Nagpur — 1.8 km",
        "Infosys / TCS Campus — 2.2 km",
        "Khapri Metro Station — 1.9 km",
        "IIM Nagpur — 2.5 km"
      ],
      images: [
        "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85"
      ]
    },
    {
      id: 7,
      title: "Manish Nagar Prime NA Residential Plot",
      purpose: "buy",
      category: "Plot",
      location: "Manish Nagar, Nagpur",
      locality: "Manish Nagar",
      priceNum: 6200000,
      priceDisplay: "₹62.0 Lakhs",
      pricePerSqft: "₹3,100 / sq.ft.",
      beds: 0,
      baths: 0,
      area: 2000,
      parking: "40 ft Wide Concrete Road",
      facing: "East-North Corner",
      floor: "NMRDA Sanctioned RL",
      furnishing: "Clear Title NA Plot",
      possession: "Immediate Registry",
      rera: "P50500046290",
      featured: false,
      agentId: "priya-joshi",
      description:
        "NMRDA sanctioned RL corner residential plot with 80% bank loan eligibility from SBI and HDFC. Underground drainage, street lights, and ready boundary wall.",
      amenities: [
        "NMRDA RL Sanctioned",
        "Underground Electrification",
        "Concrete Internal Roads",
        "Water Line Connection",
        "Park Facing Plot",
        "80% Bank Loan Approved"
      ],
      nearby: [
        "Manish Nagar Railway Crossing — 800 m",
        "Jaiprakash Nagar Metro — 1.9 km",
        "Besa Main Road — 1.1 km",
        "Somwar Bazar — 600 m"
      ],
      images: [
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85"
      ]
    },
    {
      id: 8,
      title: "Orange City Business Hub — Grade A Office",
      purpose: "rent",
      category: "Commercial",
      location: "Wardha Road, Ramdaspeth Edge",
      locality: "Wardha Road",
      priceNum: 68000,
      priceDisplay: "₹68,000 / mo",
      pricePerSqft: "₹56 / sq.ft.",
      beds: 0,
      baths: 2,
      area: 1200,
      parking: "2 Dedicated + Valet",
      facing: "Main Road Frontage",
      floor: "4th Floor Commercial",
      furnishing: "Plug & Play Furnished",
      possession: "Immediate",
      rera: "Commercial Lease",
      featured: false,
      agentId: "priya-joshi",
      description:
        "Fully furnished Grade-A office suite with 18 workstations, MD cabin, 8-seater glass conference room, reception lounge, and high-visibility metro corridor frontage.",
      amenities: [
        "18 Workstations + MD Cabin",
        "Conference Room",
        "Central Air Conditioning",
        "100% DG Backup",
        "High-Speed Elevators",
        "Fire NOC Compliant"
      ],
      nearby: [
        "Ajni Square Metro — 300 m",
        "Ramdaspeth Medical Hub — 500 m",
        "Nagpur Railway Station — 3.8 km",
        "Airport — 5.1 km"
      ],
      images: [
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=85"
      ]
    },
    {
      id: 9,
      title: "Hingna Courtyard 2 BHK Family Home",
      purpose: "buy",
      category: "Apartment",
      location: "Hingna Road, Nagpur",
      locality: "Hingna",
      priceNum: 4250000,
      priceDisplay: "₹42.5 Lakhs",
      pricePerSqft: "₹4,047 / sq.ft.",
      beds: 2,
      baths: 2,
      area: 1050,
      parking: "1 Stilt Parking",
      facing: "West Facing",
      floor: "4th of 7 Floors",
      furnishing: "Unfurnished",
      possession: "Ready to Move",
      rera: "P50500050118",
      featured: false,
      agentId: "kamal-founder",
      description:
        "High-value 2 BHK residence near Lokmanya Nagar Metro with low maintenance charges, landscaped courtyard, and immediate PMAY/home-loan eligibility.",
      amenities: [
        "Metro Walkable",
        "Lift with Battery Backup",
        "CCTV Perimeter",
        "Rainwater Harvesting",
        "Community Hall",
        "24x7 Security"
      ],
      nearby: [
        "Lokmanya Nagar Metro — 600 m",
        "YCCE Engineering College — 1.4 km",
        "Lata Mangeshkar Hospital — 1.7 km",
        "Ambazari Lake — 3.8 km"
      ],
      images: [
        "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85"
      ]
    },
    {
      id: 10,
      title: "Trimurti Nagar Furnished Villa on Lease",
      purpose: "rent",
      category: "Villa",
      location: "Trimurti Nagar, Nagpur",
      locality: "Trimurti Nagar",
      priceNum: 52000,
      priceDisplay: "₹52,000 / mo",
      pricePerSqft: "Deposit ₹1.2 Lakhs",
      beds: 4,
      baths: 4,
      area: 2200,
      parking: "2 Car Garage",
      facing: "East Facing",
      floor: "Independent Bungalow",
      furnishing: "Fully Furnished",
      possession: "Immediate",
      rera: "Verified Lease",
      featured: false,
      agentId: "vikram-nair",
      description:
        "Spacious independent bungalow suitable for corporate guest house or large family seeking serene residential streets with full furniture, lawn, and inverter backup.",
      amenities: [
        "Private Front Courtyard",
        "Full Furniture & Appliances",
        "Solar Water Heater",
        "Servant Quarter",
        "2-Car Covered Porch",
        "Pet Friendly"
      ],
      nearby: [
        "NIT Garden — 300 m",
        "Trimurti Nagar Ring Road — 550 m",
        "Central Mall — 3.2 km",
        "Airport — 4.8 km"
      ],
      images: [
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85"
      ]
    }
  ];

  const AGENTS = [
    {
      id: "kamal-founder",
      name: "Kamal",
      role: "Founder & Principal Property Consultant — Kamal Canada Properties",
      rera: "Certified Realty Advisor • Built by Kamal",
      experience: "6+ Years",
      deals: "5,000+ Homes Delivered",
      rating: "4.9 ★ (362 Google Reviews)",
      phone: "+91 914 667 7297",
      email: "kamal@kamalcanadaproperties.ca",
      specialties: ["Residential Apartments", "Township Advisory", "Home Loan Structuring"],
      bio: "Founded Kamal Canada Properties with a clear mission: 'You deserve the best, and we deliver the best.' Built by Kamal and trusted across every residential and investment segment.",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=700&q=85"
    },
    {
      id: "rohan-deshmukh",
      name: "Rohan Deshmukh",
      role: "Senior Luxury Villa & Penthouse Advisor",
      rera: "Kamal Canada Assoc. #KCP-02",
      experience: "8 Years",
      deals: "420+ Luxury Closings",
      rating: "4.9 ★",
      phone: "+91 957 925 9699",
      email: "rohan@kamalcanadaproperties.ca",
      specialties: ["Civil Lines Bungalows", "Wardha Road Villas", "NRI Portfolio"],
      bio: "Specializes in bespoke luxury homes, gated duplex townships, and high-appreciation residential corridors for Kamal Canada Properties.",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=700&q=85"
    },
    {
      id: "priya-joshi",
      name: "Priya Joshi",
      role: "Head of Plots & Commercial Advisory",
      rera: "Kamal Canada Assoc. #KCP-03",
      experience: "7 Years",
      deals: "680+ Plot & Commercial Deals",
      rating: "4.8 ★",
      phone: "+91 914 667 7297",
      email: "priya@kamalcanadaproperties.ca",
      specialties: ["NMRDA RL Plots", "Grade-A Offices", "MIHAN Investment"],
      bio: "Guides investors and business owners through title verification, compliance, and high-yield commercial leasing at Kamal Canada Properties.",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=85"
    },
    {
      id: "vikram-nair",
      name: "Vikram Nair",
      role: "Residential Leasing & Corporate Relocation Lead",
      rera: "Kamal Canada Assoc. #KCP-04",
      experience: "5 Years",
      deals: "1,100+ Verified Leases",
      rating: "4.9 ★",
      phone: "+91 957 925 9699",
      email: "vikram@kamalcanadaproperties.ca",
      specialties: ["Corporate Leasing", "Dharampeth Rentals", "MIHAN Relocation"],
      bio: "Manages verified rental inventory, digital lease agreements, and zero-hassle move-ins for families and corporate executives at Kamal Canada Properties.",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85"
    }
  ];

  const TESTIMONIALS = [
    {
      id: 1,
      name: "Shashi Kulkarni",
      initial: "S",
      avatarBg: "#c2185b",
      date: "2 months ago",
      rating: 5,
      text: "Recently I used their service for the sale of my flat. They were thoroughly professional and successful in helping me out for sale of flat at the best market value.",
      reply: "Thank you Shashi ji for your valuable trust in Kamal Canada Properties!"
    },
    {
      id: 2,
      name: "Kabir Sahu",
      initial: "K",
      avatarBg: "#1d4ed8",
      date: "4 months ago",
      rating: 5,
      text: "It was a very nice and wonderful experience with Kamal Canada Properties. Very supportive staff. They dealt with all paperwork, SBI loan, and registry very professionally.",
      reply: "Thank you Kabir sir for your kind words and recommendation!"
    },
    {
      id: 3,
      name: "Anjali Deshmukh",
      initial: "A",
      avatarBg: "#0f766e",
      date: "5 months ago",
      rating: 5,
      text: "The entire property purchase process was smooth, transparent, and stress-free. Truly grateful to Kamal and the team for finding our dream 3 BHK.",
      reply: "Congratulations on your new home Anjali ji! Always happy to serve."
    },
    {
      id: 4,
      name: "Pranav Gadkari",
      initial: "P",
      avatarBg: "#6d28d9",
      date: "6 months ago",
      rating: 5,
      text: "Looked across multiple portals in vain until we came across Kamal Canada Properties. Genuine plot options with clear titles and immediate bank loan approval.",
      reply: "Thank you Pranav sir! Wishing your family wonderful memories ahead."
    },
    {
      id: 5,
      name: "Meera Tiwari",
      initial: "M",
      avatarBg: "#b45309",
      date: "8 months ago",
      rating: 5,
      text: "Booked a furnished 2 BHK flat within 48 hours of contacting Vikram and Kamal. Transparent deposit terms and great follow-up.",
      reply: "Delighted to help you settle in Dharampeth, Meera ji!"
    }
  ];

  const AWARDS = [
    {
      title: "KAMAL CANADA PROPERTIES",
      subtitle: "Founder Kamal — Trusted Realty Leader (Built by Kamal)",
      img: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=900&q=80",
      wide: false
    },
    {
      title: "BEST PROPERTY CONSULTANT AWARD",
      subtitle: "Honored for Transparent Advisory & 5,000+ Happy Families",
      img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80",
      wide: false
    },
    {
      title: "YOUNG ACHIEVER AWARD — RED FM 93.5",
      subtitle: "Excellence in Luxurious & Spacious Living — Kamal Canada Properties",
      img: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80",
      wide: false
    },
    {
      title: "COMMUNITY & SPORTS CONTRIBUTION HONOR",
      subtitle: "Certificate of Appreciation for supporting Divyang Cricket Players of VDCA Nagpur",
      img: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=80",
      wide: true
    },
    {
      title: "EXCELLENCE IN CHANNEL PARTNER",
      subtitle: "Recognized by Nagpur's Leading Residential & Township Developers",
      img: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1400&q=80",
      wide: true
    }
  ];

  const BANK_LOGOS = [
    {
      name: "SBI",
      svg: `<svg viewBox="0 0 150 44" width="130" height="38" aria-label="SBI"><circle cx="26" cy="22" r="15" fill="#00A1E0"/><circle cx="26" cy="19" r="4.8" fill="#FFFFFF"/><rect x="24" y="23" width="4" height="14" fill="#FFFFFF"/><text x="48" y="30" fill="#231F62" font-family="Space Grotesk, sans-serif" font-weight="800" font-size="25">SBI</text></svg>`
    },
    {
      name: "Bank of Baroda",
      svg: `<svg viewBox="0 0 190 44" width="160" height="38" aria-label="Bank of Baroda"><path d="M12 10h18c6 0 10 3 10 8 0 3-2 5-5 6 4 1 6 4 6 7 0 5-4 8-11 8H12V10z" fill="#F26522"/><path d="M18 16h10c3 0 5 1 5 3s-2 3-5 3H18v-6zm0 11h11c3 0 5 1 5 3.5S32 34 29 34H18v-7z" fill="#FFFFFF"/><text x="48" y="23" fill="#F26522" font-family="Plus Jakarta Sans, sans-serif" font-weight="700" font-size="11">बैंक ऑफ़ बड़ौदा</text><text x="48" y="35" fill="#F26522" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="12">Bank of Baroda</text></svg>`
    },
    {
      name: "HDFC Bank",
      svg: `<svg viewBox="0 0 180 44" width="155" height="38" aria-label="HDFC Bank"><rect x="8" y="8" width="164" height="28" fill="#004C8F"/><rect x="13" y="13" width="18" height="18" fill="#ED232A"/><rect x="18" y="18" width="8" height="8" fill="#FFFFFF"/><text x="39" y="27" fill="#FFFFFF" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="16" letter-spacing="0.6">HDFC BANK</text></svg>`
    },
    {
      name: "ICICI Bank",
      svg: `<svg viewBox="0 0 170 44" width="145" height="38" aria-label="ICICI Bank"><circle cx="24" cy="22" r="12" fill="#B02A30"/><path d="M22 14c4 3 4 10 0 16c-4-4-4-11 0-16z" fill="#F58220"/><text x="42" y="28" fill="#1E293B" font-family="Space Grotesk, sans-serif" font-style="italic" font-weight="800" font-size="17">ICICI Bank</text></svg>`
    }
  ];

  const MARKETING_LOGOS = [
    {
      name: "YouTube",
      svg: `<svg viewBox="0 0 165 44" width="140" height="38" aria-label="YouTube"><rect x="6" y="8" width="40" height="28" rx="8" fill="#FF0000"/><polygon points="22,16 33,22 22,28" fill="#FFFFFF"/><text x="53" y="29" fill="#111827" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="20" letter-spacing="-0.5">YouTube</text></svg>`
    },
    {
      name: "Facebook",
      svg: `<svg viewBox="0 0 165 44" width="142" height="38" aria-label="Facebook"><rect x="10" y="7" width="145" height="30" rx="3" fill="#28589C"/><text x="82" y="28" text-anchor="middle" fill="#FFFFFF" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="19" letter-spacing="-0.4">facebook</text></svg>`
    },
    {
      name: "99acres",
      svg: `<svg viewBox="0 0 165 44" width="142" height="38" aria-label="99acres"><text x="82" y="29" text-anchor="middle" fill="#1E88E5" font-family="Space Grotesk, sans-serif" font-weight="800" font-size="22">99acres</text></svg>`
    },
    {
      name: "MagicBricks",
      svg: `<svg viewBox="0 0 175 44" width="152" height="38" aria-label="MagicBricks"><text x="10" y="28" fill="#374151" font-family="Space Grotesk, sans-serif" font-weight="700" font-size="19">magic</text><text x="64" y="28" fill="#D8232A" font-family="Space Grotesk, sans-serif" font-weight="800" font-size="19">bricks</text></svg>`
    }
  ];

  const STORAGE_KEY = "kamal_canada_properties_theme3_v1";

  const DEFAULT_STATE = {
    user: null,
    savedIds: [1, 3],
    properties: PROPERTIES,
    visits: [
      {
        id: "VIS-1042",
        propertyId: 1,
        propertyTitle: "Kamal Maple Enclave — 2 & 3 BHK Residences",
        date: "2026-12-27",
        slot: "11:30 AM",
        name: "Aarav Deshmukh",
        phone: "+91 98230 11223",
        status: "Confirmed"
      }
    ],
    inquiries: [
      {
        id: "INQ-309",
        type: "Buy Enquiry",
        name: "Aarav Deshmukh",
        phone: "+91 98230 11223",
        location: "Trimurti Nagar",
        notes: "Interested in East-facing 3 BHK floor plan & SBI loan options.",
        createdAt: "23 Dec 2026",
        status: "Assigned to Kamal"
      }
    ]
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      return {
        user: parsed.user || null,
        savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : [1, 3],
        properties:
          Array.isArray(parsed.properties) && parsed.properties.length >= PROPERTIES.length
            ? parsed.properties
            : PROPERTIES,
        visits: Array.isArray(parsed.visits) ? parsed.visits : DEFAULT_STATE.visits,
        inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : DEFAULT_STATE.inquiries
      };
    } catch (e) {
      return structuredClone(DEFAULT_STATE);
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* Ignore storage quota issues in private browsing */
    }
  }

  return {
    FALLBACK_IMG,
    PROPERTIES,
    AGENTS,
    TESTIMONIALS,
    AWARDS,
    BANK_LOGOS,
    MARKETING_LOGOS,
    loadState,
    saveState
  };
})();
