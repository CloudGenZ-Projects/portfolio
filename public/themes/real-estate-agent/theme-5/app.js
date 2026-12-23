/* ==========================================================================
   LORIS MOREAU — PERSONAL REAL ESTATE ADVISOR
   Interactive Engine: Gallery Pagination, Search & Filters, Neighborhood Map,
   Property Details & Mortgage Estimator, Shortlist, Bookings & WhatsApp
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.LORIS_DATA;
  if (!DATA) return;

  const state = {
    galleryPage: 1,
    intent: 'all',
    keyword: '',
    type: 'all',
    area: 'all',
    minBeds: 0,
    maxBudget: 'all',
    sort: 'featured',
    activeZoneId: DATA.neighborhoods[0].id,
    savedIds: JSON.parse(localStorage.getItem('loris_saved_ids') || '[]')
  };

  /* -------------------- DOM References -------------------- */
  const scrollProgress = document.getElementById('scrollProgress');
  const siteHeader = document.getElementById('siteHeader');
  const backToTopBtn = document.getElementById('backToTopBtn');

  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const propertiesDropdown = document.getElementById('propertiesDropdown');
  const propertiesDropdownBtn = document.getElementById('propertiesDropdownBtn');

  const galleryGrid = document.getElementById('galleryGrid');
  const galleryPagination = document.getElementById('galleryPagination');
  const galleryActiveLabel = document.getElementById('galleryActiveLabel');
  const galleryPageSummary = document.getElementById('galleryPageSummary');

  const heroSearchForm = document.getElementById('heroSearchForm');
  const heroKeyword = document.getElementById('heroKeyword');
  const heroType = document.getElementById('heroType');
  const heroBeds = document.getElementById('heroBeds');
  const heroBudget = document.getElementById('heroBudget');

  const filterSearch = document.getElementById('filterSearch');
  const filterType = document.getElementById('filterType');
  const filterArea = document.getElementById('filterArea');
  const filterBeds = document.getElementById('filterBeds');
  const filterSort = document.getElementById('filterSort');
  const resetFiltersBtn = document.getElementById('resetFiltersBtn');
  const propertyGrid = document.getElementById('propertyGrid');
  const resultsCountText = document.getElementById('resultsCountText');
  const activeFilterNote = document.getElementById('activeFilterNote');

  const zoneLegendList = document.getElementById('zoneLegendList');
  const zoneHeadline = document.getElementById('zoneHeadline');
  const zoneDescription = document.getElementById('zoneDescription');
  const zoneTag = document.getElementById('zoneTag');
  const zoneMedian = document.getElementById('zoneMedian');
  const zoneRental = document.getElementById('zoneRental');
  const zoneHighlights = document.getElementById('zoneHighlights');
  const filterByZoneBtn = document.getElementById('filterByZoneBtn');

  const servicesGrid = document.getElementById('servicesGrid');
  const reviewsGrid = document.getElementById('reviewsGrid');

  const propertyModal = document.getElementById('propertyModal');
  const propertyModalTitle = document.getElementById('propertyModalTitle');
  const propertyModalBody = document.getElementById('propertyModalBody');
  const closePropertyModal = document.getElementById('closePropertyModal');

  const bookingModal = document.getElementById('bookingModal');
  const bookingModalTitle = document.getElementById('bookingModalTitle');
  const bookingModalSub = document.getElementById('bookingModalSub');
  const closeBookingModal = document.getElementById('closeBookingModal');
  const bookingModalForm = document.getElementById('bookingModalForm');
  const bookingFeedback = document.getElementById('bookingFeedback');

  const shortlistDrawer = document.getElementById('shortlistDrawer');
  const openShortlistBtn = document.getElementById('openShortlistBtn');
  const closeShortlistDrawer = document.getElementById('closeShortlistDrawer');
  const shortlistCount = document.getElementById('shortlistCount');
  const shortlistList = document.getElementById('shortlistList');

  const contactForm = document.getElementById('contactForm');
  const contactFeedback = document.getElementById('contactFeedback');

  /* -------------------- Helpers -------------------- */
  function buildWhatsAppUrl(text) {
    return `https://wa.me/${DATA.agent.whatsappNumber}?text=${encodeURIComponent(text)}`;
  }

  function formatMoney(amount) {
    return '$' + Math.round(amount).toLocaleString('en-US');
  }

  function persistSaved() {
    localStorage.setItem('loris_saved_ids', JSON.stringify(state.savedIds));
    shortlistCount.textContent = String(state.savedIds.length);
  }

  function toggleSave(propId) {
    const idx = state.savedIds.indexOf(propId);
    if (idx === -1) {
      state.savedIds.push(propId);
    } else {
      state.savedIds.splice(idx, 1);
    }
    persistSaved();
    renderProperties();
    renderShortlist();
  }

  function closeMobileDrawer() {
    mobileDrawer.classList.remove('open');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }

  function setActiveNav(navKey) {
    document.querySelectorAll('.nav-link[data-nav]').forEach((link) => {
      link.classList.toggle('active', link.dataset.nav === navKey);
    });
  }

  function updateScrollSpy() {
    const sections = ['home', 'about', 'properties', 'sell', 'services', 'testimonials', 'contact'];
    const offset = 120;
    let current = 'home';
    for (const id of sections) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= offset) {
        current = id;
      }
    }
    setActiveNav(current);
  }

  /* -------------------- 1. Scroll & Header Behavior -------------------- */
  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    scrollProgress.style.width = `${pct}%`;

    siteHeader.classList.toggle('is-scrolled', scrollTop > 16);
    backToTopBtn.classList.toggle('is-hidden', scrollTop < 320);
    updateScrollSpy();
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1200 && mobileDrawer.classList.contains('open')) {
      closeMobileDrawer();
    }
  });
  backToTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* Mobile Menu & Dropdown */
  mobileMenuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMobileDrawer);
  });

  propertiesDropdownBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = propertiesDropdown.classList.toggle('open');
    propertiesDropdownBtn.setAttribute('aria-expanded', String(open));
  });

  propertiesDropdown.querySelectorAll('.nav-dropdown-menu a').forEach((item) => {
    item.addEventListener('click', () => {
      propertiesDropdown.classList.remove('open');
      propertiesDropdownBtn.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (e) => {
    if (!propertiesDropdown.contains(e.target)) {
      propertiesDropdown.classList.remove('open');
      propertiesDropdownBtn.setAttribute('aria-expanded', 'false');
    }
    if (!siteHeader.contains(e.target) && mobileDrawer.classList.contains('open')) {
      closeMobileDrawer();
    }
  });

  /* -------------------- 2. 4-Column Paginated Gallery Strip -------------------- */
  function renderGallery() {
    const total = DATA.galleryPages.length;
    const current = DATA.galleryPages.find((p) => p.page === state.galleryPage) || DATA.galleryPages[0];

    galleryActiveLabel.textContent = current.label;
    galleryPageSummary.textContent = `Showing collection ${current.page} of ${total} — ${current.label}`;

    galleryGrid.innerHTML = current.items
      .map(
        (item) => `
        <button type="button" class="gallery-tile" data-open-prop="${item.propertyId}" aria-label="View details for ${item.caption}">
          <img src="${item.image}" alt="${item.caption}" loading="lazy" />
          <span class="gallery-tile-caption">${item.caption}</span>
        </button>
      `
      )
      .join('');

    const pagesHtml = DATA.galleryPages
      .map(
        (p) => `
        <button type="button" class="page-btn ${p.page === current.page ? 'active' : ''}" data-gallery-page="${p.page}" aria-label="Gallery page ${p.page}">
          ${p.page}
        </button>
      `
      )
      .join('');

    galleryPagination.innerHTML = `
      <button type="button" class="page-btn" data-gallery-prev="true" aria-label="Previous gallery page">Prev</button>
      ${pagesHtml}
      <button type="button" class="page-btn" data-gallery-next="true" aria-label="Next gallery page">Next</button>
    `;
  }

  galleryGrid.addEventListener('click', (e) => {
    const tile = e.target.closest('[data-open-prop]');
    if (tile) openPropertyModal(tile.dataset.openProp);
  });

  galleryPagination.addEventListener('click', (e) => {
    const pageBtn = e.target.closest('[data-gallery-page]');
    const prevBtn = e.target.closest('[data-gallery-prev]');
    const nextBtn = e.target.closest('[data-gallery-next]');
    if (pageBtn) {
      state.galleryPage = Number(pageBtn.dataset.galleryPage);
      renderGallery();
    } else if (prevBtn) {
      state.galleryPage = state.galleryPage <= 1 ? DATA.galleryPages.length : state.galleryPage - 1;
      renderGallery();
    } else if (nextBtn) {
      state.galleryPage = state.galleryPage >= DATA.galleryPages.length ? 1 : state.galleryPage + 1;
      renderGallery();
    }
  });

  /* -------------------- 3. Hero Search & Intent Jumpers -------------------- */
  function syncHeroBudgetOptions(intent) {
    const options = Array.from(heroBudget.options);
    options.forEach((opt) => {
      if (opt.value === 'all') {
        opt.hidden = false;
        opt.disabled = false;
        return;
      }
      const val = Number(opt.value);
      const isRentOpt = val <= 10000;
      const show = intent === 'all' || (intent === 'rent' && isRentOpt) || (intent === 'buy' && !isRentOpt);
      opt.hidden = !show;
      opt.disabled = !show;
    });
    const selectedOpt = heroBudget.options[heroBudget.selectedIndex];
    if (selectedOpt && selectedOpt.disabled) {
      heroBudget.value = 'all';
    }
  }

  document.querySelectorAll('[data-hero-intent]').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-hero-intent]').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      state.intent = tab.dataset.heroIntent;
      syncHeroBudgetOptions(state.intent);
      syncIntentPills();
    });
  });

  document.getElementById('heroSellJump').addEventListener('click', () => {
    document.getElementById('sell').scrollIntoView({ behavior: 'smooth' });
  });

  heroSearchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    state.keyword = heroKeyword.value.trim();
    state.type = heroType.value;
    state.area = 'all';
    state.minBeds = Number(heroBeds.value) || 0;
    state.maxBudget = heroBudget.value;

    filterSearch.value = state.keyword;
    filterType.value = state.type;
    filterArea.value = 'all';
    filterBeds.value = String(state.minBeds);

    renderProperties();
    document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
  });

  function syncIntentPills() {
    document.querySelectorAll('.intent-pill').forEach((pill) => {
      pill.classList.toggle('active', pill.dataset.intent === state.intent);
    });
  }

  document.querySelectorAll('[data-intent-jump]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      state.intent = link.dataset.intentJump;
      state.maxBudget = 'all';
      syncIntentPills();
      renderProperties();
      propertiesDropdown.classList.remove('open');
      document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
    });
  });

  /* -------------------- 4. Portfolio Search, Filters & Property Cards -------------------- */
  function getFilteredProperties() {
    const kw = state.keyword.toLowerCase();
    const list = DATA.properties.filter((p) => {
      if (state.intent !== 'all' && p.intent !== state.intent) return false;
      if (state.type !== 'all' && p.type !== state.type) return false;
      if (state.area !== 'all' && p.neighborhood !== state.area) return false;
      if (state.minBeds > 0 && p.beds < state.minBeds) return false;

      if (state.maxBudget !== 'all') {
        const cap = Number(state.maxBudget);
        // Handle monthly rental vs purchase price sensibly
        if (cap <= 10000 && p.intent !== 'rent') return false;
        if (cap > 10000 && p.intent === 'rent') return false;
        if (p.price > cap) return false;
      }

      if (kw) {
        const haystack = `${p.title} ${p.neighborhood} ${p.city} ${p.type} ${p.summary} ${p.highlights.join(' ')}`.toLowerCase();
        if (!haystack.includes(kw)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (state.sort === 'price-asc') return a.price - b.price;
      if (state.sort === 'price-desc') return b.price - a.price;
      if (state.sort === 'sqft-desc') return b.sqft - a.sqft;
      return Number(b.featured) - Number(a.featured);
    });

    return list;
  }

  function renderProperties() {
    const list = getFilteredProperties();
    resultsCountText.innerHTML = `Showing <strong>${list.length}</strong> ${list.length === 1 ? 'property' : 'properties'}`;

    const notes = [];
    if (state.intent !== 'all') notes.push(state.intent === 'buy' ? 'For Sale' : 'For Rent');
    if (state.area !== 'all') notes.push(state.area);
    if (state.type !== 'all') notes.push(state.type);
    if (state.minBeds > 0) notes.push(`${state.minBeds}+ Beds`);
    if (state.keyword) notes.push(`"${state.keyword}"`);
    if (state.maxBudget !== 'all') notes.push(`Up to ${formatMoney(Number(state.maxBudget))}`);
    if (notes.length) {
      activeFilterNote.innerHTML = `<span class="results-filter-wrap"><span>Filtered by: ${notes.join(' • ')}</span><button type="button" class="clear-filters-inline" id="inlineResetBtn">Clear all</button></span>`;
    } else {
      activeFilterNote.textContent = '';
    }

    if (!list.length) {
      propertyGrid.innerHTML = `
        <div class="empty-state">
          <h3 style="font-family: var(--font-serif); color: var(--teal); margin: 0 0 8px;">No matching homes in current filters</h3>
          <p style="margin: 0 0 18px; color: var(--ink-body);">Reset filters or message Loris directly on WhatsApp—some upcoming listings are shared privately before hitting public search.</p>
          <div style="display: flex; justify-content: center; gap: 12px; flex-wrap: wrap;">
            <button type="button" class="btn btn-primary" id="emptyResetBtn">Reset All Filters</button>
            <a href="${buildWhatsAppUrl('Hi Loris, I could not find a match in your online filters and want to share what I am looking for.')}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">Ask Loris on WhatsApp</a>
          </div>
        </div>
      `;
      return;
    }

    propertyGrid.innerHTML = list
      .map((p) => {
        const isSaved = state.savedIds.includes(p.id);
        const specs =
          p.type === 'Land / Lot'
            ? `<span>${p.lotSize}</span>`
            : `<span>${p.beds} Beds</span><span>${p.baths} Baths</span><span>${p.sqft.toLocaleString()} Sq.Ft</span>`;
        const waMsg = `Hi Loris, I'm interested in ${p.title} (${p.priceLabel}, MLS ${p.mls}). Could we arrange a viewing or discuss details?`;

        return `
          <article class="property-card">
            <div class="property-media" data-open-prop="${p.id}">
              <img src="${p.images[0]}" alt="${p.title} in ${p.city}" loading="lazy" />
              <div class="property-badges">
                <span class="prop-badge ${p.intent === 'rent' ? 'rent' : ''}">${p.intent === 'buy' ? 'For Sale' : 'For Rent'}</span>
                ${p.featured ? '<span class="prop-badge featured">Featured</span>' : ''}
              </div>
              <button type="button" class="save-heart-btn ${isSaved ? 'saved' : ''}" data-save-prop="${p.id}" aria-label="${isSaved ? 'Remove from saved' : 'Save property'}">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
              </button>
            </div>
            <div class="property-body">
              <div class="property-price-row">
                <span class="property-price">${p.priceLabel}</span>
                <span class="property-mls">${p.mls}</span>
              </div>
              <h3 class="property-title" data-open-prop="${p.id}">${p.title}</h3>
              <div class="property-loc">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
                <span>${p.neighborhood} • ${p.city}</span>
              </div>
              <p class="property-summary">${p.summary}</p>
              <div class="property-specs">${specs}</div>
              <div class="property-actions">
                <button type="button" class="btn btn-primary" data-open-prop="${p.id}">Property Details</button>
                <a href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp" aria-label="WhatsApp inquiry for ${p.title}">WhatsApp</a>
              </div>
            </div>
          </article>
        `;
      })
      .join('');
  }

  document.querySelectorAll('.intent-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.intent = pill.dataset.intent;
      state.maxBudget = 'all';
      syncIntentPills();
      renderProperties();
    });
  });

  [filterSearch, filterType, filterArea, filterBeds, filterSort].forEach((el) => {
    const eventName = el.tagName === 'INPUT' ? 'input' : 'change';
    el.addEventListener(eventName, () => {
      state.keyword = filterSearch.value.trim();
      state.type = filterType.value;
      state.area = filterArea.value;
      state.minBeds = Number(filterBeds.value) || 0;
      state.sort = filterSort.value;
      renderProperties();
    });
  });

  function resetAllFilters() {
    state.intent = 'all';
    state.keyword = '';
    state.type = 'all';
    state.area = 'all';
    state.minBeds = 0;
    state.maxBudget = 'all';
    state.sort = 'featured';

    filterSearch.value = '';
    filterType.value = 'all';
    filterArea.value = 'all';
    filterBeds.value = '0';
    filterSort.value = 'featured';
    heroKeyword.value = '';
    heroType.value = 'all';
    heroBeds.value = '0';
    heroBudget.value = 'all';

    syncIntentPills();
    renderProperties();
  }

  resetFiltersBtn.addEventListener('click', resetAllFilters);

  activeFilterNote.addEventListener('click', (e) => {
    if (e.target.closest('#inlineResetBtn')) {
      resetAllFilters();
    }
  });

  propertyGrid.addEventListener('click', (e) => {
    const saveBtn = e.target.closest('[data-save-prop]');
    if (saveBtn) {
      e.stopPropagation();
      toggleSave(saveBtn.dataset.saveProp);
      return;
    }
    const openTrigger = e.target.closest('[data-open-prop]');
    if (openTrigger) {
      openPropertyModal(openTrigger.dataset.openProp);
      return;
    }
    if (e.target.closest('#emptyResetBtn')) {
      resetAllFilters();
    }
  });

  /* -------------------- 5. Interactive Neighborhood Coverage Map -------------------- */
  function renderNeighborhoodZones() {
    zoneLegendList.innerHTML = DATA.neighborhoods
      .map(
        (z) => `
        <button type="button" class="zone-legend-btn ${z.id === state.activeZoneId ? 'active' : ''}" data-zone-btn="${z.id}" style="border-color: ${z.color}; color: ${z.id === state.activeZoneId ? '#ffffff' : '#1f2933'}; background: ${z.id === state.activeZoneId ? z.color : '#ffffff'};">
          ${z.name}
        </button>
      `
      )
      .join('');

    document.querySelectorAll('.zone-shape').forEach((shape) => {
      shape.classList.toggle('active', shape.dataset.zone === state.activeZoneId);
    });

    const active = DATA.neighborhoods.find((z) => z.id === state.activeZoneId) || DATA.neighborhoods[0];
    zoneHeadline.textContent = `${active.name}`;
    zoneDescription.textContent = active.vibe;
    zoneTag.textContent = active.tag;
    zoneMedian.textContent = active.medianPrice;
    zoneRental.textContent = active.rentalRange;
    zoneHighlights.innerHTML = active.highlights.map((h) => `<li>${h}</li>`).join('');
  }

  zoneLegendList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-zone-btn]');
    if (btn) {
      state.activeZoneId = btn.dataset.zoneBtn;
      renderNeighborhoodZones();
    }
  });

  document.querySelectorAll('.zone-shape').forEach((shape) => {
    shape.addEventListener('click', () => {
      state.activeZoneId = shape.dataset.zone;
      renderNeighborhoodZones();
    });
    shape.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        state.activeZoneId = shape.dataset.zone;
        renderNeighborhoodZones();
      }
    });
  });

  filterByZoneBtn.addEventListener('click', () => {
    const active = DATA.neighborhoods.find((z) => z.id === state.activeZoneId);
    if (!active) return;
    state.intent = 'all';
    state.keyword = '';
    state.type = 'all';
    state.minBeds = 0;
    state.area = active.name;
    state.maxBudget = 'all';
    filterSearch.value = '';
    filterType.value = 'all';
    filterBeds.value = '0';
    filterArea.value = active.name;
    syncIntentPills();
    renderProperties();
    document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
  });

  /* -------------------- 6. Services & Client Testimonials -------------------- */
  function renderServices() {
    servicesGrid.innerHTML = DATA.services
      .map(
        (s) => `
        <article class="service-card">
          <span class="service-eyebrow">${s.eyebrow}</span>
          <h3 class="service-title">${s.title}</h3>
          <p style="margin: 0 0 8px;">${s.desc}</p>
          <ul class="service-bullets">
            ${s.bullets.map((b) => `<li>${b}</li>`).join('')}
          </ul>
          <button type="button" class="btn btn-outline" data-service-action="${s.actionType}">${s.ctaText}</button>
        </article>
      `
      )
      .join('');
  }

  servicesGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-service-action]');
    if (!btn) return;
    const action = btn.dataset.serviceAction;
    if (action === 'filter-buy') {
      state.intent = 'buy';
      syncIntentPills();
      renderProperties();
      document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'filter-rent') {
      state.intent = 'rent';
      syncIntentPills();
      renderProperties();
      document.getElementById('properties').scrollIntoView({ behavior: 'smooth' });
    } else if (action === 'open-valuation') {
      openBookingModal('Request a Free Home Valuation', 'Share your property address and Loris will prepare an honest street-level price review.', 'Free Home Valuation Request');
    } else if (action === 'whatsapp-coastal') {
      window.open(buildWhatsAppUrl('Hi Loris, I have questions regarding a waterfront or coastal land purchase.'), '_blank', 'noopener');
    }
  });

  function renderReviews() {
    reviewsGrid.innerHTML = DATA.testimonials
      .map(
        (r) => `
        <article class="review-card">
          <div class="review-stars" aria-label="5 out of 5 stars">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <p class="review-quote">&ldquo;${r.quote}&rdquo;</p>
          <div class="review-author">
            <strong>${r.name}</strong>
            <span>${r.dealType} &bull; ${r.date}</span>
          </div>
        </article>
      `
      )
      .join('');
  }

  /* -------------------- 7. Property Details Modal + Mortgage Estimator -------------------- */
  function openPropertyModal(propId) {
    const p = DATA.properties.find((item) => item.id === propId);
    if (!p) return;

    propertyModalTitle.textContent = `${p.title} — ${p.priceLabel}`;
    const waMsg = `Hi Loris, I'm viewing ${p.title} (${p.priceLabel}, MLS ${p.mls}) on your website and would like to schedule a tour or ask a question.`;

    const isBuy = p.intent === 'buy';
    const isSaved = state.savedIds.includes(p.id);
    const defaultDown = 20;
    const defaultRate = 4.75;
    const defaultYears = 25;

    propertyModalBody.innerHTML = `
      <div>
        <img src="${p.images[0]}" alt="${p.title}" class="detail-gallery-main" id="modalMainImg" />
        <div class="detail-thumbs">
          ${p.images
            .map(
              (img, i) => `
              <button type="button" class="detail-thumb ${i === 0 ? 'active' : ''}" data-thumb-src="${img}">
                <img src="${img}" alt="${p.title} view ${i + 1}" />
              </button>
            `
            )
            .join('')}
        </div>
      </div>

      <div class="detail-grid">
        <div>
          <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap; margin-bottom: 10px;">
            <span class="prop-badge ${p.intent === 'rent' ? 'rent' : ''}">${isBuy ? 'For Sale' : 'For Rent'}</span>
            <span style="font-size: 13px; color: var(--ink-muted); font-weight: 600;">${p.neighborhood} &bull; ${p.city} &bull; ${p.mls}</span>
          </div>
          <h4 style="margin: 0 0 10px; font-family: var(--font-serif); font-size: 24px; color: var(--ink);">${p.title}</h4>
          <p style="margin: 0 0 16px; color: var(--ink-body); line-height: 1.7;">${p.description}</p>

          <div class="detail-facts">
            <div><small>Bedrooms / Baths</small><strong>${p.beds ? `${p.beds} Bed / ${p.baths} Bath` : 'Vacant Land'}</strong></div>
            <div><small>Interior / Lot</small><strong>${p.type === 'Land / Lot' ? p.lotSize : `${p.sqft.toLocaleString()} Sq.Ft`}</strong></div>
            <div><small>Lot / Exposure</small><strong>${p.lotSize}</strong></div>
            <div><small>Parking</small><strong>${p.parking}</strong></div>
            <div><small>Heating &amp; Systems</small><strong>${p.heating}</strong></div>
            <div><small>Taxes / Fees</small><strong>${p.taxes}</strong></div>
          </div>

          <h5 style="margin: 18px 0 8px; font-family: var(--font-serif); font-size: 18px; color: var(--teal);">Key Features &amp; Notes</h5>
          <ul class="service-bullets" style="margin-bottom: 16px;">
            ${p.highlights.map((h) => `<li>${h}</li>`).join('')}
          </ul>

          <h5 style="margin: 14px 0 6px; font-family: var(--font-serif); font-size: 18px; color: var(--teal);">Location Details</h5>
          <p style="margin: 0; font-size: 14.5px; color: var(--ink-body);">${p.locationDetails}</p>
        </div>

        <div>
          ${
            isBuy
              ? `
            <div class="calc-box">
              <h4>Monthly Payment Estimate</h4>
              <div class="form-row">
                <label for="calcDown">Down Payment (%)</label>
                <input type="number" id="calcDown" class="field-control" value="${defaultDown}" min="5" max="80" />
              </div>
              <div class="form-grid-2">
                <div class="form-row" style="margin-bottom: 0;">
                  <label for="calcRate">Interest (%)</label>
                  <input type="number" id="calcRate" class="field-control" value="${defaultRate}" step="0.05" min="1" max="12" />
                </div>
                <div class="form-row" style="margin-bottom: 0;">
                  <label for="calcYears">Years</label>
                  <select id="calcYears" class="field-control">
                    <option value="20">20 Years</option>
                    <option value="25" selected>25 Years</option>
                    <option value="30">30 Years</option>
                  </select>
                </div>
              </div>
              <div class="calc-result" id="calcResult"></div>
              <div style="font-size: 12px; color: var(--ink-muted); margin-top: 4px;">Estimated principal &amp; interest before property taxes.</div>
            </div>
          `
              : `
            <div class="calc-box">
              <h4>Direct Lease Summary</h4>
              <div class="calc-result">${p.priceLabel}</div>
              <p style="font-size: 13.5px; margin: 8px 0 0; color: var(--ink-body);">Includes ${p.taxes.toLowerCase()}. Video walk-throughs available for relocating tenants.</p>
            </div>
          `
          }

          <div style="display: grid; gap: 10px;">
            <button type="button" class="btn btn-primary" id="modalBookPropBtn">Book a Private Viewing</button>
            <button type="button" class="btn btn-outline" id="modalSavePropBtn">${isSaved ? 'Saved in Shortlist (Remove)' : 'Save to Shortlist'}</button>
            <a href="${buildWhatsAppUrl(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-whatsapp">Inquire on WhatsApp</a>
            <a href="${DATA.agent.phoneHref}" class="btn btn-outline">Call Loris (${DATA.agent.phoneDisplay})</a>
          </div>
        </div>
      </div>
    `;

    const updateMortgage = () => {
      const calcEl = document.getElementById('calcResult');
      if (!calcEl) return;
      const downPct = Math.min(80, Math.max(5, Number(document.getElementById('calcDown').value) || 20));
      const annualRate = Math.max(0.5, Number(document.getElementById('calcRate').value) || 4.75);
      const years = Number(document.getElementById('calcYears').value) || 25;

      const principal = p.price * (1 - downPct / 100);
      const r = annualRate / 100 / 12;
      const n = years * 12;
      const monthly = (principal * (r * Math.pow(1 + r, n))) / (Math.pow(1 + r, n) - 1);
      calcEl.textContent = `${formatMoney(monthly)} / mo`;
    };

    if (isBuy) {
      updateMortgage();
      ['calcDown', 'calcRate', 'calcYears'].forEach((id) => {
        document.getElementById(id).addEventListener('input', updateMortgage);
      });
    }

    propertyModalBody.querySelectorAll('.detail-thumb').forEach((thumb) => {
      thumb.addEventListener('click', () => {
        propertyModalBody.querySelectorAll('.detail-thumb').forEach((t) => t.classList.remove('active'));
        thumb.classList.add('active');
        document.getElementById('modalMainImg').src = thumb.dataset.thumbSrc;
      });
    });

    document.getElementById('modalBookPropBtn').addEventListener('click', () => {
      closeModal(propertyModal);
      openBookingModal(`Book a Viewing: ${p.title}`, `Request an in-person or video tour of ${p.title} (${p.priceLabel}) directly with Loris.`, `${p.title} (${p.mls})`);
    });

    const modalSaveBtn = document.getElementById('modalSavePropBtn');
    if (modalSaveBtn) {
      modalSaveBtn.addEventListener('click', () => {
        toggleSave(p.id);
        const nowSaved = state.savedIds.includes(p.id);
        modalSaveBtn.textContent = nowSaved ? 'Saved in Shortlist (Remove)' : 'Save to Shortlist';
      });
    }

    propertyModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(el) {
    el.classList.remove('open');
    document.body.style.overflow = '';
  }

  closePropertyModal.addEventListener('click', () => closeModal(propertyModal));
  propertyModal.addEventListener('click', (e) => {
    if (e.target === propertyModal) closeModal(propertyModal);
  });

  /* -------------------- 8. Booking & Valuation Modal -------------------- */
  function setFormFeedback(el, message, type) {
    el.textContent = message;
    el.classList.remove('error', 'success');
    el.classList.add('show', type);
  }

  function clearFormFeedback(el) {
    el.classList.remove('show', 'error', 'success');
    el.textContent = '';
  }

  function isValidPhone(val) {
    return val.replace(/\D/g, '').length >= 7;
  }

  function openBookingModal(title, subtitle, subjectValue = '') {
    bookingModalTitle.textContent = title;
    bookingModalSub.textContent = subtitle;
    document.getElementById('bookSubject').value = subjectValue;
    const bookDateInput = document.getElementById('bookDate');
    if (bookDateInput) {
      bookDateInput.min = new Date().toISOString().split('T')[0];
    }
    clearFormFeedback(bookingFeedback);
    bookingModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  document.getElementById('headerBookBtn').addEventListener('click', () => {
    openBookingModal('Book a Private Viewing', 'Schedule a private home tour or consultation directly with Loris.');
  });

  const mobileBookBtn = document.getElementById('mobileBookBtn');
  if (mobileBookBtn) {
    mobileBookBtn.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
      openBookingModal('Book a Private Viewing', 'Schedule a private home tour or consultation directly with Loris.');
    });
  }

  document.getElementById('aboutBookBtn').addEventListener('click', () => {
    openBookingModal('Book a Private Consultation', 'Speak 1-on-1 with Loris about buying, renting, or selling.');
  });

  document.getElementById('openValuationBtn').addEventListener('click', () => {
    openBookingModal('Request a Free Home Valuation', 'Enter your property address for a street-level market review from Loris.', 'Free Home Valuation');
  });

  closeBookingModal.addEventListener('click', () => closeModal(bookingModal));
  bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeModal(bookingModal);
  });

  bookingModalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bookName').value.trim();
    const phone = document.getElementById('bookPhone').value.trim();
    if (!name || !isValidPhone(phone)) {
      setFormFeedback(bookingFeedback, 'Please enter your name and a valid phone or WhatsApp number (at least 7 digits).', 'error');
      return;
    }
    setFormFeedback(bookingFeedback, `Thank you, ${name}. Loris has received your request and will reply directly at ${phone}.`, 'success');
    bookingModalForm.reset();
  });

  document.getElementById('bookModalWhatsApp').addEventListener('click', () => {
    const name = document.getElementById('bookName').value.trim() || 'Prospective Client';
    const subject = document.getElementById('bookSubject').value.trim() || 'Private Viewing';
    const date = document.getElementById('bookDate').value || 'Flexible';
    const notes = document.getElementById('bookNotes').value.trim();
    const msg = `Hi Loris, my name is ${name}. Request: ${subject}. Preferred day: ${date}. ${notes ? `Notes: ${notes}` : ''}`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener');
  });

  /* -------------------- 9. Shortlist Drawer -------------------- */
  function renderShortlist() {
    const savedProps = DATA.properties.filter((p) => state.savedIds.includes(p.id));
    if (!savedProps.length) {
      shortlistList.innerHTML = `
        <div style="text-align: center; padding: 36px 16px; color: var(--ink-muted);">
          <p style="margin: 0 0 8px; font-weight: 600; color: var(--ink);">No saved properties yet</p>
          <p style="margin: 0; font-size: 14px;">Click the heart icon on any listing to save homes here and send your shortlist to Loris.</p>
        </div>
      `;
      return;
    }

    shortlistList.innerHTML = savedProps
      .map(
        (p) => `
        <div class="drawer-item">
          <img src="${p.images[0]}" alt="${p.title}" data-open-saved="${p.id}" style="cursor: pointer;" />
          <div class="drawer-item-info" data-open-saved="${p.id}">
            <strong style="display: block; font-size: 14px; color: var(--ink);">${p.title}</strong>
            <span style="font-size: 13px; color: var(--teal); font-weight: 600;">${p.priceLabel}</span>
          </div>
          <button type="button" class="modal-close" data-remove-saved="${p.id}" aria-label="Remove ${p.title}">&times;</button>
        </div>
      `
      )
      .join('');
  }

  function closeShortlist() {
    shortlistDrawer.classList.remove('open');
    document.body.style.overflow = '';
  }

  openShortlistBtn.addEventListener('click', () => {
    renderShortlist();
    shortlistDrawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  });

  closeShortlistDrawer.addEventListener('click', closeShortlist);
  shortlistDrawer.addEventListener('click', (e) => {
    if (e.target === shortlistDrawer) closeShortlist();
  });

  shortlistList.addEventListener('click', (e) => {
    const rem = e.target.closest('[data-remove-saved]');
    if (rem) {
      toggleSave(rem.dataset.removeSaved);
      return;
    }
    const openSaved = e.target.closest('[data-open-saved]');
    if (openSaved) {
      closeShortlist();
      openPropertyModal(openSaved.dataset.openSaved);
    }
  });

  document.getElementById('shortlistTourBtn').addEventListener('click', () => {
    const savedNames = DATA.properties
      .filter((p) => state.savedIds.includes(p.id))
      .map((p) => p.title)
      .join(', ');
    closeShortlist();
    openBookingModal('Tour Your Saved Properties', 'Loris can coordinate back-to-back private viewings for your saved homes.', savedNames || 'Saved Property List');
  });

  document.getElementById('shortlistWhatsAppBtn').addEventListener('click', () => {
    const savedNames = DATA.properties
      .filter((p) => state.savedIds.includes(p.id))
      .map((p) => `${p.title} (${p.priceLabel})`)
      .join('; ');
    const msg = savedNames
      ? `Hi Loris, here is my saved property shortlist from your website: ${savedNames}. Could we discuss availability and viewings?`
      : 'Hi Loris, I am browsing your property portfolio and would like recommendations.';
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener');
  });

  /* -------------------- 10. Contact Form & Direct WhatsApp -------------------- */
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('inqName').value.trim();
    const phone = document.getElementById('inqPhone').value.trim();
    const email = document.getElementById('inqEmail').value.trim();
    const intent = document.getElementById('inqIntent').value;

    if (!name || !isValidPhone(phone)) {
      setFormFeedback(contactFeedback, 'Please provide your name and a valid phone or WhatsApp number (at least 7 digits) so Loris can reply.', 'error');
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormFeedback(contactFeedback, 'Please enter a valid email address or leave the email field blank.', 'error');
      return;
    }

    setFormFeedback(contactFeedback, `Thank you, ${name}. Your "${intent}" inquiry has been logged for Loris Moreau. Expect a direct reply at ${phone}.`, 'success');
    contactForm.reset();
  });

  document.getElementById('sendFormWhatsAppBtn').addEventListener('click', () => {
    const name = document.getElementById('inqName').value.trim() || 'Prospective Client';
    const intent = document.getElementById('inqIntent').value;
    const prop = document.getElementById('inqProperty').value.trim();
    const message = document.getElementById('inqMessage').value.trim();
    const msg = `Hi Loris, my name is ${name}. I'd like to ${intent}${prop ? ` regarding: ${prop}` : ''}.${message ? ` Details: ${message}` : ''}`;
    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener');
  });

  /* Escape key closes open modals/drawers */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(propertyModal);
      closeModal(bookingModal);
      closeShortlist();
      closeMobileDrawer();
      propertiesDropdown.classList.remove('open');
      propertiesDropdownBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* -------------------- Initialize -------------------- */
  persistSaved();
  renderGallery();
  renderProperties();
  renderNeighborhoodZones();
  renderServices();
  renderReviews();
  handleScroll();
})();
