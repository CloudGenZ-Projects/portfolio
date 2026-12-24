/* ==========================================================================
   ATELIER LUMIÈRE — INTERACTIVE ENGINE
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.ATELIER_DATA;
  if (!DATA) return;

  let activeCategory = 'all';

  const siteHeader = document.getElementById('siteHeader');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileCloseBtn = document.getElementById('mobileCloseBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileBackdrop = document.getElementById('mobileBackdrop');

  const categoryBar = document.getElementById('categoryBar');
  const portfolioGrid = document.getElementById('portfolioGrid');
  const servicesList = document.getElementById('servicesList');
  const packagesGrid = document.getElementById('packagesGrid');
  const testimonialsGrid = document.getElementById('testimonialsGrid');
  const journalGrid = document.getElementById('journalGrid');
  const faqList = document.getElementById('faqList');

  const modalOverlay = document.getElementById('modalOverlay');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalContent = document.getElementById('modalContent');

  const bookingForm = document.getElementById('bookingForm');
  const bookingFeedback = document.getElementById('bookingFeedback');

  function buildSrcset(url, widths) {
    if (!url || !url.includes('images.unsplash.com')) return '';
    return widths.map((w) => `${url.replace(/([?&])w=\d+/, `$1w=${w}`)} ${w}w`).join(', ');
  }

  function bindImageFallbacks(root = document) {
    const fallback = 'data:image/svg+xml;utf8,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600"><rect width="800" height="600" fill="#efede9"/><text x="400" y="305" text-anchor="middle" fill="#8c6d46" font-family="Georgia,serif" font-size="22" letter-spacing="4">ATELIER LUMIÈRE</text></svg>'
    );
    root.querySelectorAll('img').forEach((img) => {
      if (img.dataset.bound) return;
      img.dataset.bound = '1';
      img.addEventListener('error', () => {
        if (img.dataset.fallback) return;
        img.dataset.fallback = '1';
        img.src = fallback;
        img.removeAttribute('srcset');
      });
    });
  }

  /* -------------------- Header & Mobile Drawer -------------------- */
  function setDrawerOpen(open) {
    mobileDrawer.classList.toggle('open', open);
    mobileBackdrop.classList.toggle('open', open);
    mobileMenuBtn.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  mobileMenuBtn.addEventListener('click', () => setDrawerOpen(true));
  mobileCloseBtn.addEventListener('click', () => setDrawerOpen(false));
  mobileBackdrop.addEventListener('click', () => setDrawerOpen(false));
  document.querySelectorAll('[data-drawer-link]').forEach((el) => {
    el.addEventListener('click', () => setDrawerOpen(false));
  });

  // Swipe right to close mobile drawer
  let touchStartX = 0;
  mobileDrawer.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
  }, { passive: true });
  mobileDrawer.addEventListener('touchend', (e) => {
    if (e.changedTouches[0].clientX - touchStartX > 60) {
      setDrawerOpen(false);
    }
  }, { passive: true });

  function onScroll() {
    const y = window.scrollY || document.documentElement.scrollTop;
    siteHeader.classList.toggle('scrolled', y > 36);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024 && mobileDrawer.classList.contains('open')) {
      setDrawerOpen(false);
    }
  });

  /* -------------------- Portfolio (11 Categories) -------------------- */
  function renderCategories() {
    categoryBar.innerHTML = DATA.categories
      .map(
        (c) => `<button type="button" class="cat-tab ${c.id === activeCategory ? 'active' : ''}" data-cat="${c.id}">${c.label}</button>`
      )
      .join('');

    categoryBar.querySelectorAll('.cat-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.getAttribute('data-cat');
        renderCategories();
        renderPortfolio();
      });
    });
  }

  function renderPortfolio() {
    const list = activeCategory === 'all'
      ? DATA.projects
      : DATA.projects.filter((p) => p.category === activeCategory);

    portfolioGrid.innerHTML = list
      .map((p) => {
        const srcset = buildSrcset(p.image, [480, 768, 1080]);
        return `
        <article class="project-card" data-project-id="${p.id}" tabindex="0" role="button" aria-label="View ${p.title}">
          <div class="project-img-wrap">
            <img src="${p.image}" ${srcset ? `srcset="${srcset}" sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"` : ''} alt="${p.title}" loading="lazy" decoding="async" />
          </div>
          <div class="project-body">
            <span class="project-cat-label">${p.categoryLabel}</span>
            <h3 class="project-title">${p.title}</h3>
            <div class="project-meta">${p.client} &bull; ${p.location} &bull; ${p.date}</div>
            <p class="project-desc">${p.desc}</p>
          </div>
        </article>`;
      })
      .join('');

    bindImageFallbacks(portfolioGrid);
    observeReveals(portfolioGrid.querySelectorAll('.project-card'), 'reveal-up');

    portfolioGrid.querySelectorAll('.project-card').forEach((card) => {
      const open = () => openProjectModal(card.getAttribute('data-project-id'));
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });
  }

  /* -------------------- Services & Ceremony Expertise -------------------- */
  function renderServices() {
    servicesList.innerHTML = DATA.services
      .map(
        (s, idx) => `
        <div class="ceremony-row ${idx === 0 ? 'open' : ''}">
          <button type="button" class="ceremony-trigger" aria-expanded="${idx === 0 ? 'true' : 'false'}">
            <span class="ceremony-trigger-title">${s.name}</span>
            <span class="ceremony-trigger-price">${s.price}</span>
          </button>
          <div class="ceremony-panel">
            <div class="ceremony-panel-inner">
              <p style="margin: 0; font-size: 14.5px; color: var(--ink-body);">${s.desc}</p>
              <div class="service-specs-grid">
                <div class="spec-cell"><strong>What’s Included</strong><span>${s.included}</span></div>
                <div class="spec-cell"><strong>Duration</strong><span>${s.duration}</span></div>
                <div class="spec-cell"><strong>Edited Photos</strong><span>${s.editedCount}</span></div>
                <div class="spec-cell"><strong>Deliverables</strong><span>${s.deliverables}</span></div>
              </div>
              <p style="margin: 10px 0 0; font-size: 13px; color: var(--ink-muted);"><strong>Additional Services:</strong> ${s.additional}</p>
            </div>
          </div>
        </div>`
      )
      .join('');

    servicesList.querySelectorAll('.ceremony-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const row = btn.closest('.ceremony-row');
        const isOpen = row.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(isOpen));
      });
    });
  }

  /* -------------------- Packages & Pricing -------------------- */
  function renderPackages() {
    packagesGrid.innerHTML = DATA.packages
      .map(
        (pkg) => `
        <article class="package-card ${pkg.featured ? 'highlight' : ''}">
          <h3 class="package-name">${pkg.name}</h3>
          <div class="package-price">${pkg.price}</div>
          <ul class="package-list">
            ${pkg.inclusions.map((item) => `<li>${item}</li>`).join('')}
          </ul>
          <div class="package-terms">
            <div><strong>Exclusions:</strong> ${pkg.exclusions}</div>
            <div style="margin-top: 4px;"><strong>Add-Ons:</strong> ${pkg.extras}</div>
            <div style="margin-top: 4px;"><strong>Booking Terms:</strong> ${pkg.terms}</div>
          </div>
          <a href="#contact" class="${pkg.featured ? 'btn-dark' : 'btn-outline'}" style="margin-top: 10px;">Book This Package</a>
        </article>`
      )
      .join('');
  }

  /* -------------------- Testimonials -------------------- */
  function renderTestimonials() {
    testimonialsGrid.innerHTML = DATA.testimonials
      .map(
        (t) => `
        <article class="testimonial-card">
          <p class="testimonial-quote">${t.quote}</p>
          <div class="testimonial-author">
            <div class="testimonial-avatar">
              <img src="${t.avatar}" alt="${t.name}" loading="lazy" decoding="async" />
            </div>
            <div>
              <strong>${t.name}</strong>
              <span>${t.service} &bull; ${t.project}</span>
            </div>
          </div>
        </article>`
      )
      .join('');
    bindImageFallbacks(testimonialsGrid);
  }

  /* -------------------- Journal -------------------- */
  function renderJournal() {
    journalGrid.innerHTML = DATA.journal
      .map(
        (post, i) => `
        <article class="journal-card">
          <div class="journal-thumb">
            <img src="${post.image}" alt="${post.title}" loading="lazy" decoding="async" />
          </div>
          <div class="journal-body">
            <span class="journal-topic">${post.topic}</span>
            <h3 class="journal-title">${post.title}</h3>
            <p style="margin: 0; font-size: 13.5px; color: var(--ink-body);">${post.excerpt}</p>
            <button type="button" class="journal-read-btn" data-journal-idx="${i}">Read Article</button>
          </div>
        </article>`
      )
      .join('');

    bindImageFallbacks(journalGrid);
    journalGrid.querySelectorAll('.journal-read-btn').forEach((btn) => {
      btn.addEventListener('click', () => openJournalModal(Number(btn.getAttribute('data-journal-idx'))));
    });
  }

  /* -------------------- FAQs -------------------- */
  function renderFaqs() {
    faqList.innerHTML = DATA.faqs
      .map(
        (f, i) => `
        <div class="faq-item ${i === 0 ? 'open' : ''}">
          <button type="button" class="faq-btn" aria-expanded="${i === 0 ? 'true' : 'false'}">
            <span>${f.q}</span>
            <span aria-hidden="true">+</span>
          </button>
          <div class="faq-ans"><div class="faq-ans-inner">${f.a}</div></div>
        </div>`
      )
      .join('');

    faqList.querySelectorAll('.faq-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const open = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', String(open));
      });
    });
  }

  /* -------------------- Modals -------------------- */
  function openModal(html) {
    modalContent.innerHTML = html;
    modalOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    bindImageFallbacks(modalContent);
  }

  function closeModal() {
    modalOverlay.classList.remove('open');
    if (!mobileDrawer.classList.contains('open')) {
      document.body.style.overflow = '';
    }
  }

  function openProjectModal(id) {
    const p = DATA.projects.find((item) => item.id === id);
    if (!p) return;
    openModal(`
      <p class="eyebrow" style="margin-top: 8px;">${p.categoryLabel}</p>
      <h2 id="modalTitle" class="heading-serif" style="font-size: 32px;">${p.title}</h2>
      <p style="font-size: 13px; color: var(--ink-muted); margin: 0 0 16px;">
        <strong>Client:</strong> ${p.client} &bull; <strong>Location:</strong> ${p.location} &bull; <strong>Date:</strong> ${p.date}
      </p>
      <div style="border-radius: 10px; overflow: hidden; margin-bottom: 16px;">
        <img src="${p.image}" alt="${p.title}" style="width: 100%; max-height: 460px; object-fit: cover;" />
      </div>
      <p style="margin: 0 0 18px;">${p.desc}</p>
      <a href="#contact" class="btn-dark" id="modalBookBtn">Book Similar Shoot</a>
    `);
    const btn = document.getElementById('modalBookBtn');
    if (btn) btn.addEventListener('click', closeModal);
  }

  function openJournalModal(idx) {
    const post = DATA.journal[idx];
    if (!post) return;
    openModal(`
      <p class="eyebrow" style="margin-top: 8px;">${post.topic}</p>
      <h2 id="modalTitle" class="heading-serif" style="font-size: 32px;">${post.title}</h2>
      <div style="border-radius: 10px; overflow: hidden; margin: 14px 0 16px;">
        <img src="${post.image}" alt="${post.title}" style="width: 100%; max-height: 360px; object-fit: cover;" />
      </div>
      <p style="font-size: 15px; line-height: 1.75; margin: 0 0 18px;">${post.body}</p>
      <a href="#contact" class="btn-dark" id="journalBookBtn">Enquire With Our Studio</a>
    `);
    const btn = document.getElementById('journalBookBtn');
    if (btn) btn.addEventListener('click', closeModal);
  }

  modalCloseBtn.addEventListener('click', closeModal);
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal();
      setDrawerOpen(false);
    }
  });

  /* -------------------- Booking Form -------------------- */
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('bName').value.trim();
    const email = document.getElementById('bEmail').value.trim();
    const phone = document.getElementById('bPhone').value.trim();
    const date = document.getElementById('bDate').value;
    const location = document.getElementById('bLocation').value.trim();
    const service = document.getElementById('bService').value;

    if (!name || !email || !phone || !date || !location || !service) {
      bookingFeedback.textContent = 'Please complete all required fields marked with * before submitting.';
      return;
    }

    bookingFeedback.textContent = `Thank you, ${name}. Your ${service} enquiry for ${date} in ${location} has been received. Julian Morphis will reply within 24 hours.`;
    bookingForm.reset();
  });

  /* -------------------- Scroll Reveal Animations -------------------- */
  let revealObserver = null;
  function observeReveals(nodes, variant = 'reveal-up') {
    if (!nodes || !nodes.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      nodes.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -28px 0px' }
      );
    }
    nodes.forEach((el, idx) => {
      el.classList.add(variant);
      el.style.transitionDelay = `${Math.min(idx * 65, 320)}ms`;
      revealObserver.observe(el);
    });
  }

  /* -------------------- Init -------------------- */
  renderCategories();
  renderPortfolio();
  renderServices();
  renderPackages();
  renderTestimonials();
  renderJournal();
  renderFaqs();
  bindImageFallbacks(document);

  observeReveals(document.querySelectorAll('section:not(.hero) .eyebrow'), 'reveal-fade');
  observeReveals(document.querySelectorAll('section:not(.hero) .heading-serif'), 'reveal-up');
  observeReveals(document.querySelectorAll('section:not(.hero) .lead-copy'), 'reveal-fade');
  observeReveals(document.querySelectorAll('.thumb-box'), 'reveal-zoom');
  observeReveals(document.querySelectorAll('.memories-feature, .mist-cta-box > div:last-child, .booking-form-card'), 'reveal-right');
  observeReveals(document.querySelectorAll('.about-main-photo, .contact-info-card'), 'reveal-left');
  observeReveals(document.querySelectorAll('.about-small-photo, .expertise-banner, .mist-polaroids .polaroid'), 'reveal-zoom');
  observeReveals(
    document.querySelectorAll(
      '.usp-item, .about-detail-box, .ceremony-row, .package-card, .testimonial-card, .journal-card, .faq-item, .policy-card, .footer-col'
    ),
    'reveal-up'
  );
  observeReveals(document.querySelectorAll('.footer-heading'), 'reveal-fade');
})();
