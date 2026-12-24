/* ==========================================================================
   SHOTER STUDIO — THEME 5 INTERACTIVE ENGINE
   ========================================================================== */
(() => {
  'use strict';

  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('done'), 260);
  });
  setTimeout(() => preloader.classList.add('done'), 1400);

  // Word-by-word hero headline stagger
  const heroHeadline = document.getElementById('heroHeadline');
  if (heroHeadline) {
    const words = heroHeadline.textContent.trim().split(/\s+/);
    heroHeadline.innerHTML = words
      .map((w, i) => `<span class="word" style="animation-delay:${i * 75}ms">${w}</span>`)
      .join(' ');
  }

  // Mobile drawer
  const mobileToggle = document.getElementById('mobileToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  function setDrawer(open) {
    mobileDrawer.classList.toggle('open', open);
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }
  mobileToggle.addEventListener('click', () => setDrawer(!mobileDrawer.classList.contains('open')));
  document.querySelectorAll('[data-drawer-link]').forEach((a) => a.addEventListener('click', () => setDrawer(false)));

  // Scroll progress & active nav indicator
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = document.querySelectorAll('.desktop-nav a');
  window.addEventListener('scroll', () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    scrollProgress.style.width = `${max > 0 ? Math.min(100, (y / max) * 100) : 0}%`;
    let active = 'home';
    ['home', 'services', 'portfolio', 'about', 'packages', 'contact'].forEach((id) => {
      const sec = document.getElementById(id);
      if (sec && sec.getBoundingClientRect().top <= 140) active = id;
    });
    navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${active}`));
  }, { passive: true });

  // Hero project slider
  const heroSlides = [
    { num: '01 • WEDDING PHOTOGRAPHY', title: 'The wedding of one couple in the middle of the forest.', desc: 'Digital medium-format paired with 35mm analog film for natural, warm skin tones and timeless grain.' },
    { num: '02 • PRE-WEDDING STORY', title: 'Golden hour coastal walk across sunlit meadows.', desc: 'Movement-led couple portraiture with calm direction and natural ambient light.' },
    { num: '03 • DESTINATION ELOPEMENT', title: 'Intimate vows framed by dramatic mountain mist.', desc: 'Documentary storytelling and 4K cinema trailers crafted across Europe and North America.' }
  ];
  const heroImgs = document.querySelectorAll('#heroMedia img');
  const heroMeta = document.getElementById('heroSlideMeta');
  let slideIdx = 0;
  function showSlide(i) {
    slideIdx = (i + heroImgs.length) % heroImgs.length;
    heroImgs.forEach((img, idx) => img.classList.toggle('active', idx === slideIdx));
    const s = heroSlides[slideIdx];
    heroMeta.innerHTML = `<span>${s.num}</span><h3>${s.title}</h3><p>${s.desc}</p>`;
  }
  document.getElementById('heroPrev').addEventListener('click', () => showSlide(slideIdx - 1));
  document.getElementById('heroNext').addEventListener('click', () => showSlide(slideIdx + 1));

  // Service strip accordions
  document.querySelectorAll('.service-strip').forEach((strip) => {
    strip.addEventListener('click', () => strip.classList.toggle('open'));
  });

  // Portfolio works + category filter + 3D tilt + lightbox
  const works = [
    { cat: 'wedding', label: 'Wedding', title: 'Surya & Aisha Wedding', loc: 'Lake Como, Italy', img: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=900&q=85' },
    { cat: 'portrait', label: 'Portrait', title: 'Studio Editorial Portrait', loc: 'San Francisco Studio', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85' },
    { cat: 'commercial', label: 'Commercial', title: 'Autumn Atelier Lookbook', loc: 'Paris, France', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=85' },
    { cat: 'product', label: 'Product', title: 'Solis Horology Macro', loc: 'Zurich Studio', img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85' },
    { cat: 'wedding', label: 'Wedding', title: 'Meadow Promise Vows', loc: 'Cotswolds, UK', img: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=900&q=85' },
    { cat: 'commercial', label: 'Commercial', title: 'Architectural Light Study', loc: 'Kyoto, Japan', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85' }
  ];
  const worksGrid = document.getElementById('worksGrid');
  const lightbox = document.getElementById('lightbox');
  const lbTitle = document.getElementById('lbTitle');
  const lbBody = document.getElementById('lbBody');
  let activeCat = 'all';

  function renderWorks() {
    const items = activeCat === 'all' ? works : works.filter((w) => w.cat === activeCat);
    worksGrid.innerHTML = items.map((w, i) => `
      <article class="work-card anim fade-scale" data-idx="${i}" tabindex="0">
        <img src="${w.img}" alt="${w.title}" loading="lazy" decoding="async" />
        <div class="work-overlay">
          <span class="work-cat">${w.label} &bull; ${w.loc}</span>
          <h3 class="work-title">${w.title}</h3>
        </div>
      </article>
    `).join('');

    worksGrid.querySelectorAll('.work-card').forEach((card, i) => {
      const item = items[i];
      card.addEventListener('click', () => {
        lbTitle.textContent = item.title;
        lbBody.innerHTML = `<img src="${item.img}" alt="${item.title}" style="width:100%; max-height:65dvh; object-fit:cover; border-radius:4px;" /><p style="margin:12px 0 0; color:var(--ink-muted);">${item.label} &bull; ${item.loc}</p>`;
        lightbox.classList.add('open');
      });
      if (window.matchMedia('(pointer: fine)').matches) {
        card.addEventListener('mousemove', (e) => {
          const r = card.getBoundingClientRect();
          const x = ((e.clientX - r.left) / r.width - 0.5) * 6;
          const y = ((e.clientY - r.top) / r.height - 0.5) * -6;
          card.style.transform = `perspective(700px) rotateX(${y}deg) rotateY(${x}deg) translateY(-4px)`;
        });
        card.addEventListener('mouseleave', () => { card.style.transform = ''; });
      }
    });
    observe(worksGrid.querySelectorAll('.anim'));
  }

  document.querySelectorAll('#filterRow .filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('#filterRow .filter-btn').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeCat = btn.getAttribute('data-cat');
      renderWorks();
    });
  });

  // Reel modals
  function openReel() {
    lbTitle.textContent = 'Shoter Studio — 4K Cinema Showreel';
    lbBody.innerHTML = `<img src="https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=85" alt="Showreel still" style="width:100%; border-radius:4px;" /><p style="margin:12px 0 0; color:var(--ink-muted);">4K 24fps wedding &amp; commercial cinema highlights filmed on Leica &amp; Sony FX6.</p>`;
    lightbox.classList.add('open');
  }
  document.getElementById('openReelBtn').addEventListener('click', openReel);
  document.getElementById('openReelBtn2').addEventListener('click', openReel);
  document.getElementById('lbClose').addEventListener('click', () => lightbox.classList.remove('open'));
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) lightbox.classList.remove('open'); });

  // Testimonials crossfade
  const testimonials = [
    { quote: '“Shoter captured our forest wedding with effortless warmth. Every frame feels alive and completely unposed.”', author: 'Surya & Aisha — Wedding Photography' },
    { quote: '“Our product campaign looked like a print magazine spread—crisp lighting, fast turnaround, zero stress.”', author: 'Solis Horology — Commercial Brand' },
    { quote: '“Both our engagement walk and wedding film exceeded every expectation. Worth every single penny.”', author: 'Elena & Marcus — Wedding + 4K Film' }
  ];
  let tIdx = 0;
  const testiQuote = document.getElementById('testiQuote');
  const testiAuthor = document.getElementById('testiAuthor');
  function renderTesti(next) {
    tIdx = (next + testimonials.length) % testimonials.length;
    testiQuote.style.opacity = '0';
    setTimeout(() => {
      testiQuote.textContent = testimonials[tIdx].quote;
      testiAuthor.textContent = testimonials[tIdx].author;
      testiQuote.style.opacity = '1';
    }, 180);
  }
  renderTesti(0);
  document.getElementById('testiPrev').addEventListener('click', () => renderTesti(tIdx - 1));
  document.getElementById('testiNext').addEventListener('click', () => renderTesti(tIdx + 1));

  // Button ripple micro-interaction
  document.querySelectorAll('.ripple-btn').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      const wave = document.createElement('span');
      wave.className = 'ripple-wave';
      const rect = btn.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      wave.style.width = wave.style.height = `${size}px`;
      wave.style.left = `${e.clientX - rect.left - size / 2}px`;
      wave.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(wave);
      setTimeout(() => wave.remove(), 600);
    });
  });

  // Subtle desktop cursor follower
  const cursor = document.getElementById('cursorFollower');
  if (cursor && window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    window.addEventListener('mousemove', (e) => {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    }, { passive: true });
    document.querySelectorAll('a, button, .work-card, .service-strip').forEach((el) => {
      el.addEventListener('mouseenter', () => cursor.classList.add('active'));
      el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
    });
  }

  // Booking form
  document.getElementById('bookingForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fName').value.trim();
    const email = document.getElementById('fEmail').value.trim();
    const date = document.getElementById('fDate').value;
    const service = document.getElementById('fService').value;
    const status = document.getElementById('formStatus');
    if (!name || !email || !date || !service) {
      status.textContent = 'Please complete all required fields marked with *.';
      return;
    }
    status.textContent = `Thank you, ${name}. Your ${service} enquiry for ${date} has been received!`;
    e.target.reset();
  });

  // Intersection Observer scroll reveals (low threshold + scroll fallback so nothing stays hidden)
  let io = null;
  function revealVisibleFallback() {
    const vh = window.innerHeight || 800;
    document.querySelectorAll('.anim:not(.is-visible)').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 60) {
        el.classList.add('is-visible');
      }
    });
  }

  function observe(nodes) {
    if (!nodes || !nodes.length) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }
    if (!io) {
      io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.01, rootMargin: '80px 0px' });
    }
    nodes.forEach((n, idx) => {
      n.style.transitionDelay = `${Math.min(idx * 55, 240)}ms`;
      io.observe(n);
    });
    revealVisibleFallback();
  }

  window.addEventListener('scroll', revealVisibleFallback, { passive: true });
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024 && mobileDrawer.classList.contains('open')) {
      setDrawer(false);
    }
    revealVisibleFallback();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (mobileDrawer.classList.contains('open')) setDrawer(false);
      if (lightbox.classList.contains('open')) lightbox.classList.remove('open');
    }
  });

  renderWorks();
  observe(document.querySelectorAll('.anim'));
})();
