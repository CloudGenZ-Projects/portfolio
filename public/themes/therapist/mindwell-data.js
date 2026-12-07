/**
 * MindWell Therapy & Counseling Center — Complete 26-Page Structured Content
 * Shared across UI 01 (Calm Sanctuary), UI 02 (Human Connection),
 * UI 03 (Clinical Precision), and UI 04 (Digital Wellness Experience).
 * Note: All clinical & legal disclaimers, Tele-MANAS (14416), and demo booking notices
 * are preserved accurately across every theme.
 */
window.MINDWELL_DATA = {
  brand: {
    name: 'MindWell Therapy & Counseling Center',
    shortName: 'MindWell',
    phone: '+91 80 4123 7890',
    email: 'care@mindwellcounseling.example',
    address: '42 Indiranagar 12th Main, Bengaluru 560038 (In-Person & Online)',
    hours: 'Mon – Sat · 9:00 AM – 7:30 PM IST',
    images: {
      heroSanctuary: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&w=1200&q=85',
      heroHuman: 'https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=1200&q=85',
      heroClinical: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=85',
      heroDigital: 'https://images.unsplash.com/photo-1516302752625-fcc3c50ae61f?auto=format&fit=crop&w=1200&q=85',
      clinicSpace: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=85',
      community: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85',
      philosophy: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=85'
    },
    emergency: {
      teleManas: '14416',
      teleManasAlt: '1800-891-4416',
      emergencyNumber: '112',
      disclaimer:
        'Website contact and appointment forms are not emergency services. If you or someone you know is in immediate danger or experiencing a mental health crisis, contact local emergency services (112) or Tele-MANAS (14416) immediately.'
    }
  },

  pagesList: [
    { id: 'home', label: 'Homepage', group: 'Main' },
    { id: 'about', label: 'About Us', group: 'Main' },
    { id: 'services', label: 'Services Overview', group: 'Services' },
    { id: 'service-individual', label: 'Individual Therapy', group: 'Services' },
    { id: 'service-anxiety', label: 'Anxiety Counseling', group: 'Services' },
    { id: 'service-depression', label: 'Depression Counseling', group: 'Services' },
    { id: 'service-couples', label: 'Couples Counseling', group: 'Services' },
    { id: 'service-family', label: 'Family Therapy', group: 'Services' },
    { id: 'service-teen', label: 'Teen Counseling', group: 'Services' },
    { id: 'service-trauma', label: 'Trauma-Informed Therapy', group: 'Services' },
    { id: 'service-stress', label: 'Stress Management', group: 'Services' },
    { id: 'service-online', label: 'Online Therapy', group: 'Services' },
    { id: 'conditions', label: 'Conditions & Concerns', group: 'Care' },
    { id: 'therapists', label: 'Therapist Directory', group: 'Team' },
    { id: 'therapist-profile', label: 'Therapist Profile', group: 'Team' },
    { id: 'approach', label: 'Our Approach', group: 'Care' },
    { id: 'booking', label: 'Appointment Booking', group: 'Patient Info' },
    { id: 'fees', label: 'Fees & Insurance', group: 'Patient Info' },
    { id: 'blog', label: 'Blog Listing', group: 'Resources' },
    { id: 'blog-detail', label: 'Blog Details', group: 'Resources' },
    { id: 'faq', label: 'FAQ', group: 'Resources' },
    { id: 'contact', label: 'Contact', group: 'Patient Info' },
    { id: 'privacy', label: 'Privacy Policy', group: 'Legal' },
    { id: 'terms', label: 'Terms & Conditions', group: 'Legal' },
    { id: 'cancellation', label: 'Cancellation Policy', group: 'Legal' },
    { id: 'crisis', label: 'Crisis Support', group: 'Resources' }
  ],

  services: [
    {
      id: 'service-individual',
      num: '01',
      image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&w=900&q=80',
      title: 'Individual Therapy',
      shortTitle: 'Individual',
      subtitle: 'Understand Yourself. Build Emotional Strength.',
      summary: 'One-on-one sessions focused on emotional well-being, personal challenges, stress, anxiety, and self-development.',
      description:
        'Individual therapy provides a confidential, non-judgmental setting to explore personal concerns, emotional difficulties, and recurring behavioral patterns at your own pace.',
      focusAreas: [
        'Anxiety and excessive worry',
        'Depression and persistent low mood',
        'Emotional regulation & resilience',
        'Self-confidence & self-esteem',
        'Stress and workplace burnout',
        'Personal development & identity',
        'Major life transitions'
      ],
      expectations: [
        '45–50 minute one-to-one confidential sessions',
        'Collaborative, individualized therapy goals',
        'Evidence-informed therapeutic exercises',
        'Regular progress reviews with your therapist'
      ],
      duration: '45–50 min',
      format: 'In-Person & Online',
      cta: 'Book Individual Therapy'
    },
    {
      id: 'service-anxiety',
      num: '02',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=900&q=80',
      title: 'Anxiety Counseling',
      shortTitle: 'Anxiety',
      subtitle: 'Learn to Navigate Anxiety With Greater Confidence.',
      summary: 'Identify triggers, understand anxious thought cycles, and develop grounded coping strategies.',
      description:
        'Anxiety can affect your thoughts, physical sensations, sleep, relationships, and everyday activities. Counseling offers structured, compassionate tools to help you regain calm and clarity.',
      focusAreas: [
        'Generalized anxiety & overthinking',
        'Social anxiety & fear of judgment',
        'Excessive worrying & restlessness',
        'Panic-related concerns',
        'Performance & academic anxiety',
        'Fear and avoidance patterns'
      ],
      expectations: [
        'Trigger mapping & somatic grounding techniques',
        'Cognitive restructuring for anxious loops',
        'Gradual, paced confidence building',
        'Practical between-session regulation tools'
      ],
      duration: '45–50 min',
      format: 'In-Person & Online',
      cta: 'Explore Anxiety Counseling'
    },
    {
      id: 'service-depression',
      num: '03',
      image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=900&q=80',
      title: 'Depression Counseling',
      shortTitle: 'Depression',
      subtitle: 'You Deserve Support Through Difficult Days.',
      summary: 'A supportive environment to explore persistent low mood, exhaustion, and manageable steps forward.',
      description:
        'Depression can influence motivation, energy, sleep, concentration, and relationships. Therapy offers steady, compassionate care to help you process heavy emotions without pressure.',
      focusAreas: [
        'Persistent low mood & heaviness',
        'Loss of interest or enjoyment',
        'Negative or self-critical thought patterns',
        'Emotional exhaustion & fatigue',
        'Social withdrawal & isolation',
        'Reduced daily motivation'
      ],
      expectations: [
        'Gentle, pressure-free pacing',
        'Behavioral activation in manageable steps',
        'Compassionate exploration of root stressors',
        'Coordination with medical care when appropriate'
      ],
      duration: '45–50 min',
      format: 'In-Person & Online',
      cta: 'Book a Consultation'
    },
    {
      id: 'service-couples',
      num: '04',
      image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=900&q=80',
      title: 'Couples Counseling',
      shortTitle: 'Couples',
      subtitle: 'Build Stronger Relationships Through Better Communication.',
      summary: 'Improve communication, navigate disagreements, rebuild trust, and develop healthier relationship patterns.',
      description:
        'Relationships require understanding, patience, and intentional communication. Couples counseling helps partners hear each other clearly, break recurring conflict cycles, and reconnect.',
      focusAreas: [
        'Communication difficulties & misattunement',
        'Trust concerns & repair',
        'Recurring arguments & gridlock',
        'Emotional disconnection',
        'Shared life transitions & parenting stress',
        'Constructive conflict resolution'
      ],
      expectations: [
        '60-minute joint sessions in a neutral space',
        'Emotion-focused & communication frameworks',
        'Balanced support for both partners',
        'Actionable dialogue practices for home'
      ],
      duration: '60 min',
      format: 'In-Person & Online',
      cta: 'Book Couples Counseling'
    },
    {
      id: 'service-family',
      num: '05',
      image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=900&q=80',
      title: 'Family Therapy',
      shortTitle: 'Family',
      subtitle: 'Create Healthier Family Connections.',
      summary: 'Strengthen family relationships, resolve conflicts, and create a more supportive home environment.',
      description:
        'Family therapy helps family members understand one another across generations, navigate disagreements respectfully, and build a calmer, more connected household.',
      focusAreas: [
        'Parent-child relationship dynamics',
        'Ongoing family disagreements',
        'Youth behavioral & emotional concerns',
        'Major family transitions & relocation',
        'Generational & cultural differences',
        'Healthy household communication'
      ],
      expectations: [
        '60-minute multi-member sessions',
        'Family systems perspective without blame',
        'Safe voice for every participating member',
        'Practical agreements for daily home life'
      ],
      duration: '60 min',
      format: 'In-Person & Online',
      cta: 'Book Family Therapy'
    },
    {
      id: 'service-teen',
      num: '06',
      image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
      title: 'Teen & Adolescent Counseling',
      shortTitle: 'Teen Care',
      subtitle: 'Supporting Young Minds Through Growing Years.',
      summary: 'Age-appropriate support for academic pressure, emotional changes, social difficulties, and self-esteem.',
      description:
        'Adolescence brings rapid emotional, social, and academic shifts. Our counseling approach provides teens with a respectful, confidential, and relatable space to be heard.',
      focusAreas: [
        'Academic & exam pressure',
        'Bullying & peer conflicts',
        'Self-esteem & body image concerns',
        'Social anxiety & digital overwhelm',
        'Emotional regulation during growth',
        'Parent-teen communication'
      ],
      expectations: [
        'Age-appropriate, engaging session style',
        'Clear confidentiality boundaries explained upfront',
        'Parent check-ins aligned with clinical ethics',
        'Practical school & social coping skills'
      ],
      duration: '45–50 min',
      format: 'In-Person & Online',
      cta: 'Book Teen Counseling'
    },
    {
      id: 'service-trauma',
      num: '07',
      image: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=900&q=80',
      title: 'Trauma-Informed Therapy',
      shortTitle: 'Trauma Care',
      subtitle: 'Support That Respects Your Experiences.',
      summary: 'Prioritizing safety, choice, collaboration, and emotional regulation at a pace you control.',
      description:
        'Difficult experiences can affect emotional well-being, relationships, and a person’s sense of safety. Trauma-informed care never rushes you—it centers grounding, agency, and trust.',
      focusAreas: [
        'Emotional distress following difficult events',
        'Trust & relational safety concerns',
        'Hypervigilance & stress responses',
        'Feelings of insecurity or detachment',
        'Nervous system & emotional regulation'
      ],
      expectations: [
        'Safety & stabilization before deep processing',
        'Full client choice over pace and topics',
        'Grounding & somatic awareness techniques',
        'Compassionate, non-retraumatizing care'
      ],
      duration: '50 min',
      format: 'In-Person & Online',
      cta: 'Request Trauma-Informed Care'
    },
    {
      id: 'service-stress',
      num: '08',
      image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=900&q=80',
      title: 'Stress & Burnout Counseling',
      shortTitle: 'Stress & Burnout',
      subtitle: 'Make Space for Rest, Balance, and Recovery.',
      summary: 'Develop practical strategies to manage daily pressure, emotional exhaustion, and work-related stress.',
      description:
        'Ongoing high-pressure demands can quietly erode both mental clarity and physical vitality. We help clients recognize burnout signals early and rebuild sustainable rhythms.',
      focusAreas: [
        'Chronic workplace pressure & perfectionism',
        'Emotional & mental exhaustion',
        'Difficulty switching off after work',
        'Boundary setting with teams & family',
        'Sleep & nervous-system recovery habits'
      ],
      expectations: [
        'Stress-load & energy audit',
        'Practical boundary-setting scripts',
        'Mindfulness & cognitive decompression tools',
        'Sustainable routine redesign'
      ],
      duration: '45–50 min',
      format: 'In-Person & Online',
      cta: 'Start Stress Counseling'
    },
    {
      id: 'service-online',
      num: '09',
      image: 'https://images.unsplash.com/photo-1587614382346-4ec70e388b28?auto=format&fit=crop&w=900&q=80',
      title: 'Online Counseling',
      shortTitle: 'Online Therapy',
      subtitle: 'Professional Support From Wherever You Feel Comfortable.',
      summary: 'Access confidential counseling from a private, comfortable location through scheduled online sessions.',
      description:
        'Online therapy makes consistent mental health care accessible across schedules and locations. Sessions follow the same ethical, confidential standards as our in-person practice.',
      focusAreas: [
        'Flexible scheduling across work & travel',
        'Private video consultations from home',
        'Continuity of care during life moves',
        'Individual, couples, & stress counseling'
      ],
      expectations: [
        'Private link sent prior to your session',
        '45–50 min structured video consultation',
        'Guidance on setting up a quiet space',
        'Subject to privacy, suitability & regional rules'
      ],
      duration: '45–50 min',
      format: 'Online Video',
      cta: 'Book Online Session'
    },
    {
      id: 'service-grief',
      num: '10',
      image: 'https://images.unsplash.com/photo-1508672019048-805c876b67e2?auto=format&fit=crop&w=900&q=80',
      title: 'Grief & Loss Counseling',
      shortTitle: 'Grief & Loss',
      summary: 'Compassionate space to process loss, major life changes, and shifting emotions without timelines.',
      subtitle: 'You Don’t Have to Navigate Loss Alone.',
      description:
        'Grief is deeply personal and rarely linear. Counseling provides a steady, respectful space to process bereavement, relationship endings, or major life shifts at your own pace.',
      focusAreas: [
        'Loss of a loved one',
        'Major life or health transitions',
        'Relationship or career endings',
        'Emotional adjustment & isolation'
      ],
      expectations: [
        'Unrushed, compassionate listening',
        'Support for complex or delayed grief',
        'Healthy ways to honor memory & change'
      ],
      duration: '45–50 min',
      format: 'In-Person & Online',
      cta: 'Schedule Grief Support'
    }
  ],

  conditions: [
    { category: 'Anxiety', areas: 'Generalized anxiety, social anxiety, excessive worrying, panic concerns', serviceId: 'service-anxiety' },
    { category: 'Mood', areas: 'Depression, persistent low mood, loss of motivation, emotional fatigue', serviceId: 'service-depression' },
    { category: 'Stress', areas: 'Workplace stress, burnout, perfectionism, daily overwhelm', serviceId: 'service-stress' },
    { category: 'Relationships', areas: 'Partner conflict, communication issues, trust repair, emotional distance', serviceId: 'service-couples' },
    { category: 'Emotional Health', areas: 'Anger management, emotional regulation, overwhelm', serviceId: 'service-individual' },
    { category: 'Trauma', areas: 'Trauma-related emotional distress, hypervigilance, safety concerns', serviceId: 'service-trauma' },
    { category: 'Life Changes', areas: 'Grief and loss, relocation, career transitions, adjustment', serviceId: 'service-individual' },
    { category: 'Self-Development', areas: 'Confidence, low self-esteem, personal boundaries, identity', serviceId: 'service-individual' },
    { category: 'Family', areas: 'Parenting dynamics, generational differences, family disagreements', serviceId: 'service-family' },
    { category: 'Youth', areas: 'Academic pressure, peer concerns, social anxiety in teens', serviceId: 'service-teen' }
  ],

  approaches: [
    {
      id: 'cbt',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80',
      name: 'Cognitive Behavioral Therapy (CBT)',
      summary: 'Identifying and understanding connections between thoughts, emotions, and behaviors to build practical coping shifts.',
      bestFor: 'Anxiety, low mood, overthinking, stress patterns'
    },
    {
      id: 'person-centered',
      image: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=800&q=80',
      name: 'Person-Centered Therapy',
      summary: 'Creating a supportive, non-judgmental environment built around empathy, acceptance, and genuine understanding.',
      bestFor: 'Self-exploration, self-esteem, life transitions'
    },
    {
      id: 'mindfulness',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
      name: 'Mindfulness-Based Approaches',
      summary: 'Developing grounded awareness of thoughts, bodily sensations, and present-moment experiences without overwhelm.',
      bestFor: 'Stress, burnout, emotional regulation, panic'
    },
    {
      id: 'sfbt',
      image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80',
      name: 'Solution-Focused Brief Therapy',
      summary: 'Exploring existing strengths, practical solutions, and achievable, step-by-step goals for everyday life.',
      bestFor: 'Goal clarity, workplace challenges, short-term focus'
    },
    {
      id: 'eft',
      image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80',
      name: 'Emotion-Focused & Family Systems',
      summary: 'Understanding attachment, emotional needs, and relational dynamics within couples and family units.',
      bestFor: 'Couples counseling, family conflict, relational repair'
    },
    {
      id: 'psychoeducation',
      image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80',
      name: 'Psychoeducation & Stress Management',
      summary: 'Clear, accessible education about how stress, emotions, and nervous system responses work in daily life.',
      bestFor: 'First-time clients, teens, burnout recovery'
    }
  ],

  therapists: [
    {
      id: 'dr-ananya-mehta',
      name: 'Dr. Ananya Mehta',
      image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=700&q=80',
      initials: 'AM',
      title: 'Clinical Psychologist',
      credentials: 'M.Phil. Clinical Psychology · RCI Registered (Placeholder)',
      experience: '9+ years clinical practice',
      languages: ['English', 'Hindi'],
      formats: ['In-Person', 'Online'],
      specialties: ['Anxiety & Stress Management', 'Depression Counseling', 'Individual Therapy', 'Trauma-Informed Care'],
      philosophy:
        'I believe every person deserves to be heard, respected, and supported. My goal is to create a safe, steady environment where clients can explore their experiences and work toward meaningful change.',
      bio: 'Dr. Ananya Mehta works with adults navigating anxiety, persistent low mood, life transitions, and burnout using evidence-informed CBT and mindfulness-based frameworks.'
    },
    {
      id: 'rohan-kapoor',
      name: 'Rohan Kapoor',
      image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=700&q=80',
      initials: 'RK',
      title: 'Counseling Psychologist',
      credentials: 'M.Sc. Counseling Psychology · Certified CBT Practitioner (Placeholder)',
      experience: '6+ years counseling practice',
      languages: ['English', 'Hindi', 'Punjabi'],
      formats: ['In-Person', 'Online'],
      specialties: ['Stress & Burnout', 'Individual Therapy', 'Emotional Regulation', 'Personal Development'],
      philosophy:
        'Therapy is not about fixing what is broken—it is about understanding your patterns with curiosity and building practical tools that fit your real life.',
      bio: 'Rohan supports working professionals, creatives, and young adults dealing with workplace stress, imposter feelings, and emotional exhaustion.'
    },
    {
      id: 'meera-nair',
      name: 'Meera Nair',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=700&q=80',
      initials: 'MN',
      title: 'Marriage & Family Therapist',
      credentials: 'M.A. Applied Psychology · Family Systems Training (Placeholder)',
      experience: '8+ years relational therapy',
      languages: ['English', 'Malayalam', 'Hindi'],
      formats: ['In-Person', 'Online'],
      specialties: ['Couples Counseling', 'Family Therapy', 'Teen & Adolescent Counseling', 'Conflict Resolution'],
      philosophy:
        'Healthy relationships grow when every voice feels safe enough to be honest. I help couples and families move from defensiveness toward genuine understanding.',
      bio: 'Meera specializes in couples communication, parent-teen dynamics, and helping families navigate major transitions with empathy and clarity.'
    }
  ],

  testimonials: [
    {
      quote:
        'I finally felt comfortable talking about things I had been keeping to myself. The sessions helped me understand my emotions better.',
      author: 'Anonymous Client',
      context: 'Individual Therapy (Illustrative Placeholder)'
    },
    {
      quote:
        'The counseling experience helped us communicate more openly and approach difficult conversations differently.',
      author: 'Couples Counseling Client',
      context: 'Couples Counseling (Illustrative Placeholder)'
    },
    {
      quote:
        'I appreciated the supportive environment and practical strategies I could apply in everyday life.',
      author: 'Anonymous Client',
      context: 'Stress & Anxiety Support (Illustrative Placeholder)'
    }
  ],

  fees: [
    { service: 'Initial Consultation', duration: '45–60 min', fee: '₹1,800' },
    { service: 'Individual Therapy', duration: '45–50 min', fee: '₹1,800' },
    { service: 'Couples Counseling', duration: '60 min', fee: '₹2,600' },
    { service: 'Family Therapy', duration: '60 min', fee: '₹2,800' },
    { service: 'Teen & Adolescent Counseling', duration: '45–50 min', fee: '₹1,800' },
    { service: 'Online Therapy', duration: '45–50 min', fee: '₹1,800' },
    { service: 'Follow-up Session', duration: '45–50 min', fee: '₹1,800' }
  ],

  paymentInfo: {
    methods: 'UPI, Credit/Debit Card, Net Banking, or Clinic Cash',
    timing: 'Confirmed prior to or upon session completion as agreed',
    cancellation: '24-hour advance notice requested for rescheduling or cancellations',
    insurance: 'Invoices provided for reimbursement where eligible under your policy',
    reducedFee: 'Limited sliding-scale / reduced-fee slots available upon inquiry'
  },

  blogPosts: [
    {
      id: 'understanding-anxiety',
      image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
      category: 'Anxiety & Stress',
      readTime: '5 min read',
      title: 'Understanding Anxiety: Signs, Symptoms, and Support.',
      excerpt: 'How everyday worry differs from persistent anxiety, and gentle first steps to ground an overactive nervous system.',
      content: [
        'Anxiety is a natural human response to perceived uncertainty or threat. In short bursts, it helps us prepare and stay alert. However, when worry becomes constant, intrusive, or physically exhausting, it can start interfering with sleep, focus, and relationships.',
        'Common signs include racing thoughts, muscle tension, difficulty concentrating, restlessness, and avoiding situations that feel unpredictable. Many people also experience physical cues like a tight chest or shallow breathing.',
        'Supportive counseling focuses on identifying your specific triggers, untangling catastrophic thought loops, and practicing regulation tools—such as paced breathing and cognitive reframing—at a manageable pace.'
      ]
    },
    {
      id: 'first-therapy-session',
      image: 'https://images.unsplash.com/photo-1573497620053-ea5300f94f21?auto=format&fit=crop&w=800&q=80',
      category: 'Therapy Education',
      readTime: '4 min read',
      title: 'What Happens During Your First Therapy Session?',
      excerpt: 'A calm, transparent walkthrough of what to expect when you walk in or join your first online consultation.',
      content: [
        'Walking into your first session can feel unfamiliar, and it is completely normal not to know where to begin. You do not need to have a rehearsed story or clinical vocabulary.',
        'Your therapist will start by explaining confidentiality, answering any questions you have, and inviting you to share what brought you here at a pace that feels comfortable.',
        'Together, you will begin outlining gentle goals and deciding what kind of support feels most helpful moving forward.'
      ]
    },
    {
      id: 'manage-everyday-stress',
      image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&w=800&q=80',
      category: 'Anxiety & Stress',
      readTime: '6 min read',
      title: '10 Practical Ways to Manage Everyday Stress.',
      excerpt: 'Small, realistic shifts in boundaries, attention, and daily recovery that reduce cumulative mental load.',
      content: [
        'Stress rarely disappears all at once; instead, it becomes manageable when we build small recovery rituals into ordinary days.',
        'Start with micro-transitions between work and home, protect 15 minutes of screen-free decompression, name what is within your control versus what is not, and notice early physical tension before burnout sets in.',
        'When daily stress feels chronic, speaking with a counselor can help you untangle deeper perfectionism or boundary habits.'
      ]
    },
    {
      id: 'sadness-vs-depression',
      image: 'https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&w=800&q=80',
      category: 'Depression & Mood',
      readTime: '5 min read',
      title: 'Understanding the Difference Between Sadness and Depression.',
      excerpt: 'Why temporary grief or disappointment differs from persistent low mood, and when reaching out can help.',
      content: [
        'Sadness is a healthy emotional response to disappointment or loss—it usually ebbs and flows and responds to comfort or time.',
        'Persistent low mood or depression often feels heavier and lingers for weeks, affecting sleep, appetite, energy, concentration, and interest in things you usually care about.',
        'Recognizing the difference is not about self-diagnosing; it is about giving yourself permission to seek compassionate, professional support.'
      ]
    },
    {
      id: 'healthy-emotional-boundaries',
      image: 'https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=800&q=80',
      category: 'Relationships',
      readTime: '5 min read',
      title: 'How to Build Healthy Emotional Boundaries.',
      excerpt: 'Why boundaries are not walls—they are clear, respectful agreements that protect both connection and energy.',
      content: [
        'Many people worry that setting boundaries means being selfish or pushing loved ones away. In reality, clear boundaries prevent quiet resentment and make relationships more honest.',
        'A healthy boundary sounds like: "I care about talking this through, and I need twenty minutes to catch my breath first," or "I’m offline after 8 PM so I can rest."',
        'Therapy provides a safe practice ground to identify where your energy is stretched thin and rehearse calm, respectful communication.'
      ]
    },
    {
      id: 'mindfulness-mental-wellbeing',
      image: 'https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=800&q=80',
      category: 'Mindfulness',
      readTime: '4 min read',
      title: 'How Mindfulness Can Support Mental Well-Being.',
      excerpt: 'Moving beyond perfectionistic meditation myths to practical, everyday present-moment awareness.',
      content: [
        'Mindfulness does not require emptying your mind or sitting silently for an hour. At its core, it is simply noticing what you are experiencing right now—without immediately judging it.',
        'Even a 60-second pause to notice your feet on the floor and three slow exhales can interrupt a spiral of anxious anticipation.',
        'Note: General mindfulness exercises are educational and are not a substitute for individualized professional care.'
      ]
    }
  ],

  faqs: [
    {
      category: 'General Information',
      q: 'What is mental health therapy?',
      a: 'Mental health therapy is a professional process that helps individuals explore emotional, psychological, behavioral, and relationship-related concerns in a confidential, supportive setting.'
    },
    {
      category: 'General Information',
      q: 'Who should consider counseling?',
      a: 'Anyone experiencing emotional difficulties, stress, relationship problems, life transitions, or seeking personal growth may consider counseling.'
    },
    {
      category: 'Appointment Process',
      q: 'What happens during the first therapy session?',
      a: 'The first session generally involves discussing your concerns, background, expectations, and therapy goals—at a pace that feels comfortable for you.'
    },
    {
      category: 'Therapy Services',
      q: 'How long does therapy take?',
      a: 'The duration depends on individual needs, goals, the type of therapy, and progress. Your therapist will review progress with you regularly.'
    },
    {
      category: 'Confidentiality',
      q: 'Are therapy sessions confidential?',
      a: 'Therapists maintain confidentiality according to applicable professional and legal requirements. Certain exceptions may apply, including serious safety concerns and legal obligations.'
    },
    {
      category: 'Online Counseling',
      q: 'Can I attend therapy online?',
      a: 'Yes, online sessions may be available depending on location, suitability, and therapist availability.'
    },
    {
      category: 'General Information',
      q: 'Do I need a diagnosis before booking?',
      a: 'No. You can seek counseling without having a formal mental health diagnosis.'
    },
    {
      category: 'Appointment Process',
      q: 'Can I change my therapist?',
      a: 'You can discuss your preferences with the practice if you feel another therapist may be a better fit.'
    },
    {
      category: 'Therapy Services',
      q: 'What if I feel uncomfortable during therapy?',
      a: 'You can communicate your concerns, ask questions, and discuss changes to the pace or approach at any time.'
    },
    {
      category: 'Therapy Services',
      q: 'Can therapy help with relationship problems?',
      a: 'Couples and individual therapy can help people understand communication patterns, relationship difficulties, and emotional needs.'
    },
    {
      category: 'Appointment Process',
      q: 'What should I bring to my first appointment?',
      a: 'Bring any relevant questions, previous assessments if applicable, and information you feel comfortable sharing.'
    },
    {
      category: 'General Information',
      q: 'Is therapy the same as psychiatric treatment?',
      a: 'No. Psychotherapy and counseling are different from psychiatric medical treatment. A psychiatrist is a medical doctor who can assess psychiatric conditions and prescribe medication.'
    },
    {
      category: 'Therapy Services',
      q: 'Can therapy guarantee results?',
      a: 'No. Therapy outcomes vary depending on individual circumstances, treatment suitability, and other factors.'
    },
    {
      category: 'General Information',
      q: 'What if I am experiencing a mental health emergency?',
      a: 'Do not wait for a routine appointment. Contact local emergency services (112) or visit the nearest emergency department. In India, Tele-MANAS provides mental health support at 14416.'
    }
  ],

  policies: {
    privacy: {
      title: 'Privacy Policy',
      updated: 'Effective 2026',
      sections: [
        {
          heading: 'Personal Information & Inquiry Data',
          body: 'We collect only the contact and scheduling details you voluntarily provide when requesting an appointment or sending an inquiry. Please avoid entering sensitive clinical or medical histories in website contact forms.'
        },
        {
          heading: 'How Information Is Used',
          body: 'Your information is used strictly to coordinate appointment scheduling, respond to your questions, and provide requested administrative updates.'
        },
        {
          heading: 'Confidentiality & Clinical Records',
          body: 'Clinical notes and session records are maintained separately in accordance with professional ethical standards and applicable privacy obligations. Certain legal exceptions apply where there is risk of serious harm.'
        }
      ]
    },
    terms: {
      title: 'Terms & Conditions',
      updated: 'Effective 2026',
      sections: [
        {
          heading: 'Educational Information & Medical Disclaimer',
          body: 'Content on this website is provided for general educational and informational purposes only. It is not a substitute for professional psychological assessment, diagnosis, medical advice, or emergency care.'
        },
        {
          heading: 'No Automated Diagnosis',
          body: 'Interactive service navigators, emotional check-ins, and symptom lists help you explore counseling options; they do not constitute a clinical diagnosis or treatment recommendation.'
        },
        {
          heading: 'Professional Scope',
          body: 'Services are provided within each practitioner’s verified qualifications, registration, and scope of practice.'
        }
      ]
    },
    cancellation: {
      title: 'Cancellation & Rescheduling Policy',
      updated: 'Effective 2026',
      sections: [
        {
          heading: '24-Hour Advance Notice',
          body: 'We kindly ask for at least 24 hours’ notice if you need to reschedule or cancel a confirmed appointment so that the time slot can be offered to another client.'
        },
        {
          heading: 'Late Arrivals & Missed Sessions',
          body: 'If you arrive late, your session will still conclude at the scheduled time to respect subsequent appointments. Missed sessions without prior notice may be subject to the clinic’s standard session policy.'
        },
        {
          heading: 'Emergencies & Exceptions',
          body: 'We understand unexpected emergencies happen; please reach out to our team as soon as possible to discuss rescheduling.'
        }
      ]
    }
  }
};
