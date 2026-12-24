/* ==========================================================================
   Jhonson Notary — Interactive & Scroll-Triggered Animations (Lightweight)
   ========================================================================== */

(function () {
  'use strict';

  var prefersReducedMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Scroll-Triggered Reveals (Fade Up, Text Reveal, Doc Slide, Stagger, Fade & Scale) */
  var animatedNodes = document.querySelectorAll('[data-anim]');

  function revealImmediately() {
    animatedNodes.forEach(function (el) {
      el.classList.add('is-visible');
    });
  }

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealImmediately();
  } else {
    var observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
        rootMargin: '0px 0px -32px 0px'
      }
    );

    animatedNodes.forEach(function (el) {
      observer.observe(el);
    });

    // Ensure hero above-the-fold elements reveal smoothly on initial paint
    requestAnimationFrame(function () {
      document.querySelectorAll('.hero-section [data-anim]').forEach(function (el) {
        el.classList.add('is-visible');
      });
    });
  }

  /* 2. Subtle Parallax Background (Hero & About Network Sections) */
  var parallaxLayers = document.querySelectorAll('[data-parallax]');
  if (!prefersReducedMotion && parallaxLayers.length > 0) {
    var ticking = false;

    function updateParallax() {
      var vh = window.innerHeight || 800;
      parallaxLayers.forEach(function (layer) {
        var parent = layer.parentElement;
        if (!parent) return;
        var rect = parent.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;

        var speed = parseFloat(layer.getAttribute('data-parallax')) || 0.12;
        var progress = (vh / 2 - (rect.top + rect.height / 2)) / vh;
        var offset = Math.max(-22, Math.min(22, progress * 120 * speed));
        layer.style.setProperty('--parallax-y', offset.toFixed(2) + 'px');
      });
      ticking = false;
    }

    window.addEventListener(
      'scroll',
      function () {
        if (!ticking) {
          requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
    updateParallax();
  }

  /* 3. Sticky Header Shadow & Active Nav Underline */
  var header = document.getElementById('site-header');
  var navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));

  function onScrollHeader() {
    if (header) {
      header.classList.toggle('is-scrolled', window.scrollY > 12);
    }

    var scrollPos = window.scrollY + 130;
    var activeId = 'home';
    sections.forEach(function (sec) {
      if (sec.offsetTop <= scrollPos) {
        activeId = sec.id;
      }
    });

    navLinks.forEach(function (link) {
      var href = link.getAttribute('href');
      link.classList.toggle('active', href === '#' + activeId);
    });
  }

  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  /* 4. Mobile Navigation Drawer */
  var mobileToggle = document.getElementById('mobile-toggle');
  var mobileDrawer = document.getElementById('mobile-drawer');

  function setMobileMenu(open) {
    if (!mobileToggle || !mobileDrawer) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    document.body.classList.toggle('menu-open', open);
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', function () {
      var willOpen = !mobileDrawer.classList.contains('is-open');
      setMobileMenu(willOpen);
    });

    mobileDrawer.querySelectorAll('a, button').forEach(function (item) {
      item.addEventListener('click', function () {
        setMobileMenu(false);
      });
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024 && mobileDrawer.classList.contains('is-open')) {
        setMobileMenu(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setMobileMenu(false);
      }
    });
  }

  /* 5. Client Portal Interactive Tabs */
  var portalTabs = document.querySelectorAll('.portal-tab');
  var portalContent = document.getElementById('portal-tab-content');
  var tabData = {
    sessions: [
      { name: 'Statutory Declaration — Ontario', meta: 'Completed • Toronto, ON', status: 'Sealed', cls: 'status-approved' },
      { name: 'Minor Travel Consent Letter', meta: 'Scheduled • Today, 2:30 PM EST', status: 'ID Verified', cls: 'status-verified' },
      { name: 'Real Estate Closing Affidavit', meta: 'Awaiting Signature • Vancouver, BC', status: 'Pending', cls: 'status-pending' }
    ],
    vault: [
      { name: 'Certified True Copy — Passport.pdf', meta: 'Archived • AES-256 Encrypted', status: 'Verified', cls: 'status-approved' },
      { name: 'Power of Attorney — Property.pdf', meta: 'Archived • 10-Year Retention', status: 'Sealed', cls: 'status-approved' },
      { name: 'IRCC Letter of Explanation.pdf', meta: 'Draft Ready • Calgary, AB', status: 'Ready', cls: 'status-verified' }
    ],
    esign: [
      { name: 'Corporate Resolution #2026-04', meta: '3 of 3 Signers Verified (KBA)', status: 'Completed', cls: 'status-approved' },
      { name: 'Commercial Lease Addendum', meta: 'Signed by Landlord & Tenant', status: 'Audit Ready', cls: 'status-verified' },
      { name: 'Vendor NDA — Montreal, QC', meta: 'Awaiting Counter-Signature', status: 'In Progress', cls: 'status-pending' }
    ]
  };

  if (portalTabs.length && portalContent) {
    portalTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        portalTabs.forEach(function (t) { t.classList.remove('active'); });
        tab.classList.add('active');
        var rows = tabData[tab.getAttribute('data-tab')] || tabData.sessions;
        portalContent.innerHTML = rows
          .map(function (row) {
            return (
              '<div class="session-row">' +
                '<div>' +
                  '<div class="session-name">' + row.name + '</div>' +
                  '<div class="session-date">' + row.meta + '</div>' +
                '</div>' +
                '<span class="badge-status ' + row.cls + '">' + row.status + '</span>' +
              '</div>'
            );
          })
          .join('');
      });
    });
  }

  /* 6. FAQ Accordion */
  var faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach(function (item) {
    var trigger = item.querySelector('.faq-trigger');
    var panel = item.querySelector('.faq-panel');
    if (!trigger || !panel) return;

    trigger.addEventListener('click', function () {
      var isOpen = item.classList.contains('is-open');
      faqItems.forEach(function (other) {
        other.classList.remove('is-open');
        var otherTrigger = other.querySelector('.faq-trigger');
        var otherPanel = other.querySelector('.faq-panel');
        if (otherTrigger) otherTrigger.setAttribute('aria-expanded', 'false');
        if (otherPanel) otherPanel.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add('is-open');
        trigger.setAttribute('aria-expanded', 'true');
        panel.style.maxHeight = panel.scrollHeight + 'px';
      }
    });
  });

  /* 7. Booking Modal & Form Submissions */
  var modal = document.getElementById('booking-modal');
  var modalClose = document.getElementById('modal-close');
  var openButtons = document.querySelectorAll('.js-open-booking');

  function openModal() {
    if (!modal) return;
    modal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  openButtons.forEach(function (btn) {
    btn.addEventListener('click', openModal);
  });

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && modal.classList.contains('is-open')) {
      closeModal();
    }
  });

  function wireForm(formId, confirmationId) {
    var form = document.getElementById(formId);
    var confirmBox = document.getElementById(confirmationId);
    if (!form || !confirmBox) return;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      confirmBox.classList.add('is-visible');
      form.reset();
    });
  }

  wireForm('inline-booking-form', 'inline-form-confirmation');
  wireForm('modal-booking-form', 'modal-form-confirmation');
})();
