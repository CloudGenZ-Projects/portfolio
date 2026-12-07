/**
 * Comprehensive Medical Spa Content & Data Registry
 * Shared across all 4 distinct Medical Spa UI concepts:
 * - Theme 1: AURELIA (Luxury Editorial)
 * - Theme 2: SKINLAB (Modern Clinical Technology)
 * - Theme 3: ÉLAN (Immersive Lifestyle Storytelling)
 * - Theme 4: VÉRA (Bold Contemporary Aesthetic Brand)
 */

window.MEDSPA_DATA = {
  clinicDefaults: {
    address: '420 Promenade Way, Suite 300, Beverly Hills, CA 90210',
    phone: '(310) 555-0194',
    email: 'concierge@medspa-aesthetic.example',
    hours: 'Mon–Fri: 9:00 AM – 6:30 PM · Sat: 10:00 AM – 4:00 PM · Sun: Closed',
    parking: 'Complimentary valet and subterranean self-parking available via Promenade Way.',
    landmarks: 'Located two blocks south of Wilshire Boulevard, adjacent to the Botanical Pavilion.',
    accessibility: 'Step-free elevator access, ADA-compliant treatment suites, and accessible restrooms.',
    social: ['Instagram', 'Facebook', 'YouTube', 'TikTok']
  },

  homepage: {
    hero: {
      headline: 'Reveal Your Natural Beauty. Restore Your Confidence.',
      subheadline: 'Experience the perfect balance of advanced medical aesthetics, personalized skincare, and rejuvenating treatments. Our expert team combines medical expertise with modern technology to help you look refreshed, feel confident, and achieve naturally beautiful results.',
      supporting: 'From advanced skin rejuvenation and facial treatments to body contouring and anti-aging solutions, we provide personalized aesthetic experiences designed around your unique goals.',
      ctaPrimary: 'Book Your Consultation',
      ctaSecondary: 'Explore Our Treatments',
      trustIndicators: [
        'Personalized Treatment Plans',
        'Advanced Aesthetic Technology',
        'Experienced Medical Professionals',
        'Patient-Centered Care'
      ]
    },
    welcome: {
      heading: 'Beauty Meets Science. Wellness Meets Expertise.',
      paragraphs: [
        'Welcome to our medical spa, where medical expertise meets the art of aesthetic enhancement.',
        'We believe that aesthetic care should never be about changing who you are. It should be about helping you feel comfortable, confident, and refreshed in your own skin.',
        'Our medical spa offers a carefully selected range of non-surgical aesthetic treatments, advanced skincare solutions, and rejuvenating procedures. Every treatment begins with understanding your concerns, evaluating your needs, and creating a personalized approach.',
        'Whether you are looking to improve skin texture, soften visible signs of aging, restore facial radiance, or enhance your overall appearance, our team is here to guide you.'
      ],
      cta: 'Discover Our Approach'
    },
    signatureIntro: {
      heading: 'Advanced Treatments. Beautifully Personalized Results.',
      description: 'Discover our comprehensive collection of medical aesthetic treatments designed to address different skin, facial, and body concerns.'
    },
    whyChooseUs: {
      heading: 'Your Beauty. Your Goals. Our Expertise.',
      description: 'Choosing an aesthetic provider is a personal decision. We focus on making every step of your experience comfortable, transparent, and professionally guided.',
      benefits: [
        { title: 'Personalized Care', text: 'Every treatment plan is developed around your individual concerns and aesthetic goals.' },
        { title: 'Qualified Professionals', text: 'Treatments are provided by appropriately trained and licensed professionals within their scope of practice.' },
        { title: 'Modern Technology', text: 'We use carefully selected aesthetic equipment and treatment approaches.' },
        { title: 'Patient Safety', text: 'Your health, suitability, and treatment safety remain our priorities.' },
        { title: 'Transparent Guidance', text: 'We explain procedures, expected outcomes, limitations, costs, and possible risks.' },
        { title: 'Ongoing Support', text: 'We provide appropriate aftercare guidance and follow-up recommendations.' }
      ]
    },
    journey: {
      heading: 'A Thoughtful Approach to Your Aesthetic Journey.',
      steps: [
        { step: '01', title: 'Book Your Consultation', desc: 'Schedule an appointment and tell us about your skin, facial, or body concerns.' },
        { step: '02', title: 'Personalized Assessment', desc: 'Our qualified professional reviews your medical history, concerns, and treatment suitability.' },
        { step: '03', title: 'Customized Treatment Plan', desc: 'Receive recommendations based on your goals, eligibility, and preferences.' },
        { step: '04', title: 'Your Treatment Experience', desc: 'Proceed with the agreed treatment after informed consent and appropriate preparation.' },
        { step: '05', title: 'Aftercare & Follow-Up', desc: 'Receive recovery instructions and follow-up guidance to monitor your progress.' }
      ]
    },
    promoCta: {
      headline: 'Your Next Chapter of Confidence Starts Here.',
      description: "Whether you're exploring aesthetic treatments for the first time or continuing your skincare journey, we're here to help you make informed decisions.",
      ctaPrimary: 'Book Your Consultation',
      ctaSecondary: 'Contact Our Team'
    }
  },

  categories: [
    {
      id: 'injectables',
      code: 'A',
      name: 'Injectables & Facial Aesthetics',
      shortName: 'Facial Rejuvenation',
      summary: 'Refresh your appearance with treatments designed to improve skin quality, address visible aging, and support a naturally refreshed look.',
      highlights: 'Botox, dermal fillers, skin boosters, facial rejuvenation.'
    },
    {
      id: 'skin-rejuvenation',
      code: 'B',
      name: 'Skin Rejuvenation',
      shortName: 'Skin Rejuvenation',
      summary: 'Improve the appearance of uneven skin tone, fine lines, texture, and other visible skin concerns.',
      highlights: 'Chemical peels, microneedling, laser skin resurfacing.'
    },
    {
      id: 'medical-facials',
      code: 'C',
      name: 'Medical Facials',
      shortName: 'Medical Facials',
      summary: 'Experience professional facial treatments that cleanse, exfoliate, hydrate, and refresh your skin.',
      highlights: 'HydraFacial, deep cleansing facials, customized facials.'
    },
    {
      id: 'laser-treatments',
      code: 'D',
      name: 'Laser Treatments',
      shortName: 'Laser Hair Removal',
      summary: 'Reduce unwanted hair and address targeted pigmentation with personalized laser treatments suitable for different areas of the body.',
      highlights: 'Facial, underarms, legs, arms, bikini and full-body areas.'
    },
    {
      id: 'body-contouring',
      code: 'E',
      name: 'Body Contouring & Skin Tightening',
      shortName: 'Body Contouring',
      summary: 'Explore non-surgical aesthetic options designed to improve body appearance and address selected areas of concern.',
      highlights: 'Non-invasive body sculpting and skin tightening.'
    },
    {
      id: 'wellness',
      code: 'F',
      name: 'Wellness & Rejuvenation',
      shortName: 'Wellness & Rejuvenation',
      summary: 'Explore medically supervised wellness services tailored to individual needs and eligibility.',
      highlights: 'IV hydration, wellness consultations and selected wellness services.'
    }
  ],

  treatments: [
    // Category A — Injectables & Facial Aesthetics
    {
      id: 'botox',
      number: '01',
      categoryId: 'injectables',
      categoryName: 'Injectables & Facial Aesthetics',
      name: 'Botox / Neuromodulator Treatments',
      shortDesc: 'Neuromodulator treatments use prescription products to temporarily relax selected facial muscles, helping soften the appearance of certain expression lines and wrinkles.',
      startingPrice: 'From $14 / unit',
      downtime: 'Minimal (0–24 hours)',
      duration: '15–30 minutes',
      sessions: '1 session; maintenance every 3–4 months',
      heroHeadline: 'A Refreshed Look Starts With Personalized Care.',
      heroDesc: 'Discover how neuromodulator treatments may help soften the appearance of expression lines while maintaining natural facial movement and balance.',
      about: 'Neuromodulators are prescription injectable medications administered in precise, targeted doses to temporarily reduce the activity of specific muscles responsible for dynamic expression lines. Treatment begins with an individual facial anatomy evaluation to preserve authentic expression.',
      benefits: ['Softens dynamic wrinkles', 'Creates a refreshed appearance', 'Offers a non-surgical treatment option', 'Quick in-clinic appointment with minimal disruption'],
      areas: ['Forehead lines', 'Frown lines (glabella)', "Crow's feet", 'Selected lower-face areas', 'Other medically appropriate areas'],
      candidacy: 'Suitable for adults seeking to soften expression lines who have no neuromuscular disorders, allergies to formulation components, or active infection at the injection site. Not recommended during pregnancy or breastfeeding. Individual medical evaluation is required.',
      expect: {
        before: 'Avoid blood-thinning supplements if advised by your physician; arrive with clean skin.',
        during: 'Targeted micro-injections performed by a licensed medical professional after facial mapping.',
        after: 'Remain upright for 4 hours, avoid rubbing treated areas, and skip strenuous exercise for 24 hours.',
        recovery: 'Mild pinpoint redness or slight swelling typically resolves within hours.'
      },
      resultsDuration: 'Initial softening typically appears within 3–5 days, with full effect around 14 days. Results generally last 3–4 months depending on metabolism and muscle strength.',
      risks: 'Temporary bruising, swelling, mild headache, localized tenderness, or unintended muscle relaxation (such as temporary eyelid heaviness). Seek medical attention for any unusual symptoms or allergic reactions.',
      faqs: [
        { q: 'Will my face look frozen after Botox?', a: 'When dosed conservatively and tailored to your anatomy, neuromodulators soften lines while preserving natural facial expression.' },
        { q: 'How long does the appointment take?', a: 'Most neuromodulator visits take 15 to 30 minutes, including facial assessment.' },
        { q: 'When will I see results?', a: 'Gradual softening begins in 3 to 5 days, reaching peak effect at approximately 2 weeks.' },
        { q: 'Is there any downtime?', a: 'Most patients return to normal daily activities immediately while following basic 24-hour aftercare.' },
        { q: 'How often is maintenance needed?', a: 'Maintenance treatments are commonly scheduled every 3 to 4 months, depending on individual response.' }
      ]
    },
    {
      id: 'dermal-fillers',
      number: '02',
      categoryId: 'injectables',
      categoryName: 'Injectables & Facial Aesthetics',
      name: 'Dermal Fillers',
      shortDesc: 'Dermal fillers are injectable products used to restore or add volume to selected facial areas, improve contour, and soften certain facial lines.',
      startingPrice: 'From $650 / syringe',
      downtime: '2–5 days mild swelling',
      duration: '30–60 minutes',
      sessions: '1 session; maintenance every 6–18 months',
      heroHeadline: 'Balanced Facial Volume, Thoughtfully Restored.',
      heroDesc: 'Hyaluronic acid and biostimulatory formulations designed to support facial structure, contour, and natural proportion.',
      about: 'Dermal fillers are gel-based medical devices placed beneath the skin at carefully selected depths to restore age-related volume loss, refine contours, and soften static creases.',
      benefits: ['Facial volume restoration', 'Selected contour enhancement', 'Improved facial proportions', 'Immediate structural support'],
      areas: ['Lips', 'Cheeks', 'Chin', 'Jawline', 'Nasolabial folds'],
      candidacy: 'Adults in good general health seeking structural support or volume restoration. Contraindicated in pregnancy, breastfeeding, active skin infection, or severe allergies. Requires clinical assessment.',
      expect: {
        before: 'Medical history review, facial proportion mapping, and avoidance of alcohol/blood thinners if cleared.',
        during: 'Topical numbing and precise placement using fine needles or micro-cannulas.',
        after: 'Apply cool compresses gently; avoid intense heat, pressure on treated areas, and vigorous exercise for 24–48 hours.',
        recovery: 'Mild swelling or bruising may persist for several days before settling.'
      },
      resultsDuration: 'Visible immediately upon placement, with final integration over 2–4 weeks. Longevity ranges from 6 to 18+ months depending on product and area.',
      risks: 'Important: Injectable fillers carry risks, including bruising, swelling, asymmetry, nodules, infection, and rare vascular complications. Treatment requires an appropriately qualified medical professional.',
      faqs: [
        { q: 'Are dermal fillers reversible?', a: 'Hyaluronic acid fillers can be dissolved with hyaluronidase if clinically indicated.' },
        { q: 'How much filler will I need?', a: 'Volume requirements are determined during your in-person facial assessment based on proportion and goals.' },
        { q: 'Do filler treatments hurt?', a: 'Topical anesthetic and lidocaine-containing formulations help keep discomfort minimal.' },
        { q: 'What is the difference between Botox and fillers?', a: 'Neuromodulators relax muscle movement, while dermal fillers restore physical volume and contour.' },
        { q: 'When should I book before a major event?', a: 'We recommend scheduling at least 2 to 4 weeks prior to allow any swelling or bruising to resolve.' }
      ]
    },
    {
      id: 'lip-enhancement',
      number: '03',
      categoryId: 'injectables',
      categoryName: 'Injectables & Facial Aesthetics',
      name: 'Lip Enhancement',
      shortDesc: 'Lip enhancement is a personalized aesthetic treatment designed to improve lip volume, definition, and symmetry while maintaining facial balance.',
      startingPrice: 'From $650',
      downtime: '2–4 days swelling',
      duration: '30–45 minutes',
      sessions: '1 session; maintenance 6–12 months',
      heroHeadline: 'Subtle Definition. Balanced Lip Proportion.',
      heroDesc: 'Tailored lip artistry focused on hydration, border definition, and harmonious facial balance.',
      about: 'Lip enhancement utilizes soft, flexible hyaluronic acid fillers to hydrate lip tissue, refine the vermilion border, and restore or add balanced volume.',
      benefits: ['Lip volume enhancement', 'Lip border definition', 'Improved lip proportions', 'Personalized lip shaping'],
      areas: ['Upper lip', 'Lower lip', 'Vermilion border', 'Cupid’s bow', 'Oral commissures'],
      candidacy: 'Ideal for patients wanting subtle hydration or balanced volume. Patients with a history of cold sores may require antiviral prophylaxis. Not suitable during pregnancy or breastfeeding.',
      expect: {
        before: 'Consultation to align on natural proportions and medical suitability.',
        during: 'Dental block or topical numbing followed by gentle micro-aliquot placement.',
        after: 'Keep lips clean, avoid hot beverages for 24 hours, and sleep slightly elevated.',
        recovery: 'Lips are vascular and typically swell for 48–72 hours before revealing the refined shape.'
      },
      resultsDuration: 'Settled results appear around 14 days and typically last 6 to 12 months.',
      risks: 'Swelling, bruising, tenderness, asymmetry, lumpiness, or rare vascular occlusion requiring immediate medical management.',
      faqs: [
        { q: 'Can I achieve a very natural look?', a: 'Yes. Conservative dosing focuses on hydration and border support without overfilling.' },
        { q: 'How long does lip swelling last?', a: 'Most noticeable swelling subsides within 2 to 4 days.' },
        { q: 'Can I wear lipstick afterward?', a: 'Wait at least 24 hours before applying lip products to reduce infection risk.' },
        { q: 'What if I get cold sores?', a: 'Inform your provider during consultation so preventative medication can be considered.' },
        { q: 'How long do results last?', a: 'Typically 6 to 12 months depending on metabolism and product selection.' }
      ]
    },
    {
      id: 'skin-boosters',
      number: '04',
      categoryId: 'injectables',
      categoryName: 'Injectables & Facial Aesthetics',
      name: 'Skin Boosters',
      shortDesc: 'Skin booster treatments use injectable formulations to improve selected aspects of skin hydration, texture, and appearance.',
      startingPrice: 'From $450',
      downtime: '24–48 hours',
      duration: '30–45 minutes',
      sessions: '2–3 sessions spaced 4 weeks apart',
      heroHeadline: 'Deep Dermal Hydration From Within.',
      heroDesc: 'Micro-droplet hyaluronic acid and skin-conditioning injectables to support elasticity, luminosity, and smooth texture.',
      about: 'Unlike volumizing fillers, skin boosters disperse micro-droplets of hydrating hyaluronic acid across the dermis to improve skin quality, bounce, and surface smoothness without altering facial contours.',
      benefits: ['Deep dermal hydration', 'Smoother surface texture', 'Enhanced skin luminosity', 'Supports elasticity without added bulk'],
      areas: ['Facial skin', 'Neck', 'Décolletage', 'Other suitable areas'],
      candidacy: 'Suitable for dull, dehydrated, or crepey skin across face, neck, or chest. Requires medical screening and is not performed during pregnancy or breastfeeding.',
      expect: {
        before: 'Topical numbing cream applied for 20–30 minutes.',
        during: 'Series of superficial micro-injections across the treatment zone.',
        after: 'Avoid makeup, saunas, and active skincare acids for 24 hours.',
        recovery: 'Small visible micro-bumps typically flatten within 12–36 hours.'
      },
      resultsDuration: 'Progressive glow and hydration develop over 2–4 weeks; maintenance every 6 months is common.',
      risks: 'Temporary redness, pinpoint bruising, mild swelling, or localized bumps.',
      faqs: [
        { q: 'Do skin boosters change my face shape?', a: 'No. They hydrate and improve skin quality rather than adding structural volume.' },
        { q: 'How many sessions are recommended?', a: 'A series of 2 to 3 sessions spaced 4 weeks apart is commonly advised.' },
        { q: 'Can they be used on the neck and chest?', a: 'Yes, neck and décolletage are popular areas for skin booster hydration.' },
        { q: 'When do bumps go away?', a: 'Superficial micro-papules usually smooth out within 24 to 48 hours.' },
        { q: 'Can I combine this with microneedling?', a: 'Your provider can sequence treatments safely based on your skin barrier.' }
      ]
    },

    // Category B — Skin Rejuvenation
    {
      id: 'microneedling',
      number: '05',
      categoryId: 'skin-rejuvenation',
      categoryName: 'Skin Rejuvenation',
      name: 'Microneedling',
      shortDesc: "Microneedling is a minimally invasive skin treatment that creates controlled micro-injuries to stimulate the skin's natural repair response.",
      startingPrice: 'From $199',
      downtime: '24–72 hours redness',
      duration: '45–60 minutes',
      sessions: '3–6 sessions spaced 4–6 weeks apart',
      heroHeadline: 'Activate Your Skin’s Natural Renewal.',
      heroDesc: 'Precision collagen induction therapy to refine texture, soften fine lines, and improve the appearance of acne scars.',
      about: 'Medical microneedling uses sterile, oscillating micro-needles at customized depths to trigger the body’s wound-healing cascade, promoting new collagen and elastin synthesis.',
      benefits: ['Supports collagen remodeling', 'Improves skin texture', 'Helps improve the appearance of selected scars', 'Refines the look of enlarged pores'],
      areas: ['Full face', 'Neck', 'Décolletage', 'Selected scar areas'],
      candidacy: 'Appropriate for most skin tones seeking texture refinement or scar improvement. Not suitable over active acne breakouts, keloid-prone skin, or active infections.',
      expect: {
        before: 'Discontinue retinoids and exfoliating acids 3–5 days prior.',
        during: 'Topical anesthetic followed by systematic gliding of the sterile microneedling device.',
        after: 'Use gentle cleanser, hydrating serum, and mineral SPF; avoid sun exposure for 72 hours.',
        recovery: 'Skin appears flushed (similar to mild sunburn) for 24–48 hours.'
      },
      resultsDuration: 'Initial glow within 1–2 weeks; collagen remodeling continues over 4–12 weeks.',
      risks: 'Temporary erythema, mild swelling, dryness, flaking, or post-inflammatory pigmentation if sun protection is neglected.',
      faqs: [
        { q: 'Is microneedling safe for darker skin tones?', a: 'Yes, when performed properly without thermal heat, microneedling is suitable across diverse skin tones.' },
        { q: 'How many sessions do I need?', a: 'A series of 3 to 6 treatments spaced 4 to 6 weeks apart is typical.' },
        { q: 'Does it hurt?', a: 'Medical-grade topical numbing makes the procedure very tolerable.' },
        { q: 'When can I wear makeup again?', a: 'Usually 24 to 48 hours after treatment once micro-channels have closed.' },
        { q: 'Can microneedling help acne scars?', a: 'Yes, it is widely used to soften the appearance of rolling and atrophic acne scars.' }
      ]
    },
    {
      id: 'chemical-peels',
      number: '06',
      categoryId: 'skin-rejuvenation',
      categoryName: 'Skin Rejuvenation',
      name: 'Chemical Peels',
      shortDesc: 'Chemical peels use professionally selected chemical solutions to exfoliate the skin and improve its overall appearance.',
      startingPrice: 'From $125',
      downtime: '0–7 days depending on depth',
      duration: '30–45 minutes',
      sessions: 'Series of 3–4 peels',
      heroHeadline: 'Controlled Exfoliation. Brighter, Clearer Skin.',
      heroDesc: 'Superficial, medium-depth, and targeted medical peels calibrated to your skin type and tone.',
      about: 'Chemical peels apply regulated acid formulations (such as alpha-hydroxy, beta-hydroxy, or trichloroacetic acids) to accelerate cellular turnover and lift surface pigment.',
      benefits: ['Improve uneven skin tone', 'Address selected pigmentation concerns', 'Improve rough skin texture', 'Reduce the appearance of certain acne marks', 'Refresh dull-looking skin'],
      areas: ['Face', 'Neck', 'Chest', 'Hands', 'Back'],
      candidacy: 'Determined by skin type, Fitzpatrick phototype, medical history, and recent retinoid or isotretinoin use.',
      expect: {
        before: 'Avoid waxing, retinoids, and harsh scrubs for 5–7 days prior.',
        during: 'Degreasing prep followed by timed layered application of the selected peel solution.',
        after: 'Strict broad-spectrum sunscreen, gentle hydration, and never pick peeling skin.',
        recovery: 'Ranges from zero visible flaking (superficial) to 5–7 days of shedding (medium-depth).'
      },
      resultsDuration: 'Brighter tone is noticeable once shedding completes; cumulative improvement across a series.',
      risks: 'Redness, stinging, flaking, dryness, or temporary hyper/hypopigmentation if post-care is not followed.',
      faqs: [
        { q: 'Will my skin visibly peel?', a: 'Superficial peels may cause minimal flaking, while medium-depth peels produce 3–7 days of visible shedding.' },
        { q: 'Which peel depth is right for me?', a: 'The appropriate peel depends on skin type, concerns, medical history, and professional assessment.' },
        { q: 'Can I get a peel in the summer?', a: 'Lighter peels are possible with strict sun protection; deeper peels are often scheduled in cooler months.' },
        { q: 'Can I peel at home instead?', a: 'Medical-grade peels are pH-calibrated and monitored clinically for safety and efficacy.' },
        { q: 'How soon can I exercise?', a: 'Avoid heavy sweating for 24–48 hours to prevent irritation.' }
      ]
    },
    {
      id: 'laser-skin-resurfacing',
      number: '07',
      categoryId: 'skin-rejuvenation',
      categoryName: 'Skin Rejuvenation',
      name: 'Laser Skin Resurfacing',
      shortDesc: 'Laser skin resurfacing uses targeted laser energy to address selected skin concerns and improve skin texture and appearance.',
      startingPrice: 'From $175',
      downtime: '2–7 days depending on modality',
      duration: '30–60 minutes',
      sessions: '1–4 sessions',
      heroHeadline: 'Targeted Light Energy for Renewed Texture.',
      heroDesc: 'Fractional and non-ablative laser protocols tailored to sun damage, fine lines, and acne scarring.',
      about: 'Laser resurfacing delivers controlled thermal columns into the skin to stimulate dermal remodeling and clear sun-damaged surface cells.',
      benefits: ['Targets fine lines', 'Softens selected acne scars', 'Addresses sun damage', 'Improves uneven texture', 'Reduces selected pigmentation concerns'],
      areas: ['Full face', 'Perioral & periorbital zones', 'Neck', 'Chest'],
      candidacy: 'Requires thorough skin phototype evaluation, sun-exposure screening, and medical history review.',
      expect: {
        before: 'Avoid sun tanning and self-tanner for at least 2–4 weeks prior.',
        during: 'Protective eyewear, topical anesthetic, and cooling air during laser pulses.',
        after: 'Apply soothing barrier ointment and strict mineral sun protection.',
        recovery: 'Warmth, redness, and mild bronzing or micro-crusting for 2–7 days.'
      },
      resultsDuration: 'Tone brightens within 2 weeks; textural collagen improvements continue for 3–6 months.',
      risks: 'Erythema, edema, temporary pigment shifts, blistering, or scarring if contraindications are missed.',
      faqs: [
        { q: 'What is fractional laser resurfacing?', a: 'It treats microscopic columns of skin while leaving surrounding tissue intact for faster healing.' },
        { q: 'How many treatments will I need?', a: 'Non-ablative protocols often use 3–4 sessions; more intensive resurfacing may require 1–2.' },
        { q: 'Is it painful?', a: 'Topical numbing and integrated cooling keep treatments comfortable.' },
        { q: 'How long must I avoid sun?', a: 'Strict sun protection is essential for 4 weeks before and after treatment.' },
        { q: 'Who performs laser resurfacing?', a: 'Appropriately trained and credentialed medical professionals within their scope of practice.' }
      ]
    },
    {
      id: 'acne-treatment',
      number: '08',
      categoryId: 'skin-rejuvenation',
      categoryName: 'Skin Rejuvenation',
      name: 'Acne Treatment',
      shortDesc: 'Our acne-focused treatment approach aims to improve the appearance and health of acne-prone skin through individualized skincare and professionally selected treatments.',
      startingPrice: 'From $135',
      downtime: 'Minimal',
      duration: '45 minutes',
      sessions: 'Customized ongoing plan',
      heroHeadline: 'Clearer Skin Through Clinical Strategy.',
      heroDesc: 'Individualized acne protocols combining medical facials, targeted peels, and barrier-safe home care.',
      about: 'Acne management requires balancing sebum control, gentle exfoliation, and inflammation reduction without stripping the skin barrier.',
      benefits: ['Reduces congestion and surface buildup', 'Calms visible inflammation', 'Supports barrier health', 'Helps prevent post-acne marks'],
      areas: ['Face', 'Chest', 'Back', 'Shoulders'],
      candidacy: 'Suitable for mild to moderate acne-prone skin. Severe nodulocystic acne is referred for medical dermatology management when required.',
      expect: {
        before: 'Review of current skincare products and medications.',
        during: 'Targeted cleansing, enzymatic or chemical exfoliation, safe extractions, and calming therapy.',
        after: 'Follow simplified, non-comedogenic home routine.',
        recovery: 'Mild post-extraction redness fades within 24 hours.'
      },
      resultsDuration: 'Clearer texture typically builds over 6–12 weeks of consistent clinical and home care.',
      risks: 'Temporary purging, mild dryness, or sensitivity; medical referral provided when prescription therapy is indicated.',
      faqs: [
        { q: 'Can you prescribe oral acne medications?', a: 'Services may include clinical skincare and procedures, with referral for medical acne management when required.' },
        { q: 'How often should I come in?', a: 'Every 2 to 4 weeks initially, tapering as skin stabilizes.' },
        { q: 'Should I stop my current products?', a: 'Bring your current routine list so your provider can eliminate pore-clogging ingredients.' },
        { q: 'Do extractions cause scarring?', a: 'Professional, sterile extractions performed after proper prep minimize trauma.' },
        { q: 'Can you treat acne scars too?', a: 'Once active breakouts are controlled, microneedling or laser resurfacing can address scarring.' }
      ]
    },
    {
      id: 'hyperpigmentation',
      number: '09',
      categoryId: 'skin-rejuvenation',
      categoryName: 'Skin Rejuvenation',
      name: 'Hyperpigmentation Treatment',
      shortDesc: 'Hyperpigmentation treatments focus on reducing the appearance of uneven skin tone, dark spots, and selected pigmentation concerns.',
      startingPrice: 'From $175',
      downtime: '0–5 days',
      duration: '30–45 minutes',
      sessions: '3–6 sessions',
      heroHeadline: 'Even, Luminous Tone—Safely Addressed.',
      heroDesc: 'Diagnostic-first pigmentation care for sun spots, post-inflammatory marks, and melasma.',
      about: 'Pigmentation requires accurate assessment because some conditions need medical diagnosis rather than cosmetic treatment alone. We tailor peels, pigment-safe lasers, and tyrosinase-inhibiting skincare to your skin tone.',
      benefits: ['Targets sun spots', 'Softens post-inflammatory hyperpigmentation', 'Supports melasma management', 'Brightens uneven skin tone'],
      areas: ['Face', 'Neck', 'Chest', 'Hands'],
      candidacy: 'Requires careful evaluation of pigment depth (epidermal vs. dermal) and sun habits. Suspicious lesions are referred for dermatologic evaluation.',
      expect: {
        before: 'Pre-conditioning with pigment-stabilizing skincare and strict SPF.',
        during: 'Targeted chemical peel or calibrated laser toning.',
        after: 'Daily mineral SPF 30+ and avoidance of heat/UV triggers.',
        recovery: 'Dark spots may temporarily darken before gently lifting over 5–7 days.'
      },
      resultsDuration: 'Gradual brightening over 4–12 weeks with ongoing sun-protection maintenance.',
      risks: 'Rebound pigmentation if exposed to UV/heat or if aggressive energy is used on melasma.',
      faqs: [
        { q: 'Why does melasma need a different approach?', a: 'Melasma is heat- and hormone-sensitive; gentle, non-thermal protocols and strict UV protection are essential.' },
        { q: 'Are all dark spots treated the same?', a: 'No. Sun spots, post-acne marks, and melasma require distinct protocols.' },
        { q: 'Can pigmentation return?', a: 'Without daily broad-spectrum sunscreen, UV exposure can re-trigger melanin production.' },
        { q: 'Do I need a medical diagnosis first?', a: 'Any irregular or changing pigmented lesion requires medical diagnosis prior to cosmetic treatment.' },
        { q: 'How many sessions are needed?', a: 'Most patients complete a series of 3 to 6 spaced visits.' }
      ]
    },

    // Category C — Medical Facials
    {
      id: 'hydrafacial',
      number: '10',
      categoryId: 'medical-facials',
      categoryName: 'Medical Facials',
      name: 'HydraFacial',
      shortDesc: 'HydraFacial is a multi-step facial treatment designed to cleanse, exfoliate, extract impurities, and hydrate the skin.',
      startingPrice: 'From $149',
      downtime: 'Zero downtime',
      duration: '45 minutes',
      sessions: 'Monthly maintenance recommended',
      heroHeadline: 'Cleanse, Extract, Hydrate—All in One Visit.',
      heroDesc: 'Vortex-fusion technology delivering instant radiance with zero downtime.',
      about: 'HydraFacial combines gentle hydro-dermabrasion, painless vortex extractions, and antioxidant-rich peptide serums in a relaxing 5-step clinical facial.',
      benefits: ['Cleansing', 'Gentle exfoliation', 'Painless extraction', 'Deep hydration', 'Antioxidant skin protection'],
      areas: ['Face', 'Neck', 'Décolletage', 'Back'],
      candidacy: 'Safe for nearly all skin types, including sensitive skin. Avoid if allergic to shellfish or aspirin (for salicylic step—alternatives available).',
      expect: {
        before: 'No special prep required; avoid retinoids 48 hours prior if sensitive.',
        during: 'Five relaxing steps using specialized vortex tips.',
        after: 'Immediate healthy glow; safe for events the same day.',
        recovery: 'None—return to normal routine immediately.'
      },
      resultsDuration: 'Immediate luminosity and smooth hydration lasting 1–4 weeks; ideal monthly.',
      risks: 'Mild temporary flushing that resolves within an hour.',
      faqs: [
        { q: 'Is HydraFacial safe before a wedding or event?', a: 'Yes, it is famous for delivering immediate radiance with zero downtime.' },
        { q: 'Does extraction hurt?', a: 'No, vortex suction gently clears pores without manual pinching.' },
        { q: 'How often should I get a HydraFacial?', a: 'Monthly treatments align with your skin’s natural 28-day renewal cycle.' },
        { q: 'Can it be customized for acne or aging?', a: 'Yes, targeted boosters can be added for clarifying or firming focus.' },
        { q: 'Is it safe during pregnancy?', a: 'Pregnancy-safe modifications (omitting salicylic acid) can be discussed with your provider.' }
      ]
    },
    {
      id: 'deep-cleansing-facial',
      number: '11',
      categoryId: 'medical-facials',
      categoryName: 'Medical Facials',
      name: 'Deep Cleansing Facial',
      shortDesc: 'A professional facial designed to cleanse the skin, remove surface buildup, and improve the appearance of congested skin.',
      startingPrice: 'From $115',
      downtime: 'Minimal (mild redness 1–2 hrs)',
      duration: '50 minutes',
      sessions: 'Every 4–6 weeks',
      heroHeadline: 'Reset Congested Skin With Clinical Precision.',
      heroDesc: 'Thorough pore purification, gentle exfoliation, and barrier-restoring hydration.',
      about: 'Ideal for congested, combination, or urban-stressed skin, this treatment pairs clinical skin analysis with thorough cleansing, steam-assisted exfoliation, careful extractions, and a soothing mask.',
      benefits: ['Skin analysis', 'Deep cleansing', 'Exfoliation', 'Appropriate extractions', 'Mask application & moisturization'],
      areas: ['Face', 'Neck'],
      candidacy: 'Suitable for congested, oily, or combination skin types seeking pore clarity.',
      expect: {
        before: 'Skin analysis under clinical lighting.',
        during: 'Cleansing, enzymatic exfoliation, extractions, calming mask, and SPF.',
        after: 'Keep hands off face and use clean pillowcase.',
        recovery: 'Mild pinkness after extractions settles quickly.'
      },
      resultsDuration: 'Immediate clarity and smoother texture for 3–4 weeks.',
      risks: 'Temporary redness or rare minor post-extraction sensitivity.',
      faqs: [
        { q: 'How is this different from a spa facial?', a: 'It uses medical-grade formulations and clinical extraction protocols tailored to your skin barrier.' },
        { q: 'Will extractions leave marks?', a: 'Gentle prep softens sebum so extractions are clean and non-traumatic.' },
        { q: 'Can sensitive skin get a deep cleansing facial?', a: 'Yes, exfoliation strength is adjusted to your tolerance.' },
        { q: 'How long does it take?', a: 'Approximately 50 minutes.' },
        { q: 'Should I wear makeup afterward?', a: 'Wait until the next morning so freshly cleared pores stay clean.' }
      ]
    },
    {
      id: 'oxygen-facial',
      number: '12',
      categoryId: 'medical-facials',
      categoryName: 'Medical Facials',
      name: 'Oxygen Facial',
      shortDesc: 'An oxygen facial is a cosmetic treatment intended to refresh and hydrate the appearance of the skin using specialized products and equipment.',
      startingPrice: 'From $135',
      downtime: 'Zero downtime',
      duration: '45 minutes',
      sessions: 'As needed or monthly',
      heroHeadline: 'Instant Hydration & Dewy Radiance.',
      heroDesc: 'Pressurized oxygen infusion of hyaluronic acid, vitamins, and botanical peptides.',
      about: 'A soothing, non-invasive cosmetic facial that delivers concentrated hydrating serums onto the skin surface using a gentle stream of pressurized oxygen.',
      benefits: ['Immediate plumping hydration', 'Refreshed, dewy finish', 'Gentle enough for reactive skin', 'Zero recovery time'],
      areas: ['Face', 'Neck', 'Décolletage'],
      candidacy: 'Ideal for dry, dull, jet-lagged, or event-ready skin.',
      expect: {
        before: 'Quick skin check.',
        during: 'Cool, soothing misting of vitamin-infused serums.',
        after: 'Immediate glow; makeup applies smoothly.',
        recovery: 'None.'
      },
      resultsDuration: 'Immediate radiance lasting several days to 2 weeks.',
      risks: 'Minimal; rare sensitivity to specific botanical serum ingredients.',
      faqs: [
        { q: 'Is an oxygen facial good before a red-carpet event?', a: 'Yes, it leaves skin immediately hydrated and luminous.' },
        { q: 'Does it involve needles or peeling?', a: 'No, it is completely non-invasive and soothing.' },
        { q: 'Can rosacea-prone skin have this?', a: 'Often yes, as the cool application is calming—subject to provider assessment.' },
        { q: 'How long does it take?', a: 'About 45 minutes.' },
        { q: 'Can it be paired with dermaplaning?', a: 'Yes, gentle exfoliation beforehand enhances serum absorption.' }
      ]
    },
    {
      id: 'customized-facial',
      number: '13',
      categoryId: 'medical-facials',
      categoryName: 'Medical Facials',
      name: 'Customized Facial',
      shortDesc: 'A personalized facial developed around your skin type, concerns, and current skincare needs.',
      startingPrice: 'From $99',
      downtime: 'Zero downtime',
      duration: '50 minutes',
      sessions: 'Monthly',
      heroHeadline: 'Bespoke Skincare, Formulated in Real Time.',
      heroDesc: 'Tailored to hydration, brightening, sensitive skin, acne-prone skin, or anti-aging skincare.',
      about: 'Every skin changes with seasons, stress, and hormones. Your provider selects each cleanser, exfoliant, mask, and serum on the day of your visit.',
      benefits: ['Hydration focus', 'Brightening focus', 'Sensitive skin calming', 'Acne-prone balancing', 'Anti-aging support'],
      areas: ['Face', 'Neck', 'Décolletage'],
      candidacy: 'All skin types; adapted to current barrier status and sensitivities.',
      expect: {
        before: 'Detailed skin consultation.',
        during: 'Curated multi-step clinical facial.',
        after: 'Personalized home routine guidance.',
        recovery: 'None.'
      },
      resultsDuration: 'Immediate comfort and glow; cumulative benefits with monthly care.',
      risks: 'Minimal; formulations are patch-checked for sensitive patients.',
      faqs: [
        { q: 'How do you decide what my skin needs?', a: 'Through a visual and tactile skin analysis at the start of every visit.' },
        { q: 'Is this good for first-time patients?', a: 'Yes, it is an ideal introduction to medical-grade skincare.' },
        { q: 'Can you focus on anti-aging?', a: 'Yes, peptides, antioxidants, and LED therapy can be incorporated.' },
        { q: 'What if my skin is very sensitive?', a: 'We use fragrance-free, barrier-repairing clinical formulas.' },
        { q: 'How much does it cost?', a: 'Starting from $99, with optional targeted enhancements.' }
      ]
    },

    // Category D — Laser Treatments
    {
      id: 'laser-hair-removal',
      number: '14',
      categoryId: 'laser-treatments',
      categoryName: 'Laser Treatments',
      name: 'Laser Hair Removal',
      shortDesc: 'Laser hair removal uses concentrated light energy to target hair follicles and achieve long-term hair reduction.',
      startingPrice: 'From $75 / session',
      downtime: 'Zero downtime',
      duration: '15–60 minutes',
      sessions: '6–8+ sessions spaced 4–8 weeks apart',
      heroHeadline: 'Effortless Smoothness. Dual-Wavelength Precision.',
      heroDesc: 'Targeted follicular reduction safely calibrated for diverse skin tones and body areas.',
      about: 'Concentrated light energy is absorbed by melanin in the hair follicle during its active growth phase, reducing future regrowth over a structured series.',
      benefits: ['Long-term hair reduction', 'Reduced ingrown hairs', 'Fast treatment times', 'Customizable across body zones'],
      areas: ['Face', 'Upper lip', 'Chin', 'Underarms', 'Arms', 'Legs', 'Back', 'Chest', 'Bikini area'],
      candidacy: 'Important: Multiple sessions are generally required. Results vary according to hair color, skin tone, treatment area, and device suitability. Very light/blonde/grey hair has limited response.',
      expect: {
        before: 'Shave the treatment area 24 hours prior; avoid waxing, plucking, or tanning for 4 weeks.',
        during: 'Cooling tip or cryogen spray protects skin while laser pulses target follicles.',
        after: 'Apply soothing aloe/SPF; avoid hot baths or sun exposure for 48 hours.',
        recovery: 'Mild perifollicular redness fades within a few hours.'
      },
      resultsDuration: 'Progressive hair thinning after each session; 6–8+ sessions typical, with occasional maintenance.',
      risks: 'Temporary redness, follicular swelling, or rare pigment changes/burns if treated over tanned skin.',
      faqs: [
        { q: 'Why do I need multiple sessions?', a: 'Laser targets hair in its active anagen growth phase, and hairs cycle through phases at different times.' },
        { q: 'Can I wax between sessions?', a: 'No. Shaving is allowed, but waxing or plucking removes the follicle target.' },
        { q: 'Is it safe for darker skin tones?', a: 'Yes, specific wavelengths (such as Nd:YAG 1064nm) are designed for darker skin phototypes.' },
        { q: 'Is hair removal permanent?', a: 'It achieves long-term hair reduction; occasional touch-up sessions may be needed.' },
        { q: 'Does it hurt?', a: 'Most describe a quick warm snap mitigated by integrated cooling.' }
      ]
    },
    {
      id: 'laser-pigmentation',
      number: '15',
      categoryId: 'laser-treatments',
      categoryName: 'Laser Treatments',
      name: 'Laser Pigmentation Treatment',
      shortDesc: 'Targeted laser procedures may help improve selected pigmentation concerns following a professional skin assessment.',
      startingPrice: 'From $195',
      downtime: '1–5 days',
      duration: '30 minutes',
      sessions: '2–4 sessions',
      heroHeadline: 'Precision Light for Targeted Discoloration.',
      heroDesc: 'Selective photothermolysis designed to break up discrete sun spots and uneven pigment.',
      about: 'Specialized laser wavelengths selectively target excess melanin clusters without harming surrounding tissue, allowing the body to clear fragmented pigment.',
      benefits: ['Targets discrete sun spots', 'Improves overall tone clarity', 'Minimal disruption to surrounding skin'],
      areas: ['Face', 'Chest', 'Shoulders', 'Hands'],
      candidacy: 'Requires prior clinical skin assessment to confirm benign cosmetic pigment and safe phototype.',
      expect: {
        before: 'Strict sun avoidance for 4 weeks prior.',
        during: 'Targeted pulses with protective eyewear.',
        after: 'Daily mineral SPF 30+ and gentle cleansing.',
        recovery: 'Pigment spots darken slightly ("coffee-ground" look) before flaking off in 5–7 days.'
      },
      resultsDuration: 'Clearer tone visible after 1–2 weeks; maintenance depends on sun protection.',
      risks: 'Temporary darkening, mild swelling, or rebound hyperpigmentation if exposed to UV.',
      faqs: [
        { q: 'Why do spots get darker right after?', a: 'That indicates the melanin has absorbed the energy and is rising to the surface to shed.' },
        { q: 'Is this safe for melasma?', a: 'Melasma requires specialized assessment; some lasers can worsen it if too much heat is generated.' },
        { q: 'How many sessions are typical?', a: 'Usually 2 to 4 sessions spaced 4 weeks apart.' },
        { q: 'Can you treat hands and chest?', a: 'Yes, sun spots on hands and décolletage respond well.' },
        { q: 'Do I need a skin check first?', a: 'Yes, any suspicious lesion must be evaluated medically before laser treatment.' }
      ]
    },
    {
      id: 'tattoo-removal',
      number: '16',
      categoryId: 'laser-treatments',
      categoryName: 'Laser Treatments',
      name: 'Tattoo Removal',
      shortDesc: 'Laser tattoo removal uses specialized laser technology to break down tattoo pigments over multiple sessions.',
      startingPrice: 'From $150 / session',
      downtime: '3–7 days healing',
      duration: '15–30 minutes',
      sessions: '6–12+ sessions spaced 6–8 weeks apart',
      heroHeadline: 'Fade Unwanted Ink Safely & Progressively.',
      heroDesc: 'Multi-wavelength Q-switched and picosecond laser pulses engineered to fragment ink particles.',
      about: 'Rapid laser pulses shatter tattoo ink into microscopic particles that your body’s lymphatic system gradually clears over the weeks following each visit.',
      benefits: ['Targets black and multi-color inks', 'Progressive fading or lightening for cover-ups', 'Preserves surrounding skin integrity'],
      areas: ['Arms', 'Legs', 'Back', 'Chest', 'Wrist & Ankle'],
      candidacy: 'Treatment response depends on tattoo color, depth, age, location, and individual skin characteristics.',
      expect: {
        before: 'Area assessment, ink color evaluation, and topical numbing.',
        during: 'Rapid laser passes with cooling air.',
        after: 'Keep clean, apply ointment, and keep covered from sun.',
        recovery: 'Temporary frosting, redness, swelling, or minor blistering as skin heals.'
      },
      resultsDuration: 'Gradual fading between sessions over 6–12+ months.',
      risks: 'Temporary hypopigmentation, hyperpigmentation, blistering, or textural change.',
      faqs: [
        { q: 'Can all ink colors be removed?', a: 'Black ink responds fastest; blues, greens, and yellows require specific wavelengths and more sessions.' },
        { q: 'How many sessions will it take?', a: 'Typically 6 to 12+ sessions depending on ink density, depth, and age.' },
        { q: 'Why wait 6–8 weeks between sessions?', a: 'Your immune system needs time to clear the fragmented ink particles.' },
        { q: 'Can I just fade it for a cover-up?', a: 'Yes, 2 to 4 sessions often lighten dark ink enough for a new design.' },
        { q: 'Is it painful?', a: 'Topical numbing and cold air significantly improve comfort.' }
      ]
    },

    // Category E — Body Contouring & Skin Tightening
    {
      id: 'body-contouring',
      number: '17',
      categoryId: 'body-contouring',
      categoryName: 'Body Contouring & Skin Tightening',
      name: 'Non-Surgical Body Contouring',
      shortDesc: 'Non-surgical body contouring procedures are designed to address selected localized areas of body fat or improve body appearance without traditional surgery.',
      startingPrice: 'From $250',
      downtime: 'Zero to minimal',
      duration: '30–60 minutes',
      sessions: 'Series of 4–6 sessions',
      heroHeadline: 'Sculpt & Refine Without Surgery.',
      heroDesc: 'Targeted non-invasive modalities for stubborn localized areas—without incisions or anesthesia.',
      about: 'Non-surgical body contouring complements a healthy lifestyle by targeting localized pockets of fat or muscle tone in areas resistant to diet and exercise.',
      benefits: ['Non-surgical approach', 'No general anesthesia', 'Targets stubborn localized areas', 'Minimal disruption to daily routine'],
      areas: ['Abdomen', 'Flanks', 'Thighs', 'Upper arms', 'Selected body areas'],
      candidacy: 'Best suited for individuals near their target weight seeking localized refinement rather than weight loss.',
      expect: {
        before: 'Body assessment, measurements, and goal alignment.',
        during: 'Applicators placed comfortably over the target zone.',
        after: 'Hydrate well and maintain balanced activity.',
        recovery: 'Mild temporary numbness, warmth, or tenderness.'
      },
      resultsDuration: 'Gradual contour refinement over 6–12 weeks.',
      risks: 'Temporary redness, swelling, tenderness, or rare contour irregularities.',
      faqs: [
        { q: 'Is body contouring a weight-loss treatment?', a: 'No. It targets localized pockets of tissue and works best alongside healthy habits.' },
        { q: 'How many sessions are needed?', a: 'Most protocols involve 4 to 6 sessions.' },
        { q: 'When will I see changes?', a: 'Natural clearance and tightening occur gradually over 6 to 12 weeks.' },
        { q: 'Can I return to work right away?', a: 'Yes, non-surgical contouring has minimal to no downtime.' },
        { q: 'Are results permanent?', a: 'Maintaining stable weight helps preserve contour improvements.' }
      ]
    },
    {
      id: 'rf-skin-tightening',
      number: '18',
      categoryId: 'body-contouring',
      categoryName: 'Body Contouring & Skin Tightening',
      name: 'Radiofrequency Skin Tightening',
      shortDesc: 'Radiofrequency treatments use controlled energy to heat deeper skin tissues and support collagen remodeling.',
      startingPrice: 'From $225',
      downtime: 'Zero downtime',
      duration: '45 minutes',
      sessions: '3–6 sessions',
      heroHeadline: 'Thermal Collagen Remodeling for Firmer Skin.',
      heroDesc: 'Controlled deep-dermal heating to support firmness on face, neck, and body.',
      about: 'Radiofrequency delivers uniform thermal energy to the dermis, causing immediate collagen fiber contraction and stimulating long-term neocollagenesis.',
      benefits: ['Supports collagen remodeling', 'Improves mild laxity', 'Comfortable warming sensation', 'Safe across skin tones'],
      areas: ['Facial skin', 'Neck', 'Abdomen', 'Arms', 'Thighs'],
      candidacy: 'Ideal for mild-to-moderate skin laxity. Not suitable with pacemakers, metal implants in the zone, or pregnancy.',
      expect: {
        before: 'Remove jewelry and apply conductive gel.',
        during: 'Continuous temperature-monitored gliding handpiece.',
        after: 'Immediate return to daily activities.',
        recovery: 'Mild warmth and flush lasting 1–2 hours.'
      },
      resultsDuration: 'Progressive firming over 8–12 weeks.',
      risks: 'Temporary erythema, mild swelling, or rare thermal sensitivity.',
      faqs: [
        { q: 'What does RF feel like?', a: 'A warm, relaxing massage-like sensation.' },
        { q: 'Is it safe for darker skin?', a: 'Yes, radiofrequency is color-blind and does not target melanin.' },
        { q: 'How many treatments do I need?', a: 'A series of 3 to 6 sessions is typical.' },
        { q: 'Can it replace a surgical facelift?', a: 'No, it is best for mild-to-moderate laxity and preventative firming.' },
        { q: 'Can I combine RF with microneedling?', a: 'Yes, they can be scheduled strategically by your provider.' }
      ]
    },
    {
      id: 'cellulite-treatments',
      number: '19',
      categoryId: 'body-contouring',
      categoryName: 'Body Contouring & Skin Tightening',
      name: 'Cellulite Treatments',
      shortDesc: 'Explore selected non-surgical aesthetic procedures designed to improve the appearance of cellulite and uneven skin texture.',
      startingPrice: 'From $250',
      downtime: 'Minimal',
      duration: '45 minutes',
      sessions: 'Series of 4–6 sessions',
      heroHeadline: 'Smoother Body Texture & Dimple Refinement.',
      heroDesc: 'Targeted non-surgical protocols addressing fibrous septae, circulation, and skin firmness.',
      about: 'Cellulite arises from structural connective bands beneath the skin. Non-surgical modalities combine thermal tightening and mechanical stimulation to smooth surface dimpling.',
      benefits: ['Improves uneven skin texture', 'Supports local microcirculation', 'Firms overlying skin'],
      areas: ['Thighs', 'Buttocks', 'Hips'],
      candidacy: 'Adults seeking non-surgical improvement in mild-to-moderate cellulite appearance.',
      expect: {
        before: 'Assessment of skin laxity and dimple patterns.',
        during: 'Targeted energy and/or acoustic/mechanical therapy.',
        after: 'Hydrate and stay active.',
        recovery: 'Mild redness or tenderness for 24 hours.'
      },
      resultsDuration: 'Gradual smoothing across a 4–6 session series with periodic maintenance.',
      risks: 'Temporary bruising, mild tenderness, or transient redness.',
      faqs: [
        { q: 'Can cellulite be permanently cured?', a: 'No treatment permanently eliminates cellulite, but non-surgical protocols visibly smooth texture.' },
        { q: 'How many sessions are required?', a: 'Typically 4 to 6 weekly or biweekly visits.' },
        { q: 'Does weight loss remove cellulite?', a: 'Not always, as cellulite is structural rather than purely fat-related.' },
        { q: 'Is there downtime?', a: 'Minimal to none.' },
        { q: 'When do results show?', a: 'Most notice smoother texture midway through the series.' }
      ]
    },
    {
      id: 'skin-tightening',
      number: '20',
      categoryId: 'body-contouring',
      categoryName: 'Body Contouring & Skin Tightening',
      name: 'Skin Tightening',
      shortDesc: 'Personalized skin-tightening treatments use selected technologies to address mild skin laxity and improve skin appearance.',
      startingPrice: 'From $225',
      downtime: 'Minimal',
      duration: '45–60 minutes',
      sessions: '2–4 sessions',
      heroHeadline: 'Restore Subtle Lift & Resilient Tone.',
      heroDesc: 'Device-based energy treatments calibrated for jawline, neck, and post-weight-loss laxity.',
      about: 'Combines ultrasound, radiofrequency, or infrared technologies to stimulate deep structural collagen without surgery.',
      benefits: ['Addresses mild skin laxity', 'Non-surgical lift support', 'Improves skin resilience'],
      areas: ['Jawline', 'Submental (under chin)', 'Neck', 'Abdomen', 'Knees'],
      candidacy: 'Best for early-to-moderate laxity; requires medical screening.',
      expect: {
        before: 'Skin elasticity evaluation.',
        during: 'Measured energy delivery to targeted depths.',
        after: 'Normal skincare and sun protection.',
        recovery: 'Mild warmth or slight puffiness for 24–48 hours.'
      },
      resultsDuration: 'Collagen remodeling peaks at 2–3 months.',
      risks: 'Temporary redness, tenderness, or mild swelling.',
      faqs: [
        { q: 'Which technology is best for me?', a: 'Your provider selects RF or ultrasound based on tissue thickness and area.' },
        { q: 'Is it painful?', a: 'Comfort measures keep warming sensations manageable.' },
        { q: 'How long do results last?', a: 'Often 12 months or longer with maintenance.' },
        { q: 'Can I do this after weight loss?', a: 'Yes, mild post-weight-loss laxity responds well.' },
        { q: 'Is there any scarring?', a: 'No, all treatments are non-invasive.' }
      ]
    },

    // Category F — Wellness & Rejuvenation
    {
      id: 'iv-hydration',
      number: '21',
      categoryId: 'wellness',
      categoryName: 'Wellness & Rejuvenation',
      name: 'IV Hydration Therapy',
      shortDesc: 'IV hydration therapy delivers fluids directly into the bloodstream under appropriate medical supervision.',
      startingPrice: 'From $165',
      downtime: 'Zero downtime',
      duration: '45 minutes',
      sessions: 'As clinically appropriate',
      heroHeadline: 'Medically Supervised Hydration Support.',
      heroDesc: 'Electrolyte fluids and selected micronutrient formulations administered following health screening.',
      about: 'IV hydration delivers sterile isotonic fluids directly into circulation under medical supervision. IV treatments require medical screening and should not be marketed as cures or guaranteed energy, immunity, or anti-aging solutions.',
      benefits: ['Hydration assessment', 'Medically indicated fluid replacement', 'Selected vitamin formulations where appropriate'],
      areas: ['Systemic intravenous infusion'],
      candidacy: 'Requires medical history screening (renal, cardiac, and allergy check) prior to administration.',
      expect: {
        before: 'Vital signs and medical screening.',
        during: 'Comfortable lounge infusion lasting 30–45 minutes.',
        after: 'Normal daily activity.',
        recovery: 'Minor pinpoint mark at IV site.'
      },
      resultsDuration: 'Immediate fluid replenishment.',
      risks: 'Bruising at IV site, vein irritation, or rare allergic reaction; medical screening required.',
      faqs: [
        { q: 'Do I need medical screening first?', a: 'Yes, every patient undergoes a medical eligibility review prior to IV therapy.' },
        { q: 'Does IV therapy cure fatigue or illness?', a: 'No. IV hydration supports fluid replacement and is not a cure for medical conditions.' },
        { q: 'How long does a drip take?', a: 'Typically 30 to 45 minutes.' },
        { q: 'Who administers the IV?', a: 'Appropriately licensed medical professionals.' },
        { q: 'Can I customize nutrients?', a: 'Formulations are selected based on clinical appropriateness and screening.' }
      ]
    },
    {
      id: 'wellness-consultation',
      number: '22',
      categoryId: 'wellness',
      categoryName: 'Wellness & Rejuvenation',
      name: 'Wellness Consultation',
      shortDesc: 'Our wellness consultations provide an opportunity to discuss your individual wellness goals, lifestyle, and appropriate care options.',
      startingPrice: 'From $75',
      downtime: 'None',
      duration: '45 minutes',
      sessions: 'Initial + follow-ups',
      heroHeadline: 'Whole-Person Guidance for Sustainable Well-Being.',
      heroDesc: 'One-on-one consultations exploring lifestyle, skin health, stress, and medically appropriate wellness options.',
      about: 'A dedicated 45-minute conversation with our clinical team to align internal wellness habits with external aesthetic care.',
      benefits: ['Holistic lifestyle review', 'Personalized care roadmap', 'Evidence-informed guidance', 'Coordination with aesthetic treatments'],
      areas: ['Comprehensive wellness & lifestyle'],
      candidacy: 'Open to new and existing patients seeking structured wellness guidance.',
      expect: {
        before: 'Complete wellness intake questionnaire.',
        during: 'In-depth consultation and goal setting.',
        after: 'Written summary of recommended next steps.',
        recovery: 'None.'
      },
      resultsDuration: 'Clear, actionable wellness plan.',
      risks: 'Consultation only; carries no procedural risk.',
      faqs: [
        { q: 'What is covered in a wellness consultation?', a: 'Lifestyle factors, hydration, skin nutrition, stress, and eligible clinic services.' },
        { q: 'Does this replace my primary care doctor?', a: 'No, it complements primary medical care.' },
        { q: 'Can I book this before aesthetic treatments?', a: 'Yes, many patients start here to build an integrated plan.' },
        { q: 'Are labs required?', a: 'Only if clinically indicated and discussed during your visit.' },
        { q: 'How long is the appointment?', a: '45 minutes.' }
      ]
    },
    {
      id: 'medical-grade-skincare',
      number: '23',
      categoryId: 'wellness',
      categoryName: 'Wellness & Rejuvenation',
      name: 'Medical-Grade Skincare',
      shortDesc: 'Discover professional skincare products and personalized routines selected to support your skin’s needs.',
      startingPrice: 'From $45 / product',
      downtime: 'None',
      duration: '30-min regimen consult',
      sessions: 'Ongoing home care',
      heroHeadline: 'Daily Clinical Formulations That Protect Your Results.',
      heroDesc: 'Evidence-backed cleansers, retinoids, antioxidants, and mineral sunscreens curated for your skin.',
      about: 'In-clinic treatments work best when paired with stabilized, bioavailable home formulations tailored to your skin barrier.',
      benefits: ['Cleansers & Moisturizers', 'Broad-spectrum Sunscreens', 'Retinoid products', 'Antioxidant serums', 'Pigmentation & Acne-focused skincare'],
      areas: ['Daily AM / PM home regimen'],
      candidacy: 'Customized for all skin types, including sensitive, acne-prone, and post-procedure skin.',
      expect: {
        before: 'Bring a list or photos of your current products.',
        during: 'Ingredient audit and streamlined AM/PM routine design.',
        after: 'Gradual introduction of active ingredients.',
        recovery: 'Mild adjustment flaking possible when starting retinoids.'
      },
      resultsDuration: 'Stronger barrier within 2–4 weeks; visible tone and texture gains over 8–12 weeks.',
      risks: 'Mild dryness or irritation if actives are introduced too rapidly.',
      faqs: [
        { q: 'Why medical-grade over retail skincare?', a: 'Clinical lines feature stabilized active concentrations and tested delivery systems.' },
        { q: 'Do I need a 10-step routine?', a: 'No. We prioritize a consistent 3-to-4 step routine you will actually enjoy.' },
        { q: 'Which single product matters most?', a: 'Daily broad-spectrum SPF 30+ sunscreen.' },
        { q: 'Can I use retinoids while pregnant?', a: 'No, retinoids are avoided during pregnancy and breastfeeding.' },
        { q: 'How often should my routine be updated?', a: 'Seasonally or after major treatment milestones.' }
      ]
    }
  ],

  about: {
    heroHeadline: 'Where Medical Expertise Meets Modern Aesthetics.',
    heroDesc: 'At our medical spa, we believe that feeling confident in your appearance begins with feeling confident in your care. Our medical spa brings together professional expertise, advanced aesthetic treatments, and personalized attention to create an experience centered on your individual needs.',
    storyHeading: 'Our Story. Our Philosophy. Our Purpose.',
    storyParagraphs: [
      'Our practice was established with a simple vision: to make professional aesthetic care more personalized, approachable, and patient-focused.',
      'We understand that every individual has different skincare concerns, aesthetic preferences, and expectations. That is why we take the time to understand each patient before recommending a treatment.',
      'Our approach combines clinical assessment, modern aesthetic techniques, and thoughtful patient education.'
    ],
    mission: 'To provide safe, ethical, and personalized medical aesthetic services through professional expertise, evidence-informed practices, and a commitment to patient well-being.',
    vision: 'To become a trusted destination for personalized medical aesthetics, skincare innovation, and confidence-focused patient experiences.',
    coreValues: [
      'Patient Safety',
      'Clinical Integrity',
      'Individualized Care',
      'Professional Excellence',
      'Transparency',
      'Continuous Learning',
      'Respect and Compassion'
    ]
  },

  team: [
    {
      name: 'Dr. Elena Vance, MD',
      initials: 'EV',
      title: 'Medical Director & Aesthetic Physician',
      qualifications: 'Doctor of Medicine (MD), Board-Certified in Internal Medicine',
      license: 'State Medical License #MD-84920 (Verify with Clinic)',
      specialization: 'Facial Anatomy, Neuromodulators & Clinical Safety Protocols',
      experience: '12+ years clinical practice',
      expertise: ['Facial Rejuvenation', 'Vascular Safety', 'Diagnostic Skin Assessment', 'Medical Supervision'],
      bio: 'Dr. Vance oversees all clinical protocols, medical suitability assessments, and injectable safety standards, championing conservative, anatomy-first aesthetic care.'
    },
    {
      name: 'Sophia Laurent, NP-C',
      initials: 'SL',
      title: 'Lead Aesthetic Nurse Practitioner',
      qualifications: 'MSN, Certified Family Nurse Practitioner',
      license: 'NP License #NP-51204 (Verify with Clinic)',
      specialization: 'Dermal Fillers, Lip Balancing & Skin Boosters',
      experience: '9 years in medical aesthetics',
      expertise: ['Lip Enhancement', 'Mid-Face Volume Restoration', 'Biostimulatory Fillers', 'Combination Planning'],
      bio: 'Known for an unhurried consultation style and subtle, balanced outcomes, Sophia focuses on harmonizing facial proportions while preserving natural expression.'
    },
    {
      name: 'Marcus Sterling, PA-C',
      initials: 'MS',
      title: 'Laser & Energy Devices Specialist',
      qualifications: 'MMS, Certified Physician Assistant',
      license: 'PA License #PA-30918 (Verify with Clinic)',
      specialization: 'Laser Resurfacing, Pigmentation & Body Contouring',
      experience: '8 years in dermatologic & laser care',
      expertise: ['Fractional Laser', 'Laser Hair Removal', 'RF Skin Tightening', 'Acne Scar Remodeling'],
      bio: 'Marcus specializes in multi-modality energy devices across diverse skin phototypes, emphasizing conservative energy calibration and barrier protection.'
    },
    {
      name: 'Claire Bennett, LE',
      initials: 'CB',
      title: 'Senior Medical Aesthetician',
      qualifications: 'Licensed Aesthetician, Certified Clinical Skincare Specialist',
      license: 'Esthetician License #LE-77412 (Verify with Clinic)',
      specialization: 'HydraFacial, Chemical Peels & Acne Barrier Care',
      experience: '10 years in clinical skincare',
      expertise: ['Medical Facials', 'Chemical Peels', 'Microneedling', 'Home Regimen Design'],
      bio: 'Claire partners with patients on long-term skin health, translating complex active ingredients into simple, effective daily routines.'
    }
  ],

  newPatient: {
    heroHeadline: 'Your First Visit Starts With Understanding You.',
    heroDesc: 'Whether you are new to medical aesthetics or exploring a new treatment, we want your first experience to feel comfortable, informed, and personalized.',
    steps: [
      { num: '1', title: 'Welcome & Registration', desc: 'Complete your patient registration and provide relevant medical information.' },
      { num: '2', title: 'Consultation', desc: 'Discuss your concerns, expectations, and aesthetic goals.' },
      { num: '3', title: 'Medical Assessment', desc: 'Your provider reviews relevant health history, medications, skin condition, and treatment suitability.' },
      { num: '4', title: 'Personalized Recommendations', desc: 'Receive treatment recommendations, including benefits, limitations, alternatives, risks, and estimated costs.' },
      { num: '5', title: 'Informed Consent', desc: 'You will have an opportunity to ask questions before deciding whether to proceed.' }
    ],
    whatToBring: [
      'Valid identification',
      'Relevant medical records',
      'Current medication list',
      'Previous aesthetic treatment information',
      'Known allergies',
      'Relevant skincare products list'
    ],
    forms: [
      'Patient Registration Form',
      'Medical History Form',
      'Medication & Allergy Form',
      'Skin Assessment Form',
      'Treatment Consent Form',
      'Photography Consent Form',
      'Privacy & Communication Consent'
    ]
  },

  pricing: {
    heroHeadline: 'Transparent Pricing. Personalized Treatment Plans.',
    heroDesc: 'Explore our treatment pricing and discover packages designed around your aesthetic goals. Final pricing is confirmed after consultation and treatment suitability assessment.',
    disclaimer: 'These are editable sample pricing placeholders, not verified market prices.',
    table: [
      { treatment: 'Customized Facial', price: 'From $99' },
      { treatment: 'HydraFacial', price: 'From $149' },
      { treatment: 'Chemical Peel', price: 'From $125' },
      { treatment: 'Microneedling', price: 'From $199' },
      { treatment: 'Laser Hair Removal', price: 'From $75' },
      { treatment: 'Skin Rejuvenation', price: 'From $175' },
      { treatment: 'Body Contouring', price: 'From $250' },
      { treatment: 'Wellness Consultation', price: 'From $75' }
    ],
    packages: [
      {
        name: 'The Radiance Package',
        items: ['Professional facial', 'Skin assessment', 'Personalized skincare recommendations']
      },
      {
        name: 'The Skin Renewal Package',
        items: ['Skin consultation', 'Selected skin rejuvenation treatment', 'Post-treatment skincare guidance']
      },
      {
        name: 'The Smooth Skin Package',
        items: ['Laser hair removal consultation', 'Selected treatment areas', 'Personalized session plan']
      },
      {
        name: 'The Complete Rejuvenation Package',
        items: ['Facial assessment', 'Selected aesthetic treatments', 'Customized skincare recommendations']
      }
    ],
    packagesNote: 'All packages are subject to clinical suitability, applicable regulations, and treatment-specific terms.'
  },

  memberships: {
    heroHeadline: 'Make Self-Care a Part of Your Routine.',
    heroDesc: 'Our membership program is designed to make ongoing skincare and aesthetic care more convenient through structured benefits and exclusive member offerings.',
    plans: [
      {
        name: 'Essential Membership',
        price: '$49/month',
        badge: 'Starter Plan',
        features: [
          'Monthly skincare consultation',
          'Member-only promotions',
          'Priority appointment requests',
          'Exclusive product offers'
        ]
      },
      {
        name: 'Premium Membership',
        price: '$99/month',
        badge: 'Most Popular',
        features: [
          'Essential membership benefits',
          'Selected facial service benefits',
          'Preferred booking access',
          'Personalized skincare reviews'
        ]
      },
      {
        name: 'Elite Membership',
        price: '$199/month',
        badge: 'Comprehensive',
        features: [
          'Premium membership benefits',
          'Selected treatment credits',
          'Priority scheduling',
          'Exclusive member events'
        ]
      }
    ],
    disclaimer: 'Illustrative membership pricing and benefits. Define exclusions, expiry, cancellation, rollover, and clinical eligibility terms before publishing.'
  },

  gallery: {
    heading: 'Real Experiences. Individual Results.',
    subHeading: 'Discover the Possibilities of Personalized Aesthetic Care.',
    description: 'Explore treatment examples that demonstrate individual aesthetic journeys. Every result is unique, and outcomes depend on multiple factors, including skin condition, treatment selection, and individual response.',
    categories: ['All Results', 'Facial Rejuvenation', 'Skin Rejuvenation', 'Acne & Acne Scars', 'Pigmentation', 'Laser Treatments', 'Body Contouring'],
    entries: [
      {
        id: 'case-1',
        category: 'Facial Rejuvenation',
        treatment: 'Neuromodulator & Skin Booster Series',
        interval: '12 Weeks Post-Initial Visit',
        sessions: '1 Neuromodulator + 2 Skin Booster Sessions',
        beforeNote: 'Dynamic forehead expression lines and dehydrated surface texture.',
        afterNote: 'Softened upper-face expression lines with preserved movement and visibly hydrated skin finish.',
        disclaimer: 'Individual results vary. Authentic patient consent required before publishing clinical photography.'
      },
      {
        id: 'case-2',
        category: 'Acne & Acne Scars',
        treatment: 'Medical Microneedling Series',
        interval: '16 Weeks (4-Week Intervals)',
        sessions: '4 Sessions',
        beforeNote: 'Uneven cheek texture and shallow rolling post-acne scars.',
        afterNote: 'Smoother surface topography and softened scar edges with balanced skin tone.',
        disclaimer: 'Individual results vary. Collagen remodeling continues over several months.'
      },
      {
        id: 'case-3',
        category: 'Pigmentation',
        treatment: 'Chemical Peel & Pigment-Safe Skincare',
        interval: '10 Weeks',
        sessions: '3 Superficial Peels + Daily SPF',
        beforeNote: 'Mottled sun spots across cheeks and uneven forehead tone.',
        afterNote: 'Brighter, more uniform complexion with reduced appearance of surface sun spots.',
        disclaimer: 'Individual results vary. Ongoing broad-spectrum sun protection is essential.'
      },
      {
        id: 'case-4',
        category: 'Skin Rejuvenation',
        treatment: 'Fractional Laser Skin Resurfacing',
        interval: '8 Weeks Post-Treatment',
        sessions: '2 Sessions',
        beforeNote: 'Fine perioral lines and solar elastosis.',
        afterNote: 'Refined pore appearance and smoother fine-line texture.',
        disclaimer: 'Individual results vary based on skin phototype and healing response.'
      },
      {
        id: 'case-5',
        category: 'Laser Treatments',
        treatment: 'Dual-Wavelength Laser Hair Reduction',
        interval: '6 Months',
        sessions: '6 Sessions (Underarms)',
        beforeNote: 'Coarse dark hair with recurrent shaving irritation.',
        afterNote: 'Significant long-term reduction in hair density and calmer skin.',
        disclaimer: 'Individual results vary according to hair color, skin tone, and hormonal factors.'
      },
      {
        id: 'case-6',
        category: 'Body Contouring',
        treatment: 'RF Skin Tightening & Body Contouring',
        interval: '12 Weeks',
        sessions: '5 Sessions (Abdomen)',
        beforeNote: 'Mild post-partum skin laxity and localized lower-abdomen fullness.',
        afterNote: 'Improved dermal firmness and smoother abdominal contour.',
        disclaimer: 'Individual results vary. Best paired with stable weight and healthy lifestyle.'
      }
    ]
  },

  testimonials: [
    {
      quote: 'The consultation was informative, and the team made me feel comfortable throughout my experience.',
      author: 'Patient Experience — Facial Aesthetics',
      treatment: 'Botox & Consultation'
    },
    {
      quote: 'I appreciated the personalized recommendations and the attention given to my skincare concerns.',
      author: 'Patient Experience — Skin Rejuvenation',
      treatment: 'Microneedling & Skincare'
    },
    {
      quote: 'The entire experience felt professional, welcoming, and well organized.',
      author: 'Patient Experience — Medical Facials',
      treatment: 'HydraFacial'
    }
  ],

  blog: {
    heading: 'The Aesthetic Journal.',
    description: 'Explore professional skincare insights, treatment education, wellness information, and practical guidance to help you make informed decisions about your aesthetic care.',
    categories: [
      'All',
      'Skincare Basics',
      'Anti-Aging & Facial Rejuvenation',
      'Acne & Acne Scars',
      'Pigmentation & Skin Tone',
      'Laser Treatments',
      'Medical Aesthetics',
      'Body Contouring',
      'Wellness & Self-Care',
      'Treatment Preparation',
      'Post-Treatment Care'
    ],
    articles: [
      {
        id: 'skin-type',
        title: 'Understanding Your Skin Type',
        category: 'Skincare Basics',
        readTime: '4 min read',
        summary: 'Learn how sebum balance, barrier hydration, and sensitivity shape your ideal clinical skincare routine.',
        body: 'Identifying whether your skin is dry, oily, combination, or reactive prevents over-exfoliation and helps your provider choose compatible in-clinic treatments.'
      },
      {
        id: 'botox-vs-fillers',
        title: "Botox vs Dermal Fillers: What's the Difference?",
        category: 'Medical Aesthetics',
        readTime: '5 min read',
        summary: 'A clear clinical breakdown of how neuromodulators relax dynamic expression lines while fillers restore structure and volume.',
        body: 'While both are non-surgical injectables, neuromodulators temporarily soften muscle contraction, whereas dermal fillers replace lost volume and refine facial contours.'
      },
      {
        id: 'first-hydrafacial',
        title: 'What to Expect During Your First HydraFacial',
        category: 'Skincare Basics',
        readTime: '3 min read',
        summary: 'A step-by-step look at cleansing, gentle exfoliation, vortex extraction, and antioxidant hydration.',
        body: 'With zero downtime and customizable booster serums, HydraFacial is one of the most approachable introductions to medical-grade skin care.'
      },
      {
        id: 'understanding-microneedling',
        title: 'Understanding Microneedling',
        category: 'Acne & Acne Scars',
        readTime: '5 min read',
        summary: 'How controlled micro-channels stimulate natural collagen remodeling for smoother texture and scar refinement.',
        body: 'Collagen induction therapy works with your body’s own repair cycle over 4 to 12 weeks, making it suitable across a wide range of skin tones.'
      },
      {
        id: 'how-laser-hair-works',
        title: 'How Does Laser Hair Removal Work?',
        category: 'Laser Treatments',
        readTime: '4 min read',
        summary: 'Why hair growth cycles matter and how wavelength selection adapts to different skin tones.',
        body: 'Because follicles are only receptive during active growth, spacing 6 to 8 sessions every 4 to 8 weeks ensures thorough follicular reduction.'
      },
      {
        id: 'chemical-peels-types',
        title: 'Chemical Peels: Types and Benefits',
        category: 'Pigmentation & Skin Tone',
        readTime: '5 min read',
        summary: 'Comparing superficial, medium-depth, and deep peels—and how clinical assessment determines your match.',
        body: 'Peel selection depends on Fitzpatrick skin type, target depth, and lifestyle recovery window.'
      },
      {
        id: 'understanding-hyperpigmentation',
        title: 'Understanding Hyperpigmentation',
        category: 'Pigmentation & Skin Tone',
        readTime: '6 min read',
        summary: 'Distinguishing sun spots, post-inflammatory marks, and melasma—and why medical diagnosis matters.',
        body: 'Not all dark patches respond to the same treatment; accurate clinical evaluation protects against rebound pigmentation.'
      },
      {
        id: 'daily-skincare-routine',
        title: 'How to Build a Daily Skincare Routine',
        category: 'Skincare Basics',
        readTime: '4 min read',
        summary: 'The essential pillars: gentle cleanser, targeted antioxidant, barrier moisturizer, and broad-spectrum SPF.',
        body: 'Consistency with proven fundamentals outperforms complex 10-step routines.'
      },
      {
        id: 'first-aesthetic-treatment',
        title: 'What to Know Before Your First Aesthetic Treatment',
        category: 'Treatment Preparation',
        readTime: '4 min read',
        summary: 'How to prepare your medical history, medication list, and realistic questions for your consultation.',
        body: 'An informed consultation ensures every recommendation aligns with your anatomy, safety, and timeline.'
      },
      {
        id: 'non-surgical-body-contouring',
        title: 'Understanding Non-Surgical Body Contouring',
        category: 'Body Contouring',
        readTime: '5 min read',
        summary: 'Setting realistic expectations for radiofrequency tightening and localized fat-reduction technologies.',
        body: 'Non-surgical body contouring refines targeted zones over multiple sessions without surgical incisions.'
      }
    ]
  },

  faqs: [
    { group: 'General Questions', q: 'Q1. What is a medical spa?', a: 'A medical spa is a facility that offers selected aesthetic and cosmetic services in a medically supervised setting, with services and oversight depending on local laws and professional licensing requirements.' },
    { group: 'General Questions', q: 'Q2. How is a medical spa different from a traditional spa?', a: 'Traditional spas generally focus on relaxation and non-medical wellness services. Medical spas may offer medical aesthetic procedures, such as injectables, certain laser treatments, and medically supervised skin procedures.' },
    { group: 'General Questions', q: 'Q3. Do I need a consultation before treatment?', a: 'Yes. A consultation helps determine your goals, medical suitability, treatment options, and potential risks.' },
    { group: 'General Questions', q: 'Q4. Are medical spa treatments safe?', a: 'Treatments carry different levels of risk. Safety depends on the procedure, provider qualifications, equipment, patient suitability, and appropriate aftercare.' },
    { group: 'General Questions', q: 'Q5. Can I combine multiple treatments?', a: 'Some treatments can be combined or scheduled as part of a treatment plan. Your provider must assess suitability, timing, and potential interactions.' },
    { group: 'Appointment Questions', q: 'Q6. How do I book an appointment?', a: 'You can book online, call our clinic, or submit an appointment request through our website.' },
    { group: 'Appointment Questions', q: 'Q7. Can I reschedule my appointment?', a: 'Yes. Contact our team according to the clinic’s rescheduling policy.' },
    { group: 'Appointment Questions', q: 'Q8. What happens if I arrive late?', a: 'Late arrivals may require a shortened appointment or rescheduling depending on availability.' },
    { group: 'Treatment Questions', q: 'Q9. How long does a treatment session take?', a: 'Treatment duration varies depending on the procedure and area being treated.' },
    { group: 'Treatment Questions', q: 'Q10. Will I need multiple sessions?', a: 'Some treatments require multiple sessions to achieve the intended outcome. Your provider will explain the recommended schedule.' },
    { group: 'Treatment Questions', q: 'Q11. Are there side effects?', a: 'Possible side effects vary by treatment and may include redness, swelling, irritation, bruising, sensitivity, or more serious complications.' },
    { group: 'Treatment Questions', q: 'Q12. Are results permanent?', a: 'Many aesthetic treatments are temporary or require maintenance. Results vary by treatment and individual circumstances.' }
  ],

  resources: {
    heading: 'Everything You Need for a More Informed Experience.',
    items: [
      { title: 'New Patient Guide', desc: 'Step-by-step overview of registration, medical assessment, and informed consent.' },
      { title: 'Pre-Treatment Instructions', desc: 'Medication, sun exposure, and skincare preparation guidelines prior to your visit.' },
      { title: 'Post-Treatment Instructions', desc: 'Recovery expectations, SPF protocols, and warning signs requiring clinical contact.' },
      { title: 'Frequently Asked Questions', desc: 'Answers to general, appointment, and treatment-specific questions.' },
      { title: 'Treatment Preparation Checklist', desc: 'What to bring: valid ID, medication list, allergies, and current skincare.' },
      { title: 'Skincare Recommendations', desc: 'Barrier-first morning and evening routines tailored to your procedure.' },
      { title: 'Financing Information', desc: 'Transparent payment options, plans, and billing terms.' },
      { title: 'Cancellation Policy', desc: 'Rescheduling windows and late-arrival guidelines.' },
      { title: 'Patient Privacy Policy', desc: 'How your personal and contact information is safeguarded.' },
      { title: 'Patient Consent Information', desc: 'Informed consent standards before every aesthetic procedure.' }
    ],
    downloads: [
      'New Patient Registration',
      'Medical History Questionnaire',
      'Treatment Consent',
      'Photography Consent',
      'Aftercare Instructions',
      'Appointment Preparation Guide'
    ]
  },

  financing: {
    headline: 'Flexible Options for Your Aesthetic Care.',
    description: 'We believe patients should understand the cost of their care before proceeding. Our team provides transparent pricing and information about available payment arrangements.',
    sections: [
      { title: 'Accepted Payment Methods', items: ['Major Credit and Debit Cards', 'Digital Payments (Apple Pay / Contactless)', 'HSA / FSA where clinically eligible'] },
      { title: 'Financing Partners & Payment Plans', items: ['Flexible monthly installment options subject to credit approval', 'Clear upfront cost breakdown prior to treatment'] },
      { title: 'Promotional Offers & Packages', items: ['Seasonal treatment series and curated packages', 'Subject to clinical suitability and expiration terms'] },
      { title: 'Refund & Membership Billing Terms', items: ['Clear cancellation, rollover, and refund conditions disclosed before enrollment'] }
    ]
  },

  legal: [
    { id: 'privacy', title: 'Privacy Policy', summary: 'Explains how personal information is collected and used, and reminds visitors not to submit sensitive medical records through ordinary web contact forms.' },
    { id: 'terms', title: 'Terms & Conditions', summary: 'Governs website usage, informational content, appointment requests, and service terms.' },
    { id: 'medical-disclaimer', title: 'Medical Disclaimer', summary: 'Website content is for educational purposes only and does not replace professional medical advice, diagnosis, or treatment.' },
    { id: 'cookie', title: 'Cookie Policy', summary: 'Explains essential and analytical tracking technologies used to improve site performance.' },
    { id: 'accessibility', title: 'Accessibility Statement', summary: 'Our ongoing commitment to accessible digital experiences, keyboard navigation, and reduced-motion support.' },
    { id: 'cancellation', title: 'Cancellation Policy', summary: 'Appointment rescheduling windows, notice requirements, and late-arrival policies.' },
    { id: 'refund', title: 'Refund Policy', summary: 'Conditions for product returns, package credits, and prepaid services.' },
    { id: 'patient-rights', title: 'Patient Rights', summary: 'Your right to respectful care, transparent risk/cost disclosure, and unhurried informed consent.' },
    { id: 'informed-consent', title: 'Informed Consent', summary: 'Every procedure requires treatment-specific consent after reviewing benefits, alternatives, and risks.' },
    { id: 'photography', title: 'Photography Policy', summary: 'Clinical photography is taken and published only with explicit written patient consent.' },
    { id: 'hipaa', title: 'HIPAA Notice', summary: 'Notice of Privacy Practices required where applicable to covered US healthcare entities.' },
    { id: 'financial', title: 'Financial Policy', summary: 'Payment timing, financing disclosures, and membership billing conditions.' }
  ],

  complianceNote: 'Medical spa regulations depend on the country, state, and jurisdiction. In the US, for example, medical director requirements, professional licensing, supervision, prescribing, advertising, and scope-of-practice rules vary by state. Do not publish treatments or provider credentials unless the actual clinic is legally authorized to offer them.',
  footerDisclaimer: 'Individual results vary. Treatments are subject to consultation, medical assessment, and eligibility. Website content is for educational purposes and does not replace professional medical advice.',

  images: {
    heroEditorial: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1200&q=85',
    heroClinical: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=85',
    heroWellness: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85',
    heroContemporary: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=85',
    welcome: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=85',
    space: 'https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&w=1200&q=85',
    consultation: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1200&q=85',
    categories: {
      injectables: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=1000&q=85',
      'skin-rejuvenation': 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=1000&q=85',
      'medical-facials': 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=1000&q=85',
      'laser-treatments': 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=1000&q=85',
      'body-contouring': 'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1000&q=85',
      wellness: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1000&q=85'
    },
    team: [
      'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=800&q=85',
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=85'
    ],
    gallery: [
      'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=85'
    ],
    journal: [
      'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=900&q=85'
    ]
  }
};

(function hydrateMedspaImages() {
  const d = window.MEDSPA_DATA;
  const fallback = d.images.welcome;
  d.categories.forEach(c => {
    c.image = d.images.categories[c.id] || fallback;
  });
  d.treatments.forEach((t, idx) => {
    t.image = d.images.categories[t.categoryId] || d.images.journal[idx % d.images.journal.length] || fallback;
  });
  d.team.forEach((m, idx) => {
    m.image = d.images.team[idx % d.images.team.length];
  });
  d.gallery.entries.forEach((e, idx) => {
    e.image = d.images.gallery[idx % d.images.gallery.length];
  });
  d.blog.articles.forEach((a, idx) => {
    a.image = d.images.journal[idx % d.images.journal.length];
  });
  window.medspaImg = function(src, alt, className, style) {
    const safeAlt = String(alt || '').replace(/"/g, '&quot;');
    const cls = className ? `class="${className}"` : '';
    const st = style ? `style="${style}"` : '';
    return `<img src="${src}" alt="${safeAlt}" loading="lazy" ${cls} ${st} onerror="this.onerror=null;this.style.opacity='0.18';" />`;
  };
})();
