/* ==========================================================================
   MORPHIS PHOTOGRAPHIC — CANADA & UK
   Interactive Engine: Hero Slider, Left Drawer, Testimonials, Category Filter,
   Mosaic Showcase, Lightbox, Cinema Vault Modal & Dual-Region Enquiries
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.MORPHIS_DATA;
  if (!DATA) return;

  const state = {
    heroIndex: 0,
    testiIndex: 0,
    activeFilter: 'all',
    activeRegion: null,
    lightboxList: DATA.projects,
    lightboxIndex: 0,
    activeReelId: DATA.reels[0].id
  };

  /* -------------------- DOM Elements -------------------- */
  const siteHeader = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const backTopBtn = document.getElementById('backTopBtn');

  const menuOpenBtn = document.getElementById('menuOpenBtn');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const navDrawer = document.getElementById('navDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  const heroSlides = document.getElementById('heroSlides');
  const heroDots = document.getElementById('heroDots');
  const heroLocationBadge = document.getElementById('heroLocationBadge');
  const heroTitle = document.getElementById('heroTitle');
  const heroSubtitle = document.getElementById('heroSubtitle');
  const heroPrevBtn = document.getElementById('heroPrevBtn');
  const heroNextBtn = document.getElementById('heroNextBtn');

  const testimonialStage = document.getElementById('testimonialStage');
  const testiDots = document.getElementById('testiDots');
  const testiPrevBtn = document.getElementById('testiPrevBtn');
  const testiNextBtn = document.getElementById('testiNextBtn');

  const projectsMosaic = document.getElementById('projectsMosaic');
  const projectCountBadge = document.getElementById('projectCountBadge');
  const mosaicPrevBtn = document.getElementById('mosaicPrevBtn');
  const mosaicNextBtn = document.getElementById('mosaicNextBtn');

  const lightboxModal = document.getElementById('lightboxModal');
  const closeLightboxBtn = document.getElementById('closeLightboxBtn');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCat = document.getElementById('lightboxCat');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxLoc = document.getElementById('lightboxLoc');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const lightboxSpecs = document.getElementById('lightboxSpecs');
  const lbPrevBtn = document.getElementById('lbPrevBtn');
  const lbNextBtn = document.getElementById('lbNextBtn');
  const lbEnquireBtn = document.getElementById('lbEnquireBtn');

  const videoModal = document.getElementById('videoModal');
  const openShowreelBtn = document.getElementById('openShowreelBtn');
  const closeVideoModalBtn = document.getElementById('closeVideoModalBtn');
  const videoPlayerStage = document.getElementById('videoPlayerStage');
  const videoReelTabs = document.getElementById('videoReelTabs');

  const storyModal = document.getElementById('storyModal');
  const readMoreBtn = document.getElementById('readMoreBtn');
  const closeStoryModalBtn = document.getElementById('closeStoryModalBtn');
  const storyToEnquireBtn = document.getElementById('storyToEnquireBtn');

  const enquireModal = document.getElementById('enquireModal');
  const closeEnquireModalBtn = document.getElementById('closeEnquireModalBtn');
  const modalEnquireForm = document.getElementById('modalEnquireForm');
  const modalEnquireStatus = document.getElementById('modalEnquireStatus');

  const inlineContactForm = document.getElementById('inlineContactForm');
  const inlineContactStatus = document.getElementById('inlineContactStatus');

  /* -------------------- Image Fallback Safety -------------------- */
  function attachImageFallbacks(root = document) {
    root.querySelectorAll('img').forEach((img) => {
      if (img.dataset.fallbackBound) return;
      img.dataset.fallbackBound = '1';
      img.addEventListener('error', () => {
        img.style.background = 'linear-gradient(135deg, #1b2230 0%, #2d3548 100%)';
        img.alt = img.alt || 'Morphis Photographic Showcase';
      });
    });
  }

  /* -------------------- 1. Scroll Progress & Header State -------------------- */
  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    scrollProgress.style.width = `${pct}%`;

    siteHeader.classList.toggle('is-scrolled', scrollTop > 40);
    backTopBtn.classList.toggle('is-hidden', scrollTop < 320);

    // Update active link inside drawer
    const sectionMap = ['home', 'about', 'photography', 'video-showcase', 'recent-projects', 'contact'];
    let activeId = 'home';
    for (const id of sectionMap) {
      const el = document.getElementById(id);
      if (el && el.getBoundingClientRect().top <= 140) {
        activeId = id;
      }
    }
    document.querySelectorAll('[data-drawer-link]').forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${activeId}`);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  backTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* -------------------- 2. Left Slide-Out Navigation Drawer -------------------- */
  function openDrawer() {
    navDrawer.classList.add('open');
    drawerBackdrop.classList.add('open');
    navDrawer.setAttribute('aria-hidden', 'false');
    menuOpenBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    navDrawer.classList.remove('open');
    drawerBackdrop.classList.remove('open');
    navDrawer.setAttribute('aria-hidden', 'true');
    menuOpenBtn.setAttribute('aria-expanded', 'false');
    if (!hasOpenModal()) {
      document.body.style.overflow = '';
    }
  }

  menuOpenBtn.addEventListener('click', openDrawer);
  drawerCloseBtn.addEventListener('click', closeDrawer);
  drawerBackdrop.addEventListener('click', closeDrawer);

  document.querySelectorAll('[data-drawer-link]').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });

  /* -------------------- 3. Full-Bleed Hero Slider -------------------- */
  let heroTimer = null;

  function buildUnsplashSrcset(url, widths) {
    if (!url || !url.includes('images.unsplash.com')) return '';
    return widths.map((w) => `${url.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`).join(', ');
  }

  function renderHero() {
    heroSlides.innerHTML = DATA.heroSlides
      .map((s, i) => {
        const srcset = buildUnsplashSrcset(s.image, [640, 1080, 1800]);
        return `
        <div class="hero-slide ${i === state.heroIndex ? 'active' : ''}">
          <img src="${s.image}" ${srcset ? `srcset="${srcset}" sizes="100vw"` : ''} alt="${s.title}" ${i > 0 ? 'loading="lazy"' : ''} decoding="async" />
        </div>
      `;
      })
      .join('');

    heroDots.innerHTML = DATA.heroSlides
      .map(
        (_, i) => `
        <button type="button" class="hero-dot ${i === state.heroIndex ? 'active' : ''}" data-hero-dot="${i}" aria-label="Slide ${i + 1}"></button>
      `
      )
      .join('');

    attachImageFallbacks(heroSlides);
    updateHeroText();
  }

  function updateHeroText() {
    const current = DATA.heroSlides[state.heroIndex];
    heroLocationBadge.textContent = current.badge;
    heroTitle.textContent = current.title;
    heroSubtitle.textContent = current.subtitle;

    heroSlides.querySelectorAll('.hero-slide').forEach((el, idx) => {
      el.classList.toggle('active', idx === state.heroIndex);
    });
    heroDots.querySelectorAll('.hero-dot').forEach((dot, idx) => {
      dot.classList.toggle('active', idx === state.heroIndex);
    });
  }

  function stepHero(delta) {
    state.heroIndex = (state.heroIndex + delta + DATA.heroSlides.length) % DATA.heroSlides.length;
    updateHeroText();
    restartHeroTimer();
  }

  function restartHeroTimer() {
    if (heroTimer) clearInterval(heroTimer);
    heroTimer = setInterval(() => {
      state.heroIndex = (state.heroIndex + 1) % DATA.heroSlides.length;
      updateHeroText();
    }, 6500);
  }

  heroPrevBtn.addEventListener('click', () => stepHero(-1));
  heroNextBtn.addEventListener('click', () => stepHero(1));
  heroDots.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-hero-dot]');
    if (!dot) return;
    state.heroIndex = Number(dot.dataset.heroDot);
    updateHeroText();
    restartHeroTimer();
  });

  /* -------------------- 4. Testimonials Carousel -------------------- */
  function renderTestimonial() {
    const item = DATA.testimonials[state.testiIndex];
    testimonialStage.innerHTML = `
      <blockquote class="testi-quote">&ldquo;${item.quote}&rdquo;</blockquote>
      <div class="testi-author">
        <strong>${item.author}</strong>
        <span>${item.location}</span>
      </div>
    `;

    testiDots.innerHTML = DATA.testimonials
      .map(
        (_, i) => `
        <button type="button" class="testi-dot ${i === state.testiIndex ? 'active' : ''}" data-testi-dot="${i}" aria-label="Testimonial ${i + 1}"></button>
      `
      )
      .join('');
  }

  testiPrevBtn.addEventListener('click', () => {
    state.testiIndex = (state.testiIndex - 1 + DATA.testimonials.length) % DATA.testimonials.length;
    renderTestimonial();
  });

  testiNextBtn.addEventListener('click', () => {
    state.testiIndex = (state.testiIndex + 1) % DATA.testimonials.length;
    renderTestimonial();
  });

  testiDots.addEventListener('click', (e) => {
    const dot = e.target.closest('[data-testi-dot]');
    if (!dot) return;
    state.testiIndex = Number(dot.dataset.testiDot);
    renderTestimonial();
  });

  /* -------------------- 5. Recent Projects Mosaic + Filtering -------------------- */
  function getProjectBadgeIcon(type) {
    if (type === 'video') {
      return '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg>';
    }
    if (type === 'carousel') {
      return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="7" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/></svg>';
    }
    return '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/></svg>';
  }

  function getFilteredProjects() {
    return DATA.projects.filter((p) => {
      if (state.activeRegion && p.region !== state.activeRegion) return false;
      if (state.activeFilter !== 'all' && p.category !== state.activeFilter) return false;
      return true;
    });
  }

  function renderProjectsMosaic() {
    const list = getFilteredProjects();
    state.lightboxList = list;
    projectCountBadge.textContent = String(list.length);

    projectsMosaic.innerHTML = list
      .map(
        (p, idx) => `
        <button type="button" class="mosaic-tile" data-proj-idx="${idx}" aria-label="Open project ${p.title}">
          <img src="${p.image}" alt="${p.title} in ${p.location}" loading="lazy" />
          <span class="mosaic-type-icon" aria-hidden="true">${getProjectBadgeIcon(p.type)}</span>
          <span class="mosaic-overlay">
            <small>${p.categoryLabel} &bull; ${p.regionLabel}</small>
            <strong>${p.title}</strong>
          </span>
        </button>
      `
      )
      .join('');

    projectsMosaic.scrollLeft = 0;
    attachImageFallbacks(projectsMosaic);
  }

  function syncFilterChips() {
    document.querySelectorAll('[data-proj-filter]').forEach((btn) => {
      const match = !state.activeRegion && btn.dataset.projFilter === state.activeFilter;
      btn.classList.toggle('active', match);
    });
    document.querySelectorAll('[data-proj-region]').forEach((btn) => {
      btn.classList.toggle('active', state.activeRegion === btn.dataset.projRegion);
    });
  }

  document.querySelectorAll('[data-proj-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeRegion = null;
      state.activeFilter = btn.dataset.projFilter;
      syncFilterChips();
      renderProjectsMosaic();
    });
  });

  document.querySelectorAll('[data-proj-region]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const r = btn.dataset.projRegion;
      state.activeRegion = state.activeRegion === r ? null : r;
      state.activeFilter = 'all';
      syncFilterChips();
      renderProjectsMosaic();
    });
  });

  document.querySelectorAll('[data-filter-jump]').forEach((card) => {
    card.addEventListener('click', () => {
      state.activeRegion = null;
      state.activeFilter = card.dataset.filterJump;
      syncFilterChips();
      renderProjectsMosaic();
      document.getElementById('recent-projects').scrollIntoView({ behavior: 'smooth' });
    });
  });

  mosaicPrevBtn.addEventListener('click', () => {
    projectsMosaic.scrollBy({ left: -Math.max(280, projectsMosaic.clientWidth * 0.65), behavior: 'smooth' });
  });

  mosaicNextBtn.addEventListener('click', () => {
    projectsMosaic.scrollBy({ left: Math.max(280, projectsMosaic.clientWidth * 0.65), behavior: 'smooth' });
  });

  document.getElementById('openFullArchiveBtn').addEventListener('click', () => {
    if (state.lightboxList.length) openLightbox(0);
  });

  /* -------------------- 6. Modal Management -------------------- */
  function hasOpenModal() {
    return [lightboxModal, videoModal, storyModal, enquireModal].some((m) => m.classList.contains('open'));
  }

  function openModal(modal) {
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modal) {
    modal.classList.remove('open');
    if (!hasOpenModal() && !navDrawer.classList.contains('open')) {
      document.body.style.overflow = '';
    }
  }

  /* Lightbox */
  function openLightbox(idx) {
    if (!state.lightboxList.length) return;
    state.lightboxIndex = (idx + state.lightboxList.length) % state.lightboxList.length;
    const p = state.lightboxList[state.lightboxIndex];
    lightboxImg.src = p.image;
    lightboxImg.alt = p.title;
    lightboxCat.textContent = `${p.categoryLabel} • ${p.regionLabel}`;
    lightboxTitle.textContent = p.title;
    lightboxLoc.textContent = p.location;
    lightboxDesc.textContent = p.desc;
    lightboxSpecs.innerHTML = `
      <div><strong>Camera &amp; Optics:</strong> ${p.camera}</div>
      <div><strong>Deliverables:</strong> ${p.deliverables}</div>
    `;
    openModal(lightboxModal);
  }

  projectsMosaic.addEventListener('click', (e) => {
    const tile = e.target.closest('[data-proj-idx]');
    if (tile) openLightbox(Number(tile.dataset.projIdx));
  });

  lbPrevBtn.addEventListener('click', () => openLightbox(state.lightboxIndex - 1));
  lbNextBtn.addEventListener('click', () => openLightbox(state.lightboxIndex + 1));
  closeLightboxBtn.addEventListener('click', () => closeModal(lightboxModal));
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeModal(lightboxModal);
  });

  lbEnquireBtn.addEventListener('click', () => {
    const p = state.lightboxList[state.lightboxIndex];
    closeModal(lightboxModal);
    openEnquireModal(
      p.region === 'UK' ? 'United Kingdom' : 'Canada',
      p.categoryLabel,
      `Interested in a shoot similar to "${p.title}" (${p.location}).`
    );
  });

  /* Video Showreel Modal */
  function renderVideoReel() {
    const reel = DATA.reels.find((r) => r.id === state.activeReelId) || DATA.reels[0];
    videoPlayerStage.innerHTML = `
      <div class="reel-frame">
        <img src="${reel.image}" alt="${reel.title}" />
        <div class="reel-hud">
          <div class="reel-live-badge">
            <span class="reel-live-dot" aria-hidden="true"></span>
            <span>CINEMA PREVIEW &bull; ${reel.duration}</span>
          </div>
          <div class="reel-bottom-info">
            <h4>${reel.title}</h4>
            <p>${reel.summary}</p>
            <div class="reel-progress-bar"><div class="reel-progress-fill"></div></div>
          </div>
        </div>
      </div>
    `;

    videoReelTabs.innerHTML = DATA.reels
      .map(
        (r) => `
        <button type="button" class="reel-tab-btn ${r.id === reel.id ? 'active' : ''}" data-reel-id="${r.id}">
          <strong>${r.title}</strong>
          <span>${r.subtitle}</span>
        </button>
      `
      )
      .join('');
    attachImageFallbacks(videoPlayerStage);
  }

  openShowreelBtn.addEventListener('click', () => {
    renderVideoReel();
    openModal(videoModal);
  });

  videoReelTabs.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-reel-id]');
    if (!btn) return;
    state.activeReelId = btn.dataset.reelId;
    renderVideoReel();
  });

  closeVideoModalBtn.addEventListener('click', () => closeModal(videoModal));
  videoModal.addEventListener('click', (e) => {
    if (e.target === videoModal) closeModal(videoModal);
  });

  /* Story "Read More" Modal */
  readMoreBtn.addEventListener('click', () => openModal(storyModal));
  closeStoryModalBtn.addEventListener('click', () => closeModal(storyModal));
  storyModal.addEventListener('click', (e) => {
    if (e.target === storyModal) closeModal(storyModal);
  });
  storyToEnquireBtn.addEventListener('click', () => {
    closeModal(storyModal);
    openEnquireModal('Canada', 'Wedding Events', 'Please send your 2026 / 2027 Canada & UK rate card.');
  });

  /* -------------------- 7. Enquiry Forms (Modal & Inline) -------------------- */
  function setStatus(el, msg, type) {
    el.textContent = msg;
    el.classList.remove('error', 'success');
    el.classList.add('show', type);
  }

  function clearStatus(el) {
    el.classList.remove('show', 'error', 'success');
    el.textContent = '';
  }

  function isValidEmail(val) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  }

  function setMinDates() {
    const today = new Date().toISOString().split('T')[0];
    const cDate = document.getElementById('cDate');
    const mDate = document.getElementById('mDate');
    if (cDate) cDate.min = today;
    if (mDate) mDate.min = today;
  }

  function openEnquireModal(region = 'Canada', service = 'Wedding Events', notes = '') {
    document.getElementById('mRegion').value = region;
    document.getElementById('mService').value = service;
    if (notes) document.getElementById('mNotes').value = notes;
    clearStatus(modalEnquireStatus);
    openModal(enquireModal);
  }

  document.getElementById('headerEnquireBtn').addEventListener('click', () => openEnquireModal());
  document.getElementById('heroEnquireBtn').addEventListener('click', () => openEnquireModal());
  document.getElementById('aboutEnquireBtn').addEventListener('click', () => openEnquireModal());
  document.getElementById('drawerEnquireBtn').addEventListener('click', () => {
    closeDrawer();
    openEnquireModal();
  });

  document.querySelectorAll('[data-preselect-region]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const region = btn.dataset.preselectRegion;
      document.getElementById('cRegion').value = region;
      document.getElementById('cName').focus();
      document.getElementById('inlineContactForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  });

  closeEnquireModalBtn.addEventListener('click', () => closeModal(enquireModal));
  enquireModal.addEventListener('click', (e) => {
    if (e.target === enquireModal) closeModal(enquireModal);
  });

  modalEnquireForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('mName').value.trim();
    const email = document.getElementById('mEmail').value.trim();
    const region = document.getElementById('mRegion').value;
    const service = document.getElementById('mService').value;

    if (!name || !isValidEmail(email)) {
      setStatus(modalEnquireStatus, 'Please enter your name and a valid email address.', 'error');
      return;
    }

    const ref = `MP-${Math.floor(1000 + Math.random() * 9000)}`;
    setStatus(
      modalEnquireStatus,
      `Thank you, ${name}. Your ${service} enquiry for our ${region} studio has been logged (Ref: ${ref}). We reply within 24 hours at ${email}.`,
      'success'
    );
    modalEnquireForm.reset();
  });

  inlineContactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cName').value.trim();
    const email = document.getElementById('cEmail').value.trim();
    const region = document.getElementById('cRegion').value;
    const service = document.getElementById('cService').value;

    if (!name || !isValidEmail(email)) {
      setStatus(inlineContactStatus, 'Please enter your full name and a valid email address.', 'error');
      return;
    }

    const ref = `MP-${Math.floor(1000 + Math.random() * 9000)}`;
    setStatus(
      inlineContactStatus,
      `Thank you, ${name}. Our ${region} studio has received your ${service} enquiry (Ref: ${ref}) and will send availability & rate cards to ${email}.`,
      'success'
    );
    inlineContactForm.reset();
  });

  /* Escape key closes drawer & modals */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeModal(lightboxModal);
      closeModal(videoModal);
      closeModal(storyModal);
      closeModal(enquireModal);
    } else if (lightboxModal.classList.contains('open')) {
      if (e.key === 'ArrowLeft') openLightbox(state.lightboxIndex - 1);
      if (e.key === 'ArrowRight') openLightbox(state.lightboxIndex + 1);
    }
  });

  /* -------------------- Initialize -------------------- */
  setMinDates();
  renderHero();
  restartHeroTimer();
  renderTestimonial();
  renderProjectsMosaic();
  handleScroll();
  attachImageFallbacks(document);
})();
