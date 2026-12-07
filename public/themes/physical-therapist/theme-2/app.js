(function () {
  const C = window.PT_CONTENT;
  const appRoot = document.getElementById("appRoot");
  const navLinks = document.getElementById("navLinks");
  const mobileToggle = document.getElementById("mobileToggle");
  const footerEl = document.getElementById("siteFooter");

  let activeCleanups = [];

  function getRoute() {
    const raw = window.location.hash.replace(/^#/, "");
    return raw || "/";
  }

  function navigate(route) {
    window.location.hash = "#" + route;
  }

  function setActiveNav(route) {
    const links = navLinks.querySelectorAll("a[data-route]");
    links.forEach((a) => {
      const r = a.getAttribute("data-route");
      const match = r === "/" ? route === "/" : route === r || route.startsWith(r + "/");
      a.classList.toggle("active", match);
    });
    navLinks.classList.remove("open");
  }

  mobileToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });

  function renderFooter() {
    footerEl.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div class="footer-col">
            <a href="#/" class="brand" style="margin-bottom:1rem;">
              <span class="brand-mark"><i class="fa-solid fa-wave-square"></i></span>
              <span class="brand-text">
                <strong>${C.clinic.name}</strong>
                <small>${C.clinic.tagline}</small>
              </span>
            </a>
            <p style="color:var(--text-muted);font-size:0.9rem;max-width:34ch;">${C.clinic.shortDescription}</p>
          </div>
          <div class="footer-col">
            <h4>Quick Links</h4>
            <ul class="footer-links">
              <li><a href="#/">Home</a></li>
              <li><a href="#/about">About Us</a></li>
              <li><a href="#/services">Our Services</a></li>
              <li><a href="#/conditions">Conditions We Treat</a></li>
              <li><a href="#/team">Our Team</a></li>
              <li><a href="#/resources">Patient Resources</a></li>
              <li><a href="#/faqs">FAQs</a></li>
              <li><a href="#/contact">Contact Us</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Our Services</h4>
            <ul class="footer-links">
              <li><a href="#/services/orthopedic-therapy">Orthopedic Therapy</a></li>
              <li><a href="#/services/sports-rehabilitation">Sports Rehabilitation</a></li>
              <li><a href="#/services/neurological-rehabilitation">Neurological Rehabilitation</a></li>
              <li><a href="#/services/post-surgical-rehabilitation">Post-Surgical Rehabilitation</a></li>
              <li><a href="#/services/pediatric-therapy">Pediatric Therapy</a></li>
              <li><a href="#/services/geriatric-therapy">Geriatric Therapy</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Legal &amp; Policies</h4>
            <ul class="footer-links">
              <li><a href="#/privacy-policy">Privacy Policy</a></li>
              <li><a href="#/privacy-policy">Terms &amp; Conditions</a></li>
              <li><a href="#/privacy-policy">Medical Disclaimer</a></li>
              <li><a href="#/privacy-policy">Appointment Policy</a></li>
              <li><a href="#/blog">Health Blog</a></li>
              <li><a href="#/facility">Our Facility</a></li>
            </ul>
          </div>
        </div>
        <div class="disclaimer-box">
          <strong style="color:#e2e8f0;">Medical Disclaimer:</strong> ${C.clinic.medicalDisclaimer}
        </div>
        <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;color:var(--text-muted);font-size:0.82rem;">
          <span>&copy; ${new Date().getFullYear()} ${C.clinic.name}. All rights reserved.</span>
          <span>${C.clinic.tagline}</span>
        </div>
      </div>
    `;
  }

  function initCarousel(rootEl, total, autoMs = 5000) {
    if (!rootEl) return;
    let idx = 0;
    const track = rootEl.querySelector("[data-track]");
    const dots = rootEl.querySelectorAll("[data-dot]");
    const prev = rootEl.querySelector("[data-prev]");
    const next = rootEl.querySelector("[data-next]");

    function update() {
      if (track) track.style.transform = `translateX(-${idx * 100}%)`;
      dots.forEach((d, i) => d.classList.toggle("active", i === idx));
    }

    if (prev) prev.addEventListener("click", () => { idx = (idx - 1 + total) % total; update(); });
    if (next) next.addEventListener("click", () => { idx = (idx + 1) % total; update(); });
    dots.forEach((d, i) => d.addEventListener("click", () => { idx = i; update(); }));

    if (autoMs > 0) {
      const timer = setInterval(() => { idx = (idx + 1) % total; update(); }, autoMs);
      activeCleanups.push(() => clearInterval(timer));
    }
  }

  function initCardCarousel(rootEl, totalItems) {
    if (!rootEl) return;
    let idx = 0;
    const track = rootEl.querySelector("[data-card-track]");
    const prev = rootEl.querySelector("[data-card-prev]");
    const next = rootEl.querySelector("[data-card-next]");

    function getStepPct() {
      return window.innerWidth <= 1024 ? 100 : 50;
    }

    function update() {
      const maxIdx = window.innerWidth <= 1024 ? totalItems - 1 : Math.max(0, totalItems - 2);
      if (idx > maxIdx) idx = 0;
      if (idx < 0) idx = maxIdx;
      const slideWidth = rootEl.querySelector(".card-carousel-slide")?.offsetWidth || 0;
      const gap = 20;
      if (track) track.style.transform = `translateX(-${idx * (slideWidth + gap)}px)`;
    }

    if (prev) prev.addEventListener("click", () => { idx--; update(); });
    if (next) next.addEventListener("click", () => { idx++; update(); });
    window.addEventListener("resize", update);
    activeCleanups.push(() => window.removeEventListener("resize", update));
  }

  function initReveals() {
    const els = document.querySelectorAll(".reveal");
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible");
            obs.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    els.forEach((el) => obs.observe(el));
    activeCleanups.push(() => obs.disconnect());
  }

  function serviceCardHTML(s) {
    return `
      <a href="#/services/${s.slug}" class="glass-card service-card reveal">
        <div class="service-thumb">
          <img src="${s.homeImage}" alt="${s.title}" onerror="ptImgError(this)" loading="lazy" />
        </div>
        <div class="service-body">
          <h3>${s.title}</h3>
          <p>${s.homeSummary}</p>
          <div class="tag-row">
            ${s.homeTags.map((t) => `<span class="tag">${t}</span>`).join("")}
          </div>
          <span class="card-link">Explore Service <i class="fa-solid fa-arrow-right"></i></span>
        </div>
      </a>
    `;
  }

  function renderHome() {
    const featured = C.homeServicesSection.featuredSlugs
      .map((slug) => C.services.find((s) => s.slug === slug))
      .filter(Boolean);

    appRoot.innerHTML = `
      <!-- SECTION 01: HERO -->
      <section class="hero">
        <div class="container">
          <div class="hero-grid">
            <div>
              <span class="eyebrow"><i class="fa-solid fa-bolt"></i> Next-Gen Physical Rehabilitation</span>
              <h1 class="hero-title">${C.hero.headline}</h1>
              <p class="hero-sub">${C.hero.subheadline}</p>
              <p class="hero-support">${C.hero.supportingContent}</p>
              <div class="hero-ctas">
                <a href="#/appointment" class="btn btn-primary">${C.hero.primaryCta} <i class="fa-solid fa-calendar-check"></i></a>
                <a href="#/services" class="btn btn-outline">${C.hero.secondaryCta} <i class="fa-solid fa-compass"></i></a>
              </div>
              <div class="trust-grid">
                ${C.hero.trustIndicators.map((t) => `<div class="trust-pill"><i class="fa-solid fa-circle-check"></i><span>${t}</span></div>`).join("")}
              </div>
            </div>

            <div class="carousel-shell hero-carousel" id="heroCarousel">
              <div class="carousel-track" data-track>
                ${C.hero.images
                  .map(
                    (img) => `
                  <div class="carousel-slide">
                    <img src="${img.url}" alt="${img.alt}" onerror="ptImgError(this)" />
                    <div class="carousel-overlay">
                      <span class="carousel-caption">${img.caption}</span>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>
              <div style="position:absolute;bottom:54px;right:16px;z-index:5;" class="carousel-controls">
                <button class="carousel-btn" data-prev aria-label="Previous slide"><i class="fa-solid fa-chevron-left"></i></button>
                <button class="carousel-btn" data-next aria-label="Next slide"><i class="fa-solid fa-chevron-right"></i></button>
              </div>
              <div class="carousel-dots">
                ${C.hero.images.map((_, i) => `<button class="carousel-dot ${i === 0 ? "active" : ""}" data-dot="${i}" aria-label="Slide ${i + 1}"></button>`).join("")}
              </div>
            </div>
          </div>

          <div class="telemetry-bar reveal">
            <div class="telemetry-item">
              <span class="telemetry-val" data-count="10">0</span>
              <span class="telemetry-label">Specialized Rehab Disciplines</span>
            </div>
            <div class="telemetry-item">
              <span class="telemetry-val">1 : 1</span>
              <span class="telemetry-label">Dedicated Therapist Sessions</span>
            </div>
            <div class="telemetry-item">
              <span class="telemetry-val" data-count="6">0</span>
              <span class="telemetry-label">Stage Clinical Protocol</span>
            </div>
            <div class="telemetry-item">
              <span class="telemetry-val" data-count="18">0</span>
              <span class="telemetry-label">Targeted Conditions Treated</span>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 02: INTRODUCTION -->
      <section class="section">
        <div class="container">
          <div class="glass-card reveal" style="padding:2.5rem;">
            <span class="eyebrow">Clinical Philosophy</span>
            <h2 class="section-title">${C.introduction.heading}</h2>
            <div class="grid-3" style="margin-top:1.5rem;">
              ${C.introduction.paragraphs.map((p) => `<p style="color:var(--text-muted);">${p}</p>`).join("")}
            </div>
            <div style="margin-top:2rem;">
              <a href="#/approach" class="btn btn-outline">${C.introduction.cta} <i class="fa-solid fa-arrow-right"></i></a>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 03: OUR SERVICES -->
      <section class="section">
        <div class="container">
          <div class="section-head reveal">
            <div>
              <span class="eyebrow">03 // Our Services</span>
              <h2 class="section-title">${C.homeServicesSection.heading}</h2>
              <p class="section-desc">${C.homeServicesSection.description}</p>
            </div>
            <a href="#/services" class="btn btn-outline">${C.homeServicesSection.cta} <i class="fa-solid fa-grid-2"></i></a>
          </div>
          <div class="grid-3">
            ${featured.map(serviceCardHTML).join("")}
          </div>
        </div>
      </section>

      <!-- SECTION 04: CONDITIONS WE TREAT -->
      <section class="section">
        <div class="container">
          <div class="glass-card reveal" style="padding:2.5rem;">
            <span class="eyebrow">04 // Conditions We Treat</span>
            <h2 class="section-title">${C.conditionsSection.heading}</h2>
            <p class="section-desc">${C.conditionsSection.description}</p>
            <div class="condition-chips">
              ${C.conditionsSection.homeConditions.map((c) => `<span class="condition-chip"><i class="fa-solid fa-crosshairs"></i>${c}</span>`).join("")}
            </div>
            <a href="#/conditions" class="btn btn-primary">${C.conditionsSection.cta} <i class="fa-solid fa-arrow-right"></i></a>
          </div>
        </div>
      </section>

      <!-- SECTION 05: WHY CHOOSE US -->
      <section class="section">
        <div class="container">
          <div class="section-head reveal">
            <div>
              <span class="eyebrow">05 // Why Choose Us</span>
              <h2 class="section-title">${C.whyChooseUs.heading}</h2>
              <p class="section-desc">${C.whyChooseUs.content.join(" ")}</p>
            </div>
          </div>
          <div class="grid-3">
            ${C.whyChooseUs.advantages
              .map(
                (a) => `
              <div class="glass-card reveal">
                <span class="adv-num">ADVANTAGE // ${a.num}</span>
                <h3 style="font-family:var(--font-display);font-size:1.2rem;margin-bottom:0.5rem;">${a.title}</h3>
                <p style="color:var(--text-muted);font-size:0.93rem;">${a.description}</p>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- SECTION 06: OUR TREATMENT APPROACH -->
      <section class="section">
        <div class="container">
          <div class="section-head reveal">
            <div>
              <span class="eyebrow">06 // Our Treatment Approach</span>
              <h2 class="section-title">${C.approach.heading}</h2>
            </div>
            <a href="#/approach" class="btn btn-outline">Full Methodology <i class="fa-solid fa-arrow-right"></i></a>
          </div>
          <div class="approach-split">
            <div class="step-list reveal" id="approachSteps">
              ${C.approach.homeSteps
                .map(
                  (st, i) => `
                <div class="step-item ${i === 0 ? "active" : ""}" data-step="${i}">
                  <h4><span class="step-badge">${st.step}</span> ${st.title}</h4>
                  <p>${st.description}</p>
                </div>`
                )
                .join("")}
            </div>
            <div class="carousel-shell reveal" id="approachCarousel">
              <div class="carousel-track" data-track>
                ${C.approach.images
                  .map(
                    (url, i) => `
                  <div class="carousel-slide">
                    <img src="${url}" alt="Treatment approach phase ${i + 1}" style="width:100%;height:460px;object-fit:cover;display:block;" onerror="ptImgError(this)" />
                  </div>`
                  )
                  .join("")}
              </div>
              <div style="position:absolute;bottom:54px;right:16px;z-index:5;" class="carousel-controls">
                <button class="carousel-btn" data-prev aria-label="Prev"><i class="fa-solid fa-chevron-left"></i></button>
                <button class="carousel-btn" data-next aria-label="Next"><i class="fa-solid fa-chevron-right"></i></button>
              </div>
              <div class="carousel-dots">
                ${C.approach.images.map((_, i) => `<button class="carousel-dot ${i === 0 ? "active" : ""}" data-dot="${i}"></button>`).join("")}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 12: PREMIUM CLINIC MODULES CAROUSEL -->
      <section class="section">
        <div class="container">
          <div class="section-head reveal">
            <div>
              <span class="eyebrow">Clinic Infrastructure &amp; Programs</span>
              <h2 class="section-title">Facility, Exercise Library &amp; Specialized Care</h2>
            </div>
            <div class="carousel-controls">
              <button class="carousel-btn" id="modPrev" aria-label="Previous"><i class="fa-solid fa-chevron-left"></i></button>
              <button class="carousel-btn" id="modNext" aria-label="Next"><i class="fa-solid fa-chevron-right"></i></button>
            </div>
          </div>
          <div class="card-carousel-wrap reveal" id="modulesCarousel">
            <div class="card-carousel-viewport">
              <div class="card-carousel-track" data-card-track>
                ${C.premiumSections
                  .map(
                    (m) => `
                  <div class="card-carousel-slide glass-card" style="padding:0;overflow:hidden;">
                    <img src="${m.image}" alt="${m.title}" style="width:100%;height:220px;object-fit:cover;display:block;" onerror="ptImgError(this)" />
                    <div style="padding:1.5rem;">
                      <span class="tag" style="margin-bottom:0.6rem;display:inline-block;">${m.subtitle}</span>
                      <h3 style="font-family:var(--font-display);font-size:1.3rem;margin-bottom:0.5rem;">${m.title}</h3>
                      <p style="color:var(--text-muted);font-size:0.92rem;margin-bottom:1rem;">${m.description}</p>
                      <div class="tag-row">${m.highlights.map((h) => `<span class="tag">${h}</span>`).join("")}</div>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 07: MEET OUR TEAM -->
      <section class="section">
        <div class="container">
          <div class="section-head reveal">
            <div>
              <span class="eyebrow">07 // Meet Our Team</span>
              <h2 class="section-title">${C.team.heading}</h2>
              <p class="section-desc">${C.team.description}</p>
            </div>
            <a href="#/team" class="btn btn-outline">${C.team.cta} <i class="fa-solid fa-users"></i></a>
          </div>
          <div class="glass-card team-card reveal">
            <img src="${C.team.image}" alt="${C.team.members[0].name}" class="team-photo" onerror="ptImgError(this)" />
            <div>
              <span class="tag" style="margin-bottom:0.65rem;display:inline-block;">${C.team.members[0].qualifications}</span>
              <h3 style="font-family:var(--font-display);font-size:1.65rem;margin-bottom:0.2rem;">${C.team.members[0].name}</h3>
              <p style="color:var(--cyan);font-weight:600;margin-bottom:0.9rem;">${C.team.members[0].role}</p>
              <p style="color:var(--text-muted);margin-bottom:1.1rem;">${C.team.members[0].bio}</p>
              <div class="tag-row">
                ${C.team.members[0].specializations.map((sp) => `<span class="tag">${sp}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 08: PATIENT TESTIMONIALS -->
      <section class="section">
        <div class="container">
          <div class="section-head reveal">
            <div>
              <span class="eyebrow">08 // Patient Testimonials</span>
              <h2 class="section-title">${C.testimonials.heading}</h2>
              <p class="section-desc">${C.testimonials.introduction}</p>
            </div>
          </div>
          <div class="carousel-shell reveal" id="testiCarousel" style="padding:2.25rem;">
            <div class="carousel-track" data-track>
              ${C.testimonials.items
                .map(
                  (t) => `
                <div class="carousel-slide" style="padding:0.5rem 0;">
                  <i class="fa-solid fa-quote-left" style="font-size:2rem;color:var(--cyan);margin-bottom:1rem;display:block;"></i>
                  <p style="font-size:1.35rem;font-family:var(--font-display);line-height:1.4;margin-bottom:1.25rem;">"${t.quote}"</p>
                  <div style="display:flex;align-items:center;gap:0.75rem;">
                    <span class="tag">${t.program}</span>
                    <span style="color:var(--text-muted);font-size:0.9rem;">— ${t.patient}</span>
                  </div>
                </div>`
                )
                .join("")}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:1.5rem;flex-wrap:wrap;gap:1rem;">
              <small style="color:var(--text-muted);">${C.testimonials.note}</small>
              <div class="carousel-controls">
                <button class="carousel-btn" data-prev aria-label="Prev testimonial"><i class="fa-solid fa-chevron-left"></i></button>
                <button class="carousel-btn" data-next aria-label="Next testimonial"><i class="fa-solid fa-chevron-right"></i></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 09: FINAL CTA -->
      <section class="section">
        <div class="container">
          <div class="glass-card reveal" style="padding:3rem;text-align:center;border-color:var(--border-glow);">
            <h2 class="section-title">${C.finalCta.heading}</h2>
            <p class="section-desc" style="margin:0 auto 2rem;">${C.finalCta.description}</p>
            <a href="#/appointment" class="btn btn-primary">${C.finalCta.cta} <i class="fa-solid fa-arrow-right"></i></a>
          </div>
        </div>
      </section>
    `;

    initCarousel(document.getElementById("heroCarousel"), C.hero.images.length, 5500);
    initCarousel(document.getElementById("approachCarousel"), C.approach.images.length, 6000);
    initCarousel(document.getElementById("testiCarousel"), C.testimonials.items.length, 6500);

    // Connect modules carousel buttons
    const modCarousel = document.getElementById("modulesCarousel");
    if (modCarousel) {
      let mIdx = 0;
      const track = modCarousel.querySelector("[data-card-track]");
      const updateMod = () => {
        const max = window.innerWidth <= 1024 ? C.premiumSections.length - 1 : C.premiumSections.length - 2;
        if (mIdx > max) mIdx = 0;
        if (mIdx < 0) mIdx = max;
        const w = modCarousel.querySelector(".card-carousel-slide")?.offsetWidth || 0;
        track.style.transform = `translateX(-${mIdx * (w + 20)}px)`;
      };
      document.getElementById("modPrev")?.addEventListener("click", () => { mIdx--; updateMod(); });
      document.getElementById("modNext")?.addEventListener("click", () => { mIdx++; updateMod(); });
    }

    // Approach step click sync
    document.querySelectorAll("#approachSteps .step-item").forEach((el) => {
      el.addEventListener("click", () => {
        document.querySelectorAll("#approachSteps .step-item").forEach((x) => x.classList.remove("active"));
        el.classList.add("active");
      });
    });

    // Telemetry count-up
    document.querySelectorAll("[data-count]").forEach((el) => {
      const target = parseInt(el.dataset.count, 10);
      let curr = 0;
      const step = Math.max(1, Math.ceil(target / 20));
      const iv = setInterval(() => {
        curr += step;
        if (curr >= target) { curr = target; clearInterval(iv); }
        el.textContent = curr;
      }, 35);
      activeCleanups.push(() => clearInterval(iv));
    });
  }

  function renderAbout() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="hero-grid">
            <div>
              <span class="eyebrow">About Us</span>
              <h1 class="hero-title">${C.about.headline}</h1>
              <p class="hero-sub">${C.about.subheading}</p>
            </div>
            <div class="carousel-shell" id="aboutCarousel">
              <div class="carousel-track" data-track>
                ${C.about.heroImages.map((u, i) => `<div class="carousel-slide"><img src="${u}" alt="Clinic about ${i + 1}" style="width:100%;height:360px;object-fit:cover;display:block;" onerror="ptImgError(this)" /></div>`).join("")}
              </div>
              <div class="carousel-dots">
                ${C.about.heroImages.map((_, i) => `<button class="carousel-dot ${i === 0 ? "active" : ""}" data-dot="${i}"></button>`).join("")}
              </div>
            </div>
          </div>

          <div class="glass-card reveal" style="margin-top:3rem;padding:2.5rem;">
            <span class="eyebrow">Who We Are</span>
            <h2 class="section-title">${C.about.whoWeAreHeading}</h2>
            <div class="grid-2" style="margin-top:1.25rem;">
              ${C.about.whoWeAreParagraphs.map((p) => `<p style="color:var(--text-muted);">${p}</p>`).join("")}
            </div>
          </div>

          <div class="grid-2" style="margin-top:2rem;">
            <div class="glass-card reveal">
              <span class="eyebrow">${C.about.missionHeading}</span>
              <p style="font-size:1.08rem;color:#e2e8f0;">${C.about.missionText}</p>
            </div>
            <div class="glass-card reveal">
              <span class="eyebrow">${C.about.visionHeading}</span>
              <p style="font-size:1.08rem;color:#e2e8f0;">${C.about.visionText}</p>
            </div>
          </div>

          <div style="margin-top:3.5rem;">
            <span class="eyebrow">Our Core Values</span>
            <h2 class="section-title">Principles That Guide Every Session</h2>
            <div class="grid-3" style="margin-top:1.5rem;">
              ${C.about.coreValues
                .map(
                  (v) => `
                <div class="glass-card reveal">
                  <h3 style="font-family:var(--font-display);font-size:1.2rem;color:var(--cyan);margin-bottom:0.45rem;">${v.title}</h3>
                  <p style="color:var(--text-muted);font-size:0.94rem;">${v.description}</p>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>
    `;
    initCarousel(document.getElementById("aboutCarousel"), C.about.heroImages.length, 5000);
  }

  function renderServices() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <span class="eyebrow">All Rehabilitation Services</span>
          <h1 class="section-title">${C.homeServicesSection.heading}</h1>
          <p class="section-desc" style="margin-bottom:2.5rem;">${C.homeServicesSection.description}</p>
          <div class="grid-3">
            ${C.services.map(serviceCardHTML).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderServiceDetail(slug) {
    const s = C.services.find((item) => item.slug === slug) || C.services[0];
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <a href="#/services" class="btn btn-outline btn-sm" style="margin-bottom:1.5rem;"><i class="fa-solid fa-arrow-left"></i> All Services</a>
          <div class="hero-grid">
            <div>
              <span class="eyebrow">Service ${s.id} // ${s.title}</span>
              <h1 class="hero-title">${s.headline}</h1>
              ${s.description.map((p) => `<p class="hero-support">${p}</p>`).join("")}
              <a href="#/appointment" class="btn btn-primary">Book ${s.shortTitle} <i class="fa-solid fa-calendar-check"></i></a>
            </div>
            <div class="carousel-shell">
              <img src="${s.detailImage}" alt="${s.title}" style="width:100%;height:420px;object-fit:cover;display:block;" onerror="ptImgError(this)" />
            </div>
          </div>

          <div class="grid-3" style="margin-top:3rem;">
            <div class="glass-card reveal">
              <h3 style="font-family:var(--font-display);color:var(--cyan);margin-bottom:1rem;">${s.list1Title}</h3>
              <ul style="list-style:none;display:flex;flex-direction:column;gap:0.55rem;color:#e2e8f0;">
                ${s.list1Items.map((i) => `<li><i class="fa-solid fa-check" style="color:var(--emerald);margin-right:0.5rem;"></i>${i}</li>`).join("")}
              </ul>
            </div>
            <div class="glass-card reveal">
              <h3 style="font-family:var(--font-display);color:var(--cyan);margin-bottom:1rem;">${s.list2Title}</h3>
              <ul style="list-style:none;display:flex;flex-direction:column;gap:0.55rem;color:#e2e8f0;">
                ${s.list2Items.map((i) => `<li><i class="fa-solid fa-bolt" style="color:var(--cyan);margin-right:0.5rem;"></i>${i}</li>`).join("")}
              </ul>
            </div>
            <div class="glass-card reveal">
              <h3 style="font-family:var(--font-display);color:var(--cyan);margin-bottom:1rem;">${s.list3Title}</h3>
              <ul style="list-style:none;display:flex;flex-direction:column;gap:0.55rem;color:#e2e8f0;">
                ${s.list3Items.map((i) => `<li><i class="fa-solid fa-bullseye" style="color:var(--emerald);margin-right:0.5rem;"></i>${i}</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderConditions() {
    const categories = ["All", ...new Set(C.conditionsPage.items.map((i) => i.category))];
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <span class="eyebrow">Conditions We Treat</span>
          <h1 class="section-title">${C.conditionsPage.heading}</h1>
          <p class="section-desc" style="margin-bottom:1.75rem;">${C.conditionsPage.introduction}</p>
          <div class="filter-row" id="condFilters">
            ${categories.map((cat, idx) => `<button class="filter-btn ${idx === 0 ? "active" : ""}" data-cat="${cat}">${cat}</button>`).join("")}
          </div>
          <div class="grid-3" id="condGrid"></div>
          <div class="disclaimer-box" style="margin-top:2.5rem;">${C.conditionsPage.disclaimer}</div>
        </div>
      </section>
    `;
    const grid = document.getElementById("condGrid");
    function draw(cat) {
      const list = cat === "All" ? C.conditionsPage.items : C.conditionsPage.items.filter((i) => i.category === cat);
      grid.innerHTML = list
        .map(
          (c) => `
        <div class="glass-card">
          <span class="tag" style="margin-bottom:0.65rem;display:inline-block;">${c.category}</span>
          <h3 style="font-family:var(--font-display);font-size:1.25rem;margin-bottom:0.5rem;">${c.name}</h3>
          <p style="color:var(--text-muted);font-size:0.93rem;">${c.description}</p>
        </div>`
        )
        .join("");
    }
    draw("All");
    document.querySelectorAll("#condFilters .filter-btn").forEach((b) => {
      b.addEventListener("click", () => {
        document.querySelectorAll("#condFilters .filter-btn").forEach((x) => x.classList.remove("active"));
        b.classList.add("active");
        draw(b.dataset.cat);
      });
    });
  }

  function renderApproach() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <span class="eyebrow">How It Works</span>
          <h1 class="section-title">${C.approach.pageHeadline}</h1>
          <div class="grid-2" style="margin-top:2rem;">
            ${C.approach.detailedStages
              .map(
                (st) => `
              <div class="glass-card reveal">
                <span class="adv-num">${st.stage}</span>
                <h3 style="font-family:var(--font-display);font-size:1.35rem;margin-bottom:0.5rem;">${st.title}</h3>
                <p style="color:var(--text-muted);margin-bottom:0.75rem;">${st.description}</p>
                ${
                  st.bullets.length
                    ? `<ul style="list-style:none;display:flex;flex-direction:column;gap:0.4rem;color:#e2e8f0;font-size:0.92rem;">
                        ${st.bullets.map((b) => `<li><i class="fa-solid fa-angle-right" style="color:var(--cyan);margin-right:0.45rem;"></i>${b}</li>`).join("")}
                      </ul>`
                    : ""
                }
              </div>`
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderTeam() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <span class="eyebrow">Clinical Leadership</span>
          <h1 class="section-title">${C.team.pageHeadline}</h1>
          <p class="section-desc" style="margin-bottom:2.5rem;">${C.team.pageIntroduction}</p>
          <div style="display:flex;flex-direction:column;gap:1.75rem;">
            ${C.team.members
              .map(
                (m) => `
              <div class="glass-card team-card reveal">
                <img src="${C.team.image}" alt="${m.name}" class="team-photo" onerror="ptImgError(this)" />
                <div>
                  <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:0.75rem;">
                    <span class="tag">${m.qualifications}</span>
                    <span class="tag">${m.experience}</span>
                  </div>
                  <h2 style="font-family:var(--font-display);font-size:1.65rem;">${m.name}</h2>
                  <p style="color:var(--cyan);font-weight:600;margin-bottom:0.8rem;">${m.role}</p>
                  <p style="color:var(--text-muted);margin-bottom:1rem;">${m.bio}</p>
                  <div class="grid-2" style="gap:0.75rem;font-size:0.88rem;color:#cbd5e1;margin-bottom:1rem;">
                    <div><strong>Education:</strong> ${m.education}</div>
                    <div><strong>Certifications:</strong> ${m.certifications}</div>
                    <div><strong>Clinical Interest:</strong> ${m.interests}</div>
                    <div><strong>Languages Spoken:</strong> ${m.languages}</div>
                    <div style="grid-column:1/-1;"><strong>Professional Memberships:</strong> ${m.memberships}</div>
                  </div>
                  <div class="tag-row">${m.specializations.map((sp) => `<span class="tag">${sp}</span>`).join("")}</div>
                </div>
              </div>`
              )
              .join("")}
          </div>
          <p style="color:var(--text-muted);font-size:0.85rem;margin-top:1.5rem;">${C.team.verificationNote}</p>
        </div>
      </section>
    `;
  }

  function renderFacility() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <span class="eyebrow">Clinic &amp; Specialized Programs</span>
          <h1 class="section-title">Our Facility, Exercise Library &amp; Care Programs</h1>
          <div class="grid-2" style="margin-top:2rem;">
            ${C.premiumSections
              .map(
                (m) => `
              <div class="glass-card reveal" style="padding:0;overflow:hidden;">
                <img src="${m.image}" alt="${m.title}" style="width:100%;height:240px;object-fit:cover;display:block;" onerror="ptImgError(this)" />
                <div style="padding:1.75rem;">
                  <span class="tag" style="margin-bottom:0.6rem;display:inline-block;">${m.subtitle}</span>
                  <h3 style="font-family:var(--font-display);font-size:1.35rem;margin-bottom:0.5rem;">${m.title}</h3>
                  <p style="color:var(--text-muted);margin-bottom:1rem;">${m.description}</p>
                  <div class="tag-row">${m.highlights.map((h) => `<span class="tag">${h}</span>`).join("")}</div>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderResources() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <span class="eyebrow">Patient Resources</span>
          <h1 class="section-title">${C.resources.headline}</h1>
          <p class="section-desc" style="margin-bottom:2.5rem;">${C.resources.introduction}</p>
          <div class="grid-4">
            ${C.resources.categories
              .map(
                (cat) => `
              <div class="glass-card reveal" style="padding:0;overflow:hidden;">
                <img src="${cat.image}" alt="${cat.title}" style="width:100%;height:170px;object-fit:cover;display:block;" onerror="ptImgError(this)" />
                <div style="padding:1.25rem;">
                  <h3 style="font-family:var(--font-display);font-size:1.1rem;margin-bottom:0.45rem;">${cat.title}</h3>
                  <p style="color:var(--text-muted);font-size:0.88rem;">${cat.description}</p>
                </div>
              </div>`
              )
              .join("")}
          </div>
          <div style="margin-top:3.5rem;">
            <div class="section-head">
              <div>
                <span class="eyebrow">Educational Library</span>
                <h2 class="section-title">Featured Health &amp; Rehabilitation Topics</h2>
              </div>
              <a href="#/blog" class="btn btn-outline">Open Blog Directory <i class="fa-solid fa-arrow-right"></i></a>
            </div>
            <div class="grid-3">
              ${C.resources.blogTopics
                .map(
                  (t, idx) => `
                <div class="glass-card reveal">
                  <span class="tag" style="margin-bottom:0.5rem;display:inline-block;">${t.category}</span>
                  <h3 style="font-family:var(--font-display);font-size:1.08rem;margin-bottom:0.4rem;">${idx + 1}. ${t.title}</h3>
                  <small style="color:var(--text-muted);">${t.readTime}</small>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderFaqs() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container" style="max-width:940px;">
          <span class="eyebrow">FAQs</span>
          <h1 class="section-title">Frequently Asked Questions</h1>
          <div class="form-group" style="margin:1.5rem 0 2rem;">
            <input type="text" id="faqSearch" class="form-control" placeholder="Search questions (e.g., referral, surgery, home, clothing)..." />
          </div>
          <div class="faq-list" id="faqList"></div>
        </div>
      </section>
    `;
    const listEl = document.getElementById("faqList");
    function drawFaqs(q = "") {
      const filtered = C.faqs.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
      listEl.innerHTML = filtered
        .map(
          (f, i) => `
        <div class="faq-item ${i === 0 ? "open" : ""}">
          <button class="faq-btn"><span>${f.q}</span><i class="fa-solid fa-chevron-down"></i></button>
          <div class="faq-ans">${f.a}</div>
        </div>`
        )
        .join("");
      listEl.querySelectorAll(".faq-btn").forEach((btn) => {
        btn.addEventListener("click", () => btn.parentElement.classList.toggle("open"));
      });
    }
    drawFaqs();
    document.getElementById("faqSearch").addEventListener("input", (e) => drawFaqs(e.target.value.trim().toLowerCase()));
  }

  function renderAppointment() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="hero-grid" style="margin-bottom:2.5rem;">
            <div>
              <span class="eyebrow">Appointment Booking</span>
              <h1 class="hero-title">${C.appointment.headline}</h1>
              <p class="hero-sub">${C.appointment.description}</p>
            </div>
            <div class="carousel-shell">
              <img src="${C.appointment.image}" alt="First physical therapy session" style="width:100%;height:300px;object-fit:cover;display:block;" onerror="ptImgError(this)" />
            </div>
          </div>

          <div class="glass-card">
            <form id="apptForm" class="form-grid">
              <div class="form-group"><label>Full Name *</label><input required class="form-control" type="text" placeholder="Enter your full name" /></div>
              <div class="form-group"><label>Phone Number *</label><input required class="form-control" type="tel" placeholder="+1 (555) 000-0000" /></div>
              <div class="form-group"><label>Email Address *</label><input required class="form-control" type="email" placeholder="you@example.com" /></div>
              <div class="form-group"><label>Date of Birth</label><input class="form-control" type="date" /></div>
              <div class="form-group"><label>Preferred Appointment Date *</label><input required class="form-control" type="date" /></div>
              <div class="form-group"><label>Preferred Time</label><input class="form-control" type="time" /></div>
              <div class="form-group">
                <label>Select Treatment Service *</label>
                <select required class="form-control">
                  <option value="">Choose a treatment service...</option>
                  ${C.appointment.servicesOptions.map((o) => `<option value="${o}">${o}</option>`).join("")}
                </select>
              </div>
              <div class="form-group">
                <label>Preferred Contact Method</label>
                <select class="form-control">
                  <option>Phone</option>
                  <option>WhatsApp</option>
                  <option>Email</option>
                </select>
              </div>
              <div class="form-group">
                <label>Have You Received Previous Treatment?</label>
                <select class="form-control"><option>No</option><option>Yes</option></select>
              </div>
              <div class="form-group">
                <label>Are You Recovering From Surgery?</label>
                <select class="form-control"><option>No</option><option>Yes</option></select>
              </div>
              <div class="form-group full"><label>Describe Your Concern</label><textarea class="form-control" placeholder="Tell us about your symptoms, goals, or injury..."></textarea></div>
              <div class="form-group full">
                <button type="submit" class="btn btn-primary">${C.appointment.submitText} <i class="fa-solid fa-paper-plane"></i></button>
              </div>
            </form>
            <div id="apptConfirm" class="alert-success" style="display:none;"></div>
          </div>
        </div>
      </section>
    `;
    document.getElementById("apptForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const box = document.getElementById("apptConfirm");
      box.textContent = C.appointment.confirmationMessage;
      box.style.display = "block";
      e.target.reset();
    });
  }

  function renderContact() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <span class="eyebrow">Contact Us</span>
          <h1 class="section-title">${C.contact.headline}</h1>
          <p class="section-desc" style="margin-bottom:2.5rem;">${C.contact.description}</p>
          <div class="grid-2">
            <div class="glass-card" style="display:flex;flex-direction:column;gap:1.15rem;">
              <h3 style="font-family:var(--font-display);font-size:1.35rem;">Clinic Information</h3>
              <div><strong style="color:var(--cyan);">Clinic Address:</strong><br/><span style="color:var(--text-muted);">${C.clinic.address}</span></div>
              <div><strong style="color:var(--cyan);">Phone:</strong><br/><span style="color:var(--text-muted);">${C.clinic.phone}</span></div>
              <div><strong style="color:var(--cyan);">Email:</strong><br/><span style="color:var(--text-muted);">${C.clinic.email}</span></div>
              <div><strong style="color:var(--cyan);">WhatsApp:</strong><br/><span style="color:var(--text-muted);">${C.clinic.whatsapp}</span></div>
              <div><strong style="color:var(--cyan);">Working Hours:</strong><br/><span style="color:var(--text-muted);">${C.clinic.hours}</span></div>
            </div>
            <div class="glass-card">
              <form id="contactForm" class="form-grid">
                <div class="form-group"><label>Name *</label><input required class="form-control" type="text" /></div>
                <div class="form-group"><label>Email *</label><input required class="form-control" type="email" /></div>
                <div class="form-group"><label>Phone</label><input class="form-control" type="tel" /></div>
                <div class="form-group"><label>Subject *</label><input required class="form-control" type="text" /></div>
                <div class="form-group full"><label>Message *</label><textarea required class="form-control"></textarea></div>
                <div class="form-group full"><button type="submit" class="btn btn-primary">${C.contact.cta} <i class="fa-solid fa-paper-plane"></i></button></div>
              </form>
              <div id="contactConfirm" class="alert-success" style="display:none;"></div>
            </div>
          </div>
        </div>
      </section>
    `;
    document.getElementById("contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const box = document.getElementById("contactConfirm");
      box.textContent = C.contact.confirmationMessage;
      box.style.display = "block";
      e.target.reset();
    });
  }

  function renderPrivacy() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container" style="max-width:900px;">
          <span class="eyebrow">Legal &amp; Clinic Policies</span>
          <h1 class="section-title">Privacy Policy &amp; Clinical Disclaimers</h1>
          <div style="display:flex;flex-direction:column;gap:1.25rem;margin-top:2rem;">
            <div class="glass-card"><h3 style="font-family:var(--font-display);margin-bottom:0.5rem;">Privacy Policy</h3><p style="color:var(--text-muted);">${C.legal.privacyPolicy}</p></div>
            <div class="glass-card"><h3 style="font-family:var(--font-display);margin-bottom:0.5rem;">Terms &amp; Conditions</h3><p style="color:var(--text-muted);">${C.legal.termsConditions}</p></div>
            <div class="glass-card"><h3 style="font-family:var(--font-display);margin-bottom:0.5rem;">Medical Disclaimer</h3><p style="color:var(--text-muted);">${C.clinic.medicalDisclaimer}</p></div>
            <div class="glass-card"><h3 style="font-family:var(--font-display);margin-bottom:0.5rem;">Appointment Policy</h3><p style="color:var(--text-muted);">${C.legal.appointmentPolicy}</p></div>
          </div>
        </div>
      </section>
    `;
  }

  function render() {
    activeCleanups.forEach((fn) => fn());
    activeCleanups = [];
    const route = getRoute();
    setActiveNav(route);

    if (route === "/" || route === "") renderHome();
    else if (route === "/about") renderAbout();
    else if (route === "/services") renderServices();
    else if (route.startsWith("/services/")) renderServiceDetail(route.replace("/services/", ""));
    else if (route === "/conditions") renderConditions();
    else if (route === "/approach") renderApproach();
    else if (route === "/team") renderTeam();
    else if (route === "/facility") renderFacility();
    else if (route === "/resources" || route === "/blog") renderResources();
    else if (route === "/faqs") renderFaqs();
    else if (route === "/appointment") renderAppointment();
    else if (route === "/contact") renderContact();
    else if (route === "/privacy-policy") renderPrivacy();
    else renderHome();

    window.scrollTo({ top: 0, behavior: "smooth" });
    initReveals();
  }

  renderFooter();
  window.addEventListener("hashchange", render);
  render();
})();
