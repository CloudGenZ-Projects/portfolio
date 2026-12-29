/* ==========================================================================
   BORIS BARBER SHOP — Interactive Scripts
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const cursorGlow = document.getElementById('cursorGlow');

  // ------------------------------------------------------------------------
  // 1. Scroll Progress Bar, Header Glassmorphism & Active Nav Highlighting
  // ------------------------------------------------------------------------
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link, .drawer-nav .drawer-link');
  const sections = ['home', 'about', 'services', 'book', 'locations']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateOnScroll() {
    const scrollY = window.scrollY || window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(scrollY / docHeight, 1) : 0;

    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${progress})`;
    }

    if (header) {
      header.classList.toggle('scrolled', scrollY > 24);
    }

    // Active section detection
    let currentId = 'home';
    const offset = 140;
    for (const section of sections) {
      if (scrollY >= section.offsetTop - offset) {
        currentId = section.id;
      }
    }

    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', updateOnScroll, { passive: true });
  updateOnScroll();

  // ------------------------------------------------------------------------
  // 2. Ambient Cursor Glow (Desktop pointer devices)
  // ------------------------------------------------------------------------
  if (cursorGlow && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      cursorGlow.style.opacity = '1';
      cursorGlow.style.left = `${e.clientX}px`;
      cursorGlow.style.top = `${e.clientY}px`;
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      cursorGlow.style.opacity = '0';
    });
  }

  // ------------------------------------------------------------------------
  // 3. Responsive Mobile & Tablet Drawer
  // ------------------------------------------------------------------------
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerBackdrop = document.getElementById('drawerBackdrop');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');

  function openDrawer() {
    if (!mobileDrawer || !drawerBackdrop || !hamburgerBtn) return;
    drawerBackdrop.hidden = false;
    requestAnimationFrame(() => {
      drawerBackdrop.classList.add('open');
      mobileDrawer.classList.add('open');
    });
    hamburgerBtn.setAttribute('aria-expanded', 'true');
    mobileDrawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('drawer-open');
  }

  function closeDrawer() {
    if (!mobileDrawer || !drawerBackdrop || !hamburgerBtn) return;
    drawerBackdrop.classList.remove('open');
    mobileDrawer.classList.remove('open');
    hamburgerBtn.setAttribute('aria-expanded', 'false');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('drawer-open');
    setTimeout(() => {
      if (!mobileDrawer.classList.contains('open')) {
        drawerBackdrop.hidden = true;
      }
    }, 320);
  }

  hamburgerBtn?.addEventListener('click', () => {
    const isOpen = hamburgerBtn.getAttribute('aria-expanded') === 'true';
    isOpen ? closeDrawer() : openDrawer();
  });

  drawerCloseBtn?.addEventListener('click', closeDrawer);
  drawerBackdrop?.addEventListener('click', closeDrawer);

  document.querySelectorAll('.drawer-link, .drawer-cta').forEach((el) => {
    el.addEventListener('click', closeDrawer);
  });

  // ------------------------------------------------------------------------
  // 4. Scroll Reveal & Stat Counter Animations
  // ------------------------------------------------------------------------
  const revealElements = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-stagger');
  const counters = document.querySelectorAll('.counter');
  const counted = new WeakSet();

  function animateCounter(el) {
    if (counted.has(el)) return;
    counted.add(el);

    const target = parseInt(el.dataset.target || '0', 10);
    const duration = target > 100 ? 1600 : 1000;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target).toLocaleString();
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toString();
      }
    }

    requestAnimationFrame(step);
  }

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach((c) => counterObserver.observe(c));
  } else {
    revealElements.forEach((el) => el.classList.add('is-visible'));
    counters.forEach((c) => {
      c.textContent = c.dataset.target || '0';
    });
  }

  // Subtle 3D tilt on Stat Cards (Desktop)
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('[data-tilt]').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(700px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg) translateY(-5px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  // ------------------------------------------------------------------------
  // 5. Service Quick-Select -> Booking Form
  // ------------------------------------------------------------------------
  const serviceSelect = document.getElementById('serviceSelect');
  document.querySelectorAll('[data-select-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const chosen = link.getAttribute('data-select-service');
      if (serviceSelect && chosen) {
        serviceSelect.value = chosen;
        serviceSelect.parentElement?.classList.add('pulse-highlight');
        setTimeout(() => {
          serviceSelect.parentElement?.classList.remove('pulse-highlight');
        }, 1200);
      }
    });
  });

  // ------------------------------------------------------------------------
  // 6. Booking Form: Dynamic Time Slots, Validation & Confirmation Modal
  // ------------------------------------------------------------------------
  const bookingForm = document.getElementById('bookingForm');
  const fullNameInput = document.getElementById('fullName');
  const phoneInput = document.getElementById('phoneNumber');
  const branchSelect = document.getElementById('branchSelect');
  const dateInput = document.getElementById('bookingDate');
  const timeSlotSelect = document.getElementById('timeSlot');
  const formFeedback = document.getElementById('formFeedback');

  const bookingModal = document.getElementById('bookingModal');
  const modalSummary = document.getElementById('modalSummary');
  const closeModalBtn = document.getElementById('closeModalBtn');

  // Set minimum selectable date to today
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  const availableSlots = [
    '10:00 AM',
    '11:00 AM',
    '12:30 PM',
    '02:00 PM',
    '03:30 PM',
    '05:00 PM',
    '06:30 PM',
    '08:00 PM',
    '09:00 PM',
  ];

  function populateTimeSlots() {
    if (!branchSelect || !dateInput || !timeSlotSelect) return;
    const hasBranch = branchSelect.value !== '';
    const hasDate = dateInput.value !== '';

    if (hasBranch && hasDate) {
      timeSlotSelect.disabled = false;
      timeSlotSelect.innerHTML = '<option value="" disabled selected>Select a time slot</option>';
      availableSlots.forEach((slot) => {
        const opt = document.createElement('option');
        opt.value = slot;
        opt.textContent = slot;
        timeSlotSelect.appendChild(opt);
      });
    } else {
      timeSlotSelect.disabled = true;
      timeSlotSelect.innerHTML = '<option value="" disabled selected>Select branch &amp; date first</option>';
    }
  }

  branchSelect?.addEventListener('change', populateTimeSlots);
  dateInput?.addEventListener('change', populateTimeSlots);

  function clearErrors() {
    if (formFeedback) formFeedback.textContent = '';
    document.querySelectorAll('.input-wrap.has-error').forEach((wrap) => {
      wrap.classList.remove('has-error');
    });
  }

  function openModal(summaryText) {
    if (!bookingModal || !modalSummary) return;
    modalSummary.textContent = summaryText;
    bookingModal.hidden = false;
    requestAnimationFrame(() => {
      bookingModal.classList.add('open');
    });
    document.body.classList.add('modal-open');
  }

  function closeModal() {
    if (!bookingModal) return;
    bookingModal.classList.remove('open');
    document.body.classList.remove('modal-open');
    setTimeout(() => {
      if (!bookingModal.classList.contains('open')) {
        bookingModal.hidden = true;
      }
    }, 300);
  }

  closeModalBtn?.addEventListener('click', closeModal);
  bookingModal?.addEventListener('click', (e) => {
    if (e.target === bookingModal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeModal();
    }
  });

  bookingForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    clearErrors();

    const name = fullNameInput?.value.trim() || '';
    const phone = phoneInput?.value.trim() || '';
    const branch = branchSelect?.value || '';
    const date = dateInput?.value || '';
    const slot = timeSlotSelect?.value || '';
    const service = serviceSelect?.value || 'Haircut';

    const errors = [];
    if (name.length < 2) {
      fullNameInput?.closest('.input-wrap')?.classList.add('has-error');
      errors.push('full name');
    }
    if (phone.replace(/\D/g, '').length < 7) {
      phoneInput?.closest('.input-wrap')?.classList.add('has-error');
      errors.push('valid phone number');
    }
    if (!branch) {
      branchSelect?.closest('.input-wrap')?.classList.add('has-error');
      errors.push('branch');
    }
    if (!date) {
      dateInput?.closest('.input-wrap')?.classList.add('has-error');
      errors.push('date');
    }
    if (!slot) {
      timeSlotSelect?.closest('.input-wrap')?.classList.add('has-error');
      errors.push('time slot');
    }

    if (errors.length > 0) {
      if (formFeedback) {
        formFeedback.textContent = `Please provide a ${errors.join(', ')}.`;
      }
      return;
    }

    openModal(
      `Thanks, ${name}! Your ${service} appointment at ${branch} is reserved for ${date} at ${slot}. We'll confirm on ${phone}.`
    );

    bookingForm.reset();
    populateTimeSlots();
  });
});
