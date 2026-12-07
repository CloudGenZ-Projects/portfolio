/**
 * Complete Clinical Content Data for Physical Therapy & Rehabilitation Themes (Themes 2-5)
 * Contains 100% of the end-to-end website copy, image URLs (with graceful fallbacks),
 * all 10 service detail pages, 18 home + 12 detailed conditions, 15 FAQs, 15 blog topics,
 * team profiles, approach stages, premium sections, booking form options, and legal policies.
 */

window.PT_FALLBACK_IMG = "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=85";

window.ptImgError = function(img) {
  if (!img.dataset.fallbackApplied) {
    img.dataset.fallbackApplied = "true";
    img.src = window.PT_FALLBACK_IMG;
  }
};

window.PT_CONTENT = {
  clinic: {
    name: "VitalMotion Physical Therapy & Rehabilitation",
    shortName: "VitalMotion",
    tagline: "Better Movement. Better Living.",
    shortDescription:
      "Providing personalized physical therapy and rehabilitation services to help individuals improve mobility, restore physical function, and achieve their movement goals.",
    address: "420 Wellness Boulevard, Suite 300, Healthcare District",
    phone: "+1 (555) 234-8910",
    email: "care@vitalmotionpt.com",
    whatsapp: "+1 (555) 234-8911",
    hours: "Mon - Fri: 7:30 AM - 7:30 PM | Sat: 8:30 AM - 3:00 PM | Sun: Closed",
    medicalDisclaimer:
      "The information provided on this website is intended for general educational purposes only and does not replace professional medical assessment, diagnosis, or treatment. Individual treatment outcomes may vary. Please consult a qualified healthcare professional regarding your specific health concerns."
  },

  hero: {
    images: [
      {
        url: "https://images.openai.com/static-rsc-4/qzVSH1LW8LOcgkOo-hmykNYwpa2GMIOLOyB4PM-mM0mq0iLx5qh6mC-Kr-hEkzqmL_t8spC3Xb6Ik1Oyy0X5-n2fm0OgchLxjk4Gqb3T5izXuWX49SDeViQgitZFgAueAu76pOduH39qrpWyg_QPn_kLSp-XxZmFw6sfluCmQtk?purpose=inline",
        alt: "Rehabilitation Equipment & Clinical Therapy Studio",
        caption: "Modern Clinical Rehabilitation Equipment"
      },
      {
        url: "https://images.openai.com/static-rsc-4/x13DX7iYoGs3aBa2tTSa5OvUsq-9mvJQJiVOn3_Hhfooy_espVvMF4m81ZOzdqmWVIXpze_Iimut6veXbjus7ApMUrkc6tx8WYsJpLynx85wx-Sa_AO1FKshXu49I4Z6xBLh8Hq6ZUFdAt9hozQlWoKhXOawSb3-OwUYvhUtfWfMkrtgsfxD4g8QEHUJizOM?purpose=inline",
        alt: "Modern rehabilitation physiotherapy specialist working with client",
        caption: "One-on-One Guided Physiotherapy Sessions"
      },
      {
        url: "https://images.openai.com/static-rsc-4/ooePp07o2sFtf-l9XjeyQv59Dki5yyLC-Jj1zfvr1rH-n4yQyKjoY61SMB90sZ808x-UoIxEGyL-7QgKv8kVpHjAflFgokC7lUMHojOBZkkzpkW_zAelJV9YieiZdARiJ0NfNscAUjkpb6vKCO55zfo9LUgzFdRL6aiElG6Ds8g?purpose=inline",
        alt: "Physical therapy movement and recovery session",
        caption: "Evidence-Informed Functional Recovery"
      }
    ],
    headline: "Move Better. Feel Stronger. Live Without Limits.",
    subheadline:
      "Personalized physical therapy and rehabilitation designed to restore movement, reduce pain, improve strength, and help you return to the activities you love.",
    supportingContent:
      "Whether you're recovering from an injury, managing chronic pain, preparing for surgery, or working toward better physical performance, our experienced physical therapy team is here to support every step of your recovery journey.",
    primaryCta: "Book an Appointment",
    secondaryCta: "Explore Our Treatments",
    trustIndicators: [
      "Personalized Treatment Plans",
      "Patient-Centered Care",
      "Evidence-Informed Rehabilitation",
      "One-on-One Therapy Sessions"
    ]
  },

  introduction: {
    heading: "Your Journey to Better Movement Starts Here.",
    paragraphs: [
      "Pain, injuries, stiffness, and limited mobility can affect every aspect of your daily life. Simple activities like walking, climbing stairs, exercising, working, or even getting out of bed can become challenging.",
      "At our physical therapy clinic, we focus on identifying the underlying factors contributing to your movement difficulties and developing personalized rehabilitation programs that address your individual needs.",
      "Our approach combines clinical assessment, therapeutic exercises, manual therapy, movement education, and modern rehabilitation techniques to help you regain confidence in your body."
    ],
    cta: "Discover Our Approach"
  },

  homeServicesSection: {
    heading: "Comprehensive Physical Therapy Services",
    description:
      "From injury recovery to long-term mobility improvement, we provide comprehensive rehabilitation services tailored to your condition, goals, and lifestyle.",
    cta: "View All Services",
    featuredSlugs: [
      "orthopedic-therapy",
      "sports-rehabilitation",
      "post-surgical-rehabilitation",
      "neurological-rehabilitation",
      "geriatric-therapy",
      "posture-ergonomic-rehabilitation"
    ]
  },

  services: [
    {
      id: "3.1",
      slug: "orthopedic-therapy",
      title: "Orthopedic Physical Therapy",
      shortTitle: "Orthopedic Therapy",
      homeSummary: "Treatment for back pain, neck pain, joint problems, muscle injuries, and musculoskeletal conditions.",
      homeTags: ["Pain management", "Mobility", "Strength restoration"],
      homeImage: "https://images.openai.com/static-rsc-4/d3YroK25ZookDAygHOS8uyl_YxRW1ViNbrfZFNYPVcRphJjVzQdWBAUkMh5IxmyxeZY1ugJLbgjfwgytV8-KDP2TAv0T9TPzrcmdj_IBMXUagvHznr2BsWgFhOi6V8GDUkH23UeFe0145KYORhtPIE5jmhzJ9Kv0-RIxQLUlsqk?purpose=inline",
      detailImage: "https://images.openai.com/static-rsc-4/M7_Oj_6QcQFI_oAjsQcginS2lN5ajpMB1Lu7TVDu2wfv1yOrIBqVn35WMpxg6gb4d_8qRopHBsJ2knUpl8n5gOAPAvft5kjZKBrS607hdmafcBFX4W_GNdrziBDbdFW1Wkwiln5D8JbFHGYQz5TWUqTcaquvEYwDzJP51J-r9p8?purpose=inline",
      headline: "Restore Strength. Improve Mobility. Move With Confidence.",
      description: [
        "Orthopedic physical therapy focuses on evaluating and treating conditions affecting the musculoskeletal system, including bones, muscles, joints, tendons, and ligaments.",
        "Whether you're experiencing back pain, joint stiffness, muscle weakness, or recovering from an injury, our orthopedic rehabilitation programs aim to improve movement quality and restore functional abilities."
      ],
      list1Title: "Conditions Addressed",
      list1Items: [
        "Back and neck pain",
        "Shoulder injuries",
        "Knee pain",
        "Hip pain",
        "Osteoarthritis",
        "Muscle strains",
        "Ligament injuries",
        "Joint stiffness",
        "Tendon disorders"
      ],
      list2Title: "Treatment Techniques",
      list2Items: [
        "Therapeutic exercises",
        "Joint mobilization",
        "Soft tissue techniques",
        "Mobility training",
        "Strengthening exercises",
        "Posture education",
        "Functional movement training"
      ],
      list3Title: "Expected Rehabilitation Goals",
      list3Items: [
        "Improved joint mobility",
        "Better muscle strength",
        "Improved movement control",
        "Increased functional capacity",
        "Better tolerance for daily activities"
      ]
    },
    {
      id: "3.2",
      slug: "sports-rehabilitation",
      title: "Sports Physical Therapy",
      shortTitle: "Sports Rehabilitation",
      homeSummary: "Structured recovery programs for athletes experiencing sports-related injuries and performance limitations.",
      homeTags: ["Injury recovery", "Strength", "Return to sport"],
      homeImage: "https://images.openai.com/static-rsc-4/L04yPDE87cwkmKVidKRvmi-hlipdlvGxbheDtQGRhSOxSXbU7IqOTbV00cDdy6CvpaYtRvof8CFBUW2AthJT12h6LL2WnxjJt0uLYjbVP0xaICawkgEGL4ham9mUSfpmdaHYdAa46tGv_DeDhj9l1quo7JuE3dHQ3js91dGOov0?purpose=inline",
      detailImage: "https://images.openai.com/static-rsc-4/Mukwrx111j0gFkaBSFoN2W1S9GVV-3kESrT6JM2Xr3XWp9BfnMbDDwraWUz2avS5h-mU-F0em2E2LzWPXvJSzxQr8jXB0_mdGHRlvy-Wb00x3mvXr9HGf2tZjWGDp66w3J7dCNFCsjo_jq4YCZV67JEe6wzgN9YwQWPO6En22A0?purpose=inline",
      headline: "Recover Stronger. Return to Your Sport.",
      description: [
        "Sports physical therapy is designed for athletes and physically active individuals recovering from injuries or experiencing movement limitations.",
        "Our rehabilitation programs focus on restoring strength, coordination, flexibility, stability, and sport-specific functional abilities."
      ],
      list1Title: "Conditions Treated",
      list1Items: [
        "ACL injuries",
        "Hamstring strains",
        "Ankle sprains",
        "Shoulder injuries",
        "Tennis elbow",
        "Runner's knee",
        "Achilles tendon injuries",
        "Muscle tears",
        "Overuse injuries"
      ],
      list2Title: "Rehabilitation Programs",
      list2Items: [
        "Injury assessment",
        "Strength and conditioning",
        "Balance and proprioception training",
        "Agility exercises",
        "Sport-specific movement training",
        "Return-to-sport assessment"
      ],
      list3Title: "Key Objectives",
      list3Items: [
        "Restore functional movement",
        "Improve muscular strength",
        "Develop joint stability",
        "Improve coordination",
        "Support safe return to physical activity"
      ]
    },
    {
      id: "3.3",
      slug: "neurological-rehabilitation",
      title: "Neurological Rehabilitation",
      shortTitle: "Neurological Rehabilitation",
      homeSummary: "Specialized movement and functional training for individuals living with neurological conditions.",
      homeTags: ["Balance", "Coordination", "Gait training"],
      homeImage: "https://images.openai.com/static-rsc-4/7vOm1CP6N2emMy7fp_iT73Kq1dnEbdYEUFWfhhTkNOI2z7chO8CTjhud6tZ266nBYJwonkssSPFVd62cmXiZSCBB9pX1bvhmMy2F64s5uCxA6y_uq0_UcNZDecWdJ4J3jgEuBxSHCWz5SAjpqfis4xaVUlbrC-4HhE-ur7GAhYc?purpose=inline",
      detailImage: "https://images.openai.com/static-rsc-4/k4PSmMoZq4dl4_6r2kSfr4u8L1ZyRlBk-xgimPhwyUQWkWySuv2ifyBrLpHQAyUm9o1Fg5ZNic1ZA8gHZDhsFMBrfl_nChgwm-25TplDmEHBJQKCo-qwn2tbTWOOCUcUCvlUQqMUe3qZ90rHpjIa_ksaWtFDj6nUhsrcXAT3Dk0?purpose=inline",
      headline: "Supporting Movement, Coordination & Independence.",
      description: [
        "Neurological physical therapy supports individuals experiencing movement, balance, coordination, and functional difficulties associated with neurological conditions.",
        "These conditions may affect the brain, spinal cord, or peripheral nervous system.",
        "Our rehabilitation approach focuses on improving functional movement, strengthening affected muscle groups, developing balance, and helping individuals perform daily activities more independently."
      ],
      list1Title: "Conditions Addressed",
      list1Items: [
        "Stroke",
        "Parkinson's disease",
        "Multiple sclerosis",
        "Spinal cord injuries",
        "Peripheral neuropathy",
        "Traumatic brain injuries",
        "Neurological weakness",
        "Movement and coordination disorders"
      ],
      list2Title: "Treatment Approaches",
      list2Items: [
        "Gait training",
        "Balance rehabilitation",
        "Functional movement exercises",
        "Coordination training",
        "Strengthening exercises",
        "Task-specific rehabilitation",
        "Transfer training"
      ],
      list3Title: "Goals",
      list3Items: [
        "Improve walking ability",
        "Improve balance and coordination",
        "Increase functional independence",
        "Improve movement control",
        "Support everyday activities"
      ]
    },
    {
      id: "3.4",
      slug: "post-surgical-rehabilitation",
      title: "Post-Surgical Rehabilitation",
      shortTitle: "Post-Surgical Rehab",
      homeSummary: "Progressive rehabilitation following orthopedic surgeries to restore strength, flexibility, and functional mobility.",
      homeTags: ["Joint replacement", "ACL recovery", "Mobility training"],
      homeImage: "https://images.openai.com/static-rsc-4/lLTu7kXieV8CotXx62P7pWxTMuau3VvTqHl8XPvS-EB2tsbB0pZoEGaFT_9UuXLIF147_yIOVEwfcAenU9CfQ8omVzRAa4dB320xa3ECg6lKkIQ5P6hTUCqBvLjNqRVoaPhf3eheauTaUul-jlgYwMzVzqTESWg4q0errKpYvf0?purpose=inline",
      detailImage: "https://images.openai.com/static-rsc-4/UElBr3S1y-L1iwg1d4IIugMF7DJrh5CHcRI0tiVzcuiuJCbayS1vjMp_goemuqrIy5ZmUOu1PAin88B_M2caIG_Iy2LI6-iQR3Ibj3Ly3Dm0AlNB3lQvPy6BzQ7nI_i7QOeOO6CPc5mxD6W5zAXoPwOQ4xah7U0o5K1EDTAaoA8?purpose=inline",
      headline: "Structured Rehabilitation After Surgery.",
      description: [
        "Surgery is often only one part of the recovery process. Appropriate physical rehabilitation plays an important role in restoring movement, strength, and functional abilities after orthopedic procedures.",
        "Our post-surgical rehabilitation programs are designed according to the procedure performed, surgeon's instructions, tissue healing stage, and individual recovery progress."
      ],
      list1Title: "Common Procedures",
      list1Items: [
        "Total knee replacement",
        "Total hip replacement",
        "ACL reconstruction",
        "Rotator cuff repair",
        "Meniscus surgery",
        "Spinal surgery",
        "Fracture fixation"
      ],
      list2Title: "Rehabilitation Includes",
      list2Items: [
        "Range-of-motion exercises",
        "Muscle activation",
        "Progressive strengthening",
        "Walking and gait training",
        "Functional mobility exercises",
        "Balance training",
        "Home exercise programs"
      ],
      list3Title: "Our Focus",
      list3Items: [
        "Supporting safe, progressive recovery while respecting surgical precautions and medical recommendations."
      ]
    },
    {
      id: "3.5",
      slug: "geriatric-therapy",
      title: "Geriatric Physical Therapy",
      shortTitle: "Geriatric Therapy",
      homeSummary: "Personalized care to improve mobility, balance, strength, and independence among older adults.",
      homeTags: ["Fall prevention", "Strength", "Functional independence"],
      homeImage: "https://images.openai.com/static-rsc-4/hbUE-nKakvnA2uhAoBU_KZ8k1aXgqeU1Xq-J3AtqGjcOs3GidyV0sez_woL-SQ_Ytf85MvTLTIqMbWTxdfr8_bc7BM8uLzmOJwVKndfgEZIbcLhDqOGtI62KmdU0OAuXEDvWYLPJn3gAcXIYx59SizqJaejeNS8qd4cOVq1kV_Y?purpose=inline",
      detailImage: "https://images.openai.com/static-rsc-4/YWwomCrE0uXqZturYkKmZGNvW1IW8a7zMvj3VbdeCHlNOXI1TA2ahw0sD_ISLNFMYUs290lygvfkbFZhrVPEtmczCTa49_hYIVCOs6E3KttsjQXjY3qbHAPDcTEF6EYE27eVGDFI91X_V2F0N3KlQ2siYwVrNsrp8xtzL99Qo1w?purpose=inline",
      headline: "Stay Active. Stay Independent. Age With Confidence.",
      description: [
        "Age-related changes can affect muscle strength, joint flexibility, balance, coordination, and walking ability.",
        "Geriatric physical therapy focuses on maintaining physical function, improving mobility, and supporting independence among older adults."
      ],
      list1Title: "Conditions Addressed",
      list1Items: [
        "Age-related muscle weakness",
        "Osteoarthritis",
        "Balance difficulties",
        "Fall risk",
        "Walking difficulties",
        "Reduced joint mobility",
        "Osteoporosis-related functional limitations"
      ],
      list2Title: "Programs",
      list2Items: [
        "Balance training",
        "Strengthening exercises",
        "Walking practice",
        "Functional movement training",
        "Flexibility exercises",
        "Fall-risk reduction strategies"
      ],
      list3Title: "Core Outcomes",
      list3Items: [
        "Improved stability & fall prevention",
        "Greater confidence in daily walking",
        "Preserved joint flexibility",
        "Sustained functional independence"
      ]
    },
    {
      id: "3.6",
      slug: "pediatric-therapy",
      title: "Pediatric Physical Therapy",
      shortTitle: "Pediatric Therapy",
      homeSummary: "Age-appropriate movement exercises supporting physical development and functional participation for children.",
      homeTags: ["Motor development", "Balance", "Caregiver education"],
      homeImage: "https://images.openai.com/static-rsc-4/GY6txDCntj62qC9qC3mfWKDzfnKdA12XLy9emWanUWbFJKV6XwOuDN3dShLJ9f51ALI5_pHEHT-8hAUJaBUS8H5wYjrUCxYQTX5iuOxzci1YjqsE8boqtm92MrISn5ET7eqe9PCDAXhUMDhpBdf2tQAs1M4TneFyj4suSJcm0Tv6ywgA0CjipDZw7Z_kwWZ9?purpose=inline",
      detailImage: "https://images.openai.com/static-rsc-4/GY6txDCntj62qC9qC3mfWKDzfnKdA12XLy9emWanUWbFJKV6XwOuDN3dShLJ9f51ALI5_pHEHT-8hAUJaBUS8H5wYjrUCxYQTX5iuOxzci1YjqsE8boqtm92MrISn5ET7eqe9PCDAXhUMDhpBdf2tQAs1M4TneFyj4suSJcm0Tv6ywgA0CjipDZw7Z_kwWZ9?purpose=inline",
      headline: "Building Strong Foundations for Growing Bodies.",
      description: [
        "Pediatric physical therapy supports children experiencing developmental, neurological, orthopedic, or movement-related difficulties.",
        "Our approach uses age-appropriate activities and structured movement exercises to support physical development and functional participation."
      ],
      list1Title: "Conditions Addressed",
      list1Items: [
        "Developmental motor delays",
        "Cerebral palsy",
        "Muscular weakness",
        "Coordination difficulties",
        "Congenital orthopedic conditions",
        "Gait abnormalities",
        "Balance difficulties"
      ],
      list2Title: "Therapy Activities",
      list2Items: [
        "Gross motor skill development",
        "Balance and coordination exercises",
        "Walking and mobility training",
        "Strengthening activities",
        "Functional movement practice",
        "Parent and caregiver education"
      ],
      list3Title: "Developmental Focus",
      list3Items: [
        "Age-appropriate play-integrated exercises",
        "Improved posture and gait confidence",
        "Empowered parent & caregiver support"
      ]
    },
    {
      id: "3.7",
      slug: "manual-therapy",
      title: "Manual Therapy",
      shortTitle: "Manual Therapy",
      homeSummary: "Skilled hands-on techniques used by trained physical therapists to address selected musculoskeletal impairments.",
      homeTags: ["Joint mobilization", "Soft tissue", "Flexibility"],
      homeImage: "https://images.openai.com/static-rsc-4/tDldAa5EOTE-H9bePU1_wYkPeFKuVy09EAXO3J86B4w9SBk9t1-5Ha4dPlcjACseLN7SsyR7BXAIawUqKj_FsYI8O1i91yZAg8juuydC6fhdHCo5_vhQ0rakKqzz1QEfiggGTPJ-DYopQLvsZ9VMSe3MuqKxqEZ6h3UsgiXqOjw?purpose=inline",
      detailImage: "https://images.openai.com/static-rsc-4/tDldAa5EOTE-H9bePU1_wYkPeFKuVy09EAXO3J86B4w9SBk9t1-5Ha4dPlcjACseLN7SsyR7BXAIawUqKj_FsYI8O1i91yZAg8juuydC6fhdHCo5_vhQ0rakKqzz1QEfiggGTPJ-DYopQLvsZ9VMSe3MuqKxqEZ6h3UsgiXqOjw?purpose=inline",
      headline: "Hands-On Care for Better Movement.",
      description: [
        "Manual therapy involves skilled hands-on techniques used by trained physical therapists to address selected musculoskeletal impairments.",
        "Depending on the patient's condition, manual therapy may be incorporated alongside therapeutic exercise and movement education."
      ],
      list1Title: "Techniques",
      list1Items: [
        "Joint mobilization",
        "Soft tissue mobilization",
        "Myofascial techniques",
        "Therapeutic stretching",
        "Selected manual movement techniques"
      ],
      list2Title: "Potential Goals",
      list2Items: [
        "Improve joint mobility",
        "Reduce movement-related discomfort",
        "Improve flexibility",
        "Support functional movement"
      ],
      list3Title: "Integrated Care",
      list3Items: [
        "Combined with targeted therapeutic exercise",
        "Tailored to tissue tolerance and clinical findings"
      ]
    },
    {
      id: "3.8",
      slug: "posture-ergonomic-rehabilitation",
      title: "Posture & Ergonomic Rehabilitation",
      shortTitle: "Posture & Movement Correction",
      homeSummary: "Programs designed to improve movement patterns, flexibility, body mechanics, and postural awareness.",
      homeTags: ["Posture education", "Ergonomics", "Flexibility"],
      homeImage: "https://images.openai.com/static-rsc-4/o_0qBxE5N7kIH6NZlJ5iJMKQ5JRsytwg_cx0w7C306dHtZgUEVixXIfB5njoQ37rgi7cayAtgwGWBmODvq25vnFlFcaVPCbhJ4FpBbttskFTBLlLLdpfDpZFKCZeGgDuYWRrfXxYlffxXstKP0ysa20jNQZaB373fNswvcXEeC0?purpose=inline",
      detailImage: "https://images.openai.com/static-rsc-4/0rzy0oeXKXq7MAbiIDG_vYiYkLkcyL24Jd0JRLhIZ2Nfd8sPPxPl77Tdp-psVyqzeHrygQV5DXCVOpqZV70Xsqbjwx2vSDHfT7IB8gLeltHELkQthHHv7o9oL2uFC8IaKVvHOokkCfKdvwCcj5E_7ZHj2Yj0s8y8MXhJqOaOS6k?purpose=inline",
      headline: "Better Posture. Healthier Movement Habits.",
      description: [
        "Long hours of sitting, repetitive movements, poor workstation setup, and limited physical activity may contribute to musculoskeletal discomfort.",
        "Our posture and ergonomic rehabilitation programs help individuals understand their movement habits and develop strategies for more comfortable daily activities."
      ],
      list1Title: "Areas of Focus",
      list1Items: [
        "Neck and shoulder discomfort",
        "Upper back stiffness",
        "Lower back discomfort",
        "Workplace ergonomics",
        "Movement awareness",
        "Core strengthening",
        "Flexibility and mobility"
      ],
      list2Title: "Program Elements",
      list2Items: [
        "Postural alignment assessment",
        "Workstation & desk ergonomics coaching",
        "Deep core & scapular stabilization",
        "Thoracic & hip mobility routines"
      ],
      list3Title: "Long-Term Benefits",
      list3Items: [
        "Reduced daily workstation strain",
        "Improved body mechanics",
        "Sustainable posture habits"
      ]
    },
    {
      id: "3.9",
      slug: "balance-vestibular-rehabilitation",
      title: "Balance & Vestibular Rehabilitation",
      shortTitle: "Balance & Vestibular",
      homeSummary: "Targeted exercises to improve gaze stability, balance, coordination, and tolerance to movement.",
      homeTags: ["Gaze stability", "Balance retraining", "Vertigo care"],
      homeImage: "https://images.openai.com/static-rsc-4/6B3EiiqKTXvTmWi3yYLAxGmAGq4_H5ETKJo8LZOHFN6jWhgRulbLyFHTBoalUUOd32dxZcG5PytI1dP6EkZE-Gy0r-6ypHuR0HXmX5CgbywIPONGKg54Ab1DtJUjK98pyVkIH8FnTp45-P1WUTeba3ef1sOGoOzZkMyHMTXyiAs?purpose=inline",
      detailImage: "https://images.openai.com/static-rsc-4/6B3EiiqKTXvTmWi3yYLAxGmAGq4_H5ETKJo8LZOHFN6jWhgRulbLyFHTBoalUUOd32dxZcG5PytI1dP6EkZE-Gy0r-6ypHuR0HXmX5CgbywIPONGKg54Ab1DtJUjK98pyVkIH8FnTp45-P1WUTeba3ef1sOGoOzZkMyHMTXyiAs?purpose=inline",
      headline: "Improve Balance. Regain Confidence in Movement.",
      description: [
        "Balance and vestibular rehabilitation helps individuals experiencing dizziness, vertigo-related functional difficulties, unsteadiness, or impaired balance.",
        "Treatment is selected following an appropriate assessment and may include exercises designed to improve gaze stability, balance, coordination, and tolerance to movement."
      ],
      list1Title: "Common Concerns",
      list1Items: [
        "Dizziness",
        "Vertigo",
        "Balance impairment",
        "Gait instability",
        "Motion sensitivity",
        "Reduced coordination"
      ],
      list2Title: "Programs",
      list2Items: [
        "Balance retraining",
        "Gaze stabilization",
        "Vestibular exercises",
        "Walking exercises",
        "Functional coordination training"
      ],
      list3Title: "Expected Outcomes",
      list3Items: [
        "Improved visual-vestibular stability",
        "Steadier walking and turning",
        "Reduced motion-provoked unsteadiness"
      ]
    },
    {
      id: "3.10",
      slug: "womens-health",
      title: "Women's Health Physical Therapy",
      shortTitle: "Women's Health",
      homeSummary: "Individualized, respectful pelvic health and musculoskeletal care across every stage of life.",
      homeTags: ["Pelvic floor", "Postpartum rehab", "Core health"],
      homeImage: "https://images.openai.com/static-rsc-4/ZgbiNHMEHPSyhFc3FimBYzOvlPHwZavVNxMYzwB5IFLQUlcJhoX7FtNk731W0mCeAMcus74IkkrUZR2IJ2F7Nl-yd0nOQBz5uOOzIs5sBYxvp1fXE4FAqp_MalQ3hHZDpzxNVK9xy86jO5PBJ_yVHHKyRHPUZmsDgS8XRypJuEk?purpose=inline",
      detailImage: "https://images.openai.com/static-rsc-4/ZgbiNHMEHPSyhFc3FimBYzOvlPHwZavVNxMYzwB5IFLQUlcJhoX7FtNk731W0mCeAMcus74IkkrUZR2IJ2F7Nl-yd0nOQBz5uOOzIs5sBYxvp1fXE4FAqp_MalQ3hHZDpzxNVK9xy86jO5PBJ_yVHHKyRHPUZmsDgS8XRypJuEk?purpose=inline",
      headline: "Specialized Rehabilitation for Women's Physical Health.",
      description: [
        "Women's health physical therapy addresses selected musculoskeletal and pelvic health concerns throughout different stages of life.",
        "Treatment is individualized, respectful, and based on appropriate assessment and informed consent."
      ],
      list1Title: "Areas of Care",
      list1Items: [
        "Pregnancy-related musculoskeletal discomfort",
        "Postpartum rehabilitation",
        "Pelvic floor dysfunction",
        "Diastasis recti assessment and rehabilitation",
        "Pelvic pain",
        "Postural and movement difficulties"
      ],
      list2Title: "Programs",
      list2Items: [
        "Pelvic floor muscle training",
        "Core rehabilitation",
        "Breathing exercises",
        "Functional strengthening",
        "Movement education"
      ],
      list3Title: "Care Philosophy",
      list3Items: [
        "Private, respectful clinical environment",
        "Informed consent at every stage",
        "Sustainable postpartum & core recovery"
      ]
    }
  ],

  conditionsSection: {
    heading: "Expert Care for a Wide Range of Physical Conditions",
    description:
      "Our physical therapy programs address a variety of conditions affecting the muscles, joints, nerves, bones, and movement system.",
    cta: "Explore Conditions We Treat",
    homeConditions: [
      "Lower Back Pain",
      "Neck Pain",
      "Sciatica",
      "Frozen Shoulder",
      "Rotator Cuff Injuries",
      "Knee Pain",
      "Osteoarthritis",
      "Arthritis-Related Mobility Problems",
      "ACL Injuries",
      "Sports Injuries",
      "Muscle Strains",
      "Ligament Sprains",
      "Tennis Elbow",
      "Plantar Fasciitis",
      "Post-Surgical Stiffness",
      "Balance Disorders",
      "Stroke-Related Movement Difficulties",
      "Parkinson's-Related Mobility Difficulties"
    ]
  },

  conditionsPage: {
    heading: "Understanding Your Condition Is the First Step Toward Better Movement.",
    introduction:
      "Physical discomfort and movement limitations can arise from various musculoskeletal, neurological, and functional conditions. Our physical therapy team evaluates each patient's individual presentation to develop an appropriate treatment and rehabilitation strategy.",
    disclaimer:
      "Important: Physical therapy does not promise to cure every condition. Treatment depends on diagnosis, individual presentation, and medical requirements.",
    items: [
      { name: "Lower Back Pain", category: "Spine", description: "Rehabilitation for lower back discomfort, stiffness, and functional movement difficulties." },
      { name: "Neck Pain", category: "Spine", description: "Treatment focused on cervical mobility, muscular function, and movement-related discomfort." },
      { name: "Sciatica", category: "Nerve", description: "Rehabilitation addressing symptoms associated with irritation or compression of spinal nerve roots." },
      { name: "Frozen Shoulder", category: "Upper Limb", description: "Progressive mobility and functional rehabilitation for adhesive capsulitis." },
      { name: "Knee Pain", category: "Lower Limb", description: "Strengthening and movement programs for selected knee-related conditions." },
      { name: "Osteoarthritis", category: "Joint", description: "Exercise-based management to improve strength, mobility, and physical function." },
      { name: "ACL Injury", category: "Sports", description: "Structured rehabilitation for ligament injuries and post-reconstruction recovery." },
      { name: "Rotator Cuff Injury", category: "Upper Limb", description: "Shoulder rehabilitation focusing on strength, mobility, and functional movement." },
      { name: "Plantar Fasciitis", category: "Lower Limb", description: "Rehabilitation addressing heel pain and foot-related functional limitations." },
      { name: "Tennis Elbow", category: "Upper Limb", description: "Progressive loading and rehabilitation for lateral elbow tendinopathy." },
      { name: "Stroke", category: "Neurological", description: "Neurological rehabilitation focusing on movement, balance, and functional independence." },
      { name: "Parkinson's Disease", category: "Neurological", description: "Movement, balance, gait, and functional training." }
    ]
  },

  whyChooseUs: {
    heading: "Rehabilitation Built Around You.",
    content: [
      "Every patient has a different medical history, physical condition, recovery timeline, and personal goal. That's why we avoid a one-size-fits-all approach.",
      "Our physical therapy process is centered on understanding your needs and creating a treatment plan that evolves as you progress."
    ],
    advantages: [
      {
        num: "01",
        title: "Individualized Treatment Plans",
        description: "Every rehabilitation program is developed according to your assessment findings and functional goals."
      },
      {
        num: "02",
        title: "Experienced Physical Therapy Professionals",
        description: "Receive guidance from trained professionals who understand movement, rehabilitation, and patient care."
      },
      {
        num: "03",
        title: "Evidence-Informed Techniques",
        description: "We use established rehabilitation principles and appropriate therapeutic interventions."
      },
      {
        num: "04",
        title: "Progress Tracking",
        description: "Monitor improvements in strength, mobility, flexibility, balance, and everyday function."
      },
      {
        num: "05",
        title: "Patient Education",
        description: "Understand your condition, learn safe movement strategies, and develop habits that support long-term physical health."
      },
      {
        num: "06",
        title: "Goal-Oriented Rehabilitation",
        description: "We focus on helping you return to meaningful activities, whether that's walking comfortably, working, exercising, or playing sports."
      }
    ]
  },

  approach: {
    heading: "A Structured Approach to Your Recovery",
    pageHeadline: "Your Rehabilitation Journey, Step by Step.",
    images: [
      "https://images.openai.com/static-rsc-4/OdhpO6USf1nScCc_W525n-Id9jdhpk5vgBgG_OED5lSJ97j_569cHdDbA3C8uU8m3azq2h-Wk-RuA1YPQPltA6RqeyZ6HGDGFc4AB07ipBuW7C69VxffFye08_g1kek_fI8Vtj57dWcN38QEmhJq9LyXK-EXwp3STeE9umrhf-A?purpose=inline",
      "https://images.openai.com/static-rsc-4/l9cMJOam-NBTA7xjh7VReR81-KlI-eaepBq5JDmycpX5Lqv_mErXY8D_9jwKBz5Flz123780oOU2ZYmKTU3GwdGM8tEfZW-eX6fRZqDMAWHTI3zYGerAlc-Yq4SO4hKAVjIC9Pww5XQVRtuIpuAARozXwiJGUxmK6vGw-V_lxbQ?purpose=inline",
      "https://images.openai.com/static-rsc-4/emBZtIJCFL5OrIvLIaK-xYbgYKG-ZbxdIImSrRz4GDTDxtlRH___7SEwB6kjLlTLDNnQBraLvImTP-SKzNHwczwsug7Lz-ZhTxEg4qZXZLuMmwSoPA8ALqyXZnmpCK5Mu22RfRrkbtaRD_DhdE3NG0hmpO2ms3ve0C6WTk8DmZk?purpose=inline"
    ],
    homeSteps: [
      {
        step: "Step 01",
        title: "Initial Consultation",
        description: "We discuss your symptoms, medical history, lifestyle, previous injuries, and treatment goals."
      },
      {
        step: "Step 02",
        title: "Physical Assessment",
        description: "Your therapist evaluates relevant movement patterns, strength, flexibility, joint mobility, balance, and functional limitations."
      },
      {
        step: "Step 03",
        title: "Personalized Treatment Plan",
        description: "Based on the assessment, we develop a rehabilitation program with clearly defined treatment objectives."
      },
      {
        step: "Step 04",
        title: "Guided Rehabilitation",
        description: "You participate in appropriate therapeutic exercises, manual techniques, movement training, and other interventions."
      },
      {
        step: "Step 05",
        title: "Progress Evaluation",
        description: "We regularly assess your progress and adjust your rehabilitation plan when needed."
      },
      {
        step: "Step 06",
        title: "Long-Term Movement & Wellness",
        description: "We provide guidance and exercises to help maintain functional improvements and reduce the risk of recurring problems."
      }
    ],
    detailedStages: [
      {
        stage: "Stage 1",
        title: "Consultation & Medical History",
        description: "We begin by understanding your symptoms, previous injuries, medical history, medications, lifestyle, and personal goals.",
        bullets: []
      },
      {
        stage: "Stage 2",
        title: "Clinical Assessment",
        description: "Your physical therapist evaluates relevant aspects of your physical function, including:",
        bullets: [
          "Joint range of motion",
          "Muscle strength",
          "Flexibility",
          "Posture and movement patterns",
          "Balance and coordination",
          "Walking ability",
          "Functional performance"
        ]
      },
      {
        stage: "Stage 3",
        title: "Individual Treatment Planning",
        description: "Your therapist develops an appropriate rehabilitation plan based on assessment findings, patient preferences, and clinical goals.",
        bullets: []
      },
      {
        stage: "Stage 4",
        title: "Active Rehabilitation",
        description: "Your program may include:",
        bullets: [
          "Therapeutic exercises",
          "Manual therapy",
          "Mobility training",
          "Strengthening",
          "Balance exercises",
          "Gait training",
          "Functional rehabilitation"
        ]
      },
      {
        stage: "Stage 5",
        title: "Regular Progress Reviews",
        description: "We monitor changes in your physical function and modify your treatment plan according to your progress.",
        bullets: []
      },
      {
        stage: "Stage 6",
        title: "Recovery & Maintenance",
        description: "We provide a home exercise program and movement education to support continued progress and long-term physical health.",
        bullets: []
      }
    ]
  },

  team: {
    heading: "Dedicated Professionals. Personalized Care.",
    description: "Our physical therapy team is committed to delivering compassionate, professional, and individualized rehabilitation services.",
    cta: "Meet Our Full Team",
    pageHeadline: "Meet the People Behind Your Recovery.",
    pageIntroduction: "Our team is committed to providing professional, compassionate, and personalized physical therapy services.",
    verificationNote: "Clinical credentials, qualifications, and experience are verified by our clinical leadership board.",
    image: "https://images.openai.com/static-rsc-4/KbhyVnkghSjtzXccS33UYTH6W_RvdRPmcrdDW2fT1Oe7pBpBg8v1eQWcQYqnapUmUcHzLPYXVYqWNxdOWk8tYLKs8o_0n2_k7VDmP8nbQJBob103pMygdwZEqF_W91Xow9Z5DULooQeShfTowi2cXsif5ckXlUPOWRRffJA3Vpc?purpose=inline",
    members: [
      {
        name: "Dr. Elena Vance, PT, MPT",
        role: "Senior Physical Therapist",
        qualifications: "BPT / Master of Physiotherapy (MPT)",
        experience: "12+ Years Clinical Experience",
        specializations: [
          "Orthopedic Rehabilitation",
          "Sports Injury Management",
          "Manual Therapy",
          "Post-Surgical Rehabilitation"
        ],
        bio: "With a patient-focused approach to physical rehabilitation, Dr. Vance works with individuals experiencing pain, mobility limitations, and physical injuries. Her treatment philosophy emphasizes careful assessment, individualized rehabilitation, and patient education.",
        education: "Master of Physiotherapy (MPT) in Musculoskeletal Sciences, Bachelor of Physiotherapy (BPT)",
        certifications: "Certified Orthopedic Manual Therapist (COMT), Dry Needling Specialist",
        interests: "Post-operative ACL reconstruction, spinal biomechanics, chronic pain education",
        languages: "English, Spanish",
        memberships: "American Physical Therapy Association (APTA), Orthopedic Section Member"
      },
      {
        name: "Dr. Marcus Chen, PT, DPT",
        role: "Sports & Musculoskeletal Specialist",
        qualifications: "Doctor of Physical Therapy (DPT)",
        experience: "9+ Years Clinical Experience",
        specializations: [
          "Musculoskeletal Rehabilitation",
          "Sports Physical Therapy",
          "Orthopedic Rehabilitation",
          "Manual Therapy"
        ],
        bio: "Dr. Chen is a dedicated physical therapy professional with experience in evaluating movement-related conditions and developing individualized rehabilitation programs. His clinical approach combines patient education, therapeutic exercise, and appropriate evidence-informed treatment techniques.",
        education: "Doctor of Physical Therapy (DPT), B.S. in Kinesiology",
        certifications: "Board-Certified Sports Clinical Specialist (SCS)",
        interests: "Return-to-sport testing, overhead athlete shoulder mechanics, running gait",
        languages: "English, Mandarin",
        memberships: "Sports Physical Therapy Academy, National Strength & Conditioning Association"
      },
      {
        name: "Dr. Priya Nair, PT, MPT",
        role: "Neurological & Vestibular Therapist",
        qualifications: "Master of Physiotherapy (MPT - Neuro)",
        experience: "10+ Years Clinical Experience",
        specializations: [
          "Neurological Rehabilitation",
          "Balance & Vestibular Therapy",
          "Geriatric Mobility",
          "Gait & Coordination Training"
        ],
        bio: "Dr. Nair specializes in helping individuals with neurological conditions, vertigo, and balance disorders regain independence and confidence in daily movement through structured task-specific rehabilitation.",
        education: "Master of Physiotherapy (MPT) in Neurology, BPT",
        certifications: "Vestibular Rehabilitation Competency Certified",
        interests: "Post-stroke gait recovery, Parkinson's movement strategies, fall prevention",
        languages: "English, Hindi",
        memberships: "Academy of Neurologic Physical Therapy"
      }
    ]
  },

  testimonials: {
    heading: "Real Recovery. Real Experiences.",
    introduction:
      "Every recovery journey is different. Our patients' experiences reflect the importance of personalized care, professional guidance, and consistent rehabilitation.",
    note: "Testimonials reflect individual recovery experiences shared with patient permission.",
    items: [
      {
        quote: "The treatment plan helped me improve my mobility and gradually return to my everyday activities.",
        patient: "Verified Orthopedic Patient",
        program: "Orthopedic Physical Therapy"
      },
      {
        quote: "The therapist explained my condition clearly and guided me through every stage of rehabilitation.",
        patient: "Verified Post-Surgical Patient",
        program: "Post-Surgical Rehabilitation"
      },
      {
        quote: "I appreciated the personalized attention and structured exercise program.",
        patient: "Verified Sports Rehab Patient",
        program: "Sports Physical Therapy"
      }
    ]
  },

  finalCta: {
    heading: "Your Recovery Deserves the Right Care.",
    description: "Take the first step toward better movement, improved strength, and greater confidence in your daily life.",
    cta: "Book Your Appointment"
  },

  about: {
    heroImages: [
      "https://images.openai.com/static-rsc-4/-iXHfo5HD37SkxgRa1mnfSk0OyNzys3gKEUdXTal5_RTMdVdJG1uUZmoFtdOAcRLAiEyCBd9dFx020A2hGUPT3AbFj0fWqjMynSl1UFJmKdGh6k-vrrpLwrFzQNQMrFg5OCwFDRzvTU1AFBQeMvVDHw7jGYxyfvrZhQUVPoirds?purpose=inline",
      "https://images.openai.com/static-rsc-4/O2BHANBItjxuf8i9vmD6R7S1KbmuBuRmwRWjDJO6-B24uP3ZdBdpCIvW0jxf4lW-YroLWc-vRBhhXZeyjWDk6-qlRoMLs_SV55XSbNXGZJYcsIW0YqnuWPxMxDg5qesBUMmZcceHYt39bV5TX_k9hJhVpXPTghxlbLeuIANtB1k?purpose=inline",
      "https://images.openai.com/static-rsc-4/KbhyVnkghSjtzXccS33UYTH6W_RvdRPmcrdDW2fT1Oe7pBpBg8v1eQWcQYqnapUmUcHzLPYXVYqWNxdOWk8tYLKs8o_0n2_k7VDmP8nbQJBob103pMygdwZEqF_W91Xow9Z5DULooQeShfTowi2cXsif5ckXlUPOWRRffJA3Vpc?purpose=inline"
    ],
    headline: "Helping You Move Better Through Personalized Rehabilitation.",
    subheading: "We believe better movement creates better opportunities for living, working, exercising, and enjoying life.",
    whoWeAreHeading: "A Patient-First Approach to Physical Rehabilitation",
    whoWeAreParagraphs: [
      "We are a dedicated physical therapy and rehabilitation clinic focused on improving movement, restoring physical function, and supporting individuals through different stages of recovery.",
      "Our clinic provides comprehensive rehabilitation services for people dealing with acute injuries, chronic musculoskeletal conditions, post-operative limitations, neurological challenges, and age-related mobility difficulties.",
      "We recognize that physical rehabilitation is not simply about treating pain. It is about understanding the individual, identifying movement limitations, improving functional abilities, and supporting sustainable recovery.",
      "Our team combines professional knowledge, clinical assessment, therapeutic exercise, and patient education to create meaningful rehabilitation experiences."
    ],
    missionHeading: "Our Mission",
    missionText:
      "To provide accessible, personalized, and evidence-informed physical therapy services that help individuals improve mobility, restore physical function, manage pain, and achieve greater independence.",
    visionHeading: "Our Vision",
    visionText:
      "To become a trusted destination for physical therapy and rehabilitation by promoting movement health, clinical excellence, patient education, and continuous improvement in rehabilitation practices.",
    coreValues: [
      { title: "Compassion", description: "Treat every individual with dignity, respect, and understanding." },
      { title: "Professionalism", description: "Maintain high standards of clinical practice and ethical responsibility." },
      { title: "Individualization", description: "Recognize that every patient has unique rehabilitation needs." },
      { title: "Education", description: "Empower patients with knowledge about their physical health." },
      { title: "Integrity", description: "Communicate honestly about treatment goals, progress, and limitations." },
      { title: "Continuous Improvement", description: "Stay informed about advancements in rehabilitation science." }
    ]
  },

  resources: {
    headline: "Knowledge That Supports Better Movement.",
    introduction:
      "Understanding your body and learning appropriate movement strategies can help you participate more confidently in your rehabilitation journey.",
    categories: [
      {
        title: "Back Pain & Spine Health",
        description: "Understand common causes of back pain, spinal mobility, exercise, and everyday movement habits.",
        image: "https://images.openai.com/static-rsc-4/njoc7ogCadiM33RAIa09-w5-bF_rHcldyVZm1GV6I22GvNERKH-02vNyfCbWALs-4VwrryPbSSx_GAryInVyWTuAsjPfg_oA_BZQO3Xx-MsiV2kCC3IlPn2TkCDSk0ulPUy-a9BsjXL92__EqylcpkQDyj1KnZRpSxHfA075JDw?purpose=inline"
      },
      {
        title: "Shoulder Mobility",
        description: "Learn about shoulder movement, common injuries, and rehabilitation principles.",
        image: "https://images.openai.com/static-rsc-4/M30EyqNhdJDv81hMxZb4LyCcUry091Gv-VJqRJeXVpYF80W9Duiebtihg4BabT2seX7FWLmG0aZb5B5u4AJfKy1wuTcAR9AoQizolS68dMsoU2KYL-PDMzksePOa3RMqgw9iPnESB_sROTUBYs2ohNPjqPfoIz2BdsABJMDLb5Y?purpose=inline"
      },
      {
        title: "Healthy Aging",
        description: "Explore strength, balance, mobility, and strategies for maintaining independence.",
        image: "https://images.openai.com/static-rsc-4/sxNVUYGcSyXx4zDdEbBPnsu60v-zLPndRykbDoysHnGcuZXpEIeI0qgXx2e9Z-rTi6hMN1mTX2gu7BCjYoOAMB3C_nzKXkrS4Os0GHLmQKKCDhEf9DMhqVufuxUDen6F9PfJUqr-dcaiLQGm0Kr9o8v86Ie6vav73N6JItGlCwc?purpose=inline"
      },
      {
        title: "Sports Injury Prevention",
        description: "Understand training loads, recovery, strengthening, and safe return to sport.",
        image: "https://images.openai.com/static-rsc-4/TiBCuZv05uZbw8tfkUrT4WgFQ5HXOn0KjJEWZhrvGymKC6rdVRwajgn1MbIklL2DYLtUNFPB7jYgZyajgM44xJ3Uh-3siOYHa_LwS1fWj8mJhiDaBErT2KEkLsw7Sa9vKniw7K8F5pzOUGL3ZFMLLtEADx4a77Ljhi09Hc5Q2rM?purpose=inline"
      }
    ],
    blogTopics: [
      { title: "10 Common Causes of Lower Back Pain", category: "Back Pain & Spine Health", readTime: "5 min read" },
      { title: "Understanding Frozen Shoulder", category: "Shoulder Mobility", readTime: "4 min read" },
      { title: "Physiotherapy After Knee Replacement", category: "Post-Surgical Recovery", readTime: "6 min read" },
      { title: "What Happens During Your First Physiotherapy Appointment?", category: "Patient Guide", readTime: "4 min read" },
      { title: "How Physical Therapy Helps Manage Knee Osteoarthritis", category: "Healthy Aging", readTime: "5 min read" },
      { title: "Understanding ACL Rehabilitation", category: "Sports Injury Prevention", readTime: "6 min read" },
      { title: "Exercises to Improve Balance in Older Adults", category: "Healthy Aging", readTime: "5 min read" },
      { title: "The Importance of Core Strength", category: "Back Pain & Spine Health", readTime: "4 min read" },
      { title: "Posture and Workplace Ergonomics", category: "Back Pain & Spine Health", readTime: "5 min read" },
      { title: "Physical Therapy vs. Occupational Therapy", category: "Patient Guide", readTime: "4 min read" },
      { title: "Understanding Sciatica", category: "Back Pain & Spine Health", readTime: "5 min read" },
      { title: "How to Return to Running After an Injury", category: "Sports Injury Prevention", readTime: "6 min read" },
      { title: "The Role of Physiotherapy After Stroke", category: "Neurological Care", readTime: "6 min read" },
      { title: "What Is Manual Therapy?", category: "Patient Guide", readTime: "3 min read" },
      { title: "Why Consistency Matters in Rehabilitation", category: "Patient Guide", readTime: "4 min read" }
    ]
  },

  faqs: [
    { q: "Q1. What is physical therapy?", a: "Physical therapy is a healthcare profession focused on evaluating, treating, and preventing physical impairments, movement limitations, and functional difficulties through appropriate rehabilitation interventions." },
    { q: "Q2. When should I visit a physical therapist?", a: "You may benefit from physical therapy if you experience persistent pain, limited mobility, muscle weakness, difficulty walking, sports injuries, or require rehabilitation after surgery." },
    { q: "Q3. Do I need a doctor's referral?", a: "Referral requirements depend on local regulations, clinical circumstances, and the type of healthcare service. Contact our clinic to understand the requirements before booking." },
    { q: "Q4. What happens during my first appointment?", a: "Your first appointment generally includes a discussion of your symptoms and medical history, a physical assessment, goal setting, and an initial treatment plan." },
    { q: "Q5. How long does a physical therapy session take?", a: "Session duration depends on your condition and treatment plan. Your clinic can confirm the expected appointment duration when scheduling." },
    { q: "Q6. How many sessions will I need?", a: "The number of sessions varies based on your condition, recovery goals, severity, and response to treatment." },
    { q: "Q7. Is physical therapy painful?", a: "Some exercises or movements may cause temporary discomfort, depending on your condition. Your therapist should adjust treatment according to your tolerance and clinical needs." },
    { q: "Q8. Can physical therapy help with chronic back pain?", a: "Physical therapy may help individuals with chronic back pain improve strength, mobility, movement confidence, and functional abilities." },
    { q: "Q9. Can I exercise at home?", a: "Yes. Your therapist may provide an individualized home exercise program to complement your in-clinic rehabilitation." },
    { q: "Q10. Is physical therapy useful after surgery?", a: "Yes. Appropriate post-operative rehabilitation can help restore mobility, strength, and functional abilities, following the surgeon's precautions." },
    { q: "Q11. Can older adults benefit from physical therapy?", a: "Yes. Physical therapy can help older adults improve balance, strength, walking ability, and independence." },
    { q: "Q12. What should I wear to my appointment?", a: "Wear comfortable clothing that allows easy movement and provides access to the body area being assessed." },
    { q: "Q13. Do you provide sports rehabilitation?", a: "Yes, our sports rehabilitation services are designed to support recovery from selected sports-related injuries and help individuals return to physical activity." },
    { q: "Q14. Do you offer home physiotherapy?", a: "Home-based physical therapy may be available depending on clinic services and location. Contact our team for availability." },
    { q: "Q15. How can I book an appointment?", a: "You can contact our clinic by phone, WhatsApp, or the online appointment form." }
  ],

  appointment: {
    headline: "Let's Get You Moving Again.",
    description: "Take the first step toward improving your mobility and physical well-being. Schedule an appointment with our physical therapy team.",
    image: "https://images.openai.com/static-rsc-4/Jxk3WVS7Aibdg7e8wUclrgSOhFhvsfU9kTNkVgnrtA7DzJozEBcmtbTXv7-ZUnfuOUr4Gc7tXGkLCLi4PTSLdSpaaFhZOYkUhSnGD8XMRPNJOpFC52BaomVvtqwCG5GIiGwyrWLI8b5JbZ-5tTLqdA_yLzYMXfSD9E09J838mcs?purpose=inline",
    servicesOptions: [
      "Orthopedic Physical Therapy",
      "Sports Rehabilitation",
      "Neurological Rehabilitation",
      "Post-Surgical Rehabilitation",
      "Geriatric Physical Therapy",
      "Pediatric Physical Therapy",
      "Manual Therapy",
      "Balance & Vestibular Rehabilitation",
      "Women's Health Physical Therapy",
      "Other"
    ],
    submitText: "Request an Appointment",
    confirmationMessage:
      "Thank you for contacting us. Your appointment request has been received. Our team will contact you to confirm availability and discuss the next steps."
  },

  contact: {
    headline: "We're Here to Help You Move Forward.",
    description: "Have questions about our physical therapy services, treatment programs, or appointment availability? Get in touch with our team.",
    cta: "Send Your Message",
    confirmationMessage: "Thank you for reaching out. Our clinic team has received your message and will respond shortly."
  },

  premiumSections: [
    {
      id: "facility",
      title: "Our Facility",
      subtitle: "Clinical Infrastructure & Equipment",
      description: "Showcase rehabilitation equipment, private treatment rooms, open functional exercise areas, step-free accessibility, and modern clinic infrastructure designed for safe, focused recovery.",
      highlights: ["Rehabilitation Equipment", "Private Treatment Rooms", "Functional Exercise Areas", "Step-Free Accessibility"],
      image: "https://images.openai.com/static-rsc-4/SaQCfkZrz-47P7Tvx4nwCWOaYazaPFMltlMNU8OonxPXeDhe3nZ8xxpWEQMB2LRHxmYapqRXxACCb8ZvKUxs3YkhMTTq10_pSExdLOsBostysgZTLghQRjhHV7hNAbRZNzl_6PLaI6ghvFYtDFuCwKf-dEbOpUWFUeFeKcQo0FQ?purpose=inline"
    },
    {
      id: "exercise-library",
      title: "Exercise Library",
      subtitle: "Educational Movement Categories",
      description: "Structured educational exercise categories including mobility, flexibility, strengthening, balance, and posture—supporting your clinical and home rehabilitation programs.",
      highlights: ["Mobility", "Flexibility", "Strengthening", "Balance & Posture"],
      image: "https://images.openai.com/static-rsc-4/_t-b5-BkSkWEXQ1V7kypgSQa76oR9nwIcheKyWO4lrYcxreIZswWG1jw_yApgK-2nyNQuraV6nMGSm6KztvHehKc0tRPQaCK1DuL1jClDs14Etfk68NKe_hXk5UwIHdzgoxDTG2J_SqAV943hdPCnuqe31jRxqUrIOrUwNQxclY?purpose=inline"
    },
    {
      id: "patient-journey",
      title: "Patient Journey",
      subtitle: "End-to-End Clinical Progression",
      description: "Transparent care pathway covering initial consultation, comprehensive physical assessment, active treatment, regular progress reviews, and long-term discharge planning.",
      highlights: ["Initial Consultation", "Assessment & Treatment", "Progress Reviews", "Discharge Planning"],
      image: "https://images.openai.com/static-rsc-4/PznXZe-KWp5Fp9zqCtfugwJytlym72_3FdTTQXbysIdi1flkdxwA7cakZE5cJLLfXadLywVcHnH9QiS1V4lL_kG-C5E7odTLNpf_JiJrt4qsUXlF5VEF-AM6BzwrwTBCHwXtz5nypkZJvkW-RGHp7XyG15vhQAAGDBUyDzjsqjM?purpose=inline"
    },
    {
      id: "home-therapy",
      title: "Home Physical Therapy",
      subtitle: "In-Home Rehabilitation Care",
      description: "Dedicated home-based rehabilitation for eligible patients who benefit from guided physical therapy in their home environment, with flexible service areas and scheduling.",
      highlights: ["Home-Based Rehab", "Eligibility Screening", "Local Service Areas", "Flexible Scheduling"],
      image: "https://images.openai.com/static-rsc-4/oYGVDtExoG1uGPAju9Ws9ZKG6dDhoY0aV4bsK7buoWwe_fwxErhNO_mGiBhHxa5FO5hMttN8UDZOJn7R2ZpPAic4C8YJgHLQBrBel69pD9VxsRCsBD-LJxb5WNfaU2lOCZEsk3st1mqkfomkpQltwYky_odVU2j3clhLEmPqJHU?purpose=inline"
    },
    {
      id: "return-to-sport",
      title: "Return-to-Sport Programs",
      subtitle: "Performance & Readiness Testing",
      description: "Progressive athletic rehabilitation integrating functional testing, objective strength assessment, and evidence-informed return-to-sport decision-making.",
      highlights: ["Progressive Rehab", "Functional Testing", "Strength Assessment", "Return-to-Sport Readiness"],
      image: "https://images.openai.com/static-rsc-4/ikjMT0q7oQj87ERvOeBEQROOAVNHgO6uZreTo-Pxt85iXfoUF-uEo7UzHo_vGyyfhDW1TDZSVELz-gZis4_hAhRxdUO5vvFh_ebA5jVMUFso4k-yPs74FaD099nAmHjdxZMcrAlEun7mwq4QH4we9nhbwH8uGdM-tcIIzvVX_Jw?purpose=inline"
    }
  ],

  legal: {
    privacyPolicy: "We respect your privacy and safeguard all personal and health-related information submitted through our appointment and contact forms. Information collected is used solely for scheduling, clinical communication, and patient care coordination.",
    termsConditions: "By accessing this website, you agree that content is provided for general informational and scheduling purposes. Clinical treatment plans are established only after an in-person or authorized clinical evaluation.",
    appointmentPolicy: "Please arrive 10 minutes prior to your scheduled session in comfortable athletic clothing. We kindly request at least 24 hours notice for rescheduling or cancellations."
  },

  sitemap: [
    { label: "Home", route: "/" },
    { label: "About Us", route: "/about" },
    { label: "All Services", route: "/services" },
    { label: "Conditions", route: "/conditions" },
    { label: "Our Approach", route: "/approach" },
    { label: "Our Team", route: "/team" },
    { label: "Our Facility", route: "/facility" },
    { label: "Patient Resources", route: "/resources" },
    { label: "Blog", route: "/blog" },
    { label: "FAQs", route: "/faqs" },
    { label: "Book Appointment", route: "/appointment" },
    { label: "Contact", route: "/contact" },
    { label: "Privacy Policy", route: "/privacy-policy" }
  ]
};
