/* ==========================================================================
   Morphis Tattoos — Theme 4 Interactive Application
   ========================================================================== */

(() => {
  "use strict";

  // ------------------------------------------------------------------------
  // Data: Hero Showcase Slides
  // ------------------------------------------------------------------------
  const HERO_SLIDES = [
    {
      src: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=900&q=85",
      alt: "Black and grey tiger realism sleeve tattoo at Morphis Tattoos",
      tag: "Black & Grey Realism",
      artist: "Toronto Flagship • Liam Mercer"
    },
    {
      src: "https://images.unsplash.com/photo-1562962230-16e4623d36e6?auto=format&fit=crop&w=900&q=85",
      alt: "Sacred geometry forearm mandala tattoo",
      tag: "Sacred Geometry & Dotwork",
      artist: "Montreal Studio • Chloe Tremblay"
    },
    {
      src: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=900&q=85",
      alt: "Custom neo-traditional shoulder piece",
      tag: "Neo-Traditional Sleeve",
      artist: "Vancouver Studio • Devon Singh"
    },
    {
      src: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=900&q=85",
      alt: "Curated 14K gold and titanium ear piercing stack",
      tag: "Curated Ear Piercing",
      artist: "Calgary Studio • Morphis Piercing Lab"
    }
  ];

  // ------------------------------------------------------------------------
  // Data: Services Details
  // ------------------------------------------------------------------------
  const SERVICES_DATA = {
    "Award-winning Tattoos": {
      tag: "Custom Ink Artistry",
      price: "From $180 CAD / Minimum • $220/hr",
      image: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=800&q=80",
      description:
        "Work 1-on-1 with our resident artists in Toronto, Vancouver, Montreal, or Calgary. We specialize in Realism, Sacred Geometry, Fine Line, Blackwork, and Neo-Traditional sleeves using Health Canada compliant vegan pigments.",
      includes: [
        "Complimentary 15-minute sizing & placement consultation",
        "100% single-use sterile needle cartridges",
        "Custom dermal-grade aftercare kit & 6-month touch-up guarantee"
      ]
    },
    "Tattoo Designing": {
      tag: "Bespoke Concepting",
      price: "$75 CAD Design Deposit (credited to session)",
      image: "https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?auto=format&fit=crop&w=800&q=80",
      description:
        "Not ready to book the needle yet? Collaborate with our illustrators to translate your story, heritage, or reference moodboard into an anatomically mapped digital stencil.",
      includes: [
        "Digital Procreate concepting mapped to your body",
        "Up to 2 rounds of fine-tuning revisions",
        "Full deposit credited toward your tattoo session"
      ]
    },
    "Professional Piercing": {
      tag: "APP-Standard Sterile Studio",
      price: "From $65 CAD (excluding jewelry)",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80",
      description:
        "Precision needle piercing in private, sterile suites. We never use piercing guns. Every procedure uses Class-B autoclaved tools and implant-grade ASTM F136 titanium or 14K solid gold.",
      includes: [
        "Ear curation (Helix, Conch, Daith, Tragus, Rook, Lobe)",
        "Facial & body piercings (Septum, Nostril, Navel, Industrial)",
        "Complimentary 4-week downsize checkup at any Canadian studio"
      ]
    }
  };

  // ------------------------------------------------------------------------
  // Data: Morphis Accents Shop Catalog (CAD)
  // ------------------------------------------------------------------------
  const SHOP_PRODUCTS = [
    {
      id: "acc-01",
      title: "Pavé Eternity Titanium Clicker",
      category: "hoops",
      price: 68,
      material: "ASTM F136 Titanium",
      gauge: "16G • 8mm / 10mm",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80",
      desc: "Hinged segment clicker lined with precision-set AAAAA cubic zirconia. Ideal for septum, daith, or helix."
    },
    {
      id: "acc-02",
      title: "Blue Opalite Duo Flat-Back Stud",
      category: "ear-studs",
      price: 54,
      material: "Implant Titanium",
      gauge: "16G • Threadless",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80",
      desc: "Hypoallergenic threadless labret post topped with luminous synthetic blue opal cabochons."
    },
    {
      id: "acc-03",
      title: "Triple Crystal Drape Chain Stud",
      category: "ear-studs",
      price: 78,
      material: "14K White Gold",
      gauge: "16G • 6mm Post",
      image: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=600&q=80",
      desc: "Architectural three-stone flat-back stud connected by a delicate kinetic drape chain."
    },
    {
      id: "acc-04",
      title: "Sapphire Mist Labret Pair",
      category: "labret",
      price: 49,
      material: "ASTM F136 Titanium",
      gauge: "16G • 8mm",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80",
      desc: "Mirror-polished implant titanium labrets with bezel-set deep sapphire stones for lip or conch."
    },
    {
      id: "acc-05",
      title: "Obsidian Matte Disc Studs",
      category: "labret",
      price: 44,
      material: "PVD Titanium",
      gauge: "18G / 16G",
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=600&q=80",
      desc: "Minimalist matte-black obsidian cabochons on ultra-smooth internally threaded flat backs."
    },
    {
      id: "acc-06",
      title: "Emerald Aurora Opal Studs",
      category: "ear-studs",
      price: 58,
      material: "Implant Titanium",
      gauge: "16G • Threadless",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=600&q=80",
      desc: "Vibrant northern-lights green opal stones crafted for fresh or healed cartilage piercings."
    },
    {
      id: "acc-07",
      title: "Lotus Blossom Helix Stud",
      category: "ear-studs",
      price: 62,
      material: "Surgical Steel 316L",
      gauge: "16G • 6mm",
      image: "https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80",
      desc: "Intricate five-petal lotus silhouette with micro-pavé center for conch, flat, or tragus."
    },
    {
      id: "acc-08",
      title: "Starburst Trio Ear Stack",
      category: "ear-studs",
      price: 84,
      material: "14K Solid Gold",
      gauge: "18G • Set of 2",
      image: "https://images.unsplash.com/photo-1589128777073-263566ae5e4d?auto=format&fit=crop&w=600&q=80",
      desc: "Matched celestial flower and star flat-back duo designed for curated multi-lobe stacks."
    },
    {
      id: "acc-09",
      title: "Vermeil Gold Marquise Septum Hoop",
      category: "hoops",
      price: 74,
      material: "14K Gold Plated Ti",
      gauge: "16G • 8mm",
      image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=600&q=80",
      desc: "Warm gold-toned clicker hoop accented with a turquoise-blue teardrop charm."
    },
    {
      id: "acc-10",
      title: "Evil Eye Pavé Tragus Stud",
      category: "labret",
      price: 65,
      material: "ASTM F136 Titanium",
      gauge: "16G • Internally Threaded",
      image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=600&q=80",
      desc: "Protective evil-eye motif handset with clear micro-crystals and an obsidian pupil."
    },
    {
      id: "acc-11",
      title: "Baroque Filigree Double Hoop",
      category: "hoops",
      price: 72,
      material: "Implant Titanium",
      gauge: "16G • 10mm",
      image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?auto=format&fit=crop&w=600&q=80",
      desc: "Ornate scalloped filigree ring with violet-amethyst center stone for daith or septum."
    },
    {
      id: "acc-12",
      title: "North Star Curved Navel Barbell",
      category: "belly",
      price: 69,
      material: "ASTM F136 Titanium",
      gauge: "14G • 10mm",
      image: "https://images.unsplash.com/photo-1588444837495-c6cfeb53f32d?auto=format&fit=crop&w=600&q=80",
      desc: "Curved belly barbell featuring a four-point North Star crystal drop and mirror ball top."
    }
  ];

  // ------------------------------------------------------------------------
  // Data: Tattoo Masterpieces Gallery
  // ------------------------------------------------------------------------
  const GALLERY_ITEMS = [
    {
      id: "gal-1",
      style: "geometric",
      styleLabel: "Geometric & Mandala",
      artist: "Chloe Tremblay",
      city: "Montreal",
      image: "https://images.unsplash.com/photo-1562962230-16e4623d36e6?auto=format&fit=crop&w=700&q=80",
      caption: "Sacred geometry sleeve with honeycomb dotwork and ornamental bands."
    },
    {
      id: "gal-2",
      style: "realism",
      styleLabel: "Realism & Portraits",
      artist: "Liam Mercer",
      city: "Toronto",
      image: "https://images.unsplash.com/photo-1611501275019-9b5cda994e8d?auto=format&fit=crop&w=700&q=80",
      caption: "High-contrast black & grey portrait realism completed in two sessions."
    },
    {
      id: "gal-3",
      style: "color",
      styleLabel: "Color & Neo-Trad",
      artist: "Devon Singh",
      city: "Vancouver",
      image: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=700&q=80",
      caption: "Rich color-saturated neo-traditional shoulder and upper arm composition."
    },
    {
      id: "gal-4",
      style: "fineline",
      styleLabel: "Fine Line & Minimal",
      artist: "Chloe Tremblay",
      city: "Montreal",
      image: "https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?auto=format&fit=crop&w=700&q=80",
      caption: "Single-needle botanical and dragonfly fine-line forearm piece."
    },
    {
      id: "gal-5",
      style: "fineline",
      styleLabel: "Fine Line & Minimal",
      artist: "Maya Chen",
      city: "Toronto",
      image: "https://images.unsplash.com/photo-1590246814883-57c511e76923?auto=format&fit=crop&w=700&q=80",
      caption: "Delicate micro-script and minimalist botanical stamp tattoo."
    },
    {
      id: "gal-6",
      style: "realism",
      styleLabel: "Realism & Portraits",
      artist: "Liam Mercer",
      city: "Toronto",
      image: "https://images.unsplash.com/photo-1542727365-19732a80dcfd?auto=format&fit=crop&w=700&q=80",
      caption: "Surrealist eye & architectural shading forearm sleeve."
    },
    {
      id: "gal-7",
      style: "color",
      styleLabel: "Color & Neo-Trad",
      artist: "Devon Singh",
      city: "Vancouver",
      image: "https://images.unsplash.com/photo-1568515045052-f9a854d70bfd?auto=format&fit=crop&w=700&q=80",
      caption: "Crimson phoenix and Japanese sun neo-traditional forearm piece."
    },
    {
      id: "gal-8",
      style: "piercing",
      styleLabel: "Curated Piercings",
      artist: "Morphis Piercing Lab",
      city: "Calgary",
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80",
      caption: "Symmetrical 14K gold & titanium helix, conch, and lobe curation."
    },
    {
      id: "gal-9",
      style: "geometric",
      styleLabel: "Geometric & Mandala",
      artist: "Chloe Tremblay",
      city: "Montreal",
      image: "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?auto=format&fit=crop&w=700&q=80",
      caption: "Ornamental blackwork shoulder cap with dotwork mandala."
    },
    {
      id: "gal-10",
      style: "realism",
      styleLabel: "Realism & Portraits",
      artist: "Liam Mercer",
      city: "Toronto",
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=80",
      caption: "Studio session detailing fine grey-wash transitions."
    },
    {
      id: "gal-11",
      style: "piercing",
      styleLabel: "Curated Piercings",
      artist: "Devon Singh",
      city: "Vancouver",
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=80",
      caption: "ASTM F136 titanium eternity ring installed in healed septum."
    },
    {
      id: "gal-12",
      style: "color",
      styleLabel: "Color & Neo-Trad",
      artist: "Maya Chen",
      city: "Calgary",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&w=700&q=80",
      caption: "Custom illustrative floral and gemstone accent composition."
    }
  ];

  // ------------------------------------------------------------------------
  // Data: Canadian Studios
  // ------------------------------------------------------------------------
  const CANADIAN_STUDIOS = {
    toronto: {
      badge: "Toronto Flagship",
      title: "418 Queen St West, Toronto, ON",
      hours: "Mon–Sun: 11:30 AM – 9:00 PM EST • +1 (416) 555-0192",
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80",
      mapEmbed: "https://www.openstreetmap.org/export/embed.html?bbox=-79.405%2C43.642%2C-79.388%2C43.654&layer=mapnik",
      mapLink: "https://www.openstreetmap.org/?mlat=43.6487&mlon=-79.3965#map=16/43.6487/-79.3965"
    },
    vancouver: {
      badge: "Vancouver Studio",
      title: "214 Water St, Gastown, Vancouver, BC",
      hours: "Mon–Sun: 11:30 AM – 9:00 PM PST • +1 (604) 555-0144",
      image: "https://images.unsplash.com/photo-1590246814883-57c511e76923?auto=format&fit=crop&w=900&q=80",
      mapEmbed: "https://www.openstreetmap.org/export/embed.html?bbox=-123.116%2C49.280%2C-123.099%2C49.289&layer=mapnik",
      mapLink: "https://www.openstreetmap.org/?mlat=49.2845&mlon=-123.1079#map=16/49.2845/-123.1079"
    },
    montreal: {
      badge: "Montreal Studio",
      title: "4320 Boul. Saint-Laurent, Montreal, QC",
      hours: "Mon–Sun: 11:30 AM – 9:00 PM EST • +1 (514) 555-0178",
      image: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=900&q=80",
      mapEmbed: "https://www.openstreetmap.org/export/embed.html?bbox=-73.591%2C45.514%2C-73.575%2C45.524&layer=mapnik",
      mapLink: "https://www.openstreetmap.org/?mlat=45.5190&mlon=-73.5830#map=16/45.5190/-73.5830"
    },
    calgary: {
      badge: "Calgary Studio",
      title: "1142 Kensington Rd NW, Calgary, AB",
      hours: "Mon–Sun: 11:30 AM – 9:00 PM MST • +1 (403) 555-0163",
      image: "https://images.unsplash.com/photo-1565058379802-bbe93b2f703a?auto=format&fit=crop&w=900&q=80",
      mapEmbed: "https://www.openstreetmap.org/export/embed.html?bbox=-114.098%2C51.048%2C-114.080%2C51.057&layer=mapnik",
      mapLink: "https://www.openstreetmap.org/?mlat=51.0525&mlon=-114.0890#map=16/51.0525/-114.0890"
    }
  };

  // ------------------------------------------------------------------------
  // State
  // ------------------------------------------------------------------------
  let heroIndex = 0;
  let heroTimer = null;
  let activeShopCategory = "all";
  let activeGalleryStyle = "all";
  let showAllGallery = false;
  let cart = loadCart();

  function loadCart() {
    try {
      const saved = localStorage.getItem("morphis_accents_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem("morphis_accents_cart", JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }

  // ------------------------------------------------------------------------
  // DOM References
  // ------------------------------------------------------------------------
  const header = document.getElementById("site-header");
  const navToggle = document.getElementById("nav-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const toastEl = document.getElementById("toast");

  const heroImg = document.getElementById("hero-showcase-img");
  const heroTag = document.getElementById("hero-showcase-tag");
  const heroArtist = document.getElementById("hero-showcase-artist");
  const heroDots = document.getElementById("hero-dots");

  const shopGrid = document.getElementById("shop-grid");
  const shopFilters = document.getElementById("shop-filters");

  const galleryGrid = document.getElementById("gallery-grid");
  const galleryFilters = document.getElementById("gallery-filters");
  const galleryMoreBtn = document.getElementById("gallery-load-more");

  const cartDrawer = document.getElementById("cart-drawer");
  const cartOpenBtn = document.getElementById("cart-open-btn");
  const cartCloseBtn = document.getElementById("cart-close-btn");
  const cartBackdrop = document.getElementById("cart-backdrop");
  const cartItemsEl = document.getElementById("cart-items");
  const cartCountEl = document.getElementById("cart-count");
  const cartSubtotalEl = document.getElementById("cart-subtotal");
  const cartShippingEl = document.getElementById("cart-shipping-note");
  const cartCheckoutBtn = document.getElementById("cart-checkout-btn");

  const modal = document.getElementById("app-modal");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");
  const modalBackdrop = document.getElementById("modal-backdrop");

  // ------------------------------------------------------------------------
  // Toast Helper
  // ------------------------------------------------------------------------
  let toastTimeout = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
      toastEl.classList.remove("is-visible");
    }, 3000);
  }

  // ------------------------------------------------------------------------
  // Navbar & Mobile Drawer
  // ------------------------------------------------------------------------
  function setMobileMenu(open) {
    navToggle.classList.toggle("is-open", open);
    mobileDrawer.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    mobileDrawer.setAttribute("aria-hidden", String(!open));
  }

  navToggle.addEventListener("click", () => {
    const isOpen = mobileDrawer.classList.contains("is-open");
    setMobileMenu(!isOpen);
  });

  document.querySelectorAll(".mobile-nav__link").forEach((link) => {
    link.addEventListener("click", () => setMobileMenu(false));
  });

  window.addEventListener(
    "scroll",
    () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    },
    { passive: true }
  );

  // Active nav link highlighting
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-desktop .nav-link");
  const navObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((l) => {
            l.classList.toggle("is-active", l.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((sec) => navObserver.observe(sec));

  // ------------------------------------------------------------------------
  // Hero Showcase Carousel
  // ------------------------------------------------------------------------
  function renderHeroDots() {
    heroDots.innerHTML = HERO_SLIDES.map(
      (_, i) =>
        `<button type="button" class="showcase-dot ${i === heroIndex ? "is-active" : ""}" data-slide="${i}" aria-label="Show slide ${i + 1}"></button>`
    ).join("");
  }

  function updateHeroSlide(index) {
    heroIndex = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    const slide = HERO_SLIDES[heroIndex];
    heroImg.style.opacity = "0.35";
    setTimeout(() => {
      heroImg.src = slide.src;
      heroImg.alt = slide.alt;
      heroTag.textContent = slide.tag;
      heroArtist.textContent = slide.artist;
      heroImg.style.opacity = "1";
    }, 160);
    renderHeroDots();
  }

  function resetHeroTimer() {
    clearInterval(heroTimer);
    heroTimer = setInterval(() => updateHeroSlide(heroIndex + 1), 5500);
  }

  document.getElementById("hero-prev").addEventListener("click", () => {
    updateHeroSlide(heroIndex - 1);
    resetHeroTimer();
  });

  document.getElementById("hero-next").addEventListener("click", () => {
    updateHeroSlide(heroIndex + 1);
    resetHeroTimer();
  });

  heroDots.addEventListener("click", (e) => {
    const btn = e.target.closest(".showcase-dot");
    if (!btn) return;
    updateHeroSlide(Number(btn.dataset.slide));
    resetHeroTimer();
  });

  renderHeroDots();
  resetHeroTimer();

  // ------------------------------------------------------------------------
  // Hero Consultation Form
  // ------------------------------------------------------------------------
  const heroForm = document.getElementById("hero-form");
  const heroFeedback = document.getElementById("hero-form-feedback");

  heroForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("hero-name").value.trim();
    const phone = document.getElementById("hero-phone").value.trim();
    const city = document.getElementById("hero-city").value;
    const checked = Array.from(heroForm.querySelectorAll('input[name="service"]:checked')).map((el) => el.value);

    if (!name || !phone || checked.length === 0) {
      heroFeedback.textContent = "Please enter your name, Canadian phone number, and select at least one service.";
      return;
    }

    heroFeedback.textContent = `Confirmed! ${name}, your 25% Off voucher for ${checked.join(", ")} at ${city} has been reserved.`;
    showToast("25% Off consultation request sent!");
    heroForm.reset();
    heroForm.querySelector('input[value="Custom Tattoo"]').checked = true;
  });

  // ------------------------------------------------------------------------
  // Modal System
  // ------------------------------------------------------------------------
  function openModal(html) {
    modalBody.innerHTML = html;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", closeModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeCart();
    }
  });

  // Service Detail Buttons
  document.querySelectorAll(".service-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.service;
      const data = SERVICES_DATA[key];
      if (!data) return;

      openModal(`
        <div class="modal-split">
          <img src="${data.image}" alt="${key}" />
          <div>
            <span class="modal-tag">${data.tag}</span>
            <h3 style="margin:0 0 0.35rem; color:var(--teal-900); font-size:1.4rem;">${key}</h3>
            <p style="margin:0 0 0.85rem; font-weight:700; color:var(--ink-700);">${data.price}</p>
            <p style="margin:0 0 1rem; color:var(--ink-500); font-size:0.93rem;">${data.description}</p>
            <ul style="margin:0 0 1.25rem; padding-left:1.1rem; color:var(--ink-700); font-size:0.9rem;">
              ${data.includes.map((item) => `<li style="margin-bottom:0.35rem;">${item}</li>`).join("")}
            </ul>
            <a href="#hero-form" class="btn btn--teal btn--full" id="modal-book-service">Book This Service (Up to 25% Off)</a>
          </div>
        </div>
      `);

      document.getElementById("modal-book-service").addEventListener("click", closeModal);
    });
  });

  // ------------------------------------------------------------------------
  // Morphis Accents Shop & Cart
  // ------------------------------------------------------------------------
  function renderShop() {
    const filtered =
      activeShopCategory === "all"
        ? SHOP_PRODUCTS
        : SHOP_PRODUCTS.filter((p) => p.category === activeShopCategory);

    shopGrid.innerHTML = filtered
      .map(
        (p) => `
        <article class="accent-card">
          <div class="accent-card__img-wrap" data-product-id="${p.id}">
            <img src="${p.image}" alt="${p.title}" loading="lazy" />
            <span class="accent-card__material">${p.material}</span>
          </div>
          <div class="accent-card__body">
            <h3 class="accent-card__title">${p.title}</h3>
            <div class="accent-card__meta">
              <span class="accent-card__price">$${p.price} CAD</span>
              <button type="button" class="accent-add-btn" data-add-id="${p.id}">+ Add</button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  }

  shopFilters.addEventListener("click", (e) => {
    const pill = e.target.closest(".filter-pill");
    if (!pill) return;
    activeShopCategory = pill.dataset.category;
    shopFilters.querySelectorAll(".filter-pill").forEach((b) => {
      b.classList.toggle("is-active", b === pill);
      b.setAttribute("aria-selected", String(b === pill));
    });
    renderShop();
  });

  shopGrid.addEventListener("click", (e) => {
    const addBtn = e.target.closest("[data-add-id]");
    if (addBtn) {
      addToCart(addBtn.dataset.addId);
      return;
    }

    const preview = e.target.closest("[data-product-id]");
    if (preview) {
      const prod = SHOP_PRODUCTS.find((p) => p.id === preview.dataset.productId);
      if (!prod) return;
      openModal(`
        <div class="modal-split">
          <img src="${prod.image}" alt="${prod.title}" />
          <div>
            <span class="modal-tag">${prod.material}</span>
            <h3 style="margin:0 0 0.35rem; color:var(--teal-900); font-size:1.35rem;">${prod.title}</h3>
            <p style="margin:0 0 0.65rem; font-weight:800; color:var(--teal-900); font-size:1.15rem;">$${prod.price} CAD</p>
            <p style="margin:0 0 0.5rem; font-size:0.85rem; color:var(--ink-700);"><strong>Sizing:</strong> ${prod.gauge}</p>
            <p style="margin:0 0 1.25rem; font-size:0.93rem; color:var(--ink-500);">${prod.desc}</p>
            <button type="button" class="btn btn--teal btn--full" id="modal-add-cart">Add to Bag &mdash; $${prod.price} CAD</button>
          </div>
        </div>
      `);
      document.getElementById("modal-add-cart").addEventListener("click", () => {
        addToCart(prod.id);
        closeModal();
        openCart();
      });
    }
  });

  function addToCart(productId) {
    const prod = SHOP_PRODUCTS.find((p) => p.id === productId);
    if (!prod) return;
    const existing = cart.find((item) => item.id === productId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ id: prod.id, title: prod.title, price: prod.price, image: prod.image, qty: 1 });
    }
    saveCart();
    renderCart();
    showToast(`Added "${prod.title}" to your bag`);
  }

  function updateCartQty(productId, delta) {
    const item = cart.find((i) => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
      cart = cart.filter((i) => i.id !== productId);
    }
    saveCart();
    renderCart();
  }

  function renderCart() {
    const totalCount = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    cartCountEl.textContent = String(totalCount);
    cartSubtotalEl.textContent = `$${subtotal.toFixed(2)} CAD`;

    if (subtotal >= 100) {
      cartShippingEl.textContent = "Unlocked: Free Express Canada-Wide Shipping!";
    } else {
      const remaining = Math.max(0, 100 - subtotal).toFixed(0);
      cartShippingEl.textContent = `Add $${remaining} CAD more for free Canada shipping`;
    }

    if (cart.length === 0) {
      cartItemsEl.innerHTML = `
        <div class="cart-empty">
          <p><strong>Your Morphis Accents bag is empty.</strong></p>
          <p style="font-size:0.86rem;">Explore our ASTM F136 titanium &amp; 14K gold piercing jewelry above.</p>
        </div>
      `;
      cartCheckoutBtn.disabled = true;
      cartCheckoutBtn.style.opacity = "0.55";
      return;
    }

    cartCheckoutBtn.disabled = false;
    cartCheckoutBtn.style.opacity = "1";

    cartItemsEl.innerHTML = cart
      .map(
        (item) => `
        <div class="cart-item">
          <img src="${item.image}" alt="${item.title}" />
          <div>
            <h4 class="cart-item__title">${item.title}</h4>
            <div class="cart-item__price">$${item.price} CAD</div>
            <div class="cart-item__qty">
              <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="-1" aria-label="Decrease quantity">-</button>
              <span>${item.qty}</span>
              <button type="button" class="qty-btn" data-qty-id="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
            </div>
          </div>
          <button type="button" class="cart-remove-btn" data-remove-id="${item.id}">Remove</button>
        </div>
      `
      )
      .join("");
  }

  cartItemsEl.addEventListener("click", (e) => {
    const qtyBtn = e.target.closest("[data-qty-id]");
    if (qtyBtn) {
      updateCartQty(qtyBtn.dataset.qtyId, Number(qtyBtn.dataset.delta));
      return;
    }
    const remBtn = e.target.closest("[data-remove-id]");
    if (remBtn) {
      cart = cart.filter((i) => i.id !== remBtn.dataset.removeId);
      saveCart();
      renderCart();
    }
  });

  function openCart() {
    cartDrawer.classList.add("is-open");
    cartDrawer.setAttribute("aria-hidden", "false");
  }

  function closeCart() {
    cartDrawer.classList.remove("is-open");
    cartDrawer.setAttribute("aria-hidden", "true");
  }

  cartOpenBtn.addEventListener("click", openCart);
  cartCloseBtn.addEventListener("click", closeCart);
  cartBackdrop.addEventListener("click", closeCart);

  cartCheckoutBtn.addEventListener("click", () => {
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    closeCart();
    openModal(`
      <div>
        <span class="modal-tag">Morphis Accents Canada</span>
        <h3 style="margin:0 0 0.5rem; color:var(--teal-900);">Complete Your Jewelry Order ($${subtotal.toFixed(2)} CAD)</h3>
        <p style="margin:0 0 1rem; font-size:0.9rem; color:var(--ink-500);">
          Choose Canada-wide courier shipping or complimentary sterile installation pickup at any Morphis studio.
        </p>
        <form id="checkout-form" style="display:flex; flex-direction:column; gap:0.85rem;">
          <input type="text" class="form-input form-input--light" placeholder="Full Name*" required />
          <input type="email" class="form-input form-input--light" placeholder="Email Address*" required />
          <select class="form-input form-input--light">
            <option>Pickup &amp; Install — Toronto (Queen St West)</option>
            <option>Pickup &amp; Install — Vancouver (Gastown)</option>
            <option>Pickup &amp; Install — Montreal (Plateau)</option>
            <option>Pickup &amp; Install — Calgary (Kensington)</option>
            <option>Canada Post Express Shipping</option>
          </select>
          <button type="submit" class="btn btn--teal btn--full">Confirm Order ($${subtotal.toFixed(2)} CAD)</button>
        </form>
      </div>
    `);

    document.getElementById("checkout-form").addEventListener("submit", (ev) => {
      ev.preventDefault();
      cart = [];
      saveCart();
      renderCart();
      closeModal();
      showToast("Order confirmed! Check your email for pickup/tracking details.");
    });
  });

  renderShop();
  renderCart();

  // ------------------------------------------------------------------------
  // Tattoo Masterpieces Gallery
  // ------------------------------------------------------------------------
  function renderGallery() {
    const filtered =
      activeGalleryStyle === "all"
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.style === activeGalleryStyle);

    const visibleItems = showAllGallery ? filtered : filtered.slice(0, 8);

    galleryGrid.innerHTML = visibleItems
      .map(
        (item) => `
        <article class="masterpiece-card" data-gallery-id="${item.id}">
          <img src="${item.image}" alt="${item.caption}" loading="lazy" />
          <div class="masterpiece-card__overlay">
            <span class="masterpiece-card__artist-label">Artist</span>
            <span class="masterpiece-card__artist-name">${item.artist}</span>
            <span class="masterpiece-card__style">${item.styleLabel} &bull; ${item.city}</span>
          </div>
        </article>
      `
      )
      .join("");

    galleryMoreBtn.style.display = filtered.length > 8 && !showAllGallery ? "inline-flex" : "none";
  }

  galleryFilters.addEventListener("click", (e) => {
    const tab = e.target.closest(".gallery-tab");
    if (!tab) return;
    activeGalleryStyle = tab.dataset.style;
    showAllGallery = false;
    galleryFilters.querySelectorAll(".gallery-tab").forEach((t) => t.classList.toggle("is-active", t === tab));
    renderGallery();
  });

  galleryMoreBtn.addEventListener("click", () => {
    showAllGallery = true;
    renderGallery();
  });

  galleryGrid.addEventListener("click", (e) => {
    const card = e.target.closest("[data-gallery-id]");
    if (!card) return;
    const item = GALLERY_ITEMS.find((g) => g.id === card.dataset.galleryId);
    if (!item) return;

    openModal(`
      <div class="modal-split">
        <img src="${item.image}" alt="${item.caption}" />
        <div>
          <span class="modal-tag">${item.styleLabel}</span>
          <h3 style="margin:0 0 0.35rem; color:var(--teal-900); font-size:1.35rem;">Artist: ${item.artist}</h3>
          <p style="margin:0 0 0.65rem; font-size:0.86rem; font-weight:700; color:var(--ink-700);">Morphis ${item.city} Studio</p>
          <p style="margin:0 0 1.25rem; font-size:0.94rem; color:var(--ink-500);">${item.caption}</p>
          <a href="#hero-form" class="btn btn--teal btn--full" id="lightbox-book-btn">Book This Style with ${item.artist}</a>
        </div>
      </div>
    `);

    document.getElementById("lightbox-book-btn").addEventListener("click", closeModal);
  });

  renderGallery();

  // ------------------------------------------------------------------------
  // Studio Tour Video Modal
  // ------------------------------------------------------------------------
  document.getElementById("tour-play-btn").addEventListener("click", () => {
    openModal(`
      <div>
        <span class="modal-tag">Morphis Canada Virtual Tour</span>
        <h3 style="margin:0 0 0.75rem; color:var(--teal-900);">Inside Our Toronto &amp; Vancouver Private Suites</h3>
        <div style="border-radius:8px; overflow:hidden; background:#071b23; margin-bottom:1rem;">
          <img src="https://images.unsplash.com/photo-1590246814883-57c511e76923?auto=format&fit=crop&w=1000&q=85" alt="Morphis Studio Suite" style="width:100%; max-height:360px; object-fit:cover;" />
        </div>
        <p style="margin:0 0 1rem; font-size:0.93rem; color:var(--ink-500);">
          Every Morphis studio features sound-insulated private tattooing suites, dedicated Class-B autoclave sterilization rooms, and a curated Morphis Accents titanium &amp; 14K gold jewelry bar.
        </p>
        <a href="#contact" class="btn btn--teal" id="tour-visit-btn">See Studio Locations</a>
      </div>
    `);
    document.getElementById("tour-visit-btn").addEventListener("click", closeModal);
  });

  // ------------------------------------------------------------------------
  // Canadian Studio Switcher
  // ------------------------------------------------------------------------
  const cityTabs = document.querySelectorAll(".city-tab");
  const cityImg = document.getElementById("city-studio-img");
  const cityBadge = document.getElementById("city-studio-badge");
  const cityTitle = document.getElementById("city-studio-title");
  const cityHours = document.getElementById("city-studio-hours");
  const cityMapFrame = document.getElementById("city-map-frame");
  const cityMapLink = document.getElementById("city-map-link");

  cityTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const studio = CANADIAN_STUDIOS[tab.dataset.city];
      if (!studio) return;
      cityTabs.forEach((t) => t.classList.toggle("is-active", t === tab));
      cityImg.src = studio.image;
      cityBadge.textContent = studio.badge;
      cityTitle.textContent = studio.title;
      cityHours.textContent = studio.hours;
      cityMapFrame.src = studio.mapEmbed;
      cityMapLink.href = studio.mapLink;
    });
  });

  // ------------------------------------------------------------------------
  // Contact Us Form
  // ------------------------------------------------------------------------
  const contactForm = document.getElementById("contact-form");
  const contactFeedback = document.getElementById("contact-form-feedback");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const studio = document.getElementById("contact-studio").value;
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !email || !message) {
      contactFeedback.textContent = "Please fill in your name, email, and message.";
      return;
    }

    contactFeedback.textContent = `Thanks ${name}! Our ${studio} studio coordinator will reply to ${email} shortly.`;
    showToast("Message sent to Morphis Canada!");
    contactForm.reset();
  });

  // ------------------------------------------------------------------------
  // Floating WhatsApp / Concierge Widget
  // ------------------------------------------------------------------------
  const waFab = document.getElementById("wa-fab");
  const waPopover = document.getElementById("wa-popover");
  const waClose = document.getElementById("wa-close");
  const waBookLink = document.getElementById("wa-book-link");

  waFab.addEventListener("click", () => {
    const isOpen = waPopover.classList.toggle("is-open");
    waPopover.setAttribute("aria-hidden", String(!isOpen));
  });

  waClose.addEventListener("click", () => {
    waPopover.classList.remove("is-open");
    waPopover.setAttribute("aria-hidden", "true");
  });

  waBookLink.addEventListener("click", () => {
    waPopover.classList.remove("is-open");
  });

  // ------------------------------------------------------------------------
  // Scroll Reveal & Animated Counters
  // ------------------------------------------------------------------------
  const revealEls = document.querySelectorAll(".reveal");
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  const statNums = document.querySelectorAll(".stat-item__num");
  const statObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.target);
        const duration = 1200;
        const start = performance.now();

        function step(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.floor(eased * target).toLocaleString("en-CA");
          if (progress < 1) {
            requestAnimationFrame(step);
          } else {
            el.textContent = target.toLocaleString("en-CA");
          }
        }
        requestAnimationFrame(step);
        observer.unobserve(el);
      });
    },
    { threshold: 0.35 }
  );
  statNums.forEach((el) => statObserver.observe(el));
})();
