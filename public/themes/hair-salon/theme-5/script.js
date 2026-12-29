/* ==========================================================================
   LORIS INDIAN SALON — INTERACTIVE STORYTELLING & BOOKING ENGINE
   ========================================================================== */

(() => {
  "use strict";

  /* ------------------------------------------------------------------------
     1. NAVBAR & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const navbar = document.getElementById("navbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const hamburgerBtn = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerBackdrop = document.getElementById("drawerBackdrop");
  const drawerClose = document.getElementById("drawerClose");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  const updateScrollUI = () => {
    const y = window.scrollY;
    navbar.classList.toggle("is-scrolled", y > 36);
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    if (docH > 0) {
      scrollProgress.style.width = `${Math.min(100, (y / docH) * 100)}%`;
    }
  };
  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  const toggleDrawer = (open) => {
    mobileDrawer.classList.toggle("is-open", open);
    hamburgerBtn.classList.toggle("is-open", open);
    hamburgerBtn.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
    document.body.style.overflow = open ? "hidden" : "";
  };

  hamburgerBtn.addEventListener("click", () => toggleDrawer(!mobileDrawer.classList.contains("is-open")));
  drawerBackdrop.addEventListener("click", () => toggleDrawer(false));
  drawerClose.addEventListener("click", () => toggleDrawer(false));
  mobileLinks.forEach((link) => link.addEventListener("click", () => toggleDrawer(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      toggleDrawer(false);
      closeModal();
    }
  });

  /* ------------------------------------------------------------------------
     2. HERO 7-CHAPTER ANIMATED TRANSFORMATION STAGE
     ------------------------------------------------------------------------ */
  const stage = document.getElementById("hero");
  const stageCopy = document.getElementById("stageCopy");
  const stageTitle = document.getElementById("stageTitle");
  const stageSubtitle = document.getElementById("stageSubtitle");
  const stagePrimaryBtn = document.getElementById("stagePrimaryBtn");
  const stageSecondaryBtn = document.getElementById("stageSecondaryBtn");
  const stagePauseBtn = document.getElementById("stagePauseBtn");
  const scrollHintBtn = document.getElementById("scrollHintBtn");
  const chapterButtons = document.querySelectorAll(".chapter-item, .m-chap");

  const CHAPTERS = {
    hero: {
      title: "Walk in.<br />Shine out.",
      subtitle: "Loris is a unisex Indian beauty salon. Hair, skin, nails and bridal makeup under one roof, since 2015.",
      primary: "Book a visit",
      primaryHref: "#book",
      secondary: "See all prices",
      btnClass: "btn-white"
    },
    cut: {
      title: "First, the<br />tangles",
      subtitle: "A cut for women or men is ₹399, a blow-dry ₹299. We look at your face and your hair before we pick up the scissors.",
      primary: "Haircuts and styling",
      primaryHref: "#services",
      secondary: "",
      btnClass: "btn-burgundy"
    },
    smooth: {
      title: "Sleek, calm<br />&amp; glossy",
      subtitle: "Nanoplastia, keratin and smoothening rituals that tame frizz and hold mirror-like shine for months.",
      primary: "Smoothing treatments",
      primaryHref: "#services",
      secondary: "",
      btnClass: "btn-burgundy"
    },
    colour: {
      title: "Rich, sunlit<br />dimension",
      subtitle: "Root-to-tip colour, balayage and espresso or burgundy glosses mixed fresh for your undertone.",
      primary: "Hair colour",
      primaryHref: "#services",
      secondary: "",
      btnClass: "btn-white"
    },
    skin: {
      title: "Glow from<br />within",
      subtitle: "Hydra-glow facials, de-tan rituals and botanical cleanups tailored to Indian skin.",
      primary: "Skin &amp; body",
      primaryHref: "#services",
      secondary: "",
      btnClass: "btn-burgundy"
    },
    nails: {
      title: "Down to the<br />fingertips",
      subtitle: "Manicure from ₹600, pedicure from ₹700. Gel polish, nail art and extensions by Rajni.",
      primary: "Nails",
      primaryHref: "#services",
      secondary: "",
      btnClass: "btn-white"
    },
    bridal: {
      title: "The royal<br />transformation",
      subtitle: "Floor-length floral braids, bespoke bridal couture makeup and timeless Indian elegance.",
      primary: "Bridal makeup",
      primaryHref: "#services",
      secondary: "",
      btnClass: "btn-white"
    },
    mirror: {
      title: "Ready for<br />the mirror",
      subtitle: "Step into the warm vanity glow—confident, radiant and unmistakably you.",
      primary: "Book your chair",
      primaryHref: "#book",
      secondary: "",
      btnClass: "btn-white"
    }
  };

  const chapterOrder = Object.keys(CHAPTERS);
  let activeIndex = 0;
  let isPaused = false;
  let autoTimer = null;

  const setChapter = (key) => {
    const data = CHAPTERS[key];
    if (!data) return;
    activeIndex = chapterOrder.indexOf(key);
    stage.setAttribute("data-chapter", key);

    stageCopy.classList.add("is-switching");
    setTimeout(() => {
      stageTitle.innerHTML = data.title;
      stageSubtitle.textContent = data.subtitle;
      stagePrimaryBtn.innerHTML = data.primary;
      stagePrimaryBtn.setAttribute("href", data.primaryHref);
      stagePrimaryBtn.className = `btn ${data.btnClass}`;
      stageSecondaryBtn.style.display = data.secondary ? "inline-flex" : "none";
      stageCopy.classList.remove("is-switching");
    }, 180);

    chapterButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.target === key);
    });
  };

  const startAutoCycle = () => {
    clearInterval(autoTimer);
    autoTimer = setInterval(() => {
      if (!isPaused) {
        const nextIdx = (activeIndex + 1) % chapterOrder.length;
        setChapter(chapterOrder[nextIdx]);
      }
    }, 4500);
  };

  chapterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      setChapter(btn.dataset.target);
      startAutoCycle();
    });
  });

  scrollHintBtn.addEventListener("click", () => {
    const nextIdx = (activeIndex + 1) % chapterOrder.length;
    setChapter(chapterOrder[nextIdx]);
    startAutoCycle();
  });

  stagePauseBtn.addEventListener("click", () => {
    isPaused = !isPaused;
    stage.classList.toggle("is-paused", isPaused);
    stagePauseBtn.querySelector(".pause-icon").textContent = isPaused ? "▶" : "||";
    stagePauseBtn.querySelector(".pause-text").textContent = isPaused ? "Play" : "Pause";
  });

  // Generate Marigold Petals & Sparkles
  const petalLayer = document.getElementById("petalLayer");
  for (let i = 0; i < 22; i++) {
    const p = document.createElement("span");
    p.className = `petal ${i % 3 === 0 ? "red" : ""}`;
    p.style.left = `${Math.random() * 100}%`;
    p.style.animationDuration = `${4.5 + Math.random() * 5}s`;
    p.style.animationDelay = `${-Math.random() * 6}s`;
    petalLayer.appendChild(p);
  }

  const sparkleLayer = document.getElementById("sparkleLayer");
  for (let i = 0; i < 24; i++) {
    const s = document.createElement("span");
    s.className = "sparkle";
    s.style.left = `${Math.random() * 100}%`;
    s.style.top = `${Math.random() * 100}%`;
    s.style.animationDelay = `${-Math.random() * 3.5}s`;
    sparkleLayer.appendChild(s);
  }

  startAutoCycle();

  /* ------------------------------------------------------------------------
     3. SERVICES & PRICES CATALOG + SEARCH + BOOKING SYNC
     ------------------------------------------------------------------------ */
  const SERVICES = {
    hair: [
      { name: "Haircut (women)", desc: "We look at your face first, then cut layers, bangs or a trim. 30 to 45 min", price: "₹399" },
      { name: "Full hair colour", desc: "Root to tip in chocolate, chestnut, burgundy or espresso. 75 to 90 min", price: "from ₹2,500" },
      { name: "Blow-dry", desc: "Volume with a round brush", price: "₹299" },
      { name: "Balayage or highlights", desc: "Painted by hand, priced by the length of your hair. 2.5 to 3.5 hours", price: "On request" },
      { name: "Blow-dry with styling", desc: "Finished with soft tongs or a sleek iron", price: "₹350" },
      { name: "Nanoplastia", desc: "Glossy and straight for 4 to 6 months", price: "₹4,000 to ₹15,000" },
      { name: "Head wash", desc: "Scalp cleanse and conditioner", price: "₹299" },
      { name: "Keratin treatment", desc: "Calm hair that keeps a soft wave, for 3 to 5 months", price: "from ₹4,000" },
      { name: "Sulphate-free head wash", desc: "Gentle after colour, keratin or nanoplastia", price: "₹349" },
      { name: "Smoothening", desc: "For thick natural curls, lasts 6 months or more. Priced by length", price: "On request" }
    ],
    skin: [
      { name: "Hydra Glow Facial", desc: "Deep hydration, gentle exfoliation & lymphatic massage. 60 min", price: "₹1,800" },
      { name: "O3+ Bridal Radiance", desc: "Instant brightening and even-tone glow ritual. 75 min", price: "₹2,400" },
      { name: "De-Tan Pack (Face & Neck)", desc: "Removes sun tan and restores natural luminosity", price: "₹550" },
      { name: "Classic Fruit Cleanup", desc: "Steam, blackhead extraction and soothing mask", price: "₹750" },
      { name: "Full Body Polishing", desc: "Aromatic scrub, wrap and moisturising massage", price: "₹2,800" },
      { name: "Under-eye Rejuvenation", desc: "Cooling peptide ritual for tired eyes", price: "₹650" }
    ],
    nails: [
      { name: "Classic Manicure", desc: "Cuticle care, exfoliation, massage and polish", price: "₹600" },
      { name: "Spa Pedicure", desc: "Warm soak, heel buff, mask and foot massage", price: "₹700" },
      { name: "Gel Polish (Hands)", desc: "Chip-free mirror gloss cured under UV", price: "₹950" },
      { name: "Soft Gel Extensions", desc: "Custom length, shaping and glossy finish", price: "from ₹1,800" },
      { name: "French Tips & Floral Nail Art", desc: "Hand-painted accents by Rajni", price: "from ₹450" },
      { name: "Gel Removal & Nail Care", desc: "Gentle soak-off with strengthening serum", price: "₹400" }
    ],
    waxing: [
      { name: "Eyebrow Threading", desc: "Clean arch tailored to your brow bone", price: "₹60" },
      { name: "Upper Lip & Chin", desc: "Precision threading or Rica peel-off", price: "₹80" },
      { name: "Rica Full Arms & Underarms", desc: "Italian liposoluble wax for sensitive skin", price: "₹650" },
      { name: "Rica Full Legs", desc: "Smooth finish with post-wax aloe serum", price: "₹850" },
      { name: "Full Body Rica Wax", desc: "Complete gentle waxing ritual", price: "₹1,900" },
      { name: "Face Threading (Full)", desc: "Includes soothing rosewater gel", price: "₹250" }
    ],
    makeup: [
      { name: "HD Party Makeup", desc: "Includes hair styling & saree/dupatta draping", price: "₹3,500" },
      { name: "Airbrush Bridal Couture", desc: "By Meera Kapoor — waterproof, flash-ready finish", price: "₹18,000" },
      { name: "Engagement / Reception Look", desc: "Soft glam or dramatic smokey eye with lashes", price: "₹7,500" },
      { name: "Floor-Length Floral Braid", desc: "Fresh mogra, rose & marigold weaving", price: "from ₹1,500" },
      { name: "Saree / Lehenga Draping", desc: "Pin-perfect pleating and veil setting", price: "₹800" },
      { name: "Pre-Bridal Glow Package", desc: "3-day hair, skin, body & nail prep", price: "₹9,500" }
    ],
    men: [
      { name: "Men's Haircut & Wash", desc: "Consultation, scissor/fade cut & styling", price: "₹249" },
      { name: "Beard Sculpt & Hot Towel", desc: "Razor line-up with aromatic steam", price: "₹199" },
      { name: "Charcoal Detox Cleanup", desc: "Deep pore cleanse & oil control", price: "₹650" },
      { name: "Groom Glow Ritual", desc: "Haircut, beard, facial & manicure", price: "₹2,999" },
      { name: "Men's Global Colour", desc: "Natural ammonia-free coverage", price: "₹1,200" },
      { name: "Head & Shoulder Massage", desc: "Warm almond oil relaxation, 25 min", price: "₹450" }
    ]
  };

  let activeCat = "hair";
  const selectedServices = new Set();

  const priceGrid = document.getElementById("priceGrid");
  const catTabs = document.querySelectorAll(".cat-card");
  const serviceSearch = document.getElementById("serviceSearch");
  const selectedTray = document.getElementById("selectedTray");
  const selectedCount = document.getElementById("selectedCount");
  const formSelectedChips = document.getElementById("formSelectedChips");

  const syncSelectedUI = () => {
    const count = selectedServices.size;
    selectedTray.hidden = count === 0;
    selectedCount.textContent = `${count} service${count === 1 ? "" : "s"} selected`;

    formSelectedChips.innerHTML = "";
    selectedServices.forEach((item) => {
      const chip = document.createElement("span");
      chip.className = "chip";
      chip.textContent = item;
      formSelectedChips.appendChild(chip);
    });
  };

  const renderServices = () => {
    const query = serviceSearch.value.trim().toLowerCase();
    let list = [];
    if (query) {
      Object.values(SERVICES).forEach((arr) => {
        arr.forEach((item) => {
          if (item.name.toLowerCase().includes(query) || item.desc.toLowerCase().includes(query)) {
            list.push(item);
          }
        });
      });
    } else {
      list = SERVICES[activeCat] || [];
    }

    if (list.length === 0) {
      priceGrid.innerHTML = `<p style="grid-column:1/-1; padding:1.5rem 0;">No services matched "${query}". Try "keratin", "bridal", or "nails".</p>`;
      return;
    }

    priceGrid.innerHTML = list
      .map((item) => {
        const key = `${item.name} (${item.price})`;
        const isAdded = selectedServices.has(key);
        return `
          <div class="price-row">
            <div class="price-info">
              <h4>${item.name}</h4>
              <p>${item.desc}</p>
            </div>
            <div class="price-right">
              <span class="price-amount">${item.price}</span>
              <button type="button" class="add-btn ${isAdded ? "is-added" : ""}" data-service="${key}" aria-label="Add ${item.name}">
                ${isAdded ? "✓" : "+"}
              </button>
            </div>
          </div>
        `;
      })
      .join("");

    priceGrid.querySelectorAll(".add-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const svc = btn.dataset.service;
        if (selectedServices.has(svc)) {
          selectedServices.delete(svc);
        } else {
          selectedServices.add(svc);
        }
        syncSelectedUI();
        renderServices();
      });
    });
  };

  catTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeCat = tab.dataset.cat;
      serviceSearch.value = "";
      catTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderServices();
    });
  });

  serviceSearch.addEventListener("input", renderServices);
  renderServices();

  /* ------------------------------------------------------------------------
     4. TEAM BOOK BUTTONS
     ------------------------------------------------------------------------ */
  const stylistSelect = document.getElementById("stylistSelect");
  document.querySelectorAll(".team-book-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      stylistSelect.value = btn.dataset.stylist;
      document.getElementById("book").scrollIntoView({ behavior: "smooth" });
    });
  });

  /* ------------------------------------------------------------------------
     5. REELS CAROUSEL
     ------------------------------------------------------------------------ */
  const reelCards = Array.from(document.querySelectorAll(".reel-card"));
  let reelIndex = 0;
  const updateReels = (idx) => {
    reelIndex = (idx + reelCards.length) % reelCards.length;
    reelCards.forEach((c, i) => c.classList.toggle("is-active", i === reelIndex));
  };
  document.getElementById("reelPrev").addEventListener("click", () => updateReels(reelIndex - 1));
  document.getElementById("reelNext").addEventListener("click", () => updateReels(reelIndex + 1));
  reelCards.forEach((c, i) => c.addEventListener("click", () => updateReels(i)));

  /* ------------------------------------------------------------------------
     6. BOOKING FORM: DYNAMIC DAYS, TIME SLOTS & ENGLISH / HINDI TOGGLE
     ------------------------------------------------------------------------ */
  const dayPicker = document.getElementById("dayPicker");
  const customDate = document.getElementById("customDate");
  const timeButtons = document.querySelectorAll("#timePicker .slot-pill");
  let selectedDay = "Today";
  let selectedTime = "10:00 am";

  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const today = new Date();
  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const label = i === 0 ? "Today" : i === 1 ? "Tomorrow" : dayNames[d.getDay()];
    const dateStr = `${d.getDate()} ${monthNames[d.getMonth()]}`;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `slot-pill ${i === 0 ? "is-selected" : ""}`;
    btn.innerHTML = `<strong>${label}</strong> ${dateStr}`;
    btn.addEventListener("click", () => {
      dayPicker.querySelectorAll(".slot-pill").forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      selectedDay = `${label} (${dateStr})`;
      customDate.value = "";
    });
    dayPicker.appendChild(btn);
  }

  customDate.addEventListener("change", () => {
    if (customDate.value) {
      dayPicker.querySelectorAll(".slot-pill").forEach((b) => b.classList.remove("is-selected"));
      selectedDay = customDate.value;
    }
  });

  timeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      timeButtons.forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      selectedTime = btn.dataset.time;
    });
  });

  // English <-> Hindi Toggle
  const langToggleBtn = document.getElementById("langToggleBtn");
  let isHindi = false;
  const I18N = {
    en: {
      bookTitle: "Your chair<br />is waiting",
      bookSubtitle: "Tell us what you would like and when. We call or message you back to confirm the time.",
      whatLike: "What would you like?",
      whoPrefer: "Preferred artist (optional)",
      whichDay: "Which day?",
      whichTime: "What time suits you?",
      yourName: "Your name",
      yourPhone: "Phone / WhatsApp",
      submitBtn: "Request appointment"
    },
    hi: {
      bookTitle: "आपकी कुर्सी<br />तैयार है",
      bookSubtitle: "हमें बताएं कि आप कौन सी सेवा और किस समय चाहते हैं। हम कॉल या मैसेज करके समय कन्फर्म करेंगे।",
      whatLike: "आप कौन सी सेवा लेना चाहेंगे?",
      whoPrefer: "पसंदीदा स्टाइलिस्ट (वैकल्पिक)",
      whichDay: "कौन सा दिन?",
      whichTime: "कौन सा समय सही रहेगा?",
      yourName: "आपका नाम",
      yourPhone: "फ़ोन / व्हाट्सएप नंबर",
      submitBtn: "अपॉइंटमेंट बुक करें"
    }
  };

  langToggleBtn.addEventListener("click", () => {
    isHindi = !isHindi;
    langToggleBtn.classList.toggle("is-hi", isHindi);
    langToggleBtn.textContent = isHindi ? "English" : "हिन्दी";
    const dict = isHindi ? I18N.hi : I18N.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k]) el.innerHTML = dict[k];
    });
  });

  // Form Submission
  const bookingForm = document.getElementById("bookingForm");
  const formFeedback = document.getElementById("formFeedback");
  bookingForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const guestName = document.getElementById("guestName").value.trim();
    const guestPhone = document.getElementById("guestPhone").value.trim();
    const serviceVal = document.getElementById("serviceSelect").value;

    if (!guestName || !guestPhone || (!serviceVal && selectedServices.size === 0)) {
      formFeedback.className = "form-feedback is-error";
      formFeedback.textContent = isHindi
        ? "कृपया सेवा, अपना नाम और फ़ोन नंबर दर्ज करें।"
        : "Please choose a service and enter your name & phone number.";
      return;
    }

    const chosenList = selectedServices.size > 0 ? Array.from(selectedServices).join(", ") : serviceVal;
    const stylist = stylistSelect.value ? ` with ${stylistSelect.value}` : "";

    formFeedback.className = "form-feedback";
    formFeedback.textContent = isHindi
      ? `धन्यवाद ${guestName}! ${selectedDay}, ${selectedTime} के लिए आपका अनुरोध प्राप्त हो गया है।`
      : `Thank you, ${guestName}! Request received for ${chosenList}${stylist} on ${selectedDay} at ${selectedTime}. We will call shortly to confirm.`;
    bookingForm.reset();
    selectedServices.clear();
    syncSelectedUI();
    renderServices();
  });

  /* ------------------------------------------------------------------------
     7. PORTFOLIO & ACADEMY MODAL
     ------------------------------------------------------------------------ */
  const infoModal = document.getElementById("infoModal");
  const modalBody = document.getElementById("modalBody");
  const closeModal = () => {
    infoModal.classList.remove("is-open");
    infoModal.setAttribute("aria-hidden", "true");
  };

  document.getElementById("modalBackdrop").addEventListener("click", closeModal);
  document.getElementById("modalClose").addEventListener("click", closeModal);

  const openPortfolio = () => {
    modalBody.innerHTML = `
      <h2 class="display-title dark" style="font-size:2.2rem;">Loris Indian Salon Portfolio</h2>
      <p style="margin-top:0.5rem; color:#5a3843;">Curated bridal, hair colour, floral braid and nail artistry from our studio.</p>
      <div class="modal-gallery">
        <img src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=600&q=80" alt="Floral bridal braid" />
        <img src="https://images.unsplash.com/photo-1610173827002-62c0f1f05d04?auto=format&fit=crop&w=600&q=80" alt="Bridal couture look" />
        <img src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=600&q=80" alt="Soft glam makeup" />
        <img src="https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80" alt="Gel nail art" />
      </div>
    `;
    infoModal.classList.add("is-open");
    infoModal.setAttribute("aria-hidden", "false");
  };

  document.getElementById("openPortfolioBtn").addEventListener("click", openPortfolio);
  document.getElementById("triptychWorkBtn").addEventListener("click", openPortfolio);

  document.getElementById("openAcademyBtn").addEventListener("click", () => {
    modalBody.innerHTML = `
      <h2 class="display-title dark" style="font-size:2.2rem;">Loris Studio &amp; Academy</h2>
      <p style="margin:0.75rem 0 1.25rem; color:#5a3843;">
        Small-batch certification courses led by Meera Kapoor &amp; Govind Singh. Practice on live models with salon-grade kits.
      </p>
      <ul style="list-style:none; display:grid; gap:0.85rem; margin-bottom:1.5rem;">
        <li style="padding:1rem; background:#fff; border-radius:12px;"><strong>Pro Bridal &amp; HD Makeup</strong> — 6 Weeks · Portfolio shoot included</li>
        <li style="padding:1rem; background:#fff; border-radius:12px;"><strong>Haircuts, Balayage &amp; Chemical</strong> — 4 Weeks · Live client floor</li>
        <li style="padding:1rem; background:#fff; border-radius:12px;"><strong>Gel Extensions &amp; Nail Art</strong> — 2 Weeks · Starter kit included</li>
      </ul>
      <a href="#book" class="btn btn-burgundy" onclick="document.getElementById('modalClose').click()">Enquire for next batch</a>
    `;
    infoModal.classList.add("is-open");
    infoModal.setAttribute("aria-hidden", "false");
  });

  /* ------------------------------------------------------------------------
     8. SCROLL REVEAL OBSERVER
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll(".reveal-up, .reveal-scale");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
