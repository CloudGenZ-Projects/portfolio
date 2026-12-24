/* ==========================================================================
   ATELIER LUMIÈRE — CONTENT & DATA REPOSITORY
   All 11 Portfolio Categories, Services, 6 Packages, Testimonials, Journal & Policies
   ========================================================================== */

window.ATELIER_DATA = {
  categories: [
    { id: 'all', label: 'All Categories' },
    { id: 'wedding', label: 'Wedding Photography' },
    { id: 'pre-wedding', label: 'Pre-Wedding Photography' },
    { id: 'portrait', label: 'Portrait Photography' },
    { id: 'fashion', label: 'Fashion Photography' },
    { id: 'product', label: 'Product Photography' },
    { id: 'commercial', label: 'Commercial Photography' },
    { id: 'event', label: 'Event Photography' },
    { id: 'maternity', label: 'Maternity Photography' },
    { id: 'newborn', label: 'Baby & Newborn Photography' },
    { id: 'travel', label: 'Travel & Landscape' },
    { id: 'candid', label: 'Candid Photography' }
  ],

  projects: [
    {
      id: 'p-wedding',
      category: 'wedding',
      categoryLabel: 'Wedding Photography',
      title: 'Tyler & Marie — Garden Conservatory Vows',
      client: 'Tyler & Marie Bennett',
      location: 'Kew Gardens, London, UK',
      date: '14 September 2026',
      desc: 'Full-day documentary and editorial wedding coverage bathed in late-summer glasshouse light, capturing quiet vows and candlelit toasts.',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 'p-prewedding',
      category: 'pre-wedding',
      categoryLabel: 'Pre-Wedding Photography',
      title: 'Claire & Liam — Golden Meadow Session',
      client: 'Claire & Liam Fraser',
      location: 'Bibury, Cotswolds, UK',
      date: '22 August 2026',
      desc: 'Relaxed pre-wedding editorial walk at dusk across limestone cottages and wildflower trails.',
      image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 'p-portrait',
      category: 'portrait',
      categoryLabel: 'Portrait Photography',
      title: 'Seraphina — Natural Light Studio Study',
      client: 'Seraphina Laurent',
      location: 'Mayfair Studio, London',
      date: '05 October 2026',
      desc: 'Medium-format fine art portraiture emphasizing natural skin tones, soft window shadow, and timeless composition.',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 'p-fashion',
      category: 'fashion',
      categoryLabel: 'Fashion Photography',
      title: 'Autumn Reverie — Atelier Lookbook',
      client: 'Maison Valmont',
      location: 'Le Marais, Paris, France',
      date: '18 October 2026',
      desc: 'Editorial seasonal fashion campaign crafted on 35mm film and medium format digital for print and runway press.',
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 'p-product',
      category: 'product',
      categoryLabel: 'Product Photography',
      title: 'Atelier Solis — Heritage Timepieces',
      client: 'Solis Horology',
      location: 'Shoreditch Tabletop Studio',
      date: '02 November 2026',
      desc: 'Precision macro lighting designed to showcase brushed titanium bezels, sapphire glass, and textured calfskin straps.',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 'p-commercial',
      category: 'commercial',
      categoryLabel: 'Commercial Photography',
      title: 'Concrete & Light — Boutique Hotel Launch',
      client: 'Forma Hospitality Group',
      location: 'Kyoto & Zurich',
      date: '11 September 2026',
      desc: 'Architectural and lifestyle commercial imagery produced for global hospitality campaigns and magazine features.',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 'p-event',
      category: 'event',
      categoryLabel: 'Event Photography',
      title: 'Annual Design Gala & Awards Evening',
      client: 'Northwood Arts Foundation',
      location: 'Somerset House, London',
      date: '29 October 2026',
      desc: 'Discreet low-light coverage of keynote speeches, gallery previews, and black-tie dining.',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 'p-maternity',
      category: 'maternity',
      categoryLabel: 'Maternity Photography',
      title: 'Elena — Quiet Morning Waiting',
      client: 'Elena & Marcus Vance',
      location: 'Kensington Conservatory',
      date: '09 August 2026',
      desc: 'Gentle, intimate maternity portraits celebrating motherhood in warm morning light.',
      image: 'https://images.unsplash.com/photo-1529634806980-85c3dd6d34ac?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 'p-newborn',
      category: 'newborn',
      categoryLabel: 'Baby & Newborn Photography',
      title: 'First Days — Home Nursery Story',
      client: 'The Sharma Family',
      location: 'Richmond, Surrey',
      date: '19 November 2026',
      desc: 'Unhurried lifestyle newborn session photographed at home with natural linen textures and warm ambient light.',
      image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 'p-travel',
      category: 'travel',
      categoryLabel: 'Travel & Landscape Photography',
      title: 'Highlands Mist — Isle of Skye Essay',
      client: 'Editorial Travel Archive',
      location: 'Isle of Skye, Scotland',
      date: '04 July 2026',
      desc: 'Atmospheric coastal cliffs and golden-hour mountain valleys captured on medium-format digital.',
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=85'
    },
    {
      id: 'p-candid',
      category: 'candid',
      categoryLabel: 'Candid Photography',
      title: 'Sangeet & Courtyard Laughter',
      client: 'Aarav & Meera Kulkarni',
      location: 'Casa Loma, Toronto',
      date: '25 September 2026',
      desc: 'Unscripted embraces, dance-floor movement, and spontaneous joy captured without posing.',
      image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=85'
    }
  ],

  services: [
    {
      name: 'Wedding Ceremonies & Full-Day Coverage',
      price: 'From $2,800',
      desc: 'Complete unscripted storytelling from morning preparations through the final dance, blending documentary candids with timeless editorial portraits.',
      included: '2 Lead Photographers, Timeline Consultation, Pre-Venue Scouting',
      duration: '8 to 12 Hours',
      editedCount: '600–900 Colour-Graded Photos',
      deliverables: '4K Private Online Gallery + 12×12 Handcrafted Linen Album',
      additional: '4K Cinema Highlight Film, 35mm Kodak Portra Film Rolls, Drone Aerials'
    },
    {
      name: 'Pre-Wedding & Engagement Photoshoots',
      price: 'From $750',
      desc: 'Movement-led couple sessions at scenic estates, coastal cliffs, or city streets designed to help you feel effortless in front of the lens.',
      included: 'Location & Wardrobe Guide, 2 Outfit Changes, Creative Direction',
      duration: '2.5 to 4 Hours',
      editedCount: '100–160 Edited High-Res Photos',
      deliverables: 'Online Download Gallery + 15 Fine-Art Cotton Prints',
      additional: '90-Second Save-the-Date Teaser Reel, Hair & Makeup Artist'
    },
    {
      name: 'Portrait, Maternity & Newborn Sessions',
      price: 'From $490',
      desc: 'Warm, relaxed studio or at-home lifestyle portraiture for individuals, expectant mothers, and newborn families.',
      included: 'Private Studio or Home Visit, Styling Consultation, Guided Posing',
      duration: '1.5 to 3 Hours',
      editedCount: '50–90 Retouched Photographs',
      deliverables: 'Online Gallery + Custom Framed Archival Print Option',
      additional: 'Heirloom Keepsake Box, Extra Retouched Portraits'
    },
    {
      name: 'Fashion, Product & Commercial Campaigns',
      price: 'Custom Quotation (From $1,200)',
      desc: 'Studio and location campaigns for fashion labels, jewellery houses, skincare brands, and architectural spaces.',
      included: 'Creative Moodboard, Tethered Studio Review, Commercial Colour Grading',
      duration: 'Half-Day (4h) or Full-Day (8h)',
      editedCount: '30–80 Master Retouched Assets',
      deliverables: 'Print-Ready TIFFs + Web-Optimised Crops + Commercial License',
      additional: 'Set Stylist, High-Speed Macro Motion Clips, Same-Day Press Selects'
    },
    {
      name: 'Event & Candid Documentary Coverage',
      price: 'From $850',
      desc: 'Discreet, fast-turnaround coverage for corporate galas, anniversaries, private dinners, and cultural celebrations.',
      included: '1–2 Event Photographers, On-Site Press Highlights, Ambient Lighting',
      duration: '3 to 6 Hours',
      editedCount: '200–450 Edited Photographs',
      deliverables: '48-Hour Express Digital Gallery + Social-Ready Selects',
      additional: 'Live Photo Wall Feed, Instant Press Release Package'
    }
  ],

  packages: [
    {
      name: 'Basic Photography Package',
      price: '$490',
      featured: false,
      inclusions: [
        '90-minute portrait, couple, or solo session',
        '1 Lead Photographer + 1 location',
        '50 colour-graded high-resolution images',
        'Private online gallery (valid 1 year)'
      ],
      exclusions: 'Printed albums, extra studio rental, travel beyond 30km.',
      extras: 'Additional hours: $180/hr • Extra retouched image: $15/frame.',
      terms: '30% deposit to reserve date; balance due on shoot day.'
    },
    {
      name: 'Standard Photography Package',
      price: '$1,150',
      featured: false,
      inclusions: [
        '4 hours coverage (events, maternity, or brand)',
        'Lead Photographer + Assistant',
        '220 colour-graded high-resolution images',
        '48-hour sneak peek of 20 highlights'
      ],
      exclusions: '4K cinema video, physical albums, permit fees.',
      extras: 'Second photographer: $350 • Linen album add-on: $420.',
      terms: '30% booking retainer; balance due 7 days prior to event.'
    },
    {
      name: 'Premium Photography Package',
      price: '$2,100',
      featured: true,
      inclusions: [
        'Full 8-hour editorial or commercial coverage',
        '2 Senior Photographers + Creative Direction',
        '450+ master edited photographs',
        '10×10 Handcrafted Fine-Art Album + Print Box'
      ],
      exclusions: 'Destination flights/accommodation if outside metro area.',
      extras: 'Same-day 30-photo press delivery: $250 • Highlight reel: $650.',
      terms: '40% retainer on contract; 60% due 14 days before shoot.'
    },
    {
      name: 'Wedding Photography Package',
      price: '$3,400',
      featured: true,
      inclusions: [
        'Up to 10 hours wedding day documentation',
        '2 Lead Photographers + Pre-wedding timeline call',
        '750+ edited digital negatives + 35mm film roll',
        '12×12 Italian Linen Heirloom Album + 4K Trailer'
      ],
      exclusions: 'Multi-day rehearsal/welcome dinner (available as add-on).',
      extras: 'Rehearsal dinner (3h): $750 • Full feature film: $1,100.',
      terms: '35% retainer upon signing; final balance 14 days pre-wedding.'
    },
    {
      name: 'Pre-Wedding Package',
      price: '$850',
      featured: false,
      inclusions: [
        '3-hour golden-hour outdoor or estate session',
        'Location scouting & styling moodboard',
        '120+ edited images + 15 museum cotton prints',
        '90-second vertical & widescreen save-the-date reel'
      ],
      exclusions: 'Venue entry/permit fees and hair & makeup.',
      extras: 'Extra location change: $150 • Hardcover guestbook: $240.',
      terms: '50% retainer to lock date; 50% on delivery of sneak peeks.'
    },
    {
      name: 'Custom Photography Package',
      price: 'Tailored Quote',
      featured: false,
      inclusions: [
        'Multi-day destination weddings or brand campaigns',
        'Flexible team size (2–4 photographers + cinema)',
        'Bespoke deliverables, licensing & album suites',
        'Dedicated producer for travel & scheduling'
      ],
      exclusions: 'Scoped per brief (travel, permits, studio hire itemized).',
      extras: 'Priority 7-day full turnaround & dedicated art director.',
      terms: 'Custom milestone schedule agreed in writing before booking.'
    }
  ],

  testimonials: [
    {
      quote: '“Every frame from our Kew Gardens wedding feels effortless and deeply emotional. We barely noticed the cameras yet every tear and laugh was captured.”',
      name: 'Tyler & Marie Bennett',
      service: 'Wedding Photography Package',
      project: 'Garden Conservatory Vows, London',
      avatar: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=240&q=80'
    },
    {
      quote: '“Our Cotswolds pre-wedding shoot felt like a relaxed Sunday walk. Within 72 hours we received 25 magazine-worthy previews.”',
      name: 'Claire & Liam Fraser',
      service: 'Pre-Wedding Package',
      project: 'Golden Meadow Session, Cotswolds',
      avatar: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=240&q=80'
    },
    {
      quote: '“Atelier Lumière elevated our timepiece launch with crisp macro lighting and warm editorial restraint that doubled our campaign engagement.”',
      name: 'Camille Laurent',
      service: 'Product & Commercial Photography',
      project: 'Atelier Solis Campaign, Shoreditch',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=240&q=80'
    }
  ],

  journal: [
    {
      topic: 'Wedding Photography Tips',
      title: 'How to Build a Stress-Free Wedding Timeline Around Golden Hour',
      image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
      excerpt: 'Why scheduling 25 minutes before sunset transforms your couple portraits without taking you away from your guests.',
      body: 'Great wedding photographs depend on calm pacing and soft directional light. We recommend buffering 20 minutes into morning prep, holding couple portraits 30 minutes prior to sunset, and keeping family group lists concise (8–10 combinations) so you spend maximum time celebrating.'
    },
    {
      topic: 'Pre-Wedding Photoshoot Ideas',
      title: 'Wardrobe & Location Pairing for Timeless Engagement Stories',
      image: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
      excerpt: 'Choosing neutral linen, textured wool, and architectural stone backdrops that age gracefully over decades.',
      body: 'Avoid busy logos or neon tones that date quickly. Pair warm oatmeal, ivory, sage, or charcoal silhouettes with historic stone courtyards, botanical glasshouses, or coastal trails at dawn.'
    },
    {
      topic: 'Photography Trends',
      title: 'Why 35mm Analog Film Is Returning to Editorial Weddings',
      image: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
      excerpt: 'The tactile grain, natural highlight roll-off, and intentional pacing of Kodak Portra alongside medium-format digital.',
      body: 'Hybrid digital + 35mm film coverage gives couples the reliability of modern low-light sensors alongside the nostalgic colour depth and organic grain of celluloid.'
    },
    {
      topic: 'Behind-the-Scenes Stories',
      title: 'Inside a Rainy Highlands Elopement on the Isle of Skye',
      image: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
      excerpt: 'Embracing coastal mist, wind-swept veils, and dramatic cloud breaks when weather writes its own script.',
      body: 'Some of our most iconic photographs happen when plans shift. Clear umbrellas, waterproof lens seals, and warm wool wraps turned a sudden Highland squall into cinematic poetry.'
    },
    {
      topic: 'Photography Location Guides',
      title: 'Top 6 Natural-Light Venues in London & Toronto',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      excerpt: 'From Kew Gardens glasshouses to Casa Loma limestone terraces — where light falls best at every hour.',
      body: 'Glass conservatories, north-facing stone cloisters, and riverside terraces provide flattering wrap-around light even at midday.'
    },
    {
      topic: 'Camera & Photography Tips',
      title: 'Choosing Between 35mm & 50mm Prime Lenses for Candid Storytelling',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
      excerpt: 'How focal length shapes intimacy, environmental context, and natural distortion-free portraiture.',
      body: 'A 35mm f/1.4 immerses the viewer inside the scene with rich environmental context, while a 50mm Noctilux isolates quiet emotion with creamy background separation.'
    },
    {
      topic: 'Client Stories & Featured Projects',
      title: 'Three Days in Toronto: Aarav & Meera’s Royal Manor Celebration',
      image: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
      excerpt: 'Documenting vibrant ceremonial traditions, family elders, and candlelit reception speeches.',
      body: 'Working as a dual-photographer team allowed us to simultaneously capture intimate family blessings and sweeping architectural wide shots throughout the three-day celebration.'
    }
  ],

  faqs: [
    {
      q: 'How far in advance should we book our wedding or session?',
      a: 'We recommend booking weddings 6–14 months in advance, and portrait, maternity, newborn, or commercial sessions 3–6 weeks ahead.'
    },
    {
      q: 'How many edited photographs do we receive and when?',
      a: 'Sneak peeks (20–35 images) arrive within 72 hours. Full portrait/commercial galleries are delivered in 10–14 days, and full wedding galleries within 4–6 weeks.'
    },
    {
      q: 'Do you travel for destination weddings and commercial shoots?',
      a: 'Yes. Our teams operate from London and Toronto and travel worldwide across Europe, North America, and Asia.'
    },
    {
      q: 'Do you provide raw (unprocessed) files?',
      a: 'We deliver fully colour-graded, print-ready high-resolution JPEGs/TIFFs representing our finished artistic standard; unedited RAW files are archived safely for 5 years.'
    }
  ]
};
