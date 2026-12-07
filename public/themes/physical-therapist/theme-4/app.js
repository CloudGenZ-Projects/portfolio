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
            <div style="font-family:var(--font-display);font-size:1.15rem;letter-spacing:0.1em;text-transform:uppercase;">${C.clinic.name}</div>
            <p style="color:var(--accent);margin:0.4rem 0 0.8rem;font-family:var(--font-serif);font-style:italic;font-size:1.15rem;">${C.clinic.tagline}</p>
            <p style="color:#a8a29e;font-size:0.9rem;">${C.clinic.shortDescription}</p>
          </div>
          <div>
            <h4 style="font-family:var(--font-display);font-size:0.85rem;letter-spacing:0.12em;text-transform:uppercase;">Quick Links</h4>
            <ul>
              <li><a href="#/">Home</a></li><li><a href="#/about">About Us</a></li><li><a href="#/services">Our Services</a></li>
              <li><a href="#/conditions">Conditions We Treat</a></li><li><a href="#/team">Our Team</a></li><li><a href="#/resources">Patient Resources</a></li>
              <li><a href="#/faqs">FAQs</a></li><li><a href="#/contact">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 style="font-family:var(--font-display);font-size:0.85rem;letter-spacing:0.12em;text-transform:uppercase;">Our Services</h4>
            <ul>
              <li><a href="#/services/orthopedic-therapy">Orthopedic Therapy</a></li><li><a href="#/services/sports-rehabilitation">Sports Rehabilitation</a></li>
              <li><a href="#/services/neurological-rehabilitation">Neurological Rehabilitation</a></li><li><a href="#/services/post-surgical-rehabilitation">Post-Surgical Rehabilitation</a></li>
              <li><a href="#/services/pediatric-therapy">Pediatric Therapy</a></li><li><a href="#/services/geriatric-therapy">Geriatric Therapy</a></li>
            </ul>
          </div>
          <div>
            <h4 style="font-family:var(--font-display);font-size:0.85rem;letter-spacing:0.12em;text-transform:uppercase;">Legal &amp; Clinic</h4>
            <ul>
              <li><a href="#/privacy-policy">Privacy Policy</a></li><li><a href="#/privacy-policy">Terms &amp; Conditions</a></li>
              <li><a href="#/privacy-policy">Medical Disclaimer</a></li><li><a href="#/privacy-policy">Appointment Policy</a></li>
              <li><a href="#/facility">Our Facility</a></li><li><a href="#/blog">Blog</a></li>
            </ul>
          </div>
        </div>
        <div style="padding:1.15rem;border:1px solid rgba(255,255,255,0.14);font-size:0.82rem;color:#d6d3d1;margin-bottom:1.5rem;">
          <strong>Medical Disclaimer:</strong> ${C.clinic.medicalDisclaimer}
        </div>
        <div style="font-size:0.82rem;color:#a8a29e;display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
          <span>&copy; ${new Date().getFullYear()} ${C.clinic.name}</span><span>${C.clinic.tagline}</span>
        </div>
      </div>
    `;
  }

  function serviceCard(s) {
    return `
      <a href="#/services/${s.slug}" class="arch-card reveal" style="text-decoration:none;color:inherit;padding:0;display:flex;flex-direction:column;">
        <img src="${s.homeImage}" alt="${s.title}" style="width:100%;height:215px;object-fit:cover;display:block;" onerror="ptImgError(this)" loading="lazy" />
        <div style="padding:1.65rem;display:flex;flex-direction:column;flex:1;">
          <h3 style="font-family:var(--font-serif);font-size:1.5rem;margin-bottom:0.5rem;">${s.title}</h3>
          <p style="color:var(--muted);font-size:0.93rem;flex:1;margin-bottom:1rem;">${s.homeSummary}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:1rem;">
            ${s.homeTags.map((t) => `<span style="font-size:0.75rem;padding:0.2rem 0.6rem;background:var(--peach);color:var(--ink);">${t}</span>`).join("")}
          </div>
          <span style="font-family:var(--font-display);font-size:0.78rem;letter-spacing:0.1em;text-transform:uppercase;color:var(--accent);">Discover Treatment &rarr;</span>
        </div>
      </a>
    `;
  }

  function renderHome() {
    const featured = C.homeServicesSection.featuredSlugs.map((sl) => C.services.find((x) => x.slug === sl)).filter(Boolean);
    appRoot.innerHTML = `
      <!-- SECTION 01: HERO -->
      <section style="border-bottom:1px solid var(--line);">
        <div class="container">
          <div class="hero-grid">
            <div>
              <span class="eyebrow">Personalized Physical Therapy</span>
              <h1 class="h1-luxe">${C.hero.headline}</h1>
              <p style="font-size:1.12rem;margin-bottom:0.85rem;">${C.hero.subheadline}</p>
              <p style="color:var(--muted);margin-bottom:1.85rem;">${C.hero.supportingContent}</p>
              <div style="display:flex;flex-wrap:wrap;gap:1rem;">
                <a href="#/appointment" class="btn-luxe btn-dark">${C.hero.primaryCta}</a>
                <a href="#/services" class="btn-luxe btn-ghost">${C.hero.secondaryCta}</a>
              </div>
              <div class="trust-list">
                ${C.hero.trustIndicators.map((t) => `<div class="trust-item"><i class="fa-solid fa-diamond"></i><span>${t}</span></div>`).join("")}
              </div>
            </div>
            <div class="luxe-carousel" id="heroLuxe" data-caps='${JSON.stringify(C.hero.images.map((i) => i.caption))}'>
              <div class="carousel-track" data-track>
                ${C.hero.images.map((im) => `<div class="carousel-slide"><img src="${im.url}" alt="${im.alt}" onerror="ptImgError(this)" /></div>`).join("")}
              </div>
              <div class="carousel-foot">
                <span data-cap style="font-family:var(--font-serif);font-size:1.05rem;">${C.hero.images[0].caption}</span>
                <div style="display:flex;gap:0.4rem;"><button class="icon-btn" data-prev><i class="fa-solid fa-chevron-left"></i></button><button class="icon-btn" data-next><i class="fa-solid fa-chevron-right"></i></button></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 02: INTRODUCTION -->
      <section class="section section-peach">
        <div class="container">
          <span class="eyebrow">Introduction</span>
          <h2 class="h2-luxe">${C.introduction.heading}</h2>
          <div class="grid-3" style="margin:1.75rem 0 2.25rem;">
            ${C.introduction.paragraphs.map((p) => `<p style="color:var(--ink);">${p}</p>`).join("")}
          </div>
          <a href="#/approach" class="btn-luxe btn-dark">${C.introduction.cta}</a>
        </div>
      </section>

      <!-- SECTION 03: SERVICES -->
      <section class="section">
        <div class="container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;margin-bottom:2.25rem;">
            <div>
              <span class="eyebrow">Our Services</span>
              <h2 class="h2-luxe">${C.homeServicesSection.heading}</h2>
              <p style="color:var(--muted);max-width:65ch;">${C.homeServicesSection.description}</p>
            </div>
            <a href="#/services" class="btn-luxe btn-ghost">${C.homeServicesSection.cta}</a>
          </div>
          <div class="grid-3">${featured.map(serviceCard).join("")}</div>
        </div>
      </section>

      <!-- SECTION 04: CONDITIONS -->
      <section class="section">
        <div class="container">
          <span class="eyebrow">Conditions We Treat</span>
          <h2 class="h2-luxe">${C.conditionsSection.heading}</h2>
          <p style="color:var(--muted);max-width:65ch;margin-bottom:1.75rem;">${C.conditionsSection.description}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.65rem;margin-bottom:2rem;">
            ${C.conditionsSection.homeConditions.map((c) => `<span class="cond-chip">${c}</span>`).join("")}
          </div>
          <a href="#/conditions" class="btn-luxe btn-dark">${C.conditionsSection.cta}</a>
        </div>
      </section>

      <!-- SECTION 05: WHY CHOOSE US -->
      <section class="section section-peach">
        <div class="container">
          <span class="eyebrow">Why Choose Us</span>
          <h2 class="h2-luxe">${C.whyChooseUs.heading}</h2>
          <p style="max-width:68ch;margin-bottom:2rem;">${C.whyChooseUs.content.join(" ")}</p>
          <div class="grid-3">
            ${C.whyChooseUs.advantages.map((a) => `<div class="arch-card reveal"><span class="eyebrow">${a.num}</span><h3 style="font-family:var(--font-serif);font-size:1.4rem;margin-bottom:0.45rem;">${a.title}</h3><p style="color:var(--muted);font-size:0.93rem;">${a.description}</p></div>`).join("")}
          </div>
        </div>
      </section>

      <!-- SECTION 06: APPROACH -->
      <section class="section">
        <div class="container">
          <span class="eyebrow">Our Treatment Approach</span>
          <h2 class="h2-luxe">${C.approach.heading}</h2>
          <div class="grid-2" style="margin-top:2rem;align-items:start;">
            <div style="display:flex;flex-direction:column;gap:0.85rem;">
              ${C.approach.homeSteps.map((st) => `<div class="arch-card reveal" style="padding:1.25rem;"><strong>${st.step} — ${st.title}</strong><p style="color:var(--muted);font-size:0.92rem;margin-top:0.2rem;">${st.description}</p></div>`).join("")}
            </div>
            <div class="luxe-carousel" id="appLuxe">
              <div class="carousel-track" data-track>
                ${C.approach.images.map((u, i) => `<div class="carousel-slide"><img src="${u}" alt="Approach ${i + 1}" onerror="ptImgError(this)" /></div>`).join("")}
              </div>
              <div class="carousel-foot">
                <span style="font-family:var(--font-serif);">Clinical Recovery Pathway</span>
                <div style="display:flex;gap:0.4rem;"><button class="icon-btn" data-prev><i class="fa-solid fa-chevron-left"></i></button><button class="icon-btn" data-next><i class="fa-solid fa-chevron-right"></i></button></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 12: PREMIUM PROGRAMS CAROUSEL -->
      <section class="section">
        <div class="container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-bottom:2rem;flex-wrap:wrap;gap:1rem;">
            <div>
              <span class="eyebrow">Clinic Infrastructure</span>
              <h2 class="h2-luxe">Facility, Exercise Library &amp; Home Care</h2>
            </div>
            <div style="display:flex;gap:0.4rem;"><button class="icon-btn" id="pPrev"><i class="fa-solid fa-chevron-left"></i></button><button class="icon-btn" id="pNext"><i class="fa-solid fa-chevron-right"></i></button></div>
          </div>
          <div class="h-viewport" id="pWrap">
            <div class="h-track" data-h-track>
              ${C.premiumSections
                .map(
                  (m) => `
                <div class="h-card arch-card" style="padding:0;overflow:hidden;">
                  <img src="${m.image}" alt="${m.title}" style="width:100%;height:230px;object-fit:cover;display:block;" onerror="ptImgError(this)" />
                  <div style="padding:1.5rem;">
                    <span class="eyebrow">${m.subtitle}</span>
                    <h3 style="font-family:var(--font-serif);font-size:1.45rem;margin-bottom:0.4rem;">${m.title}</h3>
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
      <section class="section section-peach">
        <div class="container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;margin-bottom:2rem;">
            <div><span class="eyebrow">Meet Our Team</span><h2 class="h2-luxe">${C.team.heading}</h2><p>${C.team.description}</p></div>
            <a href="#/team" class="btn-luxe btn-dark">${C.team.cta}</a>
          </div>
          <div class="arch-card grid-2" style="align-items:center;">
            <img src="${C.team.image}" alt="${C.team.members[0].name}" style="width:100%;height:340px;object-fit:cover;" onerror="ptImgError(this)" />
            <div>
              <span class="eyebrow">${C.team.members[0].qualifications}</span>
              <h3 style="font-family:var(--font-serif);font-size:1.8rem;">${C.team.members[0].name}</h3>
              <p style="color:var(--accent);font-weight:600;margin-bottom:0.8rem;">${C.team.members[0].role}</p>
              <p style="color:var(--muted);margin-bottom:1rem;">${C.team.members[0].bio}</p>
              <div style="display:flex;flex-wrap:wrap;gap:0.4rem;">${C.team.members[0].specializations.map((sp) => `<span class="cond-chip">${sp}</span>`).join("")}</div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 08: TESTIMONIALS -->
      <section class="section">
        <div class="container" style="max-width:920px;text-align:center;">
          <span class="eyebrow">Patient Testimonials</span>
          <h2 class="h2-luxe">${C.testimonials.heading}</h2>
          <p style="color:var(--muted);margin-bottom:2rem;">${C.testimonials.introduction}</p>
          <div class="luxe-carousel" id="testiLuxe" style="padding:2rem;">
            <div class="carousel-track" data-track>
              ${C.testimonials.items.map((t) => `<div class="carousel-slide"><p style="font-family:var(--font-serif);font-size:1.65rem;font-style:italic;margin-bottom:1rem;">"${t.quote}"</p><span style="color:var(--accent);">${t.program}</span> &middot; <span style="color:var(--muted);">${t.patient}</span></div>`).join("")}
            </div>
            <div style="display:flex;justify-content:center;gap:0.5rem;margin-top:1.5rem;">
              <button class="icon-btn" data-prev><i class="fa-solid fa-chevron-left"></i></button>
              <button class="icon-btn" data-next><i class="fa-solid fa-chevron-right"></i></button>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 09: FINAL CTA -->
      <section class="section section-peach" style="text-align:center;">
        <div class="container">
          <h2 class="h2-luxe">${C.finalCta.heading}</h2>
          <p style="max-width:58ch;margin:0 auto 2rem;color:var(--muted);">${C.finalCta.description}</p>
          <a href="#/appointment" class="btn-luxe btn-dark">${C.finalCta.cta}</a>
        </div>
      </section>
    `;
    initCarousel("heroLuxe", C.hero.images.length, 5500);
    initCarousel("appLuxe", C.approach.images.length, 6000);
    initCarousel("testiLuxe", C.testimonials.items.length, 6500);

    const pWrap = document.getElementById("pWrap");
    if (pWrap) {
      let idx = 0;
      const track = pWrap.querySelector("[data-h-track]");
      const update = () => {
        const max = window.innerWidth <= 1024 ? C.premiumSections.length - 1 : C.premiumSections.length - 2;
        if (idx > max) idx = 0;
        if (idx < 0) idx = max;
        const w = pWrap.querySelector(".h-card")?.offsetWidth || 0;
        track.style.transform = `translateX(-${idx * (w + 24)}px)`;
      };
      document.getElementById("pPrev")?.addEventListener("click", () => { idx--; update(); });
      document.getElementById("pNext")?.addEventListener("click", () => { idx++; update(); });
    }
  }

  function renderAbout() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="hero-grid" style="padding-top:0;">
            <div><span class="eyebrow">About Us</span><h1 class="h1-luxe">${C.about.headline}</h1><p style="color:var(--muted);">${C.about.subheading}</p></div>
            <div class="luxe-carousel" id="aboutLuxe">
              <div class="carousel-track" data-track>${C.about.heroImages.map((u, i) => `<div class="carousel-slide"><img src="${u}" alt="About ${i + 1}" onerror="ptImgError(this)" /></div>`).join("")}</div>
              <div class="carousel-foot"><span>Our Clinic</span><div style="display:flex;gap:0.4rem;"><button class="icon-btn" data-prev><i class="fa-solid fa-chevron-left"></i></button><button class="icon-btn" data-next><i class="fa-solid fa-chevron-right"></i></button></div></div>
            </div>
          </div>
          <div class="arch-card" style="margin-top:2rem;"><span class="eyebrow">Who We Are</span><h2 class="h2-luxe">${C.about.whoWeAreHeading}</h2><div class="grid-2">${C.about.whoWeAreParagraphs.map((p) => `<p style="color:var(--muted);">${p}</p>`).join("")}</div></div>
          <div class="grid-2" style="margin-top:1.5rem;">
            <div class="arch-card"><span class="eyebrow">${C.about.missionHeading}</span><p>${C.about.missionText}</p></div>
            <div class="arch-card"><span class="eyebrow">${C.about.visionHeading}</span><p>${C.about.visionText}</p></div>
          </div>
          <div class="grid-3" style="margin-top:2rem;">
            ${C.about.coreValues.map((v) => `<div class="arch-card"><h3 style="font-family:var(--font-serif);font-size:1.35rem;color:var(--accent);">${v.title}</h3><p style="color:var(--muted);font-size:0.93rem;">${v.description}</p></div>`).join("")}
          </div>
        </div>
      </section>
    `;
    initCarousel("aboutLuxe", C.about.heroImages.length, 5000);
  }

  function renderServices() {
    appRoot.innerHTML = `<section class="section"><div class="container"><span class="eyebrow">All Services</span><h1 class="h1-luxe">${C.homeServicesSection.heading}</h1><p style="color:var(--muted);max-width:65ch;margin-bottom:2rem;">${C.homeServicesSection.description}</p><div class="grid-3">${C.services.map(serviceCard).join("")}</div></div></section>`;
  }

  function renderServiceDetail(slug) {
    const s = C.services.find((x) => x.slug === slug) || C.services[0];
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <a href="#/services" class="btn-luxe btn-ghost" style="margin-bottom:1.5rem;">&larr; All Services</a>
          <div class="hero-grid" style="padding-top:0;">
            <div><span class="eyebrow">${s.title}</span><h1 class="h1-luxe">${s.headline}</h1>${s.description.map((p) => `<p style="color:var(--muted);margin-bottom:0.9rem;">${p}</p>`).join("")}<a href="#/appointment" class="btn-luxe btn-dark">Book ${s.shortTitle}</a></div>
            <div class="luxe-carousel"><img src="${s.detailImage}" alt="${s.title}" onerror="ptImgError(this)" /></div>
          </div>
          <div class="grid-3" style="margin-top:2rem;">
            <div class="arch-card"><h3 style="font-family:var(--font-serif);color:var(--accent);margin-bottom:0.75rem;">${s.list1Title}</h3><ul style="padding-left:1.1rem;">${s.list1Items.map((i) => `<li>${i}</li>`).join("")}</ul></div>
            <div class="arch-card"><h3 style="font-family:var(--font-serif);color:var(--accent);margin-bottom:0.75rem;">${s.list2Title}</h3><ul style="padding-left:1.1rem;">${s.list2Items.map((i) => `<li>${i}</li>`).join("")}</ul></div>
            <div class="arch-card"><h3 style="font-family:var(--font-serif);color:var(--accent);margin-bottom:0.75rem;">${s.list3Title}</h3><ul style="padding-left:1.1rem;">${s.list3Items.map((i) => `<li>${i}</li>`).join("")}</ul></div>
          </div>
        </div>
      </section>
    `;
  }

  function renderConditions() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <span class="eyebrow">Conditions We Treat</span>
          <h1 class="h1-luxe">${C.conditionsPage.heading}</h1>
          <p style="color:var(--muted);max-width:65ch;margin-bottom:2rem;">${C.conditionsPage.introduction}</p>
          <div class="grid-3">${C.conditionsPage.items.map((c) => `<div class="arch-card"><span class="eyebrow">${c.category}</span><h3 style="font-family:var(--font-serif);font-size:1.4rem;">${c.name}</h3><p style="color:var(--muted);font-size:0.92rem;">${c.description}</p></div>`).join("")}</div>
          <div class="arch-card" style="margin-top:2rem;background:var(--peach);">${C.conditionsPage.disclaimer}</div>
        </div>
      </section>
    `;
  }

  function renderApproach() {
    appRoot.innerHTML = `<section class="section"><div class="container"><span class="eyebrow">How It Works</span><h1 class="h1-luxe">${C.approach.pageHeadline}</h1><div class="grid-2" style="margin-top:2rem;">${C.approach.detailedStages.map((st) => `<div class="arch-card"><span class="eyebrow">${st.stage}</span><h3 style="font-family:var(--font-serif);font-size:1.45rem;margin-bottom:0.45rem;">${st.title}</h3><p style="color:var(--muted);margin-bottom:0.65rem;">${st.description}</p>${st.bullets.length ? `<ul style="padding-left:1.15rem;">${st.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` : ""}</div>`).join("")}</div></div></section>`;
  }

  function renderTeam() {
    appRoot.innerHTML = `<section class="section"><div class="container"><span class="eyebrow">Meet Our Team</span><h1 class="h1-luxe">${C.team.pageHeadline}</h1><p style="color:var(--muted);margin-bottom:2rem;">${C.team.pageIntroduction}</p><div style="display:flex;flex-direction:column;gap:1.5rem;">${C.team.members.map((m) => `<div class="arch-card grid-2" style="align-items:center;"><img src="${C.team.image}" alt="${m.name}" style="width:100%;height:320px;object-fit:cover;" onerror="ptImgError(this)" /><div><span class="eyebrow">${m.qualifications}</span><h2 style="font-family:var(--font-serif);font-size:1.75rem;">${m.name}</h2><p style="color:var(--accent);margin-bottom:0.6rem;">${m.role} &middot; ${m.experience}</p><p style="color:var(--muted);margin-bottom:0.9rem;">${m.bio}</p><p style="font-size:0.88rem;"><strong>Education:</strong> ${m.education}<br/><strong>Certifications:</strong> ${m.certifications}<br/><strong>Clinical Interest:</strong> ${m.interests}<br/><strong>Languages:</strong> ${m.languages}<br/><strong>Memberships:</strong> ${m.memberships}</p></div></div>`).join("")}</div></div></section>`;
  }

  function renderFacility() {
    appRoot.innerHTML = `<section class="section"><div class="container"><span class="eyebrow">Our Facility</span><h1 class="h1-luxe">Infrastructure &amp; Specialized Care</h1><div class="grid-2" style="margin-top:2rem;">${C.premiumSections.map((m) => `<div class="arch-card" style="padding:0;"><img src="${m.image}" alt="${m.title}" style="width:100%;height:230px;object-fit:cover;" onerror="ptImgError(this)" /><div style="padding:1.5rem;"><span class="eyebrow">${m.subtitle}</span><h3 style="font-family:var(--font-serif);font-size:1.45rem;">${m.title}</h3><p style="color:var(--muted);">${m.description}</p></div></div>`).join("")}</div></div></section>`;
  }

  function renderResources() {
    appRoot.innerHTML = `<section class="section"><div class="container"><span class="eyebrow">Patient Resources</span><h1 class="h1-luxe">${C.resources.headline}</h1><p style="color:var(--muted);margin-bottom:2rem;">${C.resources.introduction}</p><div class="grid-4">${C.resources.categories.map((cat) => `<div class="arch-card" style="padding:0;"><img src="${cat.image}" alt="${cat.title}" style="width:100%;height:160px;object-fit:cover;" onerror="ptImgError(this)" /><div style="padding:1.15rem;"><h3 style="font-family:var(--font-serif);font-size:1.2rem;">${cat.title}</h3><p style="color:var(--muted);font-size:0.88rem;">${cat.description}</p></div></div>`).join("")}</div><h2 class="h2-luxe" style="margin-top:3rem;">Suggested Blog Topics</h2><div class="grid-3" style="margin-top:1.25rem;">${C.resources.blogTopics.map((t, i) => `<div class="arch-card"><span class="eyebrow">${t.category}</span><h3 style="font-family:var(--font-serif);font-size:1.2rem;">${i + 1}. ${t.title}</h3><small style="color:var(--muted);">${t.readTime}</small></div>`).join("")}</div></div></section>`;
  }

  function renderFaqs() {
    appRoot.innerHTML = `<section class="section"><div class="container" style="max-width:880px;"><span class="eyebrow">FAQs</span><h1 class="h1-luxe">Frequently Asked Questions</h1><input id="faqSearch" class="luxe-input" style="width:100%;margin:1.5rem 0;" placeholder="Search questions..." /><div id="faqList"></div></div></section>`;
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
            <div><span class="eyebrow">Appointment Booking</span><h1 class="h1-luxe">${C.appointment.headline}</h1><p style="color:var(--muted);">${C.appointment.description}</p></div>
            <div class="luxe-carousel"><img src="${C.appointment.image}" alt="Booking" style="height:280px;" onerror="ptImgError(this)" /></div>
          </div>
          <div class="arch-card">
            <form id="apptForm" class="form-grid">
              <div class="form-group"><label>Full Name *</label><input required class="luxe-input" type="text" /></div>
              <div class="form-group"><label>Phone Number *</label><input required class="luxe-input" type="tel" /></div>
              <div class="form-group"><label>Email Address *</label><input required class="luxe-input" type="email" /></div>
              <div class="form-group"><label>Date of Birth</label><input class="luxe-input" type="date" /></div>
              <div class="form-group"><label>Preferred Appointment Date *</label><input required class="luxe-input" type="date" /></div>
              <div class="form-group"><label>Preferred Time</label><input class="luxe-input" type="time" /></div>
              <div class="form-group"><label>Select Treatment Service *</label><select required class="luxe-input"><option value="">Choose service...</option>${C.appointment.servicesOptions.map((o) => `<option>${o}</option>`).join("")}</select></div>
              <div class="form-group"><label>Preferred Contact Method</label><select class="luxe-input"><option>Phone</option><option>WhatsApp</option><option>Email</option></select></div>
              <div class="form-group"><label>Have You Received Previous Treatment?</label><select class="luxe-input"><option>No</option><option>Yes</option></select></div>
              <div class="form-group"><label>Are You Recovering From Surgery?</label><select class="luxe-input"><option>No</option><option>Yes</option></select></div>
              <div class="form-group full"><label>Describe Your Concern</label><textarea class="luxe-input"></textarea></div>
              <div class="form-group full"><button type="submit" class="btn-luxe btn-dark">${C.appointment.submitText}</button></div>
            </form>
            <div id="apptOk" style="display:none;margin-top:1rem;padding:1rem;background:var(--peach);border:1px solid var(--accent);"></div>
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
          <span class="eyebrow">Contact Us</span><h1 class="h1-luxe">${C.contact.headline}</h1><p style="color:var(--muted);margin-bottom:2rem;">${C.contact.description}</p>
          <div class="grid-2">
            <div class="arch-card" style="display:flex;flex-direction:column;gap:0.85rem;">
              <h3 style="font-family:var(--font-serif);font-size:1.5rem;">Clinic Information</h3>
              <p><strong>Clinic Address:</strong> ${C.clinic.address}</p><p><strong>Phone:</strong> ${C.clinic.phone}</p>
              <p><strong>Email:</strong> ${C.clinic.email}</p><p><strong>WhatsApp:</strong> ${C.clinic.whatsapp}</p><p><strong>Working Hours:</strong> ${C.clinic.hours}</p>
            </div>
            <div class="arch-card">
              <form id="cForm" class="form-grid">
                <div class="form-group"><label>Name *</label><input required class="luxe-input" type="text" /></div>
                <div class="form-group"><label>Email *</label><input required class="luxe-input" type="email" /></div>
                <div class="form-group"><label>Phone</label><input class="luxe-input" type="tel" /></div>
                <div class="form-group"><label>Subject *</label><input required class="luxe-input" type="text" /></div>
                <div class="form-group full"><label>Message *</label><textarea required class="luxe-input"></textarea></div>
                <div class="form-group full"><button type="submit" class="btn-luxe btn-dark">${C.contact.cta}</button></div>
              </form>
              <div id="cOk" style="display:none;margin-top:1rem;padding:1rem;background:var(--peach);border:1px solid var(--accent);"></div>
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
    appRoot.innerHTML = `<section class="section"><div class="container" style="max-width:880px;"><span class="eyebrow">Legal</span><h1 class="h1-luxe">Privacy Policy &amp; Disclaimers</h1><div style="display:flex;flex-direction:column;gap:1rem;margin-top:1.5rem;"><div class="arch-card"><h3>Privacy Policy</h3><p style="color:var(--muted);">${C.legal.privacyPolicy}</p></div><div class="arch-card"><h3>Terms &amp; Conditions</h3><p style="color:var(--muted);">${C.legal.termsConditions}</p></div><div class="arch-card"><h3>Medical Disclaimer</h3><p style="color:var(--muted);">${C.clinic.medicalDisclaimer}</p></div><div class="arch-card"><h3>Appointment Policy</h3><p style="color:var(--muted);">${C.legal.appointmentPolicy}</p></div></div></div></section>`;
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
