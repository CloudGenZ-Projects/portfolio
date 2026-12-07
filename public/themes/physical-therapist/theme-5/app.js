(function () {
  const C = window.PT_CONTENT;
  const appRoot = document.getElementById("appRoot");
  const navLinks = document.getElementById("navLinks");
  const mobileToggle = document.getElementById("mobileToggle");
  const footerEl = document.getElementById("siteFooter");
  let cleanups = [];

  mobileToggle.addEventListener("click", () => navLinks.classList.toggle("open"));

  function getRoute() { return window.location.hash.replace(/^#/, "") || "/"; }
  function setNav(route) {
    navLinks.querySelectorAll("a[data-route]").forEach((a) => {
      const r = a.getAttribute("data-route");
      a.classList.toggle("active", r === "/" ? route === "/" : route === r || route.startsWith(r + "/"));
    });
    navLinks.classList.remove("open");
  }

  function initCarousel(id, total, ms = 5500) {
    const el = document.getElementById(id);
    if (!el) return;
    let i = 0;
    const track = el.querySelector("[data-track]");
    const cap = el.querySelector("[data-cap]");
    const caps = el.dataset.caps ? JSON.parse(el.dataset.caps) : [];
    const update = () => {
      if (track) track.style.transform = `translateX(-${i * 100}%)`;
      if (cap && caps[i]) cap.textContent = caps[i];
    };
    el.querySelector("[data-prev]")?.addEventListener("click", () => { i = (i - 1 + total) % total; update(); });
    el.querySelector("[data-next]")?.addEventListener("click", () => { i = (i + 1) % total; update(); });
    if (ms > 0) {
      const t = setInterval(() => { i = (i + 1) % total; update(); }, ms);
      cleanups.push(() => clearInterval(t));
    }
  }

  function initReveals() {
    const obs = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); } }),
      { threshold: 0.08 }
    );
    document.querySelectorAll(".reveal").forEach((el) => obs.observe(el));
    cleanups.push(() => obs.disconnect());
  }

  function renderFooter() {
    footerEl.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <strong style="font-family:var(--font-serif);font-size:1.35rem;">${C.clinic.name}</strong>
            <p style="color:#5eead4;font-weight:600;margin:0.35rem 0 0.75rem;">${C.clinic.tagline}</p>
            <p style="color:#cbd5e1;font-size:0.9rem;">${C.clinic.shortDescription}</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#/">Home</a></li><li><a href="#/about">About Us</a></li><li><a href="#/services">Our Services</a></li>
              <li><a href="#/conditions">Conditions We Treat</a></li><li><a href="#/team">Our Team</a></li><li><a href="#/resources">Patient Resources</a></li>
              <li><a href="#/faqs">FAQs</a></li><li><a href="#/contact">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4>Our Services</h4>
            <ul>
              <li><a href="#/services/orthopedic-therapy">Orthopedic Therapy</a></li><li><a href="#/services/sports-rehabilitation">Sports Rehabilitation</a></li>
              <li><a href="#/services/neurological-rehabilitation">Neurological Rehabilitation</a></li><li><a href="#/services/post-surgical-rehabilitation">Post-Surgical Rehabilitation</a></li>
              <li><a href="#/services/pediatric-therapy">Pediatric Therapy</a></li><li><a href="#/services/geriatric-therapy">Geriatric Therapy</a></li>
            </ul>
          </div>
          <div>
            <h4>Legal &amp; Clinic</h4>
            <ul>
              <li><a href="#/privacy-policy">Privacy Policy</a></li><li><a href="#/privacy-policy">Terms &amp; Conditions</a></li>
              <li><a href="#/privacy-policy">Medical Disclaimer</a></li><li><a href="#/privacy-policy">Appointment Policy</a></li>
              <li><a href="#/facility">Our Facility</a></li><li><a href="#/blog">Blog</a></li>
            </ul>
          </div>
        </div>
        <div style="padding:1rem 1.25rem;background:rgba(255,255,255,0.06);border-radius:16px;font-size:0.82rem;color:#cbd5e1;margin-bottom:1.25rem;">
          <strong>Medical Disclaimer:</strong> ${C.clinic.medicalDisclaimer}
        </div>
        <div style="font-size:0.82rem;color:#94a3b8;display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
          <span>&copy; ${new Date().getFullYear()} ${C.clinic.name}</span><span>${C.clinic.tagline}</span>
        </div>
      </div>
    `;
  }

  function serviceCard(s) {
    return `
      <a href="#/services/${s.slug}" class="warm-card reveal" style="text-decoration:none;color:inherit;padding:0;overflow:hidden;display:flex;flex-direction:column;">
        <img src="${s.homeImage}" alt="${s.title}" style="width:100%;height:205px;object-fit:cover;display:block;" onerror="ptImgError(this)" loading="lazy" />
        <div style="padding:1.5rem;display:flex;flex-direction:column;flex:1;">
          <h3 style="font-family:var(--font-serif);font-size:1.3rem;margin-bottom:0.45rem;">${s.title}</h3>
          <p style="color:var(--muted);font-size:0.93rem;flex:1;margin-bottom:1rem;">${s.homeSummary}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.9rem;">
            ${s.homeTags.map((t) => `<span style="font-size:0.75rem;padding:0.22rem 0.65rem;border-radius:999px;background:var(--sage-soft);color:var(--teal-dark);font-weight:600;">${t}</span>`).join("")}
          </div>
          <span style="color:var(--teal);font-weight:700;font-size:0.88rem;">Learn More &rarr;</span>
        </div>
      </a>
    `;
  }

  function renderHome() {
    const featured = C.homeServicesSection.featuredSlugs.map((sl) => C.services.find((x) => x.slug === sl)).filter(Boolean);
    appRoot.innerHTML = `
      <!-- SECTION 01: HERO -->
      <section class="container">
        <div class="hero-grid">
          <div>
            <span class="badge-pill"><i class="fa-solid fa-hand-holding-heart"></i> Compassionate Rehabilitation</span>
            <h1 class="h1-craft">${C.hero.headline}</h1>
            <p style="font-size:1.12rem;font-weight:600;margin-bottom:0.8rem;">${C.hero.subheadline}</p>
            <p style="color:var(--muted);margin-bottom:1.75rem;">${C.hero.supportingContent}</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.85rem;">
              <a href="#/appointment" class="btn-craft btn-teal">${C.hero.primaryCta} <i class="fa-solid fa-calendar-check"></i></a>
              <a href="#/services" class="btn-craft btn-soft">${C.hero.secondaryCta}</a>
            </div>
            <div class="trust-pills">
              ${C.hero.trustIndicators.map((t) => `<span class="trust-pill"><i class="fa-solid fa-circle-check"></i> ${t}</span>`).join("")}
            </div>
          </div>
          <div class="craft-carousel" id="heroCraft" data-caps='${JSON.stringify(C.hero.images.map((i) => i.caption))}'>
            <div class="carousel-track" data-track>
              ${C.hero.images.map((im) => `<div class="carousel-slide"><img src="${im.url}" alt="${im.alt}" onerror="ptImgError(this)" /></div>`).join("")}
            </div>
            <div class="carousel-bar">
              <span data-cap style="font-family:var(--font-serif);font-weight:600;">${C.hero.images[0].caption}</span>
              <div style="display:flex;gap:0.4rem;"><button class="round-btn" data-prev><i class="fa-solid fa-chevron-left"></i></button><button class="round-btn" data-next><i class="fa-solid fa-chevron-right"></i></button></div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 02: INTRODUCTION -->
      <section class="section section-white">
        <div class="container">
          <div class="warm-card reveal" style="background:var(--sage-soft);padding:2.5rem;">
            <span class="badge-pill" style="background:#fff;">Introduction</span>
            <h2 class="h2-craft">${C.introduction.heading}</h2>
            <div class="grid-3" style="margin:1.5rem 0 2rem;">
              ${C.introduction.paragraphs.map((p) => `<p style="color:var(--ink);">${p}</p>`).join("")}
            </div>
            <a href="#/approach" class="btn-craft btn-teal">${C.introduction.cta} <i class="fa-solid fa-arrow-right"></i></a>
          </div>
        </div>
      </section>

      <!-- SECTION 03: SERVICES -->
      <section class="section">
        <div class="container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;margin-bottom:2rem;">
            <div>
              <span class="badge-pill">Our Services</span>
              <h2 class="h2-craft">${C.homeServicesSection.heading}</h2>
              <p style="color:var(--muted);max-width:65ch;">${C.homeServicesSection.description}</p>
            </div>
            <a href="#/services" class="btn-craft btn-soft">${C.homeServicesSection.cta}</a>
          </div>
          <div class="grid-3">${featured.map(serviceCard).join("")}</div>
        </div>
      </section>

      <!-- SECTION 04: CONDITIONS -->
      <section class="section section-white">
        <div class="container">
          <span class="badge-pill">Conditions We Treat</span>
          <h2 class="h2-craft">${C.conditionsSection.heading}</h2>
          <p style="color:var(--muted);max-width:65ch;margin-bottom:1.5rem;">${C.conditionsSection.description}</p>
          <div class="trust-pills" style="margin-bottom:2rem;">
            ${C.conditionsSection.homeConditions.map((c) => `<span class="trust-pill" style="background:var(--bg);color:var(--ink);">${c}</span>`).join("")}
          </div>
          <a href="#/conditions" class="btn-craft btn-teal">${C.conditionsSection.cta}</a>
        </div>
      </section>

      <!-- SECTION 05: WHY CHOOSE US -->
      <section class="section">
        <div class="container">
          <span class="badge-pill">Why Choose Us</span>
          <h2 class="h2-craft">${C.whyChooseUs.heading}</h2>
          <p style="color:var(--muted);max-width:68ch;margin-bottom:2rem;">${C.whyChooseUs.content.join(" ")}</p>
          <div class="grid-3">
            ${C.whyChooseUs.advantages.map((a) => `<div class="warm-card reveal"><span class="badge-pill">${a.num}</span><h3 style="font-family:var(--font-serif);font-size:1.25rem;margin-bottom:0.4rem;">${a.title}</h3><p style="color:var(--muted);font-size:0.93rem;">${a.description}</p></div>`).join("")}
          </div>
        </div>
      </section>

      <!-- SECTION 06: APPROACH -->
      <section class="section section-white">
        <div class="container">
          <span class="badge-pill">Our Treatment Approach</span>
          <h2 class="h2-craft">${C.approach.heading}</h2>
          <div class="grid-2" style="margin-top:2rem;align-items:start;">
            <div style="display:flex;flex-direction:column;gap:0.85rem;">
              ${C.approach.homeSteps.map((st) => `<div class="warm-card reveal" style="padding:1.15rem 1.35rem;"><strong style="color:var(--teal);">${st.step} — ${st.title}</strong><p style="color:var(--muted);font-size:0.92rem;margin-top:0.2rem;">${st.description}</p></div>`).join("")}
            </div>
            <div class="craft-carousel" id="appCraft">
              <div class="carousel-track" data-track>
                ${C.approach.images.map((u, i) => `<div class="carousel-slide"><img src="${u}" alt="Approach ${i + 1}" onerror="ptImgError(this)" /></div>`).join("")}
              </div>
              <div class="carousel-bar">
                <span style="font-family:var(--font-serif);font-weight:600;">Guided Recovery Steps</span>
                <div style="display:flex;gap:0.4rem;"><button class="round-btn" data-prev><i class="fa-solid fa-chevron-left"></i></button><button class="round-btn" data-next><i class="fa-solid fa-chevron-right"></i></button></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 12: PREMIUM CLINIC MODULES CAROUSEL -->
      <section class="section">
        <div class="container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:1.75rem;flex-wrap:wrap;gap:1rem;">
            <div>
              <span class="badge-pill">Clinic Programs</span>
              <h2 class="h2-craft">Facility, Exercise Library &amp; Home Therapy</h2>
            </div>
            <div style="display:flex;gap:0.4rem;"><button class="round-btn" id="cPrev"><i class="fa-solid fa-chevron-left"></i></button><button class="round-btn" id="cNext"><i class="fa-solid fa-chevron-right"></i></button></div>
          </div>
          <div class="h-viewport" id="cWrap">
            <div class="h-track" data-h-track>
              ${C.premiumSections
                .map(
                  (m) => `
                <div class="h-slide warm-card" style="padding:0;overflow:hidden;">
                  <img src="${m.image}" alt="${m.title}" style="width:100%;height:220px;object-fit:cover;display:block;" onerror="ptImgError(this)" />
                  <div style="padding:1.5rem;">
                    <span class="badge-pill">${m.subtitle}</span>
                    <h3 style="font-family:var(--font-serif);font-size:1.3rem;margin-bottom:0.4rem;">${m.title}</h3>
                    <p style="color:var(--muted);font-size:0.92rem;">${m.description}</p>
                  </div>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 07: TEAM -->
      <section class="section section-white">
        <div class="container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;margin-bottom:2rem;">
            <div><span class="badge-pill">Meet Our Team</span><h2 class="h2-craft">${C.team.heading}</h2><p style="color:var(--muted);">${C.team.description}</p></div>
            <a href="#/team" class="btn-craft btn-soft">${C.team.cta}</a>
          </div>
          <div class="warm-card grid-2" style="align-items:center;">
            <img src="${C.team.image}" alt="${C.team.members[0].name}" style="width:100%;height:330px;object-fit:cover;border-radius:20px;" onerror="ptImgError(this)" />
            <div>
              <span class="badge-pill">${C.team.members[0].qualifications}</span>
              <h3 style="font-family:var(--font-serif);font-size:1.65rem;">${C.team.members[0].name}</h3>
              <p style="color:var(--teal);font-weight:700;margin-bottom:0.75rem;">${C.team.members[0].role}</p>
              <p style="color:var(--muted);margin-bottom:1rem;">${C.team.members[0].bio}</p>
              <div class="trust-pills">${C.team.members[0].specializations.map((sp) => `<span class="trust-pill">${sp}</span>`).join("")}</div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 08: TESTIMONIALS -->
      <section class="section">
        <div class="container" style="max-width:900px;text-align:center;">
          <span class="badge-pill">Patient Testimonials</span>
          <h2 class="h2-craft">${C.testimonials.heading}</h2>
          <p style="color:var(--muted);margin-bottom:2rem;">${C.testimonials.introduction}</p>
          <div class="warm-card" id="testiCraft" style="overflow:hidden;">
            <div class="carousel-track" data-track>
              ${C.testimonials.items.map((t) => `<div class="carousel-slide"><p style="font-family:var(--font-serif);font-size:1.45rem;font-style:italic;margin-bottom:1rem;">"${t.quote}"</p><span class="badge-pill">${t.program}</span> <span style="color:var(--muted);font-size:0.9rem;">— ${t.patient}</span></div>`).join("")}
            </div>
            <div style="display:flex;justify-content:center;gap:0.5rem;margin-top:1.25rem;">
              <button class="round-btn" data-prev><i class="fa-solid fa-chevron-left"></i></button>
              <button class="round-btn" data-next><i class="fa-solid fa-chevron-right"></i></button>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 09: FINAL CTA -->
      <section class="section section-white">
        <div class="container">
          <div class="warm-card" style="background:var(--teal);color:#fff;text-align:center;padding:3rem;">
            <h2 class="h2-craft" style="color:#fff;">${C.finalCta.heading}</h2>
            <p style="max-width:58ch;margin:0 auto 2rem;opacity:0.92;">${C.finalCta.description}</p>
            <a href="#/appointment" class="btn-craft" style="background:#fff;color:var(--teal-dark);">${C.finalCta.cta} <i class="fa-solid fa-arrow-right"></i></a>
          </div>
        </div>
      </section>
    `;

    initCarousel("heroCraft", C.hero.images.length, 5500);
    initCarousel("appCraft", C.approach.images.length, 6000);
    initCarousel("testiCraft", C.testimonials.items.length, 6500);

    const cWrap = document.getElementById("cWrap");
    if (cWrap) {
      let idx = 0;
      const track = cWrap.querySelector("[data-h-track]");
      const update = () => {
        const max = window.innerWidth <= 1024 ? C.premiumSections.length - 1 : C.premiumSections.length - 2;
        if (idx > max) idx = 0;
        if (idx < 0) idx = max;
        const w = cWrap.querySelector(".h-slide")?.offsetWidth || 0;
        track.style.transform = `translateX(-${idx * (w + 20)}px)`;
      };
      document.getElementById("cPrev")?.addEventListener("click", () => { idx--; update(); });
      document.getElementById("cNext")?.addEventListener("click", () => { idx++; update(); });
    }
  }

  function renderAbout() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="hero-grid" style="padding-top:0;">
            <div><span class="badge-pill">About Us</span><h1 class="h1-craft">${C.about.headline}</h1><p style="color:var(--muted);">${C.about.subheading}</p></div>
            <div class="craft-carousel" id="aboutCraft">
              <div class="carousel-track" data-track>${C.about.heroImages.map((u, i) => `<div class="carousel-slide"><img src="${u}" alt="About ${i + 1}" onerror="ptImgError(this)" /></div>`).join("")}</div>
              <div class="carousel-bar"><span>Our Care Philosophy</span><div style="display:flex;gap:0.4rem;"><button class="round-btn" data-prev><i class="fa-solid fa-chevron-left"></i></button><button class="round-btn" data-next><i class="fa-solid fa-chevron-right"></i></button></div></div>
            </div>
          </div>
          <div class="warm-card" style="margin-top:2rem;"><span class="badge-pill">Who We Are</span><h2 class="h2-craft">${C.about.whoWeAreHeading}</h2><div class="grid-2">${C.about.whoWeAreParagraphs.map((p) => `<p style="color:var(--muted);">${p}</p>`).join("")}</div></div>
          <div class="grid-2" style="margin-top:1.5rem;">
            <div class="warm-card"><span class="badge-pill">${C.about.missionHeading}</span><p>${C.about.missionText}</p></div>
            <div class="warm-card"><span class="badge-pill">${C.about.visionHeading}</span><p>${C.about.visionText}</p></div>
          </div>
          <div class="grid-3" style="margin-top:2rem;">
            ${C.about.coreValues.map((v) => `<div class="warm-card"><h3 style="font-family:var(--font-serif);color:var(--teal);">${v.title}</h3><p style="color:var(--muted);font-size:0.93rem;">${v.description}</p></div>`).join("")}
          </div>
        </div>
      </section>
    `;
    initCarousel("aboutCraft", C.about.heroImages.length, 5000);
  }

  function renderServices() {
    appRoot.innerHTML = `<section class="section"><div class="container"><span class="badge-pill">All Services</span><h1 class="h1-craft">${C.homeServicesSection.heading}</h1><p style="color:var(--muted);max-width:65ch;margin-bottom:2rem;">${C.homeServicesSection.description}</p><div class="grid-3">${C.services.map(serviceCard).join("")}</div></div></section>`;
  }

  function renderServiceDetail(slug) {
    const s = C.services.find((x) => x.slug === slug) || C.services[0];
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <a href="#/services" class="btn-craft btn-soft" style="margin-bottom:1.5rem;">&larr; All Services</a>
          <div class="hero-grid" style="padding-top:0;">
            <div><span class="badge-pill">${s.title}</span><h1 class="h1-craft">${s.headline}</h1>${s.description.map((p) => `<p style="color:var(--muted);margin-bottom:0.9rem;">${p}</p>`).join("")}<a href="#/appointment" class="btn-craft btn-teal">Book ${s.shortTitle}</a></div>
            <div class="craft-carousel"><img src="${s.detailImage}" alt="${s.title}" onerror="ptImgError(this)" /></div>
          </div>
          <div class="grid-3" style="margin-top:2rem;">
            <div class="warm-card"><h3 style="font-family:var(--font-serif);color:var(--teal);margin-bottom:0.75rem;">${s.list1Title}</h3><ul style="padding-left:1.1rem;">${s.list1Items.map((i) => `<li>${i}</li>`).join("")}</ul></div>
            <div class="warm-card"><h3 style="font-family:var(--font-serif);color:var(--teal);margin-bottom:0.75rem;">${s.list2Title}</h3><ul style="padding-left:1.1rem;">${s.list2Items.map((i) => `<li>${i}</li>`).join("")}</ul></div>
            <div class="warm-card"><h3 style="font-family:var(--font-serif);color:var(--teal);margin-bottom:0.75rem;">${s.list3Title}</h3><ul style="padding-left:1.1rem;">${s.list3Items.map((i) => `<li>${i}</li>`).join("")}</ul></div>
          </div>
        </div>
      </section>
    `;
  }

  function renderConditions() {
    appRoot.innerHTML = `<section class="section"><div class="container"><span class="badge-pill">Conditions We Treat</span><h1 class="h1-craft">${C.conditionsPage.heading}</h1><p style="color:var(--muted);max-width:65ch;margin-bottom:2rem;">${C.conditionsPage.introduction}</p><div class="grid-3">${C.conditionsPage.items.map((c) => `<div class="warm-card"><span class="badge-pill">${c.category}</span><h3 style="font-family:var(--font-serif);font-size:1.3rem;">${c.name}</h3><p style="color:var(--muted);font-size:0.92rem;">${c.description}</p></div>`).join("")}</div><div class="warm-card" style="margin-top:2rem;background:var(--sage-soft);">${C.conditionsPage.disclaimer}</div></div></section>`;
  }

  function renderApproach() {
    appRoot.innerHTML = `<section class="section"><div class="container"><span class="badge-pill">How It Works</span><h1 class="h1-craft">${C.approach.pageHeadline}</h1><div class="grid-2" style="margin-top:2rem;">${C.approach.detailedStages.map((st) => `<div class="warm-card"><span class="badge-pill">${st.stage}</span><h3 style="font-family:var(--font-serif);font-size:1.35rem;margin-bottom:0.45rem;">${st.title}</h3><p style="color:var(--muted);margin-bottom:0.65rem;">${st.description}</p>${st.bullets.length ? `<ul style="padding-left:1.15rem;">${st.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` : ""}</div>`).join("")}</div></div></section>`;
  }

  function renderTeam() {
    appRoot.innerHTML = `<section class="section"><div class="container"><span class="badge-pill">Meet Our Team</span><h1 class="h1-craft">${C.team.pageHeadline}</h1><p style="color:var(--muted);margin-bottom:2rem;">${C.team.pageIntroduction}</p><div style="display:flex;flex-direction:column;gap:1.5rem;">${C.team.members.map((m) => `<div class="warm-card grid-2" style="align-items:center;"><img src="${C.team.image}" alt="${m.name}" style="width:100%;height:320px;object-fit:cover;border-radius:20px;" onerror="ptImgError(this)" /><div><span class="badge-pill">${m.qualifications}</span><h2 style="font-family:var(--font-serif);font-size:1.65rem;">${m.name}</h2><p style="color:var(--teal);font-weight:700;margin-bottom:0.6rem;">${m.role} &middot; ${m.experience}</p><p style="color:var(--muted);margin-bottom:0.9rem;">${m.bio}</p><p style="font-size:0.88rem;"><strong>Education:</strong> ${m.education}<br/><strong>Certifications:</strong> ${m.certifications}<br/><strong>Clinical Interest:</strong> ${m.interests}<br/><strong>Languages:</strong> ${m.languages}<br/><strong>Memberships:</strong> ${m.memberships}</p></div></div>`).join("")}</div></div></section>`;
  }

  function renderFacility() {
    appRoot.innerHTML = `<section class="section"><div class="container"><span class="badge-pill">Our Facility</span><h1 class="h1-craft">Clinic Environment &amp; Programs</h1><div class="grid-2" style="margin-top:2rem;">${C.premiumSections.map((m) => `<div class="warm-card" style="padding:0;overflow:hidden;"><img src="${m.image}" alt="${m.title}" style="width:100%;height:230px;object-fit:cover;" onerror="ptImgError(this)" /><div style="padding:1.5rem;"><span class="badge-pill">${m.subtitle}</span><h3 style="font-family:var(--font-serif);font-size:1.35rem;">${m.title}</h3><p style="color:var(--muted);">${m.description}</p></div></div>`).join("")}</div></div></section>`;
  }

  function renderResources() {
    appRoot.innerHTML = `<section class="section"><div class="container"><span class="badge-pill">Patient Resources</span><h1 class="h1-craft">${C.resources.headline}</h1><p style="color:var(--muted);margin-bottom:2rem;">${C.resources.introduction}</p><div class="grid-4">${C.resources.categories.map((cat) => `<div class="warm-card" style="padding:0;overflow:hidden;"><img src="${cat.image}" alt="${cat.title}" style="width:100%;height:160px;object-fit:cover;" onerror="ptImgError(this)" /><div style="padding:1.15rem;"><h3 style="font-family:var(--font-serif);font-size:1.15rem;">${cat.title}</h3><p style="color:var(--muted);font-size:0.88rem;">${cat.description}</p></div></div>`).join("")}</div><h2 class="h2-craft" style="margin-top:3rem;">Suggested Blog Topics</h2><div class="grid-3" style="margin-top:1.25rem;">${C.resources.blogTopics.map((t, i) => `<div class="warm-card"><span class="badge-pill">${t.category}</span><h3 style="font-family:var(--font-serif);font-size:1.1rem;">${i + 1}. ${t.title}</h3><small style="color:var(--muted);">${t.readTime}</small></div>`).join("")}</div></div></section>`;
  }

  function renderFaqs() {
    appRoot.innerHTML = `<section class="section"><div class="container" style="max-width:880px;"><span class="badge-pill">FAQs</span><h1 class="h1-craft">Frequently Asked Questions</h1><input id="faqSearch" class="craft-input" style="width:100%;margin:1.5rem 0;" placeholder="Search questions..." /><div id="faqList"></div></div></section>`;
    const list = document.getElementById("faqList");
    const draw = (q = "") => {
      list.innerHTML = C.faqs.filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q)).map((f, i) => `<div class="faq-item ${i === 0 ? "open" : ""}"><button class="faq-q"><span>${f.q}</span><i class="fa-solid fa-chevron-down"></i></button><div class="faq-a">${f.a}</div></div>`).join("");
      list.querySelectorAll(".faq-q").forEach((b) => b.addEventListener("click", () => b.parentElement.classList.toggle("open")));
    };
    draw();
    document.getElementById("faqSearch").addEventListener("input", (e) => draw(e.target.value.trim().toLowerCase()));
  }

  function renderAppointment() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="hero-grid" style="padding-top:0;">
            <div><span class="badge-pill">Appointment Booking</span><h1 class="h1-craft">${C.appointment.headline}</h1><p style="color:var(--muted);">${C.appointment.description}</p></div>
            <div class="craft-carousel"><img src="${C.appointment.image}" alt="Booking" style="height:280px;" onerror="ptImgError(this)" /></div>
          </div>
          <div class="warm-card">
            <form id="apptForm" class="form-grid">
              <div class="form-group"><label>Full Name *</label><input required class="craft-input" type="text" /></div>
              <div class="form-group"><label>Phone Number *</label><input required class="craft-input" type="tel" /></div>
              <div class="form-group"><label>Email Address *</label><input required class="craft-input" type="email" /></div>
              <div class="form-group"><label>Date of Birth</label><input class="craft-input" type="date" /></div>
              <div class="form-group"><label>Preferred Appointment Date *</label><input required class="craft-input" type="date" /></div>
              <div class="form-group"><label>Preferred Time</label><input class="craft-input" type="time" /></div>
              <div class="form-group"><label>Select Treatment Service *</label><select required class="craft-input"><option value="">Choose service...</option>${C.appointment.servicesOptions.map((o) => `<option>${o}</option>`).join("")}</select></div>
              <div class="form-group"><label>Preferred Contact Method</label><select class="craft-input"><option>Phone</option><option>WhatsApp</option><option>Email</option></select></div>
              <div class="form-group"><label>Have You Received Previous Treatment?</label><select class="craft-input"><option>No</option><option>Yes</option></select></div>
              <div class="form-group"><label>Are You Recovering From Surgery?</label><select class="craft-input"><option>No</option><option>Yes</option></select></div>
              <div class="form-group full"><label>Describe Your Concern</label><textarea class="craft-input"></textarea></div>
              <div class="form-group full"><button type="submit" class="btn-craft btn-teal">${C.appointment.submitText}</button></div>
            </form>
            <div id="apptOk" style="display:none;margin-top:1rem;padding:1rem;background:var(--sage-soft);border-radius:14px;color:var(--teal-dark);font-weight:600;"></div>
          </div>
        </div>
      </section>
    `;
    document.getElementById("apptForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const el = document.getElementById("apptOk");
      el.textContent = C.appointment.confirmationMessage;
      el.style.display = "block";
      e.target.reset();
    });
  }

  function renderContact() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <span class="badge-pill">Contact Us</span><h1 class="h1-craft">${C.contact.headline}</h1><p style="color:var(--muted);margin-bottom:2rem;">${C.contact.description}</p>
          <div class="grid-2">
            <div class="warm-card" style="display:flex;flex-direction:column;gap:0.85rem;">
              <h3 style="font-family:var(--font-serif);font-size:1.4rem;">Clinic Information</h3>
              <p><strong>Clinic Address:</strong> ${C.clinic.address}</p><p><strong>Phone:</strong> ${C.clinic.phone}</p>
              <p><strong>Email:</strong> ${C.clinic.email}</p><p><strong>WhatsApp:</strong> ${C.clinic.whatsapp}</p><p><strong>Working Hours:</strong> ${C.clinic.hours}</p>
            </div>
            <div class="warm-card">
              <form id="cForm" class="form-grid">
                <div class="form-group"><label>Name *</label><input required class="craft-input" type="text" /></div>
                <div class="form-group"><label>Email *</label><input required class="craft-input" type="email" /></div>
                <div class="form-group"><label>Phone</label><input class="craft-input" type="tel" /></div>
                <div class="form-group"><label>Subject *</label><input required class="craft-input" type="text" /></div>
                <div class="form-group full"><label>Message *</label><textarea required class="craft-input"></textarea></div>
                <div class="form-group full"><button type="submit" class="btn-craft btn-teal">${C.contact.cta}</button></div>
              </form>
              <div id="cOk" style="display:none;margin-top:1rem;padding:1rem;background:var(--sage-soft);border-radius:14px;color:var(--teal-dark);font-weight:600;"></div>
            </div>
          </div>
        </div>
      </section>
    `;
    document.getElementById("cForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const el = document.getElementById("cOk");
      el.textContent = C.contact.confirmationMessage;
      el.style.display = "block";
      e.target.reset();
    });
  }

  function renderPrivacy() {
    appRoot.innerHTML = `<section class="section"><div class="container" style="max-width:880px;"><span class="badge-pill">Legal</span><h1 class="h1-craft">Privacy Policy &amp; Disclaimers</h1><div style="display:flex;flex-direction:column;gap:1rem;margin-top:1.5rem;"><div class="warm-card"><h3>Privacy Policy</h3><p style="color:var(--muted);">${C.legal.privacyPolicy}</p></div><div class="warm-card"><h3>Terms &amp; Conditions</h3><p style="color:var(--muted);">${C.legal.termsConditions}</p></div><div class="warm-card"><h3>Medical Disclaimer</h3><p style="color:var(--muted);">${C.clinic.medicalDisclaimer}</p></div><div class="warm-card"><h3>Appointment Policy</h3><p style="color:var(--muted);">${C.legal.appointmentPolicy}</p></div></div></div></section>`;
  }

  function render() {
    cleanups.forEach((fn) => fn());
    cleanups = [];
    const route = getRoute();
    setNav(route);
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
