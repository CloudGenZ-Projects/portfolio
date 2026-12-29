(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  function setDrawerOpen(isOpen) {
    if (!mobileMenuBtn || !mobileDrawer) return;
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileMenuBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    mobileDrawer.classList.toggle('open', isOpen);
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      setDrawerOpen(!expanded);
    });
  }

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1100) {
      setDrawerOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     2. Active Desktop Nav Highlight on Scroll
     ------------------------------------------------------------------------ */
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link[href^="#"]');
  const trackedSections = ['home', 'haircuts', 'coloring', 'hair-spa', 'texture']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 130;
    let currentId = 'home';

    trackedSections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });

    navLinks.forEach((link) => {
      const target = link.getAttribute('href').slice(1);
      link.classList.toggle('active', target === currentId);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  /* ------------------------------------------------------------------------
     3. Hero Slider
     ------------------------------------------------------------------------ */
  const heroSlides = document.querySelectorAll('#heroSlides .hero-slide');
  const heroDots = document.querySelectorAll('#heroDots .hero-dot');
  const heroPrev = document.getElementById('heroPrev');
  const heroNext = document.getElementById('heroNext');
  let heroIndex = 0;
  let heroTimer = null;

  function showHeroSlide(index) {
    if (!heroSlides.length) return;
    heroIndex = (index + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((slide, i) => slide.classList.toggle('active', i === heroIndex));
    heroDots.forEach((dot, i) => dot.classList.toggle('active', i === heroIndex));
  }

  function startHeroAuto() {
    stopHeroAuto();
    heroTimer = setInterval(() => showHeroSlide(heroIndex + 1), 6000);
  }

  function stopHeroAuto() {
    if (heroTimer) clearInterval(heroTimer);
  }

  if (heroPrev) heroPrev.addEventListener('click', () => { showHeroSlide(heroIndex - 1); startHeroAuto(); });
  if (heroNext) heroNext.addEventListener('click', () => { showHeroSlide(heroIndex + 1); startHeroAuto(); });
  heroDots.forEach((dot) => {
    dot.addEventListener('click', () => {
      showHeroSlide(Number(dot.dataset.slide));
      startHeroAuto();
    });
  });

  const heroSection = document.getElementById('home');
  if (heroSection) {
    heroSection.addEventListener('mouseenter', stopHeroAuto);
    heroSection.addEventListener('mouseleave', startHeroAuto);
  }
  startHeroAuto();

  /* ------------------------------------------------------------------------
     4. Service Image Carousels (Hair, Nails, Beauty, Foot Reflexology)
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.carousel-card').forEach((card) => {
    const track = card.querySelector('.carousel-track');
    const images = track ? track.querySelectorAll('img') : [];
    const prevBtn = card.querySelector('.card-prev');
    const nextBtn = card.querySelector('.card-next');
    const dotsWrap = card.querySelector('.carousel-dots');

    if (!track || !images.length || !dotsWrap) return;

    let current = 0;
    const total = images.length;

    // Build pagination dots
    const dots = [];
    for (let i = 0; i < total; i++) {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
      dot.setAttribute('aria-label', `Go to image ${i + 1}`);
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
      dots.push(dot);
    }

    function goTo(index) {
      current = (index + total) % total;
      track.style.transform = `translateX(-${current * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle('active', i === current));
    }

    if (prevBtn) prevBtn.addEventListener('click', () => goTo(current - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => goTo(current + 1));

    // Touch swipe support
    let startX = 0;
    track.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', (e) => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 40) {
        goTo(diff > 0 ? current + 1 : current - 1);
      }
    }, { passive: true });
  });

  /* ------------------------------------------------------------------------
     5. Multi-Card Responsive Sliders (Testimonials & Google Reviews)
     ------------------------------------------------------------------------ */
  function initMultiSlider({ trackId, prevId, nextId, dotsId, dotClass }) {
    const track = document.getElementById(trackId);
    const prevBtn = document.getElementById(prevId);
    const nextBtn = document.getElementById(nextId);
    const dotsWrap = document.getElementById(dotsId);
    if (!track || !dotsWrap) return;

    const cards = Array.from(track.children);
    let currentIndex = 0;

    function getVisibleCount() {
      if (window.innerWidth <= 640) return 1;
      if (window.innerWidth <= 900) return 2;
      return 3;
    }

    function getMaxIndex() {
      return Math.max(0, cards.length - getVisibleCount());
    }

    function buildDots() {
      dotsWrap.innerHTML = '';
      const pages = getMaxIndex() + 1;
      for (let i = 0; i < pages; i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = dotClass + (i === currentIndex ? ' active' : '');
        dot.setAttribute('aria-label', `Page ${i + 1}`);
        dot.addEventListener('click', () => update(i));
        dotsWrap.appendChild(dot);
      }
    }

    function update(newIndex) {
      const maxIndex = getMaxIndex();
      currentIndex = Math.max(0, Math.min(newIndex, maxIndex));

      const cardWidth = cards[0].getBoundingClientRect().width;
      const gap = parseFloat(getComputedStyle(track).gap || '0');
      track.style.transform = `translateX(-${currentIndex * (cardWidth + gap)}px)`;

      Array.from(dotsWrap.children).forEach((d, i) => {
        d.classList.toggle('active', i === currentIndex);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        const maxIndex = getMaxIndex();
        update(currentIndex <= 0 ? maxIndex : currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        const maxIndex = getMaxIndex();
        update(currentIndex >= maxIndex ? 0 : currentIndex + 1);
      });
    }

    window.addEventListener('resize', () => {
      buildDots();
      update(currentIndex);
    });

    buildDots();
    update(0);
  }

  initMultiSlider({
    trackId: 'testimonialsTrack',
    prevId: 'testimonialsPrev',
    nextId: 'testimonialsNext',
    dotsId: 'testimonialsDots',
    dotClass: 'testimonials-dot'
  });

  initMultiSlider({
    trackId: 'googleTrack',
    prevId: 'gPrev',
    nextId: 'gNext',
    dotsId: 'googleDots',
    dotClass: 'g-dot'
  });

  /* ------------------------------------------------------------------------
     6. Appointment Booking Modal
     ------------------------------------------------------------------------ */
  const bookingModal = document.getElementById('bookingModal');
  const closeBookingModal = document.getElementById('closeBookingModal');
  const bookingForm = document.getElementById('bookingForm');
  const bookingService = document.getElementById('bookingService');
  const bookingDate = document.getElementById('bookingDate');
  const bookingSuccess = document.getElementById('bookingSuccess');
  const bookingSuccessMsg = document.getElementById('bookingSuccessMsg');
  const resetBookingBtn = document.getElementById('resetBookingBtn');

  if (bookingDate) {
    const today = new Date().toISOString().split('T')[0];
    bookingDate.min = today;
    bookingDate.value = today;
  }

  function openBookingModal(preselectValue) {
    if (!bookingModal) return;
    setDrawerOpen(false);
    if (bookingForm && bookingSuccess) {
      bookingForm.hidden = false;
      bookingSuccess.hidden = true;
    }
    if (preselectValue && bookingService) {
      const match = Array.from(bookingService.options).find(
        (opt) => opt.value.toLowerCase() === preselectValue.toLowerCase()
      );
      if (match) {
        bookingService.value = match.value;
      }
    }
    bookingModal.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.hidden = true;
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-open-booking]').forEach((trigger) => {
    trigger.addEventListener('click', (e) => {
      e.preventDefault();
      openBookingModal(trigger.getAttribute('data-open-booking') || '');
    });
  });

  document.querySelectorAll('[data-claim-offer]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      openBookingModal(trigger.getAttribute('data-claim-offer') || '');
    });
  });

  if (closeBookingModal) {
    closeBookingModal.addEventListener('click', () => closeModal(bookingModal));
  }

  if (resetBookingBtn) {
    resetBookingBtn.addEventListener('click', () => closeModal(bookingModal));
  }

  if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
      if (e.target === bookingModal) closeModal(bookingModal);
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('bookingName').value.trim();
      const service = bookingService.value;
      const date = bookingDate.value;
      if (bookingSuccessMsg) {
        bookingSuccessMsg.textContent = `Thank you, ${name}! Your request for "${service}" on ${date} at Moriss Salon has been logged. Our front desk will call you shortly to confirm your slot.`;
      }
      bookingForm.hidden = true;
      bookingSuccess.hidden = false;
      bookingForm.reset();
      if (bookingDate) bookingDate.value = new Date().toISOString().split('T')[0];
    });
  }

  /* ------------------------------------------------------------------------
     7. Policy Info Modal (Privacy, Terms, Cancellation & Refund)
     ------------------------------------------------------------------------ */
  const policyModal = document.getElementById('policyModal');
  const policyModalTitle = document.getElementById('policyModalTitle');
  const policyModalBody = document.getElementById('policyModalBody');
  const closePolicyModal = document.getElementById('closePolicyModal');
  const okPolicyBtn = document.getElementById('okPolicyBtn');

  const policyContent = {
    'Privacy Policy':
      'Moriss Salon respects your privacy. Your name, contact number, and appointment preferences are used solely to schedule your salon services and share booking confirmations.',
    'Terms & Conditions':
      'Special offer prices apply strictly to online bookings made through Moriss Salon. Combo packages are valid for 12 months from the date of purchase.',
    'Cancellation & Refund':
      'Appointments may be rescheduled or cancelled up to 4 hours before your scheduled time at no charge. Contact us at 09611081879 for assistance.'
  };

  document.querySelectorAll('[data-policy-modal]').forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const title = link.getAttribute('data-policy-modal');
      if (policyModalTitle) policyModalTitle.textContent = title;
      if (policyModalBody) policyModalBody.textContent = policyContent[title] || '';
      if (policyModal) {
        policyModal.hidden = false;
        document.body.style.overflow = 'hidden';
      }
    });
  });

  [closePolicyModal, okPolicyBtn].forEach((btn) => {
    if (btn) btn.addEventListener('click', () => closeModal(policyModal));
  });

  if (policyModal) {
    policyModal.addEventListener('click', (e) => {
      if (e.target === policyModal) closeModal(policyModal);
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeModal(bookingModal);
      closeModal(policyModal);
      setDrawerOpen(false);
    }
  });
})();
