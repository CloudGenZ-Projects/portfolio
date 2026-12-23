/* ==========================================================================
   KAMAL CANADA PROPERTIES — THEME 3 INTERACTIVE ENGINE & SPA ROUTER
   Built by Kamal
   ========================================================================== */

(function () {
  const {
    FALLBACK_IMG,
    AGENTS,
    TESTIMONIALS,
    AWARDS,
    BANK_LOGOS,
    MARKETING_LOGOS,
    loadState,
    saveState
  } = window.KCP_DATA;

  let state = loadState();
  let heroMotionPaused = false;
  let homeFloatingMode = "enquiry"; // 'enquiry' | 'search'
  let homeFeaturedFilter = "All";
  let reviewOffset = 0;
  let listingViewMode = "grid"; // 'grid' | 'list'
  let dashboardTab = "overview";
  let authMode = "login"; // 'login' | 'register'
  let selectedAgentFilter = "all";

  let filters = {
    keyword: "",
    purpose: "all",
    category: "all",
    locality: "all",
    beds: "all",
    possession: "all",
    maxPriceCr: 2.5,
    sort: "featured"
  };

  const appRoot = document.getElementById("appRoot");
  const siteHeader = document.getElementById("siteHeader");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileBackdrop = document.getElementById("mobileBackdrop");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const drawerCloseBtn = document.getElementById("drawerCloseBtn");
  const callbackModal = document.getElementById("callbackModal");
  const closeCallbackModal = document.getElementById("closeCallbackModal");
  const modalCallbackForm = document.getElementById("modalCallbackForm");
  const savedCountBadge = document.getElementById("savedCountBadge");
  const headerAuthMount = document.getElementById("headerAuthMount");
  const scrollProgress = document.getElementById("scrollProgress");
  const toastStack = document.getElementById("toastStack");

  /* ------------------------------------------------------------------------
     UTILITIES
     ------------------------------------------------------------------------ */
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function showToast(message) {
    const el = document.createElement("div");
    el.className = "toast-item";
    el.textContent = message;
    toastStack.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "all 0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3400);
  }

  function formatINR(num) {
    return "₹" + Math.round(num).toLocaleString("en-IN");
  }

  function updateHeaderWidgets() {
    if (savedCountBadge) {
      savedCountBadge.textContent = String(state.savedIds.length);
    }
    if (headerAuthMount) {
      if (state.user) {
        const initials = state.user.name
          .split(" ")
          .map((p) => p[0])
          .join("")
          .slice(0, 2)
          .toUpperCase();
        headerAuthMount.innerHTML = `
          <a href="#dashboard" class="header-user-chip" title="Open Dashboard">
            <span class="user-avatar-dot">${esc(initials)}</span>
            <span>${esc(state.user.name.split(" ")[0])}</span>
          </a>
        `;
      } else {
        headerAuthMount.innerHTML = `<a href="#auth" class="btn-header-auth">Login / Portal</a>`;
      }
    }
  }

  function toggleSaveProperty(id) {
    const numId = Number(id);
    const exists = state.savedIds.includes(numId);
    if (exists) {
      state.savedIds = state.savedIds.filter((item) => item !== numId);
      showToast("Removed from Saved Properties.");
    } else {
      state.savedIds.push(numId);
      showToast("Saved to your Dashboard Favorites.");
    }
    saveState(state);
    updateHeaderWidgets();
  }

  function openModal() {
    callbackModal.classList.add("open");
    callbackModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function closeModal() {
    callbackModal.classList.remove("open");
    callbackModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  }

  function openDrawer() {
    mobileDrawer.classList.add("open");
    mobileBackdrop.classList.add("open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    mobileMenuBtn.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
  }

  function closeDrawer() {
    mobileDrawer.classList.remove("open");
    mobileBackdrop.classList.remove("open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
  }

  function parseRoute() {
    const raw = (window.location.hash || "#home").replace(/^#/, "");
    const parts = raw.split("/");
    return {
      page: parts[0] || "home",
      param: parts[1] || ""
    };
  }

  function updateHeaderStyle(page) {
    const isHeroPage = page === "home" || page === "about";
    siteHeader.classList.toggle("header-transparent", isHeroPage);
    siteHeader.classList.toggle("header-solid", !isHeroPage);
    handleScroll();

    document.querySelectorAll("[data-nav]").forEach((link) => {
      const target = link.getAttribute("data-nav");
      const active =
        target === page ||
        (page === "search" && target === "listings") ||
        (page === "property" && target === "listings");
      link.classList.toggle("active", active);
    });
  }

  function handleScroll() {
    const y = window.scrollY || 0;
    siteHeader.classList.toggle("header-scrolled", y > 40);
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.round((y / docH) * 100)) : 0;
    if (scrollProgress) scrollProgress.style.width = pct + "%";
  }

  /* ------------------------------------------------------------------------
     REUSABLE COMPONENTS
     ------------------------------------------------------------------------ */
  function renderPropertyCard(prop) {
    const isSaved = state.savedIds.includes(prop.id);
    const purposeLabel = prop.purpose === "rent" ? "For Rent" : "For Sale";
    return `
      <article class="property-card" data-prop-id="${prop.id}">
        <div class="property-media">
          <a href="#property/${prop.id}" aria-label="View ${esc(prop.title)}">
            <img src="${esc(prop.images[0])}" alt="${esc(prop.title)}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
          </a>
          <span class="property-purpose-tag">${purposeLabel}</span>
          <span class="property-cat-tag">${esc(prop.category)}</span>
          <span class="property-price-overlay">${esc(prop.priceDisplay)}</span>
          <button type="button" class="property-save-btn ${isSaved ? "saved" : ""}" data-save-prop="${prop.id}" aria-label="${isSaved ? "Remove from saved" : "Save property"}">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="${isSaved ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2.1">
              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/>
            </svg>
          </button>
        </div>
        <div class="property-body">
          <div class="property-loc">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>${esc(prop.location)}</span>
          </div>
          <h3 class="property-title"><a href="#property/${prop.id}">${esc(prop.title)}</a></h3>
          <p class="property-excerpt">${esc(prop.description)}</p>
          <div class="property-specs">
            <span>${prop.beds > 0 ? prop.beds + " Beds" : prop.category}</span>
            <span>${prop.baths > 0 ? prop.baths + " Baths" : prop.facing}</span>
            <span>${prop.area} sq.ft.</span>
          </div>
          <div class="property-card-footer">
            <span class="property-rera-mini">${esc(prop.rera)}</span>
            <a href="#property/${prop.id}" class="btn btn-navy btn-sm">View Details</a>
          </div>
        </div>
      </article>
    `;
  }

  function renderTopoSellBanner() {
    return `
      <section class="topo-banner">
        <div class="container topo-banner-inner">
          <h2>Do You Want To Sell Your Property?</h2>
          <div class="topo-actions">
            <a href="tel:+919146677297" class="btn btn-white btn-lg">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              <span>Make A Call Now</span>
            </a>
            <a href="#sell" class="btn btn-gold btn-lg">Free Property Valuation</a>
          </div>
        </div>
      </section>
    `;
  }

  function renderStars(count = 5) {
    let html = `<span class="stars-row" aria-label="${count} out of 5 stars">`;
    for (let i = 0; i < count; i++) {
      html += `<svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    }
    html += `</span>`;
    return html;
  }

  function getVisibleReviews() {
    const out = [];
    for (let i = 0; i < 3; i++) {
      out.push(TESTIMONIALS[(reviewOffset + i) % TESTIMONIALS.length]);
    }
    return out;
  }

  /* ------------------------------------------------------------------------
     PAGE 1: HOME PAGE (END-TO-END REFERENCE LAYOUT)
     ------------------------------------------------------------------------ */
  function renderHome() {
    const featuredList = state.properties.filter((p) => {
      if (homeFeaturedFilter === "All") return p.featured || p.id <= 6;
      if (homeFeaturedFilter === "Rent") return p.purpose === "rent";
      return p.category === homeFeaturedFilter;
    }).slice(0, 6);

    const visibleReviews = getVisibleReviews();

    appRoot.innerHTML = `
      <!-- 1. Hero Section -->
      <section class="home-hero ${heroMotionPaused ? "" : "is-animating"}" id="homeHero">
        <div class="hero-bg-layer">
          <img src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85" alt="Luxury modern living room overlooking city skyline" onerror="this.src='${FALLBACK_IMG}'" />
        </div>
        <div class="hero-scrim"></div>
        <div class="hero-content">
          <h1 class="hero-title">FIND YOUR DREAM HOME WITH US</h1>
          <p class="hero-subtitle">Where Expertise Meets Your Aspirations, Making Real Estate Dreams a Reality.</p>
          <button type="button" class="hero-motion-toggle" id="heroMotionBtn" aria-label="${heroMotionPaused ? "Play hero animation" : "Pause hero animation"}" title="${heroMotionPaused ? "Resume ambient motion" : "Pause ambient motion"}">
            ${
              heroMotionPaused
                ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>`
                : `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>`
            }
          </button>
          <button type="button" class="btn btn-gold btn-lg" data-open-callback>Let's Discuss</button>
        </div>
      </section>

      <!-- 2. Overlapping Floating Quick Enquiry / Search Bar -->
      <section class="floating-bar-section">
        <div class="container">
          <div class="floating-card">
            <div class="floating-mode-tabs">
              <div class="mode-tab-group" role="tablist">
                <button type="button" class="mode-tab ${homeFloatingMode === "enquiry" ? "active" : ""}" data-float-mode="enquiry">Quick Callback</button>
                <button type="button" class="mode-tab ${homeFloatingMode === "search" ? "active" : ""}" data-float-mode="search">Search Properties</button>
              </div>
              <span class="floating-rera-tag">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
                Kamal Canada Properties • Built by Kamal
              </span>
            </div>

            ${
              homeFloatingMode === "enquiry"
                ? `
                  <form id="homeEnquiryForm" class="floating-form-row">
                    <input type="text" id="heName" class="floating-input" required placeholder="Name *" />
                    <input type="tel" id="hePhone" class="floating-input" required placeholder="Phone *" />
                    <select id="heLooking" class="floating-select" required>
                      <option value="">Looking For? *</option>
                      <option value="Buy Home">Buy a Home</option>
                      <option value="Sell Property">Sell Property</option>
                      <option value="Rent Home">Rent a Home</option>
                      <option value="Residential Plot">Residential Plot</option>
                      <option value="Commercial Office">Commercial Space</option>
                    </select>
                    <select id="heLocation" class="floating-select">
                      <option value="">Property Location</option>
                      <option value="Trimurti Nagar">Trimurti Nagar</option>
                      <option value="Besa">Besa</option>
                      <option value="Wardha Road">Wardha Road</option>
                      <option value="Civil Lines">Civil Lines</option>
                      <option value="Dharampeth">Dharampeth</option>
                      <option value="Manish Nagar">Manish Nagar</option>
                      <option value="MIHAN">MIHAN</option>
                      <option value="Hingna">Hingna</option>
                    </select>
                    <button type="submit" class="btn btn-gold floating-submit">Send</button>
                  </form>
                `
                : `
                  <form id="homeSearchForm" class="floating-form-row">
                    <input type="text" id="hsKeyword" class="floating-input" placeholder="Search locality, project, 3 BHK..." />
                    <select id="hsPurpose" class="floating-select">
                      <option value="all">Buy or Rent (All)</option>
                      <option value="buy">Buy Property</option>
                      <option value="rent">Rent Property</option>
                    </select>
                    <select id="hsCategory" class="floating-select">
                      <option value="all">All Property Types</option>
                      <option value="Apartment">Apartment</option>
                      <option value="Villa">Villa</option>
                      <option value="Penthouse">Penthouse</option>
                      <option value="Plot">Plot / Land</option>
                      <option value="Commercial">Commercial</option>
                    </select>
                    <select id="hsLocality" class="floating-select">
                      <option value="all">Any Location</option>
                      <option value="Trimurti Nagar">Trimurti Nagar</option>
                      <option value="Besa">Besa</option>
                      <option value="Wardha Road">Wardha Road</option>
                      <option value="Civil Lines">Civil Lines</option>
                      <option value="Dharampeth">Dharampeth</option>
                      <option value="Manish Nagar">Manish Nagar</option>
                      <option value="MIHAN">MIHAN</option>
                      <option value="Hingna">Hingna</option>
                    </select>
                    <button type="submit" class="btn btn-navy floating-submit">Find Homes</button>
                  </form>
                `
            }
          </div>
        </div>
      </section>

      <!-- 3. Our Services / Our Main Focus -->
      <section class="services-section">
        <div class="container">
          <div class="services-header">
            <span class="pill-badge">Our Services</span>
            <h2 class="section-heading-serif">Our Main Focus</h2>
          </div>

          <div class="services-grid">
            <a href="#buy" class="service-card">
              <div class="service-icon-box" aria-hidden="true">
                <svg width="58" height="58" viewBox="0 0 64 64" fill="none">
                  <path d="M12 36h22c4 0 8 2 12 2 5 0 9-3 12-6l-4-3c-3 2-6 3-10 3H34" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M8 38v12h12l16-4c6-1 13-5 19-10" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M22 20L36 8l14 12v14H22V20z" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
                  <rect x="33" y="23" width="6" height="11" fill="currentColor"/>
                </svg>
              </div>
              <h3>Buy a Home</h3>
              <p>Discover your perfect place to call home. Explore a wide range of verified properties across Nagpur to find the one that suits your family and budget.</p>
              <span class="service-card-cta">Explore Buy Homes →</span>
            </a>

            <a href="#sell" class="service-card">
              <div class="service-icon-box" aria-hidden="true">
                <svg width="58" height="58" viewBox="0 0 64 64" fill="none">
                  <path d="M8 26L32 8l24 18" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M14 23v29h36V23" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
                  <rect x="20" y="29" width="24" height="15" rx="2" stroke="currentColor" stroke-width="2.4"/>
                  <text x="32" y="40" text-anchor="middle" fill="currentColor" font-family="Space Grotesk, sans-serif" font-weight="800" font-size="10">SELL</text>
                </svg>
              </div>
              <h3>Sell a Home</h3>
              <p>Selling your home is a significant decision, and we're here to ensure a smooth and profitable experience with accurate valuation and qualified buyers.</p>
              <span class="service-card-cta">Get Free Valuation →</span>
            </a>

            <a href="#rent" class="service-card">
              <div class="service-icon-box" aria-hidden="true">
                <svg width="58" height="58" viewBox="0 0 64 64" fill="none">
                  <path d="M8 26L32 8l24 18" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
                  <path d="M14 23v29h36V23" stroke="currentColor" stroke-width="2.6" stroke-linejoin="round"/>
                  <rect x="20" y="29" width="24" height="15" rx="2" stroke="currentColor" stroke-width="2.4"/>
                  <text x="32" y="40" text-anchor="middle" fill="currentColor" font-family="Space Grotesk, sans-serif" font-weight="800" font-size="9.5">RENT</text>
                </svg>
              </div>
              <h3>Rent a Home</h3>
              <p>Find your perfect rental property with ease. Explore a variety of available homes, furnished apartments, and executive suites across prime localities.</p>
              <span class="service-card-cta">Browse Rentals →</span>
            </a>
          </div>
        </div>
      </section>

      <!-- 4. Banking Partners & Marketing Partners -->
      <section class="partners-section">
        <div class="container">
          <div class="partners-stack">
            <div class="partner-row">
              <h2 class="partner-label">Banking Partners</h2>
              <div class="partner-logos">
                ${BANK_LOGOS.map((b) => `<div class="partner-logo-item" title="${esc(b.name)}">${b.svg}</div>`).join("")}
              </div>
            </div>
            <div class="partner-row">
              <h2 class="partner-label">Marketing Partners</h2>
              <div class="partner-logos">
                ${MARKETING_LOGOS.map((m) => `<div class="partner-logo-item" title="${esc(m.name)}">${m.svg}</div>`).join("")}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- 5. Featured Properties -->
      <section class="featured-section">
        <div class="container">
          <div class="featured-top">
            <a href="#listings" class="featured-badge-btn">Featured Properties</a>
            <div class="featured-filter-pills">
              ${["All", "Apartment", "Villa", "Plot", "Rent"]
                .map(
                  (tab) =>
                    `<button type="button" class="filter-pill-btn ${homeFeaturedFilter === tab ? "active" : ""}" data-home-filter="${tab}">${tab}</button>`
                )
                .join("")}
              <a href="#listings" class="btn btn-outline-navy btn-sm">View All (${state.properties.length})</a>
            </div>
          </div>

          <div class="properties-grid">
            ${featuredList.map(renderPropertyCard).join("")}
          </div>
        </div>
      </section>

      <!-- 6. Full-Width Navy Topographic Sell Banner -->
      ${renderTopoSellBanner()}

      <!-- 7. About Us Split Section -->
      <section class="home-about-section">
        <div class="container home-about-grid">
          <div class="realtor-stage">
            <div class="realtor-navy-shape" aria-hidden="true"></div>
            <div class="realtor-photo-frame">
              <img src="${esc(AGENTS[0].photo)}" alt="Kamal — Founder, Kamal Canada Properties" onerror="this.src='${FALLBACK_IMG}'" />
            </div>
            <div class="realtor-badge-float">★ 4.9 Google Rated • Built by Kamal</div>
          </div>

          <div class="home-about-copy">
            <span class="pill-badge">About Us</span>
            <h2 class="section-heading-serif">Kamal Canada Properties — Trusted Realty Advisory</h2>
            <p>Kamal Canada Properties is a top-rated real estate consultancy built by Kamal. We are a team of experienced and dedicated professionals committed to providing our clients with the best possible real estate services.</p>
            <p>We have a proven track record of success and have helped thousands of home buyers, investors, and tenants secure their dream property with transparent pricing, legal title checks, and smooth bank loan assistance.</p>
            <div style="display:flex; gap:12px; flex-wrap:wrap; margin-top:6px;">
              <a href="#about" class="btn btn-navy">Read Our Story</a>
              <a href="#agents" class="btn btn-outline-navy">Meet Our Agents</a>
            </div>
          </div>
        </div>
      </section>

      <!-- 8. Dark Navy 4-Stat Ribbon -->
      <section class="stats-ribbon-wrap">
        <div class="container">
          <div class="stats-ribbon">
            <div class="stat-cell">
              <div class="stat-top-row">
                <span class="stat-icon" aria-hidden="true">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5s-3 1.34-3 3 1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"/></svg>
                </span>
                <span class="stat-value">6,400+</span>
              </div>
              <span class="stat-label">HAPPY CUSTOMERS</span>
            </div>

            <div class="stat-cell">
              <div class="stat-top-row">
                <span class="stat-icon" aria-hidden="true">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>
                </span>
                <span class="stat-value">4,700+</span>
              </div>
              <span class="stat-label">YOUTUBE SUBSCRIBER</span>
            </div>

            <div class="stat-cell">
              <div class="stat-top-row">
                <span class="stat-icon" aria-hidden="true">
                  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
                </span>
                <span class="stat-value">32k</span>
              </div>
              <span class="stat-label">SOCIAL FOLLOWERS</span>
            </div>

            <div class="stat-cell">
              <div class="stat-top-row">
                <span class="stat-icon" aria-hidden="true">
                  <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                </span>
                <span class="stat-value">5.Star</span>
              </div>
              <span class="stat-label">GOOGLE RATING</span>
            </div>
          </div>
        </div>
      </section>

      <!-- 9. Google Testimonials Section -->
      <section class="testimonials-section">
        <div class="container">
          <div class="testimonials-header">
            <span class="pill-badge">What People Say</span>
            <h2 class="section-heading-serif">Testimonials</h2>
            <span class="testimonials-divider" aria-hidden="true"></span>
          </div>

          <div class="testimonials-layout">
            <div class="google-summary-box">
              <div class="google-store-badge" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l2-5h14l2 5"/><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0"/><path d="M5 12v8h14v-8"/></svg>
              </div>
              <div class="google-summary-meta">
                <h3>Kamal Canada Properties</h3>
                <div class="google-score-row">
                  <span class="google-score-num">4.9</span>
                  ${renderStars(5)}
                </div>
                <p class="google-review-count">Based on 362 reviews</p>
                <p class="powered-google">powered by <strong style="color:#4285f4">G</strong><strong style="color:#ea4335">o</strong><strong style="color:#fbbc05">o</strong><strong style="color:#4285f4">g</strong><strong style="color:#34a853">l</strong><strong style="color:#ea4335">e</strong></p>
                <button type="button" class="btn-google-review" data-open-callback>
                  <span>review us on</span>
                  <span class="g-circle-white">G</span>
                </button>
              </div>
            </div>

            <div class="reviews-carousel-wrap">
              <button type="button" class="carousel-arrow prev" id="revPrevBtn" aria-label="Previous testimonials">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m15 18-6-6 6-6"/></svg>
              </button>

              <div class="reviews-track">
                ${visibleReviews
                  .map(
                    (rev) => `
                  <article class="review-card">
                    <div class="review-top">
                      <div class="reviewer-info">
                        <div class="reviewer-avatar" style="background:${rev.avatarBg}">${esc(rev.initial)}</div>
                        <div>
                          <div class="reviewer-name">${esc(rev.name)}</div>
                          <div class="reviewer-date">${esc(rev.date)}</div>
                        </div>
                      </div>
                      <span style="font-weight:800;font-size:0.95rem;color:#4285f4;">G</span>
                    </div>
                    ${renderStars(rev.rating)}
                    <p class="review-text">${esc(rev.text)}</p>
                    <div class="owner-reply">
                      <strong>Response from the owner</strong>
                      <span>${esc(rev.reply)}</span>
                    </div>
                  </article>
                `
                  )
                  .join("")}
              </div>

              <button type="button" class="carousel-arrow next" id="revNextBtn" aria-label="Next testimonials">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m9 18 6-6-6-6"/></svg>
              </button>

              <div class="carousel-dots">
                ${TESTIMONIALS.map(
                  (_, idx) =>
                    `<button type="button" class="carousel-dot ${idx === reviewOffset ? "active" : ""}" data-rev-dot="${idx}" aria-label="Review slide ${idx + 1}"></button>`
                ).join("")}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     PAGE 2: ABOUT US PAGE (EXACT SCREENSHOTS 8-13 END-TO-END)
     ------------------------------------------------------------------------ */
  function renderAbout() {
    const topAwards = AWARDS.filter((a) => !a.wide);
    const wideAwards = AWARDS.filter((a) => a.wide);

    appRoot.innerHTML = `
      <!-- About Hero Banner -->
      <section class="about-hero">
        <div class="about-hero-bg">
          <img src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1800&q=85" alt="Modern luxury home exterior" onerror="this.src='${FALLBACK_IMG}'" />
        </div>
        <div class="container about-hero-inner">
          <h1>About Us</h1>
          <p>Find Your Dream Property with us!</p>
          <div class="yellow-accent-bar"></div>
        </div>
      </section>

      <!-- Founder Split Section -->
      <section class="founder-section">
        <div class="container founder-grid">
          <div class="founder-portrait-card">
            <img src="${esc(AGENTS[0].photo)}" alt="Kamal, Founder Kamal Canada Properties" onerror="this.src='${FALLBACK_IMG}'" />
            <div class="founder-overlay-caption">
              <span class="founder-signature">Kamal</span>
              <span class="founder-name-line">Kamal, Founder • Built by Kamal</span>
            </div>
          </div>

          <div class="founder-copy">
            <div class="eyebrow-caps">LET'S FIND YOUR HOME</div>
            <div class="yellow-accent-bar"></div>
            <h2>WE'RE READY TO FIND YOUR DREAM HOME</h2>
            <p>Welcome to Kamal Canada Properties, where we're all about turning your dream home wish into a happy reality! Built by Kamal, our friendly team makes your house-hunting journey seamless—from starter homes to luxury villas and verified plots.</p>
            <ul class="check-list">
              <li>
                <svg class="check-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><path d="M20 6 9 17l-5-5"/></svg>
                <span>5,000 Dream Homes, 2,000+ Happy Families</span>
              </li>
              <li>
                <svg class="check-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><path d="M20 6 9 17l-5-5"/></svg>
                <span>23,400+ properties &amp; consultations completed</span>
              </li>
              <li>
                <svg class="check-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8"><path d="M20 6 9 17l-5-5"/></svg>
                <span>6+ years of Real Estate Industry Knowledge</span>
              </li>
            </ul>
            <div style="margin-top:26px; display:flex; gap:12px; flex-wrap:wrap;">
              <a href="#agents" class="btn btn-navy">View Full Advisory Team</a>
              <a href="#listings" class="btn btn-gold">Browse Verified Homes</a>
            </div>
          </div>
        </div>
      </section>

      <!-- Vibrant Gold/Yellow Story Band -->
      <section class="yellow-story-band">
        <div class="container yellow-band-grid">
          <div>
            <div class="yellow-band-eyebrow">ABOUT KAMAL CANADA PROPERTIES</div>
            <div class="black-bar"></div>
            <ol class="yellow-pillars">
              <li>1. Modern Houses</li>
              <li>2. Best Prices</li>
              <li>3. Expert Guidance</li>
            </ol>
          </div>
          <div class="yellow-band-copy">
            <p>Kamal Canada Properties, built by Kamal, proudly stands as a premier trusted realtor. Over the years, we've helped over 5,000 families turn their dream of owning a home into a beautiful reality.</p>
            <p>Our commitment to you is simple but unwavering: <strong>"You deserve the best, and we deliver the best."</strong> With a focus on modern houses, unbeatable prices, and expert guidance, we've become synonymous with excellence in the real estate industry.</p>
          </div>
        </div>
      </section>

      <!-- Awards & Recognition Showcase -->
      <section class="awards-showcase">
        <div class="awards-grid-3">
          ${topAwards
            .map(
              (item) => `
            <article class="award-tile">
              <img src="${esc(item.img)}" alt="${esc(item.title)}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
              <div class="award-caption">
                <h3>${esc(item.title)}</h3>
                <p>${esc(item.subtitle)}</p>
              </div>
            </article>
          `
            )
            .join("")}
        </div>
        ${wideAwards
          .map(
            (item) => `
          <article class="award-wide-tile">
            <img src="${esc(item.img)}" alt="${esc(item.title)}" loading="lazy" onerror="this.src='${FALLBACK_IMG}'" />
            <div class="award-caption">
              <h3>${esc(item.title)}</h3>
              <p>${esc(item.subtitle)}</p>
            </div>
          </article>
        `
          )
          .join("")}
      </section>

      <!-- Frosted Architectural Pre-Footer CTA -->
      <section class="about-prefooter">
        <div class="about-prefooter-bg">
          <img src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80" alt="" />
        </div>
        <div class="about-prefooter-inner">
          <p>Do you wish to find your dream home at the right place and time within your budget? Else, if you're looking to sell your existing one, reach out to us right away!</p>
          <a href="#contact" class="btn btn-outline-gold btn-lg">CONTACT NOW</a>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     PAGE 3: PROPERTY LISTINGS + SEARCH & FILTERS (ALSO POWERS #buy & #rent)
     ------------------------------------------------------------------------ */
  function filterPropertiesList(activePurposeOverride) {
    const purpose = activePurposeOverride || filters.purpose;
    const maxRupees = filters.maxPriceCr * 10000000;

    let list = state.properties.filter((p) => {
      if (purpose !== "all" && p.purpose !== purpose) return false;
      if (filters.category !== "all" && p.category !== filters.category) return false;
      if (filters.locality !== "all" && p.locality !== filters.locality) return false;
      if (filters.possession !== "all" && p.possession !== filters.possession) return false;
      if (filters.beds !== "all") {
        const b = Number(filters.beds);
        if (b === 4 ? p.beds < 4 : p.beds !== b) return false;
      }
      if (p.purpose === "buy" && p.priceNum > maxRupees) return false;
      if (filters.keyword.trim()) {
        const q = filters.keyword.toLowerCase();
        const hay = `${p.title} ${p.location} ${p.category} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (filters.sort === "price-asc") list.sort((a, b) => a.priceNum - b.priceNum);
    else if (filters.sort === "price-desc") list.sort((a, b) => b.priceNum - a.priceNum);
    else if (filters.sort === "area-desc") list.sort((a, b) => b.area - a.area);
    else list.sort((a, b) => Number(b.featured) - Number(a.featured) || a.id - b.id);

    return list;
  }

  function renderListingsView(mode = "listings") {
    const forcedPurpose = mode === "buy" ? "buy" : mode === "rent" ? "rent" : null;
    const results = filterPropertiesList(forcedPurpose);
    const titleMap = {
      listings: "Property Listings & Smart Search",
      search: "Search & Filter Properties",
      buy: "Buy Verified Homes in Nagpur",
      rent: "Rent Homes & Executive Spaces"
    };
    const subMap = {
      listings: "Filter MahaRera-verified apartments, luxury villas, NMRDA plots, and commercial offices across Nagpur.",
      search: "Refine your search by locality, budget, BHK configuration, and possession status.",
      buy: "Zero hidden developer fees, 80% bank loan approvals with SBI, HDFC, ICICI & Bank of Baroda.",
      rent: "Move-in ready apartments, independent villas, and plug-and-play offices with verified lease terms."
    };

    appRoot.innerHTML = `
      <section class="page-hero-strip">
        <div class="container">
          <div style="display:flex; justify-content:space-between; align-items:flex-end; flex-wrap:wrap; gap:16px;">
            <div>
              <span class="pill-badge" style="margin-bottom:12px;">${mode.toUpperCase()} • NAGPUR MLS</span>
              <h1>${titleMap[mode] || titleMap.listings}</h1>
              <p>${subMap[mode] || subMap.listings}</p>
            </div>
            <div style="display:flex; gap:10px; flex-wrap:wrap;">
              <a href="#buy" class="btn btn-sm ${mode === "buy" ? "btn-gold" : "btn-outline-white"}">Buy Homes</a>
              <a href="#rent" class="btn btn-sm ${mode === "rent" ? "btn-gold" : "btn-outline-white"}">Rent Homes</a>
              <a href="#sell" class="btn btn-sm btn-outline-white">Sell Property</a>
            </div>
          </div>
        </div>
      </section>

      <section class="listings-shell">
        <div class="container listings-layout">
          <!-- Filters Sidebar -->
          <aside class="filter-panel" aria-label="Property Filters">
            <div class="filter-panel-head">
              <h2>Search &amp; Filters</h2>
              <button type="button" class="btn-reset-link" id="resetFiltersBtn">Reset All</button>
            </div>

            <div class="filter-group">
              <label for="fKeyword">Keyword or Project</label>
              <input id="fKeyword" type="text" class="filter-control" value="${esc(filters.keyword)}" placeholder="e.g. Trimurti Nagar, 3 BHK..." />
            </div>

            ${
              !forcedPurpose
                ? `
              <div class="filter-group">
                <label>Transaction Type</label>
                <div class="chip-grid">
                  ${[
                    { v: "all", l: "All" },
                    { v: "buy", l: "Buy" },
                    { v: "rent", l: "Rent" }
                  ]
                    .map(
                      (opt) =>
                        `<button type="button" class="chip-btn ${filters.purpose === opt.v ? "active" : ""}" data-filter-purpose="${opt.v}">${opt.l}</button>`
                    )
                    .join("")}
                </div>
              </div>
            `
                : ""
            }

            <div class="filter-group">
              <label>Property Type</label>
              <div class="chip-grid">
                ${["all", "Apartment", "Villa", "Penthouse", "Plot", "Commercial"]
                  .map(
                    (cat) =>
                      `<button type="button" class="chip-btn ${filters.category === cat ? "active" : ""}" data-filter-cat="${cat}">${cat === "all" ? "All Types" : cat}</button>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="filter-group">
              <label for="fLocality">Locality</label>
              <select id="fLocality" class="filter-control">
                <option value="all">All Nagpur Localities</option>
                ${["Trimurti Nagar", "Besa", "Wardha Road", "Civil Lines", "Dharampeth", "Manish Nagar", "MIHAN", "Hingna"]
                  .map((loc) => `<option value="${loc}" ${filters.locality === loc ? "selected" : ""}>${loc}</option>`)
                  .join("")}
              </select>
            </div>

            <div class="filter-group">
              <label>Bedrooms (BHK)</label>
              <div class="chip-grid">
                ${[
                  { v: "all", l: "Any" },
                  { v: "2", l: "2 BHK" },
                  { v: "3", l: "3 BHK" },
                  { v: "4", l: "4+ BHK" }
                ]
                  .map(
                    (b) =>
                      `<button type="button" class="chip-btn ${filters.beds === b.v ? "active" : ""}" data-filter-beds="${b.v}">${b.l}</button>`
                  )
                  .join("")}
              </div>
            </div>

            ${
              forcedPurpose !== "rent"
                ? `
              <div class="filter-group">
                <label for="fBudget">Max Purchase Budget</label>
                <input id="fBudget" type="range" class="range-slider" min="0.4" max="2.5" step="0.1" value="${filters.maxPriceCr}" />
                <div class="range-value-row">
                  <span>₹40 Lakhs</span>
                  <span id="fBudgetLabel">Up to ₹${filters.maxPriceCr.toFixed(1)} Cr</span>
                </div>
              </div>
            `
                : ""
            }

            <div class="filter-group">
              <label for="fPossession">Possession / Availability</label>
              <select id="fPossession" class="filter-control">
                <option value="all">Any Status</option>
                <option value="Ready to Move" ${filters.possession === "Ready to Move" ? "selected" : ""}>Ready to Move</option>
                <option value="Immediate" ${filters.possession === "Immediate" ? "selected" : ""}>Immediate Lease</option>
                <option value="Immediate Registry" ${filters.possession === "Immediate Registry" ? "selected" : ""}>Immediate Registry</option>
              </select>
            </div>
          </aside>

          <!-- Results Area -->
          <div>
            <div class="listings-toolbar">
              <div class="results-count">Showing <strong>${results.length}</strong> verified ${results.length === 1 ? "property" : "properties"}</div>
              <div class="toolbar-controls">
                <select id="fSort" class="filter-control" style="width:auto; height:36px;">
                  <option value="featured" ${filters.sort === "featured" ? "selected" : ""}>Sort: Featured</option>
                  <option value="price-asc" ${filters.sort === "price-asc" ? "selected" : ""}>Price: Low to High</option>
                  <option value="price-desc" ${filters.sort === "price-desc" ? "selected" : ""}>Price: High to Low</option>
                  <option value="area-desc" ${filters.sort === "area-desc" ? "selected" : ""}>Area: Largest First</option>
                </select>
                <div class="view-toggle" role="group" aria-label="Layout toggle">
                  <button type="button" class="${listingViewMode === "grid" ? "active" : ""}" data-view-mode="grid" aria-label="Grid view">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
                  </button>
                  <button type="button" class="${listingViewMode === "list" ? "active" : ""}" data-view-mode="list" aria-label="List view">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/></svg>
                  </button>
                </div>
              </div>
            </div>

            ${
              results.length
                ? `<div class="properties-grid ${listingViewMode === "list" ? "list-view" : ""}" style="${listingViewMode === "grid" ? "grid-template-columns: repeat(2, 1fr);" : ""}">${results.map(renderPropertyCard).join("")}</div>`
                : `
                <div class="empty-state-box">
                  <h3>No properties match your active filters</h3>
                  <p>Try widening your budget slider or clearing locality filters to explore all Nagpur homes.</p>
                  <button type="button" class="btn btn-navy" id="emptyResetBtn">Clear All Filters</button>
                </div>
              `
            }
          </div>
        </div>
      </section>

      ${
        mode === "buy"
          ? `
        <section style="padding: 0 0 72px;">
          <div class="container">
            <div class="detail-card">
              <h3>3-Step Home Buying Roadmap with Kamal Canada Properties</h3>
              <div class="info-cards-3">
                <div class="spec-box"><span>STEP 01</span><strong>Shortlist &amp; Site Visits</strong><p style="font-size:0.86rem;color:var(--muted);margin-top:6px;">Curated tours of MahaRera-registered apartments, duplexes, and NMRDA RL plots.</p></div>
                <div class="spec-box"><span>STEP 02</span><strong>Legal &amp; Bank Sanction</strong><p style="font-size:0.86rem;color:var(--muted);margin-top:6px;">Fast-track home loan processing via SBI, Bank of Baroda, HDFC, and ICICI Bank.</p></div>
                <div class="spec-box"><span>STEP 03</span><strong>Transparent Registration</strong><p style="font-size:0.86rem;color:var(--muted);margin-top:6px;">Dedicated assistance through stamp duty calculation, sale deed, and key handover.</p></div>
              </div>
            </div>
          </div>
        </section>
      `
          : ""
      }
    `;
  }

  /* ------------------------------------------------------------------------
     PAGE 4: PROPERTY DETAILS PAGE
     ------------------------------------------------------------------------ */
  function renderPropertyDetails(idStr) {
    const id = Number(idStr) || 1;
    const prop = state.properties.find((p) => p.id === id) || state.properties[0];
    const agent = AGENTS.find((a) => a.id === prop.agentId) || AGENTS[0];
    const isSaved = state.savedIds.includes(prop.id);
    const defaultLoan = prop.purpose === "buy" ? Math.round(prop.priceNum * 0.8) : 3500000;

    appRoot.innerHTML = `
      <div class="page-spacer">
        <div class="container">
          <nav class="detail-breadcrumb" aria-label="Breadcrumb">
            <a href="#home">Home</a> <span>/</span>
            <a href="#${prop.purpose === "rent" ? "rent" : "buy"}">${prop.purpose === "rent" ? "Rent" : "Buy"}</a> <span>/</span>
            <a href="#listings">${esc(prop.locality)}</a> <span>/</span>
            <strong>${esc(prop.title)}</strong>
          </nav>

          <div class="detail-header-bar">
            <div>
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
                <span class="pill-badge">${esc(prop.category)}</span>
                <span class="pill-badge" style="background:var(--gold); color:var(--navy-dark);">${prop.purpose === "rent" ? "For Rent" : "For Sale"}</span>
                <span class="pill-badge">${esc(prop.rera)}</span>
              </div>
              <h1 class="section-heading-display">${esc(prop.title)}</h1>
              <p style="color:var(--muted); margin-top:4px;">${esc(prop.location)}</p>
            </div>
            <div class="detail-price-box">
              <div class="detail-price">${esc(prop.priceDisplay)}</div>
              <div class="detail-psf">${esc(prop.pricePerSqft)}</div>
              <div style="margin-top:10px; display:flex; gap:8px; justify-content:flex-end;">
                <button type="button" class="btn btn-outline-navy btn-sm" data-save-prop="${prop.id}">
                  ${isSaved ? "♥ Saved" : "♡ Save Property"}
                </button>
                <a href="tel:${esc(agent.phone.replace(/\s+/g, ""))}" class="btn btn-gold btn-sm">Call Advisor</a>
              </div>
            </div>
          </div>

          <div class="detail-grid">
            <div>
              <!-- Gallery -->
              <div class="gallery-main">
                <img id="detailMainImg" src="${esc(prop.images[0])}" alt="${esc(prop.title)}" onerror="this.src='${FALLBACK_IMG}'" />
              </div>
              <div class="gallery-thumbs">
                ${prop.images
                  .map(
                    (img, i) => `
                  <button type="button" class="gallery-thumb ${i === 0 ? "active" : ""}" data-thumb-src="${esc(img)}" aria-label="View photo ${i + 1}">
                    <img src="${esc(img)}" alt="Thumbnail ${i + 1}" onerror="this.src='${FALLBACK_IMG}'" />
                  </button>
                `
                  )
                  .join("")}
              </div>

              <!-- Key Specs -->
              <div class="detail-card">
                <h3>Property Specifications</h3>
                <div class="specs-grid-6">
                  <div class="spec-box"><span>Configuration</span><strong>${prop.beds > 0 ? prop.beds + " BHK" : prop.category}</strong></div>
                  <div class="spec-box"><span>Super Built-up Area</span><strong>${prop.area} sq.ft.</strong></div>
                  <div class="spec-box"><span>Facing</span><strong>${esc(prop.facing)}</strong></div>
                  <div class="spec-box"><span>Floor / Structure</span><strong>${esc(prop.floor)}</strong></div>
                  <div class="spec-box"><span>Furnishing</span><strong>${esc(prop.furnishing)}</strong></div>
                  <div class="spec-box"><span>Parking</span><strong>${esc(prop.parking)}</strong></div>
                </div>
              </div>

              <!-- Overview & Nearby -->
              <div class="detail-card">
                <h3>Architectural Overview</h3>
                <p style="color:var(--ink-2); line-height:1.75; margin-bottom:20px;">${esc(prop.description)}</p>
                <h4 style="font-size:0.95rem; color:var(--navy); margin-bottom:10px;">Nearby Landmarks &amp; Connectivity</h4>
                <div class="amenities-grid">
                  ${prop.nearby
                    .map(
                      (place) => `
                    <div class="amenity-item">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                      <span>${esc(place)}</span>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </div>

              <!-- Amenities -->
              <div class="detail-card">
                <h3>Amenities &amp; Features</h3>
                <div class="amenities-grid">
                  ${prop.amenities
                    .map(
                      (am) => `
                    <div class="amenity-item">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6 9 17l-5-5"/></svg>
                      <span>${esc(am)}</span>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </div>

              <!-- Home Loan EMI Calculator -->
              <div class="detail-card">
                <h3>Home Loan EMI Estimator (SBI / HDFC / BoB / ICICI)</h3>
                <div class="emi-box">
                  <div>
                    <div class="field">
                      <label for="emiLoan">Loan Amount: <strong id="emiLoanVal">${formatINR(defaultLoan)}</strong></label>
                      <input id="emiLoan" type="range" class="range-slider" min="1000000" max="20000000" step="100000" value="${defaultLoan}" />
                    </div>
                    <div class="field">
                      <label for="emiRate">Interest Rate (% p.a.): <strong id="emiRateVal">8.5%</strong></label>
                      <input id="emiRate" type="range" class="range-slider" min="7.2" max="11.5" step="0.1" value="8.5" />
                    </div>
                    <div class="field" style="margin-bottom:0;">
                      <label for="emiYears">Tenure (Years): <strong id="emiYearsVal">20 Yrs</strong></label>
                      <input id="emiYears" type="range" class="range-slider" min="5" max="30" step="1" value="20" />
                    </div>
                  </div>
                  <div class="emi-result-panel">
                    <span style="font-size:0.82rem; opacity:0.85;">Estimated Monthly EMI</span>
                    <div class="emi-monthly" id="emiMonthlyOut">—</div>
                    <div class="emi-bar">
                      <div class="emi-bar-principal" id="emiBarP" style="width:55%"></div>
                      <div class="emi-bar-interest" id="emiBarI" style="width:45%"></div>
                    </div>
                    <div class="emi-split-meta">
                      <span>Principal: <strong id="emiTotalP">—</strong></span>
                      <span>Interest: <strong id="emiTotalI">—</strong></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Right Sticky Booking + Agent Sidebar -->
            <aside>
              <div class="detail-card" style="border-top: 4px solid var(--gold);">
                <h3>Schedule a Site Visit</h3>
                <form id="visitBookingForm" data-prop-id="${prop.id}" data-prop-title="${esc(prop.title)}">
                  <div class="field">
                    <label for="vbName">Your Name *</label>
                    <input id="vbName" type="text" required value="${state.user ? esc(state.user.name) : ""}" placeholder="Enter full name" />
                  </div>
                  <div class="field">
                    <label for="vbPhone">Phone Number *</label>
                    <input id="vbPhone" type="tel" required value="${state.user ? esc(state.user.phone || "") : ""}" placeholder="+91 98XXX XXXXX" />
                  </div>
                  <div class="form-row-2">
                    <div class="field">
                      <label for="vbDate">Preferred Date *</label>
                      <input id="vbDate" type="date" required value="2026-12-28" />
                    </div>
                    <div class="field">
                      <label for="vbSlot">Time Slot *</label>
                      <select id="vbSlot" required>
                        <option value="10:30 AM">10:30 AM</option>
                        <option value="12:00 PM">12:00 PM</option>
                        <option value="04:00 PM">04:00 PM</option>
                        <option value="06:00 PM">06:00 PM</option>
                      </select>
                    </div>
                  </div>
                  <button type="submit" class="btn btn-gold btn-block btn-lg">Confirm Site Visit</button>
                </form>
              </div>

              <div class="detail-card">
                <div style="display:flex; gap:14px; align-items:center; margin-bottom:14px;">
                  <img src="${esc(agent.photo)}" alt="${esc(agent.name)}" style="width:64px;height:64px;border-radius:50%;object-fit:cover;object-position:top;" />
                  <div>
                    <span class="agent-role">${esc(agent.rera)}</span>
                    <h4 style="font-family:var(--font-display);font-size:1.12rem;color:var(--navy);">${esc(agent.name)}</h4>
                    <span style="font-size:0.82rem;color:var(--muted);">${esc(agent.role)}</span>
                  </div>
                </div>
                <p style="font-size:0.88rem;color:var(--ink-2);margin-bottom:16px;">${esc(agent.bio)}</p>
                <div style="display:flex; gap:10px;">
                  <a href="tel:${esc(agent.phone.replace(/\s+/g, ""))}" class="btn btn-navy btn-sm" style="flex:1;">Call Agent</a>
                  <a href="#agents" class="btn btn-outline-navy btn-sm" style="flex:1;">Agent Profile</a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    `;

    updateEMICalculator();
  }

  function updateEMICalculator() {
    const loanEl = document.getElementById("emiLoan");
    const rateEl = document.getElementById("emiRate");
    const yearsEl = document.getElementById("emiYears");
    if (!loanEl || !rateEl || !yearsEl) return;

    const P = Number(loanEl.value);
    const annualR = Number(rateEl.value);
    const years = Number(yearsEl.value);
    const r = annualR / 12 / 100;
    const n = years * 12;

    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPay = emi * n;
    const totalInt = Math.max(0, totalPay - P);
    const pPct = Math.round((P / totalPay) * 100);

    document.getElementById("emiLoanVal").textContent = formatINR(P);
    document.getElementById("emiRateVal").textContent = annualR.toFixed(1) + "%";
    document.getElementById("emiYearsVal").textContent = years + " Yrs";
    document.getElementById("emiMonthlyOut").textContent = formatINR(emi) + "/mo";
    document.getElementById("emiTotalP").textContent = formatINR(P);
    document.getElementById("emiTotalI").textContent = formatINR(totalInt);
    document.getElementById("emiBarP").style.width = pPct + "%";
    document.getElementById("emiBarI").style.width = 100 - pPct + "%";
  }

  /* ------------------------------------------------------------------------
     PAGE 5: SELL PROPERTY PAGE
     ------------------------------------------------------------------------ */
  function renderSell() {
    appRoot.innerHTML = `
      <section class="page-hero-strip">
        <div class="container">
          <span class="pill-badge" style="margin-bottom:12px;">SELL WITH KAMAL CANADA PROPERTIES</span>
          <h1>Sell Your Property Faster &amp; at Peak Market Value</h1>
          <p>Reach 32,000+ social followers, 4,700+ YouTube subscribers, and active buyers across 99acres &amp; MagicBricks.</p>
        </div>
      </section>

      <section class="listings-shell">
        <div class="container two-col-section">
          <!-- Valuation Estimator -->
          <div class="detail-card" style="border-top: 4px solid var(--navy);">
            <h3>Instant Property Valuation Estimator</h3>
            <p style="font-size:0.9rem;color:var(--muted);margin-bottom:18px;">Get an instant market benchmark estimate for your Nagpur property based on recent 2026 transactions.</p>
            <div class="form-row-2">
              <div class="field">
                <label for="valLocality">Locality</label>
                <select id="valLocality">
                  <option value="5200">Trimurti Nagar</option>
                  <option value="4900">Besa / Beltaraodi</option>
                  <option value="5600">Wardha Road</option>
                  <option value="7400">Civil Lines</option>
                  <option value="6500">Dharampeth</option>
                  <option value="4500">Manish Nagar</option>
                  <option value="4200">Hingna</option>
                </select>
              </div>
              <div class="field">
                <label for="valType">Property Type</label>
                <select id="valType">
                  <option value="1">Apartment</option>
                  <option value="1.18">Independent Villa</option>
                  <option value="0.72">NA Residential Plot</option>
                  <option value="1.28">Commercial Office / Shop</option>
                </select>
              </div>
            </div>
            <div class="form-row-2">
              <div class="field">
                <label for="valArea">Carpet / Plot Area (sq.ft.)</label>
                <input id="valArea" type="number" min="400" max="15000" value="1450" />
              </div>
              <div class="field">
                <label for="valCondition">Condition</label>
                <select id="valCondition">
                  <option value="1.05">New / Renovated</option>
                  <option value="1">Well Maintained (3–8 yrs)</option>
                  <option value="0.9">Needs Refurbishment</option>
                </select>
              </div>
            </div>
            <div class="emi-result-panel" style="margin-top:8px;">
              <span style="font-size:0.84rem;opacity:0.85;">Estimated Market Value Range</span>
              <div class="emi-monthly" id="valEstimateOut">₹75.4L – ₹81.2L</div>
              <span style="font-size:0.8rem;opacity:0.8;">Includes free on-site inspection by Kamal Canada Properties valuation desk.</span>
            </div>
          </div>

          <!-- List Property Form -->
          <div class="detail-card" style="border-top: 4px solid var(--gold);">
            <h3>List Your Property for Sale / Rent</h3>
            <p style="font-size:0.9rem;color:var(--muted);margin-bottom:18px;">Submit your property below — it publishes directly to our preview catalog and your Dashboard.</p>
            <form id="sellPropertyForm">
              <div class="field">
                <label for="spTitle">Property Headline *</label>
                <input id="spTitle" type="text" required placeholder="e.g. Spacious 3 BHK Near Metro Station" />
              </div>
              <div class="form-row-2">
                <div class="field">
                  <label for="spPurpose">Listing For *</label>
                  <select id="spPurpose" required>
                    <option value="buy">For Sale</option>
                    <option value="rent">For Rent</option>
                  </select>
                </div>
                <div class="field">
                  <label for="spCategory">Category *</label>
                  <select id="spCategory" required>
                    <option value="Apartment">Apartment</option>
                    <option value="Villa">Villa</option>
                    <option value="Plot">Plot</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>
              </div>
              <div class="form-row-2">
                <div class="field">
                  <label for="spLocality">Locality *</label>
                  <select id="spLocality" required>
                    <option value="Trimurti Nagar">Trimurti Nagar</option>
                    <option value="Besa">Besa</option>
                    <option value="Wardha Road">Wardha Road</option>
                    <option value="Civil Lines">Civil Lines</option>
                    <option value="Dharampeth">Dharampeth</option>
                    <option value="Manish Nagar">Manish Nagar</option>
                  </select>
                </div>
                <div class="field">
                  <label for="spPrice">Expected Price (INR) *</label>
                  <input id="spPrice" type="number" required min="10000" value="6500000" />
                </div>
              </div>
              <div class="form-row-2">
                <div class="field">
                  <label for="spBeds">Bedrooms (BHK)</label>
                  <input id="spBeds" type="number" min="0" max="8" value="3" />
                </div>
                <div class="field">
                  <label for="spArea">Area (sq.ft.) *</label>
                  <input id="spArea" type="number" required min="300" value="1350" />
                </div>
              </div>
              <div class="field">
                <label for="spOwnerPhone">Owner Contact Phone *</label>
                <input id="spOwnerPhone" type="tel" required placeholder="+91 98XXX XXXXX" />
              </div>
              <button type="submit" class="btn btn-gold btn-block btn-lg">Publish &amp; Request Buyer Match</button>
            </form>
          </div>
        </div>
      </section>
    `;

    updateValuation();
  }

  function updateValuation() {
    const loc = document.getElementById("valLocality");
    const type = document.getElementById("valType");
    const area = document.getElementById("valArea");
    const cond = document.getElementById("valCondition");
    const out = document.getElementById("valEstimateOut");
    if (!loc || !type || !area || !cond || !out) return;

    const base = Number(loc.value) * Number(type.value) * Number(area.value || 1000) * Number(cond.value);
    const lowL = (base * 0.95) / 100000;
    const highL = (base * 1.05) / 100000;
    const fmt = (l) => (l >= 100 ? `₹${(l / 100).toFixed(2)} Cr` : `₹${l.toFixed(1)} L`);
    out.textContent = `${fmt(lowL)} – ${fmt(highL)}`;
  }

  /* ------------------------------------------------------------------------
     PAGE 6: CONTACT PAGE
     ------------------------------------------------------------------------ */
  function renderContact() {
    appRoot.innerHTML = `
      <section class="page-hero-strip">
        <div class="container">
          <span class="pill-badge" style="margin-bottom:12px;">GET IN TOUCH</span>
          <h1>Contact Kamal Canada Properties</h1>
          <p>Visit our advisory offices or schedule a phone/video property consultation any day of the week.</p>
        </div>
      </section>

      <section class="listings-shell">
        <div class="container two-col-section">
          <div>
            <div class="detail-card">
              <h3>Nagpur Advisory Offices</h3>
              <div style="display:flex; flex-direction:column; gap:18px;">
                <div class="spec-box">
                  <span>HEAD OFFICE • BUILT BY KAMAL</span>
                  <strong>Kamal Canada Properties Advisory</strong>
                  <p style="font-size:0.88rem;color:var(--muted);margin-top:6px;">Trimurti Nagar &amp; Regional Desk • Kamal Canada Properties</p>
                </div>
                <div class="spec-box">
                  <span>DIRECT PHONE LINES</span>
                  <strong><a href="tel:+919146677297">+91 914 667 7297</a> &nbsp;|&nbsp; <a href="tel:+919579259699">+91 957 925 9699</a></strong>
                  <p style="font-size:0.88rem;color:var(--muted);margin-top:6px;">Mon – Sun: 9:30 AM – 8:00 PM</p>
                </div>
                <div class="spec-box">
                  <span>EMAIL &amp; WHATSAPP DESK</span>
                  <strong>advisory@kamalcanadaproperties.ca</strong>
                  <p style="font-size:0.88rem;color:var(--muted);margin-top:6px;">Average response time: Under 15 minutes during business hours.</p>
                </div>
              </div>
              <div style="display:flex; gap:12px; margin-top:20px; flex-wrap:wrap;">
                <a href="tel:+919146677297" class="btn btn-navy">Call Now</a>
                <a href="https://wa.me/919146677297" target="_blank" rel="noopener noreferrer" class="btn btn-gold">Chat on WhatsApp</a>
              </div>
            </div>
          </div>

          <div class="detail-card" style="border-top:4px solid var(--gold);">
            <h3>Send Us a Message</h3>
            <form id="contactPageForm">
              <div class="form-row-2">
                <div class="field">
                  <label for="cpName">Full Name *</label>
                  <input id="cpName" type="text" required placeholder="Your full name" />
                </div>
                <div class="field">
                  <label for="cpPhone">Phone Number *</label>
                  <input id="cpPhone" type="tel" required placeholder="+91 98XXX XXXXX" />
                </div>
              </div>
              <div class="form-row-2">
                <div class="field">
                  <label for="cpEmail">Email Address</label>
                  <input id="cpEmail" type="email" placeholder="you@example.com" />
                </div>
                <div class="field">
                  <label for="cpTopic">Inquiry Type *</label>
                  <select id="cpTopic" required>
                    <option value="Buy Home">Buying a Home / Plot</option>
                    <option value="Sell Property">Selling a Property</option>
                    <option value="Rent Home">Renting / Leasing</option>
                    <option value="Home Loan">SBI / HDFC Home Loan Help</option>
                  </select>
                </div>
              </div>
              <div class="field">
                <label for="cpMessage">Message *</label>
                <textarea id="cpMessage" rows="4" required placeholder="Tell us your preferred location, budget, or property details..."></textarea>
              </div>
              <button type="submit" class="btn btn-gold btn-block btn-lg">Send Consultation Request</button>
            </form>
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     PAGE 7: AGENT PROFILE PAGE
     ------------------------------------------------------------------------ */
  function renderAgents() {
    const activeProps =
      selectedAgentFilter === "all"
        ? state.properties.slice(0, 6)
        : state.properties.filter((p) => p.agentId === selectedAgentFilter);

    appRoot.innerHTML = `
      <section class="page-hero-strip">
        <div class="container">
          <span class="pill-badge" style="margin-bottom:12px;">LICENSED ADVISORY TEAM</span>
          <h1>Meet Our Kamal Canada Properties Consultants</h1>
          <p>Led by Founder Kamal — trusted by 6,400+ customers. Built by Kamal.</p>
        </div>
      </section>

      <section class="listings-shell">
        <div class="container">
          <!-- Featured Lead Agent Card -->
          <div class="detail-card" style="display:grid; grid-template-columns: 300px 1fr; gap:28px; align-items:center; margin-bottom:34px;">
            <div style="border-radius:12px; overflow:hidden; height:320px;">
              <img src="${esc(AGENTS[0].photo)}" alt="${esc(AGENTS[0].name)}" style="width:100%;height:100%;object-fit:cover;object-position:top;" />
            </div>
            <div>
              <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
                <span class="pill-badge">${esc(AGENTS[0].rera)}</span>
                <span class="pill-badge" style="background:var(--gold);color:var(--navy-dark);">${esc(AGENTS[0].rating)}</span>
              </div>
              <h2 class="section-heading-display">${esc(AGENTS[0].name)}</h2>
              <p style="color:var(--cyan);font-weight:700;margin-bottom:12px;">${esc(AGENTS[0].role)}</p>
              <p style="color:var(--ink-2);line-height:1.7;margin-bottom:18px;">${esc(AGENTS[0].bio)}</p>
              <div class="specs-grid-6" style="margin-bottom:20px;">
                <div class="spec-box"><span>Experience</span><strong>${esc(AGENTS[0].experience)}</strong></div>
                <div class="spec-box"><span>Track Record</span><strong>${esc(AGENTS[0].deals)}</strong></div>
                <div class="spec-box"><span>Direct Line</span><strong>${esc(AGENTS[0].phone)}</strong></div>
              </div>
              <div style="display:flex; gap:12px; flex-wrap:wrap;">
                <button type="button" class="btn btn-gold" data-open-callback>Book 1-on-1 Consultation</button>
                <a href="tel:+919146677297" class="btn btn-navy">Call Kamal</a>
              </div>
            </div>
          </div>

          <!-- Team Grid -->
          <h2 class="section-heading-display" style="margin-bottom:20px;">Specialist Advisors</h2>
          <div class="info-cards-3" style="margin-bottom:44px;">
            ${AGENTS.slice(1)
              .map(
                (ag) => `
              <article class="agent-card">
                <div class="agent-photo">
                  <img src="${esc(ag.photo)}" alt="${esc(ag.name)}" loading="lazy" />
                </div>
                <div class="agent-body">
                  <span class="agent-role">${esc(ag.rera)}</span>
                  <h3 style="font-family:var(--font-display);font-size:1.2rem;color:var(--navy);">${esc(ag.name)}</h3>
                  <p style="font-size:0.86rem;color:var(--muted);">${esc(ag.role)}</p>
                  <p style="font-size:0.88rem;color:var(--ink-2);">${esc(ag.bio)}</p>
                  <div class="agent-stats-row">
                    <span><strong>${esc(ag.experience)}</strong> Exp.</span>
                    <span><strong>${esc(ag.deals)}</strong></span>
                    <span>${esc(ag.rating)}</span>
                  </div>
                  <div style="display:flex; gap:8px; margin-top:auto;">
                    <button type="button" class="btn btn-outline-navy btn-sm" style="flex:1;" data-agent-filter="${ag.id}">View Portfolio</button>
                    <button type="button" class="btn btn-gold btn-sm" style="flex:1;" data-open-callback>Consult</button>
                  </div>
                </div>
              </article>
            `
              )
              .join("")}
          </div>

          <!-- Agent Portfolio Filter -->
          <div class="featured-top">
            <h2 class="section-heading-display">Active Agent Portfolio</h2>
            <div class="featured-filter-pills">
              <button type="button" class="filter-pill-btn ${selectedAgentFilter === "all" ? "active" : ""}" data-agent-filter="all">All Advisors</button>
              ${AGENTS.map(
                (a) =>
                  `<button type="button" class="filter-pill-btn ${selectedAgentFilter === a.id ? "active" : ""}" data-agent-filter="${a.id}">${esc(a.name.split(" ")[0])}</button>`
              ).join("")}
            </div>
          </div>
          <div class="properties-grid">
            ${activeProps.map(renderPropertyCard).join("")}
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     PAGE 8: LOGIN / REGISTER PAGE
     ------------------------------------------------------------------------ */
  function renderAuth() {
    appRoot.innerHTML = `
      <section class="auth-shell">
        <div class="auth-card">
          <div class="auth-brand-side">
            <div>
              <span class="pill-badge" style="margin-bottom:16px;">KAMAL CANADA PROPERTIES PORTAL</span>
              <h2>Your Complete Home &amp; Investment Workspace</h2>
              <p style="color:rgba(255,255,255,0.82);line-height:1.7;">Track saved Kamal Canada Properties listings, manage scheduled site visits, request instant valuations, or publish properties directly from your Dashboard. Built by Kamal.</p>
            </div>
            <div style="background:rgba(255,255,255,0.1);padding:18px;border-radius:12px;border:1px solid rgba(255,255,255,0.18);">
              <strong style="display:block;color:var(--gold);margin-bottom:8px;">Instant Demo Access</strong>
              <p style="font-size:0.84rem;color:rgba(255,255,255,0.85);margin-bottom:12px;">Explore the full interactive Dashboard in one click:</p>
              <div style="display:flex;gap:8px;flex-wrap:wrap;">
                <button type="button" class="btn btn-gold btn-sm" id="demoBuyerBtn">Demo Home Buyer</button>
                <button type="button" class="btn btn-outline-white btn-sm" id="demoAgentBtn">Demo Agent</button>
              </div>
            </div>
          </div>

          <div class="auth-form-side">
            <div class="auth-tabs" role="tablist">
              <button type="button" class="auth-tab-btn ${authMode === "login" ? "active" : ""}" data-auth-mode="login">Sign In</button>
              <button type="button" class="auth-tab-btn ${authMode === "register" ? "active" : ""}" data-auth-mode="register">Create Account</button>
            </div>

            ${
              authMode === "login"
                ? `
              <form id="loginForm">
                <div class="field">
                  <label for="liEmail">Email Address *</label>
                  <input id="liEmail" type="email" required value="client@kamalcanadaproperties.ca" placeholder="you@example.com" />
                </div>
                <div class="field">
                  <label for="liPass">Password *</label>
                  <input id="liPass" type="password" required value="kamalrealty2026" placeholder="Enter password" />
                </div>
                <div class="field">
                  <label for="liRole">Portal Role</label>
                  <select id="liRole">
                    <option value="Buyer / Renter">Home Buyer / Renter</option>
                    <option value="Property Seller">Property Seller</option>
                    <option value="Partner Agent">Partner Agent</option>
                  </select>
                </div>
                <button type="submit" class="btn btn-navy btn-block btn-lg">Sign In to Dashboard</button>
              </form>
            `
                : `
              <form id="registerForm">
                <div class="form-row-2">
                  <div class="field">
                    <label for="rgName">Full Name *</label>
                    <input id="rgName" type="text" required placeholder="e.g. Sneha Kulkarni" />
                  </div>
                  <div class="field">
                    <label for="rgPhone">Phone *</label>
                    <input id="rgPhone" type="tel" required placeholder="+91 98XXX XXXXX" />
                  </div>
                </div>
                <div class="field">
                  <label for="rgEmail">Email Address *</label>
                  <input id="rgEmail" type="email" required placeholder="you@example.com" />
                </div>
                <div class="form-row-2">
                  <div class="field">
                    <label for="rgRole">Account Type</label>
                    <select id="rgRole">
                      <option value="Buyer / Renter">Home Buyer / Renter</option>
                      <option value="Property Seller">Property Seller</option>
                      <option value="Partner Agent">Partner Agent</option>
                    </select>
                  </div>
                  <div class="field">
                    <label for="rgPass">Create Password *</label>
                    <input id="rgPass" type="password" required minlength="6" placeholder="Min 6 characters" />
                  </div>
                </div>
                <button type="submit" class="btn btn-gold btn-block btn-lg">Register &amp; Open Dashboard</button>
              </form>
            `
            }
          </div>
        </div>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     PAGE 9: CLIENT & AGENT DASHBOARD PAGE
     ------------------------------------------------------------------------ */
  function renderDashboard() {
    const activeUser = state.user || {
      name: "Aarav Deshmukh",
      email: "client@kamalcanadaproperties.ca",
      phone: "+91 98230 11223",
      role: "Buyer / Renter (Guest Preview)"
    };
    const initials = activeUser.name
      .split(" ")
      .map((s) => s[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

    const savedProps = state.properties.filter((p) => state.savedIds.includes(p.id));

    let tabBody = "";
    if (dashboardTab === "overview") {
      tabBody = `
        <div class="dash-kpi-grid">
          <div class="dash-kpi-card"><span>Saved Properties</span><strong>${savedProps.length}</strong></div>
          <div class="dash-kpi-card"><span>Scheduled Visits</span><strong>${state.visits.length}</strong></div>
          <div class="dash-kpi-card"><span>Active Inquiries</span><strong>${state.inquiries.length}</strong></div>
          <div class="dash-kpi-card"><span>Live MLS Catalog</span><strong>${state.properties.length}</strong></div>
        </div>

        <div class="detail-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <h3 style="margin:0;">Upcoming Scheduled Site Visits</h3>
            <button type="button" class="btn btn-outline-navy btn-sm" data-dash-tab="visits">Manage All</button>
          </div>
          ${renderVisitsTable()}
        </div>

        <div class="detail-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <h3 style="margin:0;">Your Shortlisted Properties</h3>
            <a href="#listings" class="btn btn-gold btn-sm">Browse More</a>
          </div>
          <div class="properties-grid" style="grid-template-columns: repeat(2, 1fr);">
            ${savedProps.slice(0, 2).map(renderPropertyCard).join("") || `<p style="color:var(--muted);">No saved homes yet. Click the heart icon on any listing to shortlist it.</p>`}
          </div>
        </div>
      `;
    } else if (dashboardTab === "saved") {
      tabBody = `
        <div class="detail-card">
          <h3>Saved Properties (${savedProps.length})</h3>
          ${
            savedProps.length
              ? `<div class="properties-grid" style="grid-template-columns: repeat(2, 1fr);">${savedProps.map(renderPropertyCard).join("")}</div>`
              : `<div class="empty-state-box"><h3>No saved properties yet</h3><p>Explore Nagpur listings and click the heart icon to compare your favorites here.</p><a href="#listings" class="btn btn-navy">Explore Listings</a></div>`
          }
        </div>
      `;
    } else if (dashboardTab === "visits") {
      tabBody = `
        <div class="detail-card">
          <h3>Scheduled Site Visits (${state.visits.length})</h3>
          ${renderVisitsTable()}
        </div>
      `;
    } else if (dashboardTab === "inquiries") {
      tabBody = `
        <div class="detail-card">
          <h3>Inquiries &amp; Valuation Requests (${state.inquiries.length})</h3>
          <div class="dash-table-wrap">
            <table class="dash-table">
              <thead>
                <tr><th>ID</th><th>Type</th><th>Location</th><th>Details</th><th>Date</th><th>Status</th></tr>
              </thead>
              <tbody>
                ${state.inquiries
                  .map(
                    (inq) => `
                  <tr>
                    <td><strong>${esc(inq.id)}</strong></td>
                    <td>${esc(inq.type)}</td>
                    <td>${esc(inq.location || "Nagpur")}</td>
                    <td>${esc(inq.notes || inq.name)}</td>
                    <td>${esc(inq.createdAt)}</td>
                    <td><span class="status-pill confirmed">${esc(inq.status)}</span></td>
                  </tr>
                `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (dashboardTab === "post") {
      tabBody = `
        <div class="detail-card">
          <h3>Post a New Property to Live Inventory</h3>
          <p style="color:var(--muted);margin-bottom:18px;">Add a listing directly from your dashboard. It appears immediately in Listings, Buy, or Rent.</p>
          <form id="dashPostForm">
            <div class="field">
              <label for="dpTitle">Property Title *</label>
              <input id="dpTitle" type="text" required placeholder="e.g. Suncrest 3 BHK Garden Flat" />
            </div>
            <div class="form-row-2">
              <div class="field">
                <label for="dpPurpose">Purpose</label>
                <select id="dpPurpose">
                  <option value="buy">For Sale</option>
                  <option value="rent">For Rent</option>
                </select>
              </div>
              <div class="field">
                <label for="dpCategory">Category</label>
                <select id="dpCategory">
                  <option value="Apartment">Apartment</option>
                  <option value="Villa">Villa</option>
                  <option value="Plot">Plot</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </div>
            </div>
            <div class="form-row-2">
              <div class="field">
                <label for="dpLocality">Locality</label>
                <select id="dpLocality">
                  <option value="Trimurti Nagar">Trimurti Nagar</option>
                  <option value="Besa">Besa</option>
                  <option value="Wardha Road">Wardha Road</option>
                  <option value="Civil Lines">Civil Lines</option>
                  <option value="Dharampeth">Dharampeth</option>
                </select>
              </div>
              <div class="field">
                <label for="dpPrice">Price (INR) *</label>
                <input id="dpPrice" type="number" required value="6800000" />
              </div>
            </div>
            <div class="form-row-2">
              <div class="field">
                <label for="dpBeds">BHK</label>
                <input id="dpBeds" type="number" min="0" max="8" value="3" />
              </div>
              <div class="field">
                <label for="dpArea">Area (sq.ft.)</label>
                <input id="dpArea" type="number" min="300" value="1420" />
              </div>
            </div>
            <button type="submit" class="btn btn-gold btn-lg">Publish Listing Now</button>
          </form>
        </div>
      `;
    } else if (dashboardTab === "profile") {
      tabBody = `
        <div class="detail-card">
          <h3>Account Profile &amp; Preferences</h3>
          <form id="dashProfileForm">
            <div class="form-row-2">
              <div class="field">
                <label for="pfName">Full Name</label>
                <input id="pfName" type="text" required value="${esc(activeUser.name)}" />
              </div>
              <div class="field">
                <label for="pfPhone">Phone Number</label>
                <input id="pfPhone" type="tel" required value="${esc(activeUser.phone || "+91 98230 11223")}" />
              </div>
            </div>
            <div class="form-row-2">
              <div class="field">
                <label for="pfEmail">Email</label>
                <input id="pfEmail" type="email" required value="${esc(activeUser.email)}" />
              </div>
              <div class="field">
                <label for="pfRole">Role</label>
                <input id="pfRole" type="text" readonly value="${esc(activeUser.role)}" style="background:var(--surface-soft);" />
              </div>
            </div>
            <div style="display:flex; gap:12px; flex-wrap:wrap;">
              <button type="submit" class="btn btn-navy">Save Profile Changes</button>
              <button type="button" class="btn btn-outline-navy" id="signOutBtn">Sign Out</button>
            </div>
          </form>
        </div>
      `;
    }

    appRoot.innerHTML = `
      <section class="page-hero-strip">
        <div class="container">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
            <div>
              <span class="pill-badge" style="margin-bottom:10px;">CLIENT &amp; AGENT WORKSPACE</span>
              <h1>Welcome, ${esc(activeUser.name)}</h1>
              <p>${esc(activeUser.role)} • Kamal Canada Properties Portal</p>
            </div>
            ${!state.user ? `<a href="#auth" class="btn btn-gold">Sign In / Switch Account</a>` : ""}
          </div>
        </div>
      </section>

      <section class="listings-shell">
        <div class="container dashboard-layout">
          <aside class="dash-sidebar">
            <div class="dash-user-head">
              <div class="dash-avatar-lg">${esc(initials)}</div>
              <div style="min-width:0;">
                <strong style="display:block;font-size:0.95rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(activeUser.name)}</strong>
                <span style="font-size:0.76rem;color:var(--gold);">${esc(activeUser.role)}</span>
              </div>
            </div>
            <nav class="dash-nav">
              <button type="button" class="dash-nav-btn ${dashboardTab === "overview" ? "active" : ""}" data-dash-tab="overview">Overview <span>→</span></button>
              <button type="button" class="dash-nav-btn ${dashboardTab === "saved" ? "active" : ""}" data-dash-tab="saved">Saved Properties <span>${savedProps.length}</span></button>
              <button type="button" class="dash-nav-btn ${dashboardTab === "visits" ? "active" : ""}" data-dash-tab="visits">Scheduled Visits <span>${state.visits.length}</span></button>
              <button type="button" class="dash-nav-btn ${dashboardTab === "inquiries" ? "active" : ""}" data-dash-tab="inquiries">My Inquiries <span>${state.inquiries.length}</span></button>
              <button type="button" class="dash-nav-btn ${dashboardTab === "post" ? "active" : ""}" data-dash-tab="post">Post a Listing <span>+</span></button>
              <button type="button" class="dash-nav-btn ${dashboardTab === "profile" ? "active" : ""}" data-dash-tab="profile">Account Settings <span>⚙</span></button>
            </nav>
          </aside>

          <div>${tabBody}</div>
        </div>
      </section>
    `;
  }

  function renderVisitsTable() {
    if (!state.visits.length) {
      return `<p style="color:var(--muted);">No site visits scheduled yet. Open any property details page to book a tour.</p>`;
    }
    return `
      <div class="dash-table-wrap">
        <table class="dash-table">
          <thead>
            <tr><th>Visit ID</th><th>Property</th><th>Date &amp; Slot</th><th>Status</th><th>Action</th></tr>
          </thead>
          <tbody>
            ${state.visits
              .map(
                (v) => `
              <tr>
                <td><strong>${esc(v.id)}</strong></td>
                <td><a href="#property/${v.propertyId}" style="color:var(--navy);font-weight:600;">${esc(v.propertyTitle)}</a></td>
                <td>${esc(v.date)} • ${esc(v.slot)}</td>
                <td><span class="status-pill confirmed">${esc(v.status)}</span></td>
                <td><button type="button" class="btn-reset-link" data-cancel-visit="${esc(v.id)}">Cancel</button></td>
              </tr>
            `
              )
              .join("")}
          </tbody>
        </table>
      </div>
    `;
  }

  /* ------------------------------------------------------------------------
     ROUTER & EVENT WIRING
     ------------------------------------------------------------------------ */
  function addNewPropertyFromForm({ title, purpose, category, locality, priceNum, beds, area }) {
    const newId = Math.max(...state.properties.map((p) => p.id)) + 1;
    const priceDisplay =
      purpose === "rent"
        ? `₹${Number(priceNum).toLocaleString("en-IN")} / mo`
        : priceNum >= 10000000
          ? `₹${(priceNum / 10000000).toFixed(2)} Cr`
          : `₹${(priceNum / 100000).toFixed(1)} Lakhs`;

    const newProp = {
      id: newId,
      title,
      purpose,
      category,
      location: `${locality}, Nagpur`,
      locality,
      priceNum: Number(priceNum),
      priceDisplay,
      pricePerSqft: purpose === "rent" ? "Verified Lease" : `₹${Math.round(priceNum / Math.max(1, area)).toLocaleString("en-IN")} / sq.ft.`,
      beds: Number(beds) || 0,
      baths: Math.max(1, Number(beds) || 2),
      area: Number(area) || 1200,
      parking: "1 Covered Parking",
      facing: "East Facing",
      floor: "Prime Floor",
      furnishing: "Semi-Furnished",
      possession: purpose === "rent" ? "Immediate" : "Ready to Move",
      rera: "P50500055901",
      featured: true,
      agentId: "kamal-founder",
      description: `Newly listed ${category.toLowerCase()} in ${locality} verified by Kamal Canada Properties advisory desk.`,
      amenities: ["24x7 Security", "Covered Parking", "Power Backup", "Water Supply", "Lift Access", "Clear Title"],
      nearby: [`${locality} Main Road — 300 m`, "Metro Station — 1.2 km", "Hospital — 1.5 km", "School — 800 m"],
      images: [
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=85"
      ]
    };
    state.properties.unshift(newProp);
    saveState(state);
    return newProp;
  }

  function renderCurrentRoute(preserveScroll = false) {
    const { page, param } = parseRoute();
    updateHeaderStyle(page);
    updateHeaderWidgets();

    if (page === "home") renderHome();
    else if (page === "about") renderAbout();
    else if (page === "listings") renderListingsView("listings");
    else if (page === "search") renderListingsView("search");
    else if (page === "buy") renderListingsView("buy");
    else if (page === "rent") renderListingsView("rent");
    else if (page === "property") renderPropertyDetails(param);
    else if (page === "sell") renderSell();
    else if (page === "contact") renderContact();
    else if (page === "agents") renderAgents();
    else if (page === "auth") renderAuth();
    else if (page === "dashboard") renderDashboard();
    else renderHome();

    if (!preserveScroll) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  /* Global Delegated Click Handling */
  document.addEventListener("click", (e) => {
    const openCb = e.target.closest("[data-open-callback]");
    if (openCb) {
      closeDrawer();
      openModal();
      return;
    }

    const saveBtn = e.target.closest("[data-save-prop]");
    if (saveBtn) {
      toggleSaveProperty(saveBtn.getAttribute("data-save-prop"));
      renderCurrentRoute(true);
      return;
    }

    const floatModeBtn = e.target.closest("[data-float-mode]");
    if (floatModeBtn) {
      homeFloatingMode = floatModeBtn.getAttribute("data-float-mode");
      renderHome();
      return;
    }

    const homeFilterBtn = e.target.closest("[data-home-filter]");
    if (homeFilterBtn) {
      homeFeaturedFilter = homeFilterBtn.getAttribute("data-home-filter");
      renderHome();
      return;
    }

    if (e.target.closest("#heroMotionBtn")) {
      heroMotionPaused = !heroMotionPaused;
      renderHome();
      return;
    }

    if (e.target.closest("#revPrevBtn")) {
      reviewOffset = (reviewOffset - 1 + TESTIMONIALS.length) % TESTIMONIALS.length;
      renderHome();
      return;
    }

    if (e.target.closest("#revNextBtn")) {
      reviewOffset = (reviewOffset + 1) % TESTIMONIALS.length;
      renderHome();
      return;
    }

    const revDot = e.target.closest("[data-rev-dot]");
    if (revDot) {
      reviewOffset = Number(revDot.getAttribute("data-rev-dot"));
      renderHome();
      return;
    }

    const pBtn = e.target.closest("[data-filter-purpose]");
    if (pBtn) {
      filters.purpose = pBtn.getAttribute("data-filter-purpose");
      renderCurrentRoute(true);
      return;
    }

    const cBtn = e.target.closest("[data-filter-cat]");
    if (cBtn) {
      filters.category = cBtn.getAttribute("data-filter-cat");
      renderCurrentRoute(true);
      return;
    }

    const bBtn = e.target.closest("[data-filter-beds]");
    if (bBtn) {
      filters.beds = bBtn.getAttribute("data-filter-beds");
      renderCurrentRoute(true);
      return;
    }

    const vBtn = e.target.closest("[data-view-mode]");
    if (vBtn) {
      listingViewMode = vBtn.getAttribute("data-view-mode");
      renderCurrentRoute(true);
      return;
    }

    if (e.target.closest("#resetFiltersBtn") || e.target.closest("#emptyResetBtn")) {
      filters = {
        keyword: "",
        purpose: "all",
        category: "all",
        locality: "all",
        beds: "all",
        possession: "all",
        maxPriceCr: 2.5,
        sort: "featured"
      };
      renderCurrentRoute(true);
      return;
    }

    const thumb = e.target.closest("[data-thumb-src]");
    if (thumb) {
      const mainImg = document.getElementById("detailMainImg");
      if (mainImg) mainImg.src = thumb.getAttribute("data-thumb-src");
      document.querySelectorAll(".gallery-thumb").forEach((t) => t.classList.remove("active"));
      thumb.classList.add("active");
      return;
    }

    const agBtn = e.target.closest("[data-agent-filter]");
    if (agBtn) {
      selectedAgentFilter = agBtn.getAttribute("data-agent-filter");
      renderAgents();
      return;
    }

    const authTab = e.target.closest("[data-auth-mode]");
    if (authTab) {
      authMode = authTab.getAttribute("data-auth-mode");
      renderAuth();
      return;
    }

    if (e.target.closest("#demoBuyerBtn")) {
      state.user = {
        name: "Aarav Deshmukh",
        email: "client@kamalcanadaproperties.ca",
        phone: "+91 98230 11223",
        role: "Buyer / Renter"
      };
      saveState(state);
      showToast("Signed in as Demo Home Buyer!");
      window.location.hash = "#dashboard";
      return;
    }

    if (e.target.closest("#demoAgentBtn")) {
      state.user = {
        name: "Kamal",
        email: "kamal@kamalcanadaproperties.ca",
        phone: "+91 914 667 7297",
        role: "Principal Agent • Kamal Canada Properties"
      };
      saveState(state);
      showToast("Signed in as Principal Agent!");
      window.location.hash = "#dashboard";
      return;
    }

    const dashBtn = e.target.closest("[data-dash-tab]");
    if (dashBtn) {
      dashboardTab = dashBtn.getAttribute("data-dash-tab");
      renderDashboard();
      return;
    }

    const cancelVisit = e.target.closest("[data-cancel-visit]");
    if (cancelVisit) {
      const vid = cancelVisit.getAttribute("data-cancel-visit");
      state.visits = state.visits.filter((v) => v.id !== vid);
      saveState(state);
      showToast(`Visit ${vid} cancelled.`);
      renderDashboard();
      return;
    }

    if (e.target.closest("#signOutBtn")) {
      state.user = null;
      saveState(state);
      showToast("Signed out of Kamal Canada Properties portal.");
      window.location.hash = "#home";
      return;
    }

    if (e.target.closest(".mobile-link")) {
      closeDrawer();
    }
  });

  /* Delegated Input / Change Events */
  document.addEventListener("input", (e) => {
    if (e.target.id === "fKeyword") {
      filters.keyword = e.target.value;
      renderCurrentRoute(true);
      const el = document.getElementById("fKeyword");
      if (el) {
        el.focus();
        el.setSelectionRange(el.value.length, el.value.length);
      }
    } else if (e.target.id === "fBudget") {
      filters.maxPriceCr = Number(e.target.value);
      const lbl = document.getElementById("fBudgetLabel");
      if (lbl) lbl.textContent = `Up to ₹${filters.maxPriceCr.toFixed(1)} Cr`;
    } else if (["emiLoan", "emiRate", "emiYears"].includes(e.target.id)) {
      updateEMICalculator();
    } else if (["valArea"].includes(e.target.id)) {
      updateValuation();
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target.id === "fLocality") {
      filters.locality = e.target.value;
      renderCurrentRoute(true);
    } else if (e.target.id === "fPossession") {
      filters.possession = e.target.value;
      renderCurrentRoute(true);
    } else if (e.target.id === "fSort") {
      filters.sort = e.target.value;
      renderCurrentRoute(true);
    } else if (e.target.id === "fBudget") {
      filters.maxPriceCr = Number(e.target.value);
      renderCurrentRoute(true);
    } else if (["valLocality", "valType", "valCondition"].includes(e.target.id)) {
      updateValuation();
    }
  });

  /* Delegated Form Submissions */
  document.addEventListener("submit", (e) => {
    e.preventDefault();

    if (e.target.id === "homeEnquiryForm") {
      const name = document.getElementById("heName").value.trim();
      const phone = document.getElementById("hePhone").value.trim();
      const looking = document.getElementById("heLooking").value;
      const loc = document.getElementById("heLocation").value || "Nagpur";
      state.inquiries.unshift({
        id: "INQ-" + Math.floor(400 + Math.random() * 599),
        type: looking,
        name,
        phone,
        location: loc,
        notes: `Quick callback requested for ${looking} in ${loc}.`,
        createdAt: "Today",
        status: "Callback Queued"
      });
      saveState(state);
      e.target.reset();
      showToast(`Thank you ${name}! Kamal's team will call ${phone} shortly.`);
      return;
    }

    if (e.target.id === "homeSearchForm") {
      filters.keyword = document.getElementById("hsKeyword").value.trim();
      filters.purpose = document.getElementById("hsPurpose").value;
      filters.category = document.getElementById("hsCategory").value;
      filters.locality = document.getElementById("hsLocality").value;
      window.location.hash = "#listings";
      return;
    }

    if (e.target.id === "modalCallbackForm") {
      const name = document.getElementById("mcName").value.trim();
      const phone = document.getElementById("mcPhone").value.trim();
      const intent = document.getElementById("mcIntent").value;
      const loc = document.getElementById("mcLocation").value;
      const notes = document.getElementById("mcNotes").value.trim();
      state.inquiries.unshift({
        id: "INQ-" + Math.floor(400 + Math.random() * 599),
        type: intent,
        name,
        phone,
        location: loc,
        notes: notes || `${intent} consultation in ${loc}`,
        createdAt: "Today",
        status: "Advisor Assigned"
      });
      saveState(state);
      e.target.reset();
      closeModal();
      showToast(`Request confirmed for ${name}! Track it anytime in your Dashboard.`);
      return;
    }

    if (e.target.id === "visitBookingForm") {
      const propId = Number(e.target.getAttribute("data-prop-id"));
      const propTitle = e.target.getAttribute("data-prop-title");
      const name = document.getElementById("vbName").value.trim();
      const phone = document.getElementById("vbPhone").value.trim();
      const date = document.getElementById("vbDate").value;
      const slot = document.getElementById("vbSlot").value;
      const visit = {
        id: "VIS-" + Math.floor(1100 + Math.random() * 8800),
        propertyId: propId,
        propertyTitle: propTitle,
        date,
        slot,
        name,
        phone,
        status: "Confirmed"
      };
      state.visits.unshift(visit);
      saveState(state);
      showToast(`Site visit ${visit.id} confirmed for ${date} at ${slot}!`);
      return;
    }

    if (e.target.id === "sellPropertyForm") {
      const created = addNewPropertyFromForm({
        title: document.getElementById("spTitle").value.trim(),
        purpose: document.getElementById("spPurpose").value,
        category: document.getElementById("spCategory").value,
        locality: document.getElementById("spLocality").value,
        priceNum: Number(document.getElementById("spPrice").value),
        beds: Number(document.getElementById("spBeds").value),
        area: Number(document.getElementById("spArea").value)
      });
      state.inquiries.unshift({
        id: "VAL-" + Math.floor(200 + Math.random() * 799),
        type: "Sell Listing",
        name: "Owner Submission",
        phone: document.getElementById("spOwnerPhone").value.trim(),
        location: created.locality,
        notes: `Published: ${created.title} (${created.priceDisplay})`,
        createdAt: "Today",
        status: "Live in Catalog"
      });
      saveState(state);
      e.target.reset();
      showToast(`"${created.title}" is now live in Listings!`);
      window.location.hash = `#property/${created.id}`;
      return;
    }

    if (e.target.id === "dashPostForm") {
      const created = addNewPropertyFromForm({
        title: document.getElementById("dpTitle").value.trim(),
        purpose: document.getElementById("dpPurpose").value,
        category: document.getElementById("dpCategory").value,
        locality: document.getElementById("dpLocality").value,
        priceNum: Number(document.getElementById("dpPrice").value),
        beds: Number(document.getElementById("dpBeds").value),
        area: Number(document.getElementById("dpArea").value)
      });
      showToast(`Published "${created.title}" to live inventory!`);
      window.location.hash = `#property/${created.id}`;
      return;
    }

    if (e.target.id === "contactPageForm") {
      const name = document.getElementById("cpName").value.trim();
      const phone = document.getElementById("cpPhone").value.trim();
      const topic = document.getElementById("cpTopic").value;
      const msg = document.getElementById("cpMessage").value.trim();
      state.inquiries.unshift({
        id: "INQ-" + Math.floor(400 + Math.random() * 599),
        type: topic,
        name,
        phone,
        location: "Nagpur",
        notes: msg,
        createdAt: "Today",
        status: "Received"
      });
      saveState(state);
      e.target.reset();
      showToast(`Message received, ${name}! Kamal Canada Properties desk will reach out shortly.`);
      return;
    }

    if (e.target.id === "loginForm") {
      const email = document.getElementById("liEmail").value.trim();
      const role = document.getElementById("liRole").value;
      const nameGuess = email.split("@")[0].replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      state.user = {
        name: nameGuess || "Valued Client",
        email,
        phone: "+91 98230 11223",
        role
      };
      saveState(state);
      showToast(`Welcome back, ${state.user.name}!`);
      window.location.hash = "#dashboard";
      return;
    }

    if (e.target.id === "registerForm") {
      const name = document.getElementById("rgName").value.trim();
      const phone = document.getElementById("rgPhone").value.trim();
      const email = document.getElementById("rgEmail").value.trim();
      const role = document.getElementById("rgRole").value;
      state.user = { name, phone, email, role };
      saveState(state);
      showToast(`Account created for ${name}!`);
      window.location.hash = "#dashboard";
      return;
    }

    if (e.target.id === "dashProfileForm") {
      state.user = {
        name: document.getElementById("pfName").value.trim(),
        phone: document.getElementById("pfPhone").value.trim(),
        email: document.getElementById("pfEmail").value.trim(),
        role: document.getElementById("pfRole").value
      };
      saveState(state);
      updateHeaderWidgets();
      showToast("Profile updated successfully.");
      renderDashboard();
    }
  });

  /* Shell Controls */
  mobileMenuBtn.addEventListener("click", openDrawer);
  drawerCloseBtn.addEventListener("click", closeDrawer);
  mobileBackdrop.addEventListener("click", closeDrawer);
  closeCallbackModal.addEventListener("click", closeModal);
  callbackModal.addEventListener("click", (e) => {
    if (e.target === callbackModal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeDrawer();
    }
  });

  window.addEventListener("hashchange", () => renderCurrentRoute(false));
  window.addEventListener("scroll", handleScroll, { passive: true });

  /* Boot */
  renderCurrentRoute(true);
})();
