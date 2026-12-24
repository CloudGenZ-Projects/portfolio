/* ==========================================================================
   Jhony Notary Canada — Animations, Accessibility & Interactive Logic
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ------------------------------------------------------------------------
     1. Sticky Header Scroll Shadow
     ------------------------------------------------------------------------ */
  const siteHeader = document.getElementById('siteHeader');
  const updateHeaderState = () => {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  updateHeaderState();

  /* ------------------------------------------------------------------------
     2. Mobile Hamburger Drawer Navigation
     ------------------------------------------------------------------------ */
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerClose = document.getElementById('drawerClose');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  const setDrawerOpen = (open) => {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    menuToggle.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open && drawerClose) {
      drawerClose.focus();
    } else if (!open) {
      menuToggle.focus();
    }
  };

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('is-open');
      setDrawerOpen(!isOpen);
    });
  }
  if (drawerClose) drawerClose.addEventListener('click', () => setDrawerOpen(false));
  if (drawerBackdrop) drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));

  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });
  }

  /* ------------------------------------------------------------------------
     3. Animation #5: Word-by-Word Text Reveal
     ------------------------------------------------------------------------ */
  const initWordReveal = () => {
    const targets = document.querySelectorAll('[data-anim="word-reveal"]');
    targets.forEach((el) => {
      const text = el.textContent.trim();
      const words = text.split(/\s+/);
      el.textContent = '';
      words.forEach((word, idx) => {
        const wrap = document.createElement('span');
        wrap.className = 'word-wrap';
        const inner = document.createElement('span');
        inner.className = 'word-inner';
        inner.style.setProperty('--word-index', idx);
        inner.textContent = word;
        wrap.appendChild(inner);
        el.appendChild(wrap);
        if (idx < words.length - 1) {
          el.appendChild(document.createTextNode(' '));
        }
      });

      if (prefersReducedMotion.matches) {
        el.classList.add('word-revealed');
      } else {
        requestAnimationFrame(() => {
          setTimeout(() => el.classList.add('word-revealed'), 80);
        });
      }
    });
  };

  /* ------------------------------------------------------------------------
     4. Scroll-Triggered Reveals (#1 Fade Blur, #2 Curtain, #4 Stagger, #8 Clip-Path)
     ------------------------------------------------------------------------ */
  const initScrollReveals = () => {
    // Assign stagger indices per parent container
    const staggerParents = new Set();
    document.querySelectorAll('[data-anim="stagger"]').forEach((el) => {
      if (el.parentElement) staggerParents.add(el.parentElement);
    });
    staggerParents.forEach((parent) => {
      const children = parent.querySelectorAll(':scope > [data-anim="stagger"]');
      children.forEach((child, index) => {
        child.style.setProperty('--stagger-index', index);
      });
    });

    const animatedEls = document.querySelectorAll(
      '[data-anim="fade-blur"], [data-anim="curtain"], [data-anim="stagger"], [data-anim="clip-reveal"]'
    );

    if (prefersReducedMotion.matches || !('IntersectionObserver' in window)) {
      animatedEls.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    animatedEls.forEach((el) => observer.observe(el));
  };

  /* ------------------------------------------------------------------------
     5. Animation #6: Parallax Scroll Effect (Disabled on mobile & reduced motion)
     ------------------------------------------------------------------------ */
  const initParallax = () => {
    const layers = document.querySelectorAll('.parallax-layer[data-parallax]');
    if (!layers.length) return;

    let ticking = false;
    const applyParallax = () => {
      ticking = false;
      if (prefersReducedMotion.matches || window.innerWidth < 768) {
        layers.forEach((layer) => {
          layer.style.transform = '';
        });
        return;
      }
      const scrollY = window.scrollY;
      layers.forEach((layer) => {
        const speed = parseFloat(layer.getAttribute('data-parallax') || '0');
        const offset = Math.round(scrollY * speed * 100) / 100;
        layer.style.transform = `translate3d(0, ${offset}px, 0)`;
      });
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(applyParallax);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', applyParallax, { passive: true });
  };

  /* ------------------------------------------------------------------------
     6. Animation #9: Hero Image Crossfade (+ #3 Ken Burns)
     ------------------------------------------------------------------------ */
  const initHeroCrossfade = () => {
    const stage = document.getElementById('heroStage');
    if (!stage) return;

    const slides = Array.from(stage.querySelectorAll('.crossfade-slide'));
    const dots = Array.from(stage.querySelectorAll('.crossfade-dot'));
    const captionEl = document.getElementById('heroStageCaption');
    if (slides.length < 2) return;

    let current = 0;
    let timer = null;

    const goToSlide = (index) => {
      current = (index + slides.length) % slides.length;
      slides.forEach((slide, i) => slide.classList.toggle('is-active', i === current));
      dots.forEach((dot, i) => dot.classList.toggle('is-active', i === current));

      if (captionEl) {
        const activeSlide = slides[current];
        const title = activeSlide.getAttribute('data-caption-title') || '';
        const sub = activeSlide.getAttribute('data-caption-sub') || '';
        captionEl.innerHTML = `<strong>${title}</strong><span>${sub}</span>`;
      }
    };

    const startAuto = () => {
      if (prefersReducedMotion.matches) return;
      stopAuto();
      timer = setInterval(() => goToSlide(current + 1), 5500);
    };

    const stopAuto = () => {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    };

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.getAttribute('data-slide') || '0', 10);
        goToSlide(idx);
        startAuto();
      });
    });

    stage.addEventListener('mouseenter', stopAuto);
    stage.addEventListener('mouseleave', startAuto);
    startAuto();
  };

  /* ------------------------------------------------------------------------
     7. Gallery Category Filtering & Animation #10: Fullscreen Image Expansion
     ------------------------------------------------------------------------ */
  const initGalleryAndLightbox = () => {
    const filterBtns = document.querySelectorAll('.filter-pill');
    const galleryItems = Array.from(document.querySelectorAll('#galleryGrid .gallery-item'));

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));

        galleryItems.forEach((item) => {
          const cat = item.getAttribute('data-category');
          const visible = filter === 'all' || cat === filter;
          item.style.display = visible ? '' : 'none';
        });
      });
    });

    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxTitle = document.getElementById('lightboxTitle');
    const lightboxSubtitle = document.getElementById('lightboxSubtitle');
    const lightboxClose = document.getElementById('lightboxClose');
    const lightboxPrev = document.getElementById('lightboxPrev');
    const lightboxNext = document.getElementById('lightboxNext');
    const lightboxBackdrop = document.getElementById('lightboxBackdrop');

    if (!lightbox || !lightboxImg) return;

    let activeIndex = 0;
    let lastFocused = null;

    const getVisibleItems = () => galleryItems.filter((el) => el.style.display !== 'none');

    const renderLightboxItem = (idx) => {
      const visible = getVisibleItems();
      if (!visible.length) return;
      activeIndex = (idx + visible.length) % visible.length;
      const item = visible[activeIndex];
      const img = item.querySelector('img');
      const title = item.querySelector('.gallery-item__caption h3')?.textContent || '';
      const sub = item.querySelector('.gallery-item__caption span')?.textContent || '';

      lightboxImg.src = img.currentSrc || img.src;
      lightboxImg.alt = img.alt;
      if (lightboxTitle) lightboxTitle.textContent = title;
      if (lightboxSubtitle) lightboxSubtitle.textContent = sub;
    };

    const openLightbox = (item) => {
      const visible = getVisibleItems();
      const idx = visible.indexOf(item);
      lastFocused = document.activeElement;
      renderLightboxItem(idx >= 0 ? idx : 0);
      lightbox.classList.add('is-open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      if (lightboxClose) lightboxClose.focus();
    };

    const closeLightbox = () => {
      lightbox.classList.remove('is-open');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    };

    galleryItems.forEach((item) => {
      item.addEventListener('click', () => openLightbox(item));
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(item);
        }
      });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener('click', closeLightbox);
    if (lightboxPrev) lightboxPrev.addEventListener('click', () => renderLightboxItem(activeIndex - 1));
    if (lightboxNext) lightboxNext.addEventListener('click', () => renderLightboxItem(activeIndex + 1));

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (lightbox.classList.contains('is-open')) closeLightbox();
        if (mobileDrawer && mobileDrawer.classList.contains('is-open')) setDrawerOpen(false);
      } else if (lightbox.classList.contains('is-open')) {
        if (e.key === 'ArrowLeft') renderLightboxItem(activeIndex - 1);
        if (e.key === 'ArrowRight') renderLightboxItem(activeIndex + 1);
      }
    });
  };

  /* ------------------------------------------------------------------------
     8. Interactive Appointments, Social Carousel, Tutorial & Booking Form
     ------------------------------------------------------------------------ */
  const initInteractiveControls = () => {
    // Appointment Slot Picker
    const slotButtons = document.querySelectorAll('#slotGrid .slot-btn');
    const selectedSlotDisplay = document.getElementById('selectedSlotDisplay');

    slotButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        slotButtons.forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        const slot = btn.getAttribute('data-slot');
        if (selectedSlotDisplay && slot) {
          selectedSlotDisplay.textContent = `${slot} (Thu Dec 24, 2026)`;
        }
      });
    });

    // Social Carousel Controls
    const track = document.getElementById('socialTrack');
    const prevBtn = document.getElementById('carouselPrev');
    const nextBtn = document.getElementById('carouselNext');
    if (track && prevBtn && nextBtn) {
      const scrollStep = () => Math.min(track.clientWidth * 0.85, 420);
      prevBtn.addEventListener('click', () => track.scrollBy({ left: -scrollStep(), behavior: 'smooth' }));
      nextBtn.addEventListener('click', () => track.scrollBy({ left: scrollStep(), behavior: 'smooth' }));
    }

    // Tutorial Play Button -> smooth scroll to booking or quick alert
    const tutorialPlayBtn = document.getElementById('tutorialPlayBtn');
    if (tutorialPlayBtn) {
      tutorialPlayBtn.addEventListener('click', () => {
        const bookingSection = document.getElementById('contact-booking');
        if (bookingSection) bookingSection.scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Booking Form Submission
    const bookingForm = document.getElementById('bookingForm');
    const formStatus = document.getElementById('formStatus');
    if (bookingForm && formStatus) {
      bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = bookingForm.fullName.value.trim();
        const email = bookingForm.email.value.trim();
        const province = bookingForm.province.value;
        const docType = bookingForm.docType.value;
        const activeSlot = document.querySelector('#slotGrid .slot-btn.is-selected')?.getAttribute('data-slot') || '01:15 PM EST';

        if (!name || !email || !email.includes('@')) {
          formStatus.textContent = 'Please enter your full name and a valid email address.';
          formStatus.className = 'form-status is-success';
          formStatus.style.background = '#fef2f2';
          formStatus.style.color = '#991b1b';
          formStatus.style.borderColor = '#fecaca';
          return;
        }

        formStatus.style.background = '';
        formStatus.style.color = '';
        formStatus.style.borderColor = '';
        formStatus.className = 'form-status is-success';
        formStatus.textContent = `Confirmed for ${name}! Your ${docType} session (${province}) at ${activeSlot} has been reserved. Check ${email} for your Jhony Notary Canada video link.`;
        bookingForm.reset();
      });
    }
  };

  /* ------------------------------------------------------------------------
     Initialize All Modules
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
    initWordReveal();
    initScrollReveals();
    initParallax();
    initHeroCrossfade();
    initGalleryAndLightbox();
    initInteractiveControls();
  });
})();
