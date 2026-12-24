/* ==========================================================================
   Fox Notary Canada — Theme 5
   Vanilla JS: Scroll Animations, Parallax, Carousel, Accordion & Modals
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------------------
     1. SCROLL REVEAL OBSERVER (Animations 1, 2, 3, 4, 6, 7)
     ------------------------------------------------------------------------ */
  const heroReveals = document.querySelectorAll(
    '.hero-section .reveal-fade-up, .hero-section .reveal-text-line, .hero-section .reveal-doc-slide'
  );
  const scrollReveals = document.querySelectorAll(
    'main > section:not(.hero-section) .reveal-fade-up, main > section:not(.hero-section) .reveal-doc-slide, .reveal-stagger, .reveal-fade-scale, h2.underline-reveal'
  );

  if (!prefersReducedMotion) {
    // Trigger above-the-fold hero animations immediately after first paint
    // (works reliably both standalone and inside preview iframes)
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        heroReveals.forEach((el) => el.classList.add('is-visible'));
      });
    });

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
      );

      scrollReveals.forEach((el) => observer.observe(el));
    } else {
      scrollReveals.forEach((el) => el.classList.add('is-visible'));
    }
  } else {
    heroReveals.forEach((el) => el.classList.add('is-visible'));
    scrollReveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     2. SUBTLE PARALLAX BACKGROUND (Animation 5)
     ------------------------------------------------------------------------ */
  const parallaxNodes = document.querySelectorAll('[data-parallax]');
  if (!prefersReducedMotion && parallaxNodes.length > 0) {
    let ticking = false;

    const updateParallax = () => {
      parallaxNodes.forEach((el) => {
        const speed = parseFloat(el.dataset.parallax) || 0.15;
        const parent = el.parentElement;
        if (!parent) return;
        const rect = parent.getBoundingClientRect();
        const offset = (window.innerHeight * 0.5 - (rect.top + rect.height * 0.5)) * speed;
        el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
      });
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateParallax();
  }

  /* ------------------------------------------------------------------------
     3. STICKY HEADER, DROPDOWNS & MOBILE DRAWER
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  window.addEventListener(
    'scroll',
    () => {
      if (window.scrollY > 12) {
        siteHeader.classList.add('is-scrolled');
      } else {
        siteHeader.classList.remove('is-scrolled');
      }
    },
    { passive: true }
  );

  // Desktop click-accessible dropdowns
  const dropdownItems = document.querySelectorAll('.nav-item.has-dropdown');
  dropdownItems.forEach((item) => {
    const toggle = item.querySelector('.dropdown-toggle');
    if (!toggle) return;

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = item.classList.contains('open');
      dropdownItems.forEach((other) => {
        other.classList.remove('open');
        const btn = other.querySelector('.dropdown-toggle');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        toggle.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', () => {
    dropdownItems.forEach((item) => {
      item.classList.remove('open');
      const btn = item.querySelector('.dropdown-toggle');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  });

  // Mobile Drawer
  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('is-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    });

    mobileDrawer.querySelectorAll('a, button').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileDrawer.setAttribute('aria-hidden', 'true');
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. CANADIAN CUSTOMER REVIEWS CAROUSEL
     ------------------------------------------------------------------------ */
  const canadianReviews = [
    {
      author: 'Sarah M.',
      meta: '13 hours ago · Toronto, ON',
      title: 'It was fast and very seamless.',
      body: 'It was fast and very seamless. Connected with an Ontario notary in under 90 seconds for my statutory declaration.'
    },
    {
      author: 'Marc-Antoine L.',
      meta: '1 day ago · Montréal, QC',
      title: 'Excellent service!',
      body: 'Excellent service! Notarized my travel consent letter in minutes from home without booking an office visit.'
    },
    {
      author: 'Jonathan R.',
      meta: '2 days ago · Vancouver, BC',
      title: 'The notary was very nice and thorough...',
      body: 'The notary was very nice and was able to explain everything very thoroughly for our BC real estate paperwork.'
    },
    {
      author: 'Priya K.',
      meta: '3 days ago · Calgary, AB',
      title: 'Accepted by Service Canada immediately',
      body: 'Needed an Affidavit of Identity urgently in Alberta. Fox verified my driver’s licence and delivered the sealed PDF in 8 minutes.'
    },
    {
      author: 'David T.',
      meta: '4 days ago · Ottawa, ON',
      title: 'Best online notary in Canada',
      body: 'Super intuitive for OSAP and IRCC documents. Clear $35 CAD pricing with zero surprise fees.'
    }
  ];

  const reviewsTrack = document.getElementById('reviewsTrack');
  const prevBtn = document.getElementById('reviewsPrev');
  const nextBtn = document.getElementById('reviewsNext');
  let reviewIndex = 0;

  const getVisibleCount = () => {
    if (window.innerWidth <= 768) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  };

  const renderReviews = () => {
    if (!reviewsTrack) return;
    const count = getVisibleCount();
    const cards = [];

    for (let i = 0; i < count; i++) {
      const r = canadianReviews[(reviewIndex + i) % canadianReviews.length];
      cards.push(`
        <article class="review-card">
          <div class="review-meta-top">
            <div class="tp-stars tp-stars-sm">
              <span class="tp-star">★</span><span class="tp-star">★</span><span class="tp-star">★</span><span class="tp-star">★</span><span class="tp-star">★</span>
            </div>
            <span class="verified-badge">✓ Verified</span>
          </div>
          <div class="review-author">${r.author}, <span>${r.meta}</span></div>
          <h3 class="review-title">${r.title}</h3>
          <p class="review-body">${r.body}</p>
        </article>
      `);
    }
    reviewsTrack.innerHTML = cards.join('');
  };

  if (prevBtn && nextBtn && reviewsTrack) {
    prevBtn.addEventListener('click', () => {
      reviewIndex = (reviewIndex - 1 + canadianReviews.length) % canadianReviews.length;
      renderReviews();
    });
    nextBtn.addEventListener('click', () => {
      reviewIndex = (reviewIndex + 1) % canadianReviews.length;
      renderReviews();
    });
    window.addEventListener('resize', renderReviews);
    renderReviews();
  }

  /* ------------------------------------------------------------------------
     5. FAQ ACCORDION
     ------------------------------------------------------------------------ */
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      faqItems.forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });
      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ------------------------------------------------------------------------
     6. INTERACTIVE MODALS (Notarize Now, Login, Video Walkthrough)
     ------------------------------------------------------------------------ */
  const openModal = (modalId) => {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeAllModals = () => {
    document.querySelectorAll('.modal-backdrop.is-open').forEach((modal) => {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-modal]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openModal(trigger.dataset.openModal);
    });
    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(trigger.dataset.openModal);
      }
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', closeAllModals);
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });

  // Pre-select document from Popular Documents pills
  const docTypeSelect = document.getElementById('docTypeSelect');
  document.querySelectorAll('[data-doc]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (el.tagName === 'A') e.preventDefault();
      const docName = el.dataset.doc;
      if (docTypeSelect && docName) {
        for (const opt of docTypeSelect.options) {
          if (opt.value.toLowerCase().includes(docName.toLowerCase())) {
            docTypeSelect.value = opt.value;
            break;
          }
        }
      }
      openModal('notarizeModal');
    });
  });

  // Notarize Form Submission
  const notarizeForm = document.getElementById('notarizeForm');
  const notarizeSuccess = document.getElementById('notarizeSuccess');
  const notarizeSuccessMsg = document.getElementById('notarizeSuccessMsg');

  if (notarizeForm && notarizeSuccess && notarizeSuccessMsg) {
    notarizeForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const province = document.getElementById('provinceSelect').value;
      const docType = document.getElementById('docTypeSelect').value;
      const email = document.getElementById('emailInput').value;

      notarizeForm.hidden = true;
      notarizeSuccess.hidden = false;
      notarizeSuccessMsg.textContent = `A commissioned ${province} notary is ready for your ${docType}. Your secure session link has been sent to ${email}.`;
    });
  }

  // Login Form Submission
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      closeAllModals();
    });
  }

  // Video Walkthrough Stepper
  const wtSteps = document.querySelectorAll('.walkthrough-step');
  const wtPrevBtn = document.getElementById('wtPrevBtn');
  const wtNextBtn = document.getElementById('wtNextBtn');
  let wtIndex = 0;

  const updateWalkthrough = () => {
    wtSteps.forEach((step, idx) => {
      step.classList.toggle('active', idx === wtIndex);
    });
    if (wtPrevBtn) wtPrevBtn.disabled = wtIndex === 0;
    if (wtNextBtn) {
      wtNextBtn.textContent = wtIndex === wtSteps.length - 1 ? 'Start Notarizing →' : 'Next Step →';
    }
  };

  if (wtPrevBtn && wtNextBtn && wtSteps.length > 0) {
    wtPrevBtn.addEventListener('click', () => {
      if (wtIndex > 0) {
        wtIndex--;
        updateWalkthrough();
      }
    });
    wtNextBtn.addEventListener('click', () => {
      if (wtIndex < wtSteps.length - 1) {
        wtIndex++;
        updateWalkthrough();
      } else {
        closeAllModals();
        wtIndex = 0;
        updateWalkthrough();
        openModal('notarizeModal');
      }
    });
    updateWalkthrough();
  }
})();
