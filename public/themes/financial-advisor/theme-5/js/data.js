/* ==========================================================================
   ALDER & PARTNERS — Theme 5: Warm Craft
   Editorial Advisory, Household Ledger, Advisor Roster & Scoring Datasets
   ========================================================================== */

window.ALDER_DATA = {
  brand: {
    name: "Alder & Partners",
    tagline: "Fiduciary Financial Advisory",
    sebiReg: "INA000019482",
    cin: "U66190GJ2021PTC126723",
    feeOriginal: 25000,
    feeAnnual: 10000
  },

  dilemmas: [
    {
      id: "prepay-vs-invest",
      tab: "Home Loan vs SIP",
      eyebrow: "01 / DEBT & COMPOUNDING LEDGER",
      headline: "Should I prepay my 8.6% home loan or run a Nifty 50 SIP?",
      sub: "Adjust your outstanding loan and monthly surplus below to test the 10-year post-tax wealth difference before instructing your bank.",
      ctaText: "Open Full Loan Model",
      ctaHref: "calculators.html#loan-prepay"
    },
    {
      id: "tax-regime",
      tab: "Old vs New Tax",
      eyebrow: "02 / FY 2026–27 TAX REGIME AUDIT",
      headline: "Does the Old Regime still beat New Slabs above ₹28 lakh?",
      sub: "Unless HRA, Section 24(b) home loan interest, 80C, and NPS 80CCD(1B) cross the break-even threshold, the New Regime leaves more cash in hand.",
      ctaText: "Run Tax Comparison",
      ctaHref: "calculators.html#tax-regime"
    },
    {
      id: "retire-early",
      tab: "Retire at 50",
      eyebrow: "03 / RETIREMENT RUNWAY & SWP",
      headline: "How much capital funds ₹1.4L/month for 35 years of retirement?",
      sub: "Model medical inflation, dependent milestones, and a 3-bucket withdrawal ladder so a Year-1 market drawdown never disrupts monthly income.",
      ctaText: "Open Corpus Planner",
      ctaHref: "retirement.html"
    },
    {
      id: "family-office",
      tab: "Unify Family Assets",
      eyebrow: "04 / CONSOLIDATED HOUSEHOLD LEDGER",
      headline: "Where is our family's true XIRR across 14+ brokers and folios?",
      sub: "Pull demat equities, Direct & Regular mutual funds, ESOPs, PMS, and senior-citizen FDs into one tax-reconciled ledger.",
      ctaText: "Inspect Family Ledger",
      ctaHref: "#family-lens"
    }
  ],

  advisorsRoster: [
    {
      id: "meera",
      name: "Meera Deshpande, CFP®",
      specialty: "Retirement & Debt Architecture",
      experience: "11 yrs · 340+ Household Plans",
      note: "Specialises in mortgage prepayment sequencing, 3-bucket retirement drawdowns, and salaried family cashflows.",
      slots: ["Mon · 10:30 AM", "Tue · 04:00 PM", "Thu · 11:30 AM"]
    },
    {
      id: "raghav",
      name: "Raghavendra Iyer, CFA",
      specialty: "Direct Equity, ESOPs & PMS",
      experience: "13 yrs · Ex-Institutional Desk",
      note: "Focuses on RSU concentration limits, Regular-to-Direct mutual fund migrations, and low-turnover core indexing.",
      slots: ["Tue · 11:00 AM", "Wed · 03:30 PM", "Fri · 05:00 PM"]
    },
    {
      id: "kabir",
      name: "Kabir Malhotra, CA",
      specialty: "HUF, Tax Harvesting & Trusts",
      experience: "9 yrs · Family Office & Tax",
      note: "Structures HUF folios, annual ₹1.25L equity LTCG harvesting, and Will/succession documentation.",
      slots: ["Mon · 04:30 PM", "Wed · 11:00 AM", "Sat · 10:00 AM"]
    }
  ],

  advisoryPillars: [
    {
      id: "income-expense",
      title: "Income & Expense Planning",
      short: "Audits fixed obligations, lifestyle creep, and surplus routing across emergency and goal accounts.",
      badge: "01 · Cashflow",
      deliverables: [
        "Household cashflow audit & savings-rate benchmark",
        "6-to-12 month liquid reserve sizing across sweep FDs/arbitrage",
        "Automated salary-day goal bucket transfers",
        "Quarterly expense drift check-ins"
      ],
      advisorNote: "Most high-income households do not lack earnings; they lose 1.5–2% a year to unallocated cash sitting idle in savings accounts.",
      toolLink: "#cashflow-router",
      toolLabel: "Open Cashflow Router"
    },
    {
      id: "investment",
      title: "Investment Planning",
      short: "Replaces overlapping Regular schemes with low-cost Direct funds, index anchors, and goal-matched debt.",
      badge: "02 · Direct Portfolios",
      deliverables: [
        "Goal-horizon asset allocation policy",
        "Tax-smart Regular-to-Direct mutual fund switch calendar",
        "Portfolio overlap pruning across AMCs",
        "Annual ±5% threshold rebalancing"
      ],
      advisorNote: "Moving ₹50L out of 1% Regular trail plans into Direct schemes retains roughly ₹22L extra compounding over 15 years.",
      toolLink: "calculators.html#mf-commission",
      toolLabel: "Measure Trail Leak"
    },
    {
      id: "insurance",
      title: "Insurance Planning",
      short: "Calculates Human Life Value term cover and audits hospital sub-limits without selling bundled policies.",
      badge: "03 · Protection",
      deliverables: [
        "Term life cover gap based on liabilities & dependents",
        "Base + Super Top-Up health architecture for parents",
        "Paid-up vs surrender math on legacy ULIP/endowment plans",
        "Claim settlement & waiting-period clause review"
      ],
      advisorNote: "Keep protection and compounding separate. Pure term plus comprehensive health cover frees real surplus for equity.",
      toolLink: "scoring.html#term-insurance",
      toolLabel: "Inspect Policy Scores"
    },
    {
      id: "tax",
      title: "Income Tax Planning",
      short: "Optimizes Old vs New slabs, executes annual ₹1.25L LTCG harvesting, and schedules advance tax.",
      badge: "04 · Tax Alpha",
      deliverables: [
        "Old vs New tax regime break-even model",
        "Pre-March ₹1.25L Equity LTCG tax harvesting",
        "ESOP/RSU vesting & foreign asset disclosure prep",
        "Spouse & HUF PAN capital-gain coordination"
      ],
      advisorNote: "Annual LTCG harvesting locks in ₹15,625/year of permanent tax savings per adult PAN without changing market exposure.",
      toolLink: "calculators.html#tax-harvesting",
      toolLabel: "Run Tax Harvester"
    },
    {
      id: "loan",
      title: "Loan Planning",
      short: "Evaluates home, education, and business loans to balance interest savings against investment growth.",
      badge: "05 · Debt Strategy",
      deliverables: [
        "Repo-linked spread & refinancing audit",
        "Prepay vs invest break-even by marginal tax slab",
        "Overdraft-linked mortgage liquidity setup",
        "1-extra-EMI-per-year tenure compression schedule"
      ],
      advisorNote: "Adding just one extra EMI every year on a 20-year mortgage cuts roughly 3.5 years off the loan without straining monthly cash.",
      toolLink: "calculators.html#loan-prepay",
      toolLabel: "Model Prepayment"
    },
    {
      id: "estate",
      title: "Will & Estate Planning",
      short: "Standardizes nominations across demat/MF folios and delivers a legally reviewed Will within the annual fee.",
      badge: "06 · Succession",
      deliverables: [
        "Complete nominee & joint-holding audit",
        "Legally vetted Will drafting included in plan",
        "Private trust suitability review for HNI assets",
        "Encrypted emergency family asset dossier"
      ],
      advisorNote: "Clean nominations and a clear Will prevent years of legal freeze for dependents across demat, bank, and property records.",
      toolLink: "#membership",
      toolLabel: "Included in Plan"
    },
    {
      id: "retirement",
      title: "Retirement Planning",
      short: "Builds an inflation-adjusted freedom corpus and post-retirement SWP ladder across EPF, NPS, and equity.",
      badge: "07 · Longevity",
      deliverables: [
        "Age-by-age corpus & healthcare inflation projection",
        "3-Bucket withdrawal sequence (Cash, Debt, Growth)",
        "NPS Tier-I vs EPF vs Equity MF post-tax split",
        "Senior citizen SCSS & RBI bond laddering"
      ],
      advisorNote: "Protecting the first 5 years of retirement from forced equity selling matters more than chasing an extra 1% return.",
      toolLink: "retirement.html",
      toolLabel: "Open Corpus Planner"
    }
  ],

  calculatorsList: [
    {
      id: "retirement-corpus",
      title: "Retirement Corpus Calculator",
      badge: "Updated",
      badgeType: "warm",
      desc: "Model inflation-adjusted retirement corpus, monthly SIP, and 35-year drawdown curve.",
      href: "retirement.html",
      embedKey: "retirement"
    },
    {
      id: "tax-harvesting",
      title: "Tax Harvesting Calculator",
      badge: "New",
      badgeType: "sage",
      desc: "Calculate how much equity LTCG to book tax-free within the ₹1.25L annual limit.",
      href: "calculators.html#tax-harvesting",
      embedKey: "harvest"
    },
    {
      id: "nps-epf-mf",
      title: "NPS vs EPF vs Mutual Fund",
      badge: "New",
      badgeType: "sage",
      desc: "Compare post-tax corpus, lock-in liquidity, and annuity rules across all three.",
      href: "calculators.html#nps-epf-mf",
      embedKey: "nps"
    },
    {
      id: "gratuity",
      title: "Gratuity Calculator",
      badge: "New",
      badgeType: "sage",
      desc: "Compute statutory gratuity payout and tax-exempt ceiling on job transitions.",
      href: "calculators.html#gratuity",
      embedKey: "gratuity"
    },
    {
      id: "loan-prepay",
      title: "Loan Prepayment Calculator",
      badge: "Popular",
      badgeType: "clay",
      desc: "See exact interest saved, months cut off tenure, and equity opportunity cost.",
      href: "calculators.html#loan-prepay",
      embedKey: "loan"
    },
    {
      id: "advance-tax",
      title: "Advance Tax Calculator",
      badge: "",
      badgeType: "",
      desc: "Quarter-by-quarter June, Sept, Dec & March advance tax installments.",
      href: "calculators.html#advance-tax",
      embedKey: "advance"
    },
    {
      id: "tax-regime",
      title: "Old vs New Tax Regime",
      badge: "Updated",
      badgeType: "warm",
      desc: "FY 2026–27 comparison factoring 80C, 80D, HRA, home loan, and NPS deductions.",
      href: "calculators.html#tax-regime",
      embedKey: "regime"
    },
    {
      id: "mf-commission",
      title: "MF Commission Calculator",
      badge: "Audit",
      badgeType: "clay",
      desc: "Measure wealth lost to 1% Regular trail commissions vs Direct plans.",
      href: "calculators.html#mf-commission",
      embedKey: "commission"
    },
    {
      id: "floating-rate",
      title: "Floating Interest Rate",
      badge: "",
      badgeType: "",
      desc: "Simulate RBI repo-rate changes on your monthly EMI and loan balance.",
      href: "calculators.html#floating-rate",
      embedKey: "floating"
    }
  ],

  familyMembers: [
    {
      id: "kulkarni-family",
      name: "Kulkarni Family Consolidated",
      role: "4 PANs · 19 Accounts",
      netWorth: "₹14.82 Cr",
      xirr: "+16.4%",
      accounts: 19,
      allocation: { Equity: 58, Debt: 22, Gold: 8, RealEstate: 12 },
      brokers: ["Zerodha", "HDFC MF Direct", "WhiteOak PMS", "SBI PPF & NPS"],
      note: "Pruned from 16 overlapping schemes to 6 core Direct funds; saving ₹1.88L/yr in trail fees."
    },
    {
      id: "sid",
      name: "Siddharth Kulkarni",
      role: "Engineering VP · Age 39",
      netWorth: "₹6.94 Cr",
      xirr: "+18.1%",
      accounts: 8,
      allocation: { Equity: 72, Debt: 16, Gold: 6, RealEstate: 6 },
      brokers: ["Zerodha Equities", "ICICI Pru MF", "Employer RSUs"],
      note: "Automated quarterly RSU sale caps single-company stock exposure below 12%."
    },
    {
      id: "nivedita",
      name: "Nivedita Kulkarni",
      role: "Principal Architect · Age 37",
      netWorth: "₹4.18 Cr",
      xirr: "+15.2%",
      accounts: 6,
      allocation: { Equity: 54, Debt: 28, Gold: 10, RealEstate: 8 },
      brokers: ["Kotak Securities", "Parag Parikh Direct", "NPS Tier-I"],
      note: "Uses Section 44ADA presumptive filing paired with ₹50K NPS 80CCD(1B) and PPF."
    },
    {
      id: "parents",
      name: "Parents Retirement Corpus",
      role: "Senior Citizens · Age 67 & 64",
      netWorth: "₹2.45 Cr",
      xirr: "+9.8%",
      accounts: 3,
      allocation: { Equity: 24, Debt: 64, Gold: 12, RealEstate: 0 },
      brokers: ["SCSS Post Office", "RBI Floating Bonds", "Conservative Hybrid"],
      note: "Delivers ₹1.42L/month inflation-adjusted pension with ₹25L medical reserve."
    },
    {
      id: "huf",
      name: "Kulkarni HUF & Trust",
      role: "Independent Tax Entity",
      netWorth: "₹1.25 Cr",
      xirr: "+14.9%",
      accounts: 2,
      allocation: { Equity: 65, Debt: 25, Gold: 10, RealEstate: 0 },
      brokers: ["Avendus AIF", "Sovereign Gold Bonds"],
      note: "Utilizes separate basic exemption slab compounding toward higher-education goals."
    }
  ],

  scoringRankings: {
    "mutual-funds": {
      label: "Mutual Funds",
      subtitle: "Direct Equity & Flexi-Cap Funds ranked on 5Y Rolling Alpha, Expense Ratio & Downside Capture",
      items: [
        { name: "Parag Parikh Flexi Cap (Direct)", category: "Flexi Cap", score: 94, metric1Label: "5Y Rolling", metric1: "21.8%", metric2Label: "TER", metric2: "0.63%", verdict: "Core Anchor" },
        { name: "HDFC Mid-Cap Opportunities (Direct)", category: "Mid Cap", score: 91, metric1Label: "5Y Rolling", metric1: "24.6%", metric2Label: "TER", metric2: "0.76%", verdict: "Satellite Growth" },
        { name: "UTI Nifty 50 Index (Direct)", category: "Large Cap Index", score: 90, metric1Label: "Tracking Err", metric1: "0.04%", metric2Label: "TER", metric2: "0.18%", verdict: "Low-Cost Core" },
        { name: "ICICI Pru Balanced Advantage (Direct)", category: "Hybrid DAA", score: 87, metric1Label: "5Y Rolling", metric1: "14.4%", metric2Label: "Downside", metric2: "0.52x", verdict: "Volatility Buffer" }
      ]
    },
    "term-insurance": {
      label: "Term Insurance",
      subtitle: "Pure Protection Policies scored on 3-Year Claim Settlement Ratio, Solvency & Rider Flexibility",
      items: [
        { name: "HDFC Life Click 2 Protect Super", category: "Pure Term", score: 93, metric1Label: "CSR (3Y)", metric1: "99.5%", metric2Label: "Solvency", metric2: "1.92x", verdict: "Primary Pick" },
        { name: "ICICI Pru iProtect Smart", category: "Pure Term", score: 91, metric1Label: "CSR (3Y)", metric1: "99.2%", metric2Label: "Crit. Illness", metric2: "34 Illnesses", verdict: "Strong Riders" },
        { name: "Max Life Smart Secure Plus", category: "Pure Term", score: 90, metric1Label: "CSR (3Y)", metric1: "99.6%", metric2Label: "Terminal Ben.", metric2: "Included", verdict: "High Settlement" },
        { name: "Tata AIA Sampoorna Raksha", category: "Pure Term", score: 88, metric1Label: "CSR (3Y)", metric1: "99.1%", metric2Label: "Solvency", metric2: "2.04x", verdict: "High Solvency" }
      ]
    },
    "health-insurance": {
      label: "Health Insurance",
      subtitle: "Medical Covers rated on Zero Room-Rent Capping, Restoration & Claim Ratio",
      items: [
        { name: "HDFC Ergo Optima Secure", category: "Comprehensive", score: 95, metric1Label: "2X Day-1", metric1: "Yes", metric2Label: "Room Cap", metric2: "None", verdict: "Benchmark Cover" },
        { name: "ICICI Lombard Elevate", category: "Customizable", score: 91, metric1Label: "Infinite Care", metric1: "Optional", metric2Label: "Claim Ratio", metric2: "98.4%", verdict: "Flexible Plan" },
        { name: "Niva Bupa ReAssure 2.0", category: "Family Floater", score: 89, metric1Label: "Age Lock", metric1: "Until Claim", metric2Label: "Bonus", metric2: "Up to 10X", verdict: "Young Families" },
        { name: "Care Supreme", category: "Value Floater", score: 85, metric1Label: "Bonus", metric1: "Up to 500%", metric2Label: "Co-Pay", metric2: "0%", verdict: "Budget Pick" }
      ]
    },
    "home-loans": {
      label: "Home Loans",
      subtitle: "Repo-Linked Loans scored on Spread Transparency, Overdraft Facility & Prepayment Terms",
      items: [
        { name: "SBI Maxgain Home Loan OD", category: "Overdraft Linked", score: 93, metric1Label: "Eff. Rate", metric1: "8.50%", metric2Label: "Prepay Fee", metric2: "₹0", verdict: "Best Liquidity" },
        { name: "HDFC Bank Repo-Linked Loan", category: "EBLR Standard", score: 90, metric1Label: "Eff. Rate", metric1: "8.55%", metric2Label: "Reset", metric2: "Quarterly", verdict: "Fast Disbursal" },
        { name: "ICICI Bank Home Loan", category: "EBLR Standard", score: 88, metric1Label: "Eff. Rate", metric1: "8.65%", metric2Label: "Servicing", metric2: "Digital", verdict: "Smooth Track" },
        { name: "Bank of Baroda Advantage", category: "Overdraft Linked", score: 87, metric1Label: "Eff. Rate", metric1: "8.45%", metric2Label: "Spread", metric2: "Repo + 1.95%", verdict: "Lowest Rate" }
      ]
    },
    "nps": {
      label: "NPS Pension Funds",
      subtitle: "Tier-I Scheme E & C Funds evaluated on 5-Year Net Returns & Cost Efficiency",
      items: [
        { name: "HDFC Pension Management (Scheme E)", category: "Equity Tier-I", score: 94, metric1Label: "5Y Return", metric1: "19.8%", metric2Label: "Mgmt Fee", metric2: "0.09%", verdict: "Consistent Leader" },
        { name: "ICICI Pru Pension Fund (Scheme E)", category: "Equity Tier-I", score: 91, metric1Label: "5Y Return", metric1: "19.1%", metric2Label: "Mgmt Fee", metric2: "0.09%", verdict: "Strong Core" },
        { name: "Kotak Pension Fund (Scheme C)", category: "Corp. Debt", score: 89, metric1Label: "5Y Return", metric1: "8.6%", metric2Label: "Credit", metric2: "AAA Focus", verdict: "Stable Debt" },
        { name: "SBI Pension Fund (Scheme G)", category: "Gilt / Govt Sec", score: 88, metric1Label: "5Y Return", metric1: "8.2%", metric2Label: "Sovereign", metric2: "100%", verdict: "Zero Credit Risk" }
      ]
    }
  },

  testimonials: [
    {
      quote: "Switching from three commission-led bank relationship managers to Alder & Partners saved us ₹1.9 lakh a year in hidden Regular-fund trails and put every family folio in one ledger.",
      name: "Siddharth & Nivedita Kulkarni",
      role: "Engineering VP & Principal Architect · Bengaluru",
      metric: "₹4.2 Cr Consolidated · Score 54 → 88",
      photo: "assets/images/family-wealth.jpg"
    },
    {
      quote: "Our advisor proved with exact post-tax numbers why prepaying only 30% of our 8.5% mortgage while keeping SIPs untouched left us ₹14 lakh richer over 8 years.",
      name: "Vikramaditya Deshmukh",
      role: "Founder, Meridian Logistics · Pune",
      metric: "Debt-Free Roadmap 4.5 Yrs Early",
      photo: "assets/images/couple-milestone.jpg"
    },
    {
      quote: "Realized LTCG, HUF holdings, and my parents' SCSS/bond payouts are finally reconciled before every quarterly tax advance date without messy spreadsheets.",
      name: "Dr. Kavita Subramanian",
      role: "Managing Trustee, Subramanian Family Office · Chennai",
      metric: "14 Accounts Unified · Fee-Only RIA",
      photo: "assets/images/family-office.jpg"
    }
  ],

  insights: [
    {
      id: "prepay-or-invest",
      category: "Debt & Strategy",
      readTime: "6 min read",
      date: "Dec 2026",
      title: "Prepay Your Home Loan or Invest in Nifty 50? The Post-Tax Math",
      excerpt: "When an 8.5% floating mortgage wins for peace of mind versus when systematic equity compounding pulls ahead.",
      image: "assets/images/craft-desk.jpg"
    },
    {
      id: "regular-vs-direct",
      category: "Investment Craft",
      readTime: "5 min read",
      date: "Dec 2026",
      title: "The Quiet 1.1% Leak: Trail Commissions on ₹1 Crore Portfolios",
      excerpt: "A ₹1 Cr portfolio in Regular mutual funds quietly surrenders ₹38+ lakh over 15 years. Here is how to migrate cleanly.",
      image: "assets/images/hero-advisory.jpg"
    },
    {
      id: "retirement-buckets",
      category: "Retirement",
      readTime: "8 min read",
      date: "Nov 2026",
      title: "The 3-Bucket Retirement Blueprint for Year-One Market Crashes",
      excerpt: "How 2 years of cash, 6 years of short-duration debt, and growth equity protect your monthly retirement income.",
      image: "assets/images/family-wealth.jpg"
    },
    {
      id: "tax-harvesting-guide",
      category: "Tax Planning",
      readTime: "4 min read",
      date: "Nov 2026",
      title: "Harvesting ₹1.25 Lakh Tax-Free LTCG Before March 31",
      excerpt: "Exact execution steps across adult family PANs to step up your equity cost basis without losing market exposure.",
      image: "assets/images/family-office.jpg"
    }
  ],

  wealthDnaQuestions: [
    {
      q: "When equity markets drop 18% in two months, what is your immediate instinct?",
      options: [
        { text: "Pause SIPs and move to fixed deposits until headlines calm down.", score: 8 },
        { text: "Check my emergency buffer first and stay on schedule with SIPs.", score: 17 },
        { text: "Deploy pre-allocated dry powder systematically across index funds.", score: 20 }
      ]
    },
    {
      q: "How do you track where your household surplus goes each month?",
      options: [
        { text: "I check my bank balance at month-end and save what remains.", score: 7 },
        { text: "My SIPs auto-debit on the 5th, though bonuses sit idle in savings.", score: 15 },
        { text: "Every rupee has a named goal bucket, tax plan, and rebalance date.", score: 20 }
      ]
    },
    {
      q: "If you receive a ₹15 lakh annual bonus tomorrow, how do you allocate it?",
      options: [
        { text: "Keep it in savings or buy an endowment plan suggested by my bank.", score: 6 },
        { text: "Split roughly between lifestyle, loan prepay, and a mutual fund.", score: 15 },
        { text: "Run post-tax loan vs equity math, rebalance asset weights & harvest tax.", score: 20 }
      ]
    },
    {
      q: "How consolidated is your family's insurance, nominations, and Will readiness?",
      options: [
        { text: "Employer health cover only; no personal term plan or Will yet.", score: 6 },
        { text: "Personal term & health policies exist, though nominees aren't uniform.", score: 14 },
        { text: "Pure term + super top-up health, updated nominees & registered Will.", score: 20 }
      ]
    },
    {
      q: "How do you select mutual funds, PMS, or debt instruments?",
      options: [
        { text: "Recent 1-year top performers or bank relationship manager picks.", score: 7 },
        { text: "Direct plans mostly, though I hold 9–12 overlapping funds.", score: 14 },
        { text: "Low-cost Direct core + disciplined style split aligned to horizons.", score: 20 }
      ]
    }
  ]
};
