/* ==========================================================================
   JHONS SALON — Hair Salon Theme 2
   Pure Vanilla JS: Responsive Navbar, Hero Slider, Tabs, Modals & Booking
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. RESPONSIVE MOBILE & TABLET NAVBAR DRAWER
     ------------------------------------------------------------------------ */
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');
  const drawerBackdrop = document.getElementById('drawerBackdrop');

  const setDrawerOpen = (open) => {
    if (!mobileDrawer || !hamburgerBtn) return;
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    hamburgerBtn.setAttribute('aria-expanded', String(open));
    if (drawerBackdrop) drawerBackdrop.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      setDrawerOpen(!mobileDrawer.classList.contains('is-open'));
    });
  }
  if (drawerCloseBtn) {
    drawerCloseBtn.addEventListener('click', () => setDrawerOpen(false));
  }
  if (drawerBackdrop) {
    drawerBackdrop.addEventListener('click', () => setDrawerOpen(false));
  }
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll('a, button[data-open-modal]').forEach((el) => {
      el.addEventListener('click', () => setDrawerOpen(false));
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024 && mobileDrawer && mobileDrawer.classList.contains('is-open')) {
      setDrawerOpen(false);
    }
  });

  /* ------------------------------------------------------------------------
     2. HERO SLIDER
     ------------------------------------------------------------------------ */
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dot');
  const heroPrev = document.getElementById('heroPrev');
  const heroNext = document.getElementById('heroNext');
  let currentSlide = 0;
  let slideTimer = null;

  const goToSlide = (index) => {
    if (slides.length === 0) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
  };

  const resetTimer = () => {
    if (slideTimer) clearInterval(slideTimer);
    slideTimer = setInterval(() => goToSlide(currentSlide + 1), 6000);
  };

  if (slides.length > 1) {
    if (heroPrev) heroPrev.addEventListener('click', () => { goToSlide(currentSlide - 1); resetTimer(); });
    if (heroNext) heroNext.addEventListener('click', () => { goToSlide(currentSlide + 1); resetTimer(); });
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        goToSlide(Number(dot.dataset.slide));
        resetTimer();
      });
    });
    resetTimer();
  }

  /* ------------------------------------------------------------------------
     3. ABOUT US SUB-TABS & READ MORE TOGGLE
     ------------------------------------------------------------------------ */
  const aboutTabs = document.querySelectorAll('.about-tab');
  aboutTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      aboutTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const target = tab.dataset.aboutTab;
      if (target === 'awards') {
        document.getElementById('awards')?.scrollIntoView({ behavior: 'smooth' });
      } else if (target === 'associates') {
        document.getElementById('associates')?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  const readMoreBtn = document.getElementById('readMoreStoryBtn');
  const storyExtra = document.getElementById('storyExtra');
  if (readMoreBtn && storyExtra) {
    readMoreBtn.addEventListener('click', () => {
      const isHidden = storyExtra.hidden;
      storyExtra.hidden = !isHidden;
      readMoreBtn.textContent = isHidden ? 'Read less −' : 'Read more +';
    });
  }

  /* ------------------------------------------------------------------------
     4. MODALS (Finder, Gents/Ladies Services, Collection, Video)
     ------------------------------------------------------------------------ */
  const openModal = (id) => {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeAllModals = () => {
    document.querySelectorAll('.modal-backdrop.is-open').forEach((m) => {
      m.classList.remove('is-open');
      m.setAttribute('aria-hidden', 'true');
    });
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-open-modal]').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.openModal));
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

  // Gents & Ladies Service Menu Modal
  const serviceCatalog = {
    Gents: [
      { name: 'Signature Precision Haircut & Styling', price: '$45' },
      { name: 'Royal Beard Sculpt & Hot Towel Ritual', price: '$30' },
      { name: 'Ammonia-Free Hair Colour & Gloss', price: '$65' },
      { name: 'Detox Scalp Spa & Keratin Treatment', price: '$95' }
    ],
    Ladies: [
      { name: 'Creative Director Cut & Signature Blowdry', price: '$75' },
      { name: 'Dimensional Balayage & Olaplex Bond Care', price: '$185' },
      { name: 'Keratin Smooth & Silk Infusion', price: '$210' },
      { name: 'Bridal Hair, Draping & Luxury Makeup', price: '$320' }
    ]
  };

  const serviceModalTitle = document.getElementById('serviceModalTitle');
  const serviceModalList = document.getElementById('serviceModalList');
  document.querySelectorAll('[data-service-gender]').forEach((panel) => {
    panel.addEventListener('click', () => {
      const gender = panel.dataset.serviceGender;
      if (serviceModalTitle) serviceModalTitle.textContent = `Jhons Salon — ${gender} Services`;
      if (serviceModalList) {
        serviceModalList.innerHTML = (serviceCatalog[gender] || [])
          .map((item) => `<div class="service-row"><span>${item.name}</span><strong>${item.price}</strong></div>`)
          .join('');
      }
      openModal('serviceModal');
    });
  });

  // Salon Finder Filter
  const branches = [
    { city: 'Kuala Lumpur', name: 'Jhons Salon — Pavilion Flagship', address: 'Bukit Bintang, Kuala Lumpur · 10am–9pm' },
    { city: 'New Delhi', name: 'Jhons Salon — Cyber Hub Studio', address: 'DLF CyberHub, NCR · 10am–9pm' },
    { city: 'Mumbai', name: 'Jhons Salon — Seawoods Grand Central', address: 'Navi Mumbai · 10am–9pm' },
    { city: 'Dubai', name: 'Jhons Salon — Downtown Promenade', address: 'Dubai Mall District · 10am–10pm' }
  ];
  const finderFilter = document.getElementById('finderCityFilter');
  const finderList = document.getElementById('finderList');

  const renderBranches = (city) => {
    if (!finderList) return;
    const filtered = city === 'all' ? branches : branches.filter((b) => b.city === city);
    finderList.innerHTML = filtered
      .map(
        (b) => `
      <div class="finder-item">
        <div>
          <strong>${b.name}</strong><br/>
          <small>${b.address}</small>
        </div>
        <a href="#appointment" class="btn-header-gold" onclick="document.querySelectorAll('.modal-backdrop.is-open').forEach(m=>m.classList.remove('is-open')); document.body.style.overflow='';">Book</a>
      </div>`
      )
      .join('');
  };

  if (finderFilter) {
    finderFilter.addEventListener('change', () => renderBranches(finderFilter.value));
    renderBranches('all');
  }

  /* ------------------------------------------------------------------------
     5. APPOINTMENT BOOKING FORM
     ------------------------------------------------------------------------ */
  const apptForm = document.getElementById('apptForm');
  const apptSuccess = document.getElementById('apptSuccess');
  const apptSuccessMsg = document.getElementById('apptSuccessMsg');
  const apptResetBtn = document.getElementById('apptResetBtn');

  if (apptForm && apptSuccess && apptSuccessMsg) {
    apptForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('apptName').value;
      const city = document.getElementById('apptCity').value;
      const loc = document.getElementById('apptLocation').value;
      const date = document.getElementById('apptDate').value;
      const time = document.getElementById('apptTime').value;

      apptForm.hidden = true;
      apptSuccess.hidden = false;
      apptSuccessMsg.textContent = `Thank you, ${name}! Your appointment at Jhons Salon (${loc}, ${city}) on ${date} at ${time} is reserved.`;
    });

    if (apptResetBtn) {
      apptResetBtn.addEventListener('click', () => {
        apptForm.reset();
        apptSuccess.hidden = true;
        apptForm.hidden = false;
      });
    }
  }
})();
