(function () {
  const C = window.PT_CONTENT;
  const appRoot = document.getElementById("appRoot");
  const navLinks = document.getElementById("navLinks");
  const mobileToggle = document.getElementById("mobileToggle");
  const footerEl = document.getElementById("siteFooter");
  let cleanups = [];

  mobileToggle.addEventListener("click", () => navLinks.classList.toggle("open"));

  function getRoute() {
    return window.location.hash.replace(/^#/, "") || "/";
  }

  function setNav(route) {
    navLinks.querySelectorAll("a[data-route]").forEach((a) => {
      const r = a.getAttribute("data-route");
      a.classList.toggle("active", r === "/" ? route === "/" : route === r || route.startsWith(r + "/"));
    });
    navLinks.classList.remove("open");
  }

  function initSlider(id, total, ms = 5000) {
    const el = document.getElementById(id);
    if (!el) return;
    let i = 0;
    const track = el.querySelector("[data-track]");
    const cap = el.querySelector("[data-caption]");
    const update = () => {
      if (track) track.style.transform = `translateX(-${i * 100}%)`;
      if (cap && el.dataset.captions) {
        const list = JSON.parse(el.dataset.captions);
        cap.textContent = list[i] || "";
      }
    };
    el.querySelector("[data-prev]")?.addEventListener("click", () => { i = (i - 1 + total) % total; update(); });
    el.querySelector("[data-next]")?.addEventListener("click", () => { i = (i + 1) % total; update(); });
    if (ms > 0) {
      const t = setInterval(() => { i = (i + 1) % total; update(); }, ms);
      cleanups.push(() => clearInterval(t));
    }
  }

  function initHorizontal(wrapId, prevId, nextId, total) {
    const wrap = document.getElementById(wrapId);
    if (!wrap) return;
    let idx = 0;
    const track = wrap.querySelector("[data-h-track]");
    const update = () => {
      const visible = window.innerWidth <= 640 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
      const max = Math.max(0, total - visible);
      if (idx > max) idx = 0;
      if (idx < 0) idx = max;
      const w = wrap.querySelector(".h-slide")?.offsetWidth || 0;
      track.style.transform = `translateX(-${idx * (w + 20)}px)`;
    };
    document.getElementById(prevId)?.addEventListener("click", () => { idx--; update(); });
    document.getElementById(nextId)?.addEventListener("click", () => { idx++; update(); });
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
            <strong style="font-family:var(--font-display);font-size:1.35rem;">${C.clinic.name}</strong>
            <p style="color:var(--accent);font-weight:700;margin:0.35rem 0 0.75rem;">${C.clinic.tagline}</p>
            <p style="color:#94a3b8;font-size:0.9rem;">${C.clinic.shortDescription}</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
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
          <div>
            <h4>Our Services</h4>
            <ul>
              <li><a href="#/services/orthopedic-therapy">Orthopedic Therapy</a></li>
              <li><a href="#/services/sports-rehabilitation">Sports Rehabilitation</a></li>
              <li><a href="#/services/neurological-rehabilitation">Neurological Rehabilitation</a></li>
              <li><a href="#/services/post-surgical-rehabilitation">Post-Surgical Rehabilitation</a></li>
              <li><a href="#/services/pediatric-therapy">Pediatric Therapy</a></li>
              <li><a href="#/services/geriatric-therapy">Geriatric Therapy</a></li>
            </ul>
          </div>
          <div>
            <h4>Legal &amp; Pages</h4>
            <ul>
              <li><a href="#/privacy-policy">Privacy Policy</a></li>
              <li><a href="#/privacy-policy">Terms &amp; Conditions</a></li>
              <li><a href="#/privacy-policy">Medical Disclaimer</a></li>
              <li><a href="#/privacy-policy">Appointment Policy</a></li>
              <li><a href="#/facility">Our Facility</a></li>
              <li><a href="#/blog">Blog</a></li>
            </ul>
          </div>
        </div>
        <div style="padding:1rem 1.25rem;background:rgba(255,255,255,0.06);border-radius:12px;font-size:0.82rem;color:#cbd5e1;margin-bottom:1.25rem;">
          <strong>Medical Disclaimer:</strong> ${C.clinic.medicalDisclaimer}
        </div>
        <div style="font-size:0.82rem;color:#94a3b8;display:flex;justify-content:space-between;flex-wrap:wrap;gap:1rem;">
          <span>&copy; ${new Date().getFullYear()} ${C.clinic.name}</span>
          <span>${C.clinic.tagline}</span>
        </div>
      </div>
    `;
  }

  function serviceCard(s) {
    return `
      <a href="#/services/${s.slug}" class="k-card" style="text-decoration:none;color:inherit;display:flex;flex-direction:column;padding:0;overflow:hidden;">
        <img src="${s.homeImage}" alt="${s.title}" style="width:100%;height:200px;object-fit:cover;" onerror="ptImgError(this)" loading="lazy" />
        <div style="padding:1.4rem;display:flex;flex-direction:column;flex:1;">
          <h3 style="font-family:var(--font-display);font-size:1.25rem;margin-bottom:0.45rem;">${s.title}</h3>
          <p style="color:var(--muted);font-size:0.92rem;flex:1;margin-bottom:1rem;">${s.homeSummary}</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-bottom:0.9rem;">
            ${s.homeTags.map((t) => `<span style="font-size:0.74rem;font-weight:700;padding:0.2rem 0.55rem;background:#f1f5f9;border-radius:6px;">${t}</span>`).join("")}
          </div>
          <span style="font-family:var(--font-display);font-weight:800;color:var(--accent);font-size:0.88rem;">View Treatment <i class="fa-solid fa-arrow-right"></i></span>
        </div>
      </a>
    `;
  }

  function renderHome() {
    const featured = C.homeServicesSection.featuredSlugs.map((sl) => C.services.find((x) => x.slug === sl)).filter(Boolean);
    const ribbonItems = [...C.hero.trustIndicators, ...C.hero.trustIndicators, ...C.hero.trustIndicators];

    appRoot.innerHTML = `
      <!-- SECTION 01: HERO -->
      <section class="container">
        <div class="hero-split">
          <div>
            <span class="kicker">High-Impact Rehabilitation</span>
            <h1 class="display-h1">${C.hero.headline}</h1>
            <p style="font-size:1.15rem;font-weight:600;margin-bottom:0.85rem;">${C.hero.subheadline}</p>
            <p style="color:var(--muted);margin-bottom:1.85rem;">${C.hero.supportingContent}</p>
            <div style="display:flex;flex-wrap:wrap;gap:1rem;">
              <a href="#/appointment" class="btn-kinetic btn-accent">${C.hero.primaryCta} <i class="fa-solid fa-arrow-right"></i></a>
              <a href="#/services" class="btn-kinetic btn-white">${C.hero.secondaryCta}</a>
            </div>
          </div>
          <div class="hero-frame" id="heroSlider" data-captions='${JSON.stringify(C.hero.images.map((i) => i.caption))}'>
            <div class="carousel-track" data-track>
              ${C.hero.images.map((im) => `<div class="carousel-slide"><img src="${im.url}" alt="${im.alt}" onerror="ptImgError(this)" /></div>`).join("")}
            </div>
            <div class="carousel-bar">
              <span data-caption style="font-family:var(--font-display);font-weight:700;font-size:0.95rem;">${C.hero.images[0].caption}</span>
              <div class="c-btns">
                <button class="c-btn" data-prev aria-label="Previous"><i class="fa-solid fa-chevron-left"></i></button>
                <button class="c-btn" data-next aria-label="Next"><i class="fa-solid fa-chevron-right"></i></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- KINETIC TRUST RIBBON -->
      <div class="ribbon-wrap">
        <div class="ribbon-track">
          ${ribbonItems.map((t) => `<span class="ribbon-item"><i class="fa-solid fa-bolt"></i> ${t}</span>`).join("")}
        </div>
      </div>

      <!-- SECTION 02: INTRODUCTION -->
      <section class="section">
        <div class="container">
          <div class="k-card reveal" style="padding:2.5rem;">
            <span class="kicker">Introduction</span>
            <h2 class="display-h2">${C.introduction.heading}</h2>
            <div class="grid-3" style="margin:1.5rem 0 2rem;">
              ${C.introduction.paragraphs.map((p) => `<p style="color:var(--muted);">${p}</p>`).join("")}
            </div>
            <a href="#/approach" class="btn-kinetic btn-dark">${C.introduction.cta} <i class="fa-solid fa-arrow-right"></i></a>
          </div>
        </div>
      </section>

      <!-- SECTION 03: OUR SERVICES CAROUSEL -->
      <section class="section section-dark">
        <div class="container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1.25rem;margin-bottom:2rem;">
            <div>
              <span class="kicker">Our Services</span>
              <h2 class="display-h2">${C.homeServicesSection.heading}</h2>
              <p style="color:#cbd5e1;max-width:65ch;">${C.homeServicesSection.description}</p>
            </div>
            <div style="display:flex;gap:0.6rem;align-items:center;">
              <button class="c-btn" id="svcPrev" aria-label="Previous"><i class="fa-solid fa-chevron-left"></i></button>
              <button class="c-btn" id="svcNext" aria-label="Next"><i class="fa-solid fa-chevron-right"></i></button>
              <a href="#/services" class="btn-kinetic btn-accent">${C.homeServicesSection.cta}</a>
            </div>
          </div>
          <div class="h-carousel-viewport" id="svcCarousel">
            <div class="h-carousel-track" data-h-track>
              ${featured.map((s) => `<div class="h-slide">${serviceCard(s)}</div>`).join("")}
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 04: CONDITIONS WE TREAT -->
      <section class="section">
        <div class="container">
          <span class="kicker">Conditions We Treat</span>
          <h2 class="display-h2">${C.conditionsSection.heading}</h2>
          <p style="color:var(--muted);max-width:65ch;">${C.conditionsSection.description}</p>
          <div class="cond-grid-pills reveal">
            ${C.conditionsSection.homeConditions.map((c) => `<span class="cond-pill">${c}</span>`).join("")}
          </div>
          <a href="#/conditions" class="btn-kinetic btn-accent">${C.conditionsSection.cta} <i class="fa-solid fa-arrow-right"></i></a>
        </div>
      </section>

      <!-- SECTION 05: WHY CHOOSE US -->
      <section class="section" style="background:#fff;border-top:2px solid var(--dark);border-bottom:2px solid var(--dark);">
        <div class="container">
          <span class="kicker">Why Choose Us</span>
          <h2 class="display-h2">${C.whyChooseUs.heading}</h2>
          <p style="color:var(--muted);max-width:70ch;margin-bottom:2rem;">${C.whyChooseUs.content.join(" ")}</p>
          <div class="grid-3">
            ${C.whyChooseUs.advantages
              .map(
                (a) => `
              <div class="k-card reveal">
                <div style="font-family:var(--font-display);font-weight:800;font-size:1.75rem;color:var(--accent);margin-bottom:0.4rem;">${a.num}</div>
                <h3 style="font-family:var(--font-display);font-size:1.18rem;margin-bottom:0.4rem;">${a.title}</h3>
                <p style="color:var(--muted);font-size:0.92rem;">${a.description}</p>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- SECTION 06: TREATMENT APPROACH -->
      <section class="section">
        <div class="container">
          <span class="kicker">Our Treatment Approach</span>
          <h2 class="display-h2">${C.approach.heading}</h2>
          <div class="grid-2" style="margin-top:2rem;align-items:start;">
            <div style="display:flex;flex-direction:column;gap:0.85rem;">
              ${C.approach.homeSteps
                .map(
                  (st) => `
                <div class="k-card reveal" style="padding:1.15rem 1.35rem;">
                  <strong style="color:var(--accent);font-family:var(--font-display);">${st.step} — ${st.title}</strong>
                  <p style="color:var(--muted);font-size:0.92rem;margin-top:0.25rem;">${st.description}</p>
                </div>`
                )
                .join("")}
            </div>
            <div class="hero-frame" id="appSlider">
              <div class="carousel-track" data-track>
                ${C.approach.images.map((u, i) => `<div class="carousel-slide"><img src="${u}" alt="Approach ${i + 1}" onerror="ptImgError(this)" /></div>`).join("")}
              </div>
              <div class="carousel-bar">
                <span style="font-family:var(--font-display);font-weight:700;">Structured Recovery Phases</span>
                <div class="c-btns">
                  <button class="c-btn" data-prev aria-label="Prev"><i class="fa-solid fa-chevron-left"></i></button>
                  <button class="c-btn" data-next aria-label="Next"><i class="fa-solid fa-chevron-right"></i></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 12: PREMIUM CLINIC MODULES -->
      <section class="section section-dark">
        <div class="container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;margin-bottom:2rem;">
            <div>
              <span class="kicker">Clinic Programs</span>
              <h2 class="display-h2">Facility, Exercise Library &amp; Home Care</h2>
            </div>
            <div style="display:flex;gap:0.5rem;">
              <button class="c-btn" id="premPrev"><i class="fa-solid fa-chevron-left"></i></button>
              <button class="c-btn" id="premNext"><i class="fa-solid fa-chevron-right"></i></button>
            </div>
          </div>
          <div class="h-carousel-viewport" id="premCarousel">
            <div class="h-carousel-track" data-h-track>
              ${C.premiumSections
                .map(
                  (m) => `
                <div class="h-slide k-card" style="padding:0;overflow:hidden;">
                  <img src="${m.image}" alt="${m.title}" style="width:100%;height:190px;object-fit:cover;" onerror="ptImgError(this)" />
                  <div style="padding:1.35rem;">
                    <span style="font-size:0.75rem;color:var(--accent);font-weight:700;text-transform:uppercase;">${m.subtitle}</span>
                    <h3 style="font-family:var(--font-display);font-size:1.2rem;margin:0.3rem 0 0.5rem;">${m.title}</h3>
                    <p style="color:#cbd5e1;font-size:0.9rem;">${m.description}</p>
                  </div>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 07: MEET OUR TEAM -->
      <section class="section">
        <div class="container">
          <div style="display:flex;justify-content:space-between;align-items:flex-end;flex-wrap:wrap;gap:1rem;margin-bottom:2rem;">
            <div>
              <span class="kicker">Meet Our Team</span>
              <h2 class="display-h2">${C.team.heading}</h2>
              <p style="color:var(--muted);">${C.team.description}</p>
            </div>
            <a href="#/team" class="btn-kinetic btn-dark">${C.team.cta}</a>
          </div>
          <div class="k-card grid-2 reveal" style="align-items:center;">
            <img src="${C.team.image}" alt="${C.team.members[0].name}" style="width:100%;height:340px;object-fit:cover;border-radius:12px;border:2px solid var(--dark);" onerror="ptImgError(this)" />
            <div>
              <span class="kicker">${C.team.members[0].qualifications}</span>
              <h3 style="font-family:var(--font-display);font-size:1.7rem;">${C.team.members[0].name}</h3>
              <p style="color:var(--accent);font-weight:700;margin-bottom:0.8rem;">${C.team.members[0].role}</p>
              <p style="color:var(--muted);margin-bottom:1rem;">${C.team.members[0].bio}</p>
              <div style="display:flex;flex-wrap:wrap;gap:0.45rem;">
                ${C.team.members[0].specializations.map((sp) => `<span class="cond-pill" style="padding:0.35rem 0.75rem;font-size:0.82rem;">${sp}</span>`).join("")}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 08: TESTIMONIALS -->
      <section class="section" style="background:#fff;border-top:2px solid var(--dark);">
        <div class="container">
          <span class="kicker">Patient Testimonials</span>
          <h2 class="display-h2">${C.testimonials.heading}</h2>
          <p style="color:var(--muted);margin-bottom:2rem;">${C.testimonials.introduction}</p>
          <div class="k-card" id="testiSlider" style="overflow:hidden;background:var(--dark);color:#fff;">
            <div class="carousel-track" data-track>
              ${C.testimonials.items
                .map(
                  (t) => `
                <div class="carousel-slide" style="padding:1rem;">
                  <p style="font-family:var(--font-display);font-size:1.45rem;font-weight:700;margin-bottom:1rem;">"${t.quote}"</p>
                  <span style="color:var(--accent);font-weight:700;">${t.program}</span> &middot; <span style="color:#cbd5e1;">${t.patient}</span>
                </div>`
                )
                .join("")}
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-top:1.25rem;padding:0 1rem;flex-wrap:wrap;gap:1rem;">
              <small style="color:#94a3b8;">${C.testimonials.note}</small>
              <div class="c-btns">
                <button class="c-btn" data-prev><i class="fa-solid fa-chevron-left"></i></button>
                <button class="c-btn" data-next><i class="fa-solid fa-chevron-right"></i></button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- SECTION 09: FINAL CTA -->
      <section class="section section-accent">
        <div class="container" style="text-align:center;">
          <h2 class="display-h2">${C.finalCta.heading}</h2>
          <p style="font-size:1.15rem;max-width:60ch;margin:0 auto 2rem;font-weight:500;">${C.finalCta.description}</p>
          <a href="#/appointment" class="btn-kinetic btn-white">${C.finalCta.cta} <i class="fa-solid fa-arrow-right"></i></a>
        </div>
      </section>
    `;

    initSlider("heroSlider", C.hero.images.length, 5000);
    initSlider("appSlider", C.approach.images.length, 5500);
    initSlider("testiSlider", C.testimonials.items.length, 6000);
    initHorizontal("svcCarousel", "svcPrev", "svcNext", featured.length);
    initHorizontal("premCarousel", "premPrev", "premNext", C.premiumSections.length);
  }

  function renderAbout() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="hero-split">
            <div>
              <span class="kicker">About Us</span>
              <h1 class="display-h1">${C.about.headline}</h1>
              <p style="font-size:1.1rem;color:var(--muted);">${C.about.subheading}</p>
            </div>
            <div class="hero-frame" id="aboutSlider">
              <div class="carousel-track" data-track>
                ${C.about.heroImages.map((u, i) => `<div class="carousel-slide"><img src="${u}" alt="About ${i + 1}" onerror="ptImgError(this)" /></div>`).join("")}
              </div>
              <div class="carousel-bar">
                <span>Our Rehabilitation Practice</span>
                <div class="c-btns"><button class="c-btn" data-prev><i class="fa-solid fa-chevron-left"></i></button><button class="c-btn" data-next><i class="fa-solid fa-chevron-right"></i></button></div>
              </div>
            </div>
          </div>

          <div class="k-card" style="margin-top:2.5rem;">
            <span class="kicker">Who We Are</span>
            <h2 class="display-h2">${C.about.whoWeAreHeading}</h2>
            <div class="grid-2" style="margin-top:1rem;">
              ${C.about.whoWeAreParagraphs.map((p) => `<p style="color:var(--muted);">${p}</p>`).join("")}
            </div>
          </div>

          <div class="grid-2" style="margin-top:1.75rem;">
            <div class="k-card"><span class="kicker">${C.about.missionHeading}</span><p style="font-weight:500;">${C.about.missionText}</p></div>
            <div class="k-card"><span class="kicker">${C.about.visionHeading}</span><p style="font-weight:500;">${C.about.visionText}</p></div>
          </div>

          <div style="margin-top:3rem;">
            <span class="kicker">Our Core Values</span>
            <div class="grid-3" style="margin-top:1rem;">
              ${C.about.coreValues.map((v) => `<div class="k-card"><h3 style="font-family:var(--font-display);color:var(--accent);margin-bottom:0.4rem;">${v.title}</h3><p style="color:var(--muted);font-size:0.93rem;">${v.description}</p></div>`).join("")}
            </div>
          </div>
        </div>
      </section>
    `;
    initSlider("aboutSlider", C.about.heroImages.length, 5000);
  }

  function renderServices() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <span class="kicker">All Services</span>
          <h1 class="display-h1">${C.homeServicesSection.heading}</h1>
          <p style="color:var(--muted);max-width:65ch;margin-bottom:2.5rem;">${C.homeServicesSection.description}</p>
          <div class="grid-3">${C.services.map(serviceCard).join("")}</div>
        </div>
      </section>
    `;
  }

  function renderServiceDetail(slug) {
    const s = C.services.find((x) => x.slug === slug) || C.services[0];
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <a href="#/services" class="btn-kinetic btn-white" style="margin-bottom:1.5rem;"><i class="fa-solid fa-arrow-left"></i> All Services</a>
          <div class="hero-split" style="padding-top:0.5rem;">
            <div>
              <span class="kicker">${s.title}</span>
              <h1 class="display-h1">${s.headline}</h1>
              ${s.description.map((p) => `<p style="color:var(--muted);margin-bottom:1rem;">${p}</p>`).join("")}
              <a href="#/appointment" class="btn-kinetic btn-accent">Book ${s.shortTitle} <i class="fa-solid fa-arrow-right"></i></a>
            </div>
            <div class="hero-frame"><img src="${s.detailImage}" alt="${s.title}" onerror="ptImgError(this)" /></div>
          </div>
          <div class="grid-3" style="margin-top:2rem;">
            <div class="k-card"><h3 style="font-family:var(--font-display);color:var(--accent);margin-bottom:0.8rem;">${s.list1Title}</h3><ul style="padding-left:1.1rem;">${s.list1Items.map((i) => `<li>${i}</li>`).join("")}</ul></div>
            <div class="k-card"><h3 style="font-family:var(--font-display);color:var(--accent);margin-bottom:0.8rem;">${s.list2Title}</h3><ul style="padding-left:1.1rem;">${s.list2Items.map((i) => `<li>${i}</li>`).join("")}</ul></div>
            <div class="k-card"><h3 style="font-family:var(--font-display);color:var(--accent);margin-bottom:0.8rem;">${s.list3Title}</h3><ul style="padding-left:1.1rem;">${s.list3Items.map((i) => `<li>${i}</li>`).join("")}</ul></div>
          </div>
        </div>
      </section>
    `;
  }

  function renderConditions() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <span class="kicker">Conditions We Treat</span>
          <h1 class="display-h1">${C.conditionsPage.heading}</h1>
          <p style="color:var(--muted);max-width:65ch;margin-bottom:2rem;">${C.conditionsPage.introduction}</p>
          <div class="grid-3">
            ${C.conditionsPage.items.map((c) => `<div class="k-card"><span class="kicker">${c.category}</span><h3 style="font-family:var(--font-display);font-size:1.25rem;margin-bottom:0.4rem;">${c.name}</h3><p style="color:var(--muted);font-size:0.93rem;">${c.description}</p></div>`).join("")}
          </div>
          <div class="k-card" style="margin-top:2rem;background:var(--dark);color:#fff;">${C.conditionsPage.disclaimer}</div>
        </div>
      </section>
    `;
  }

  function renderApproach() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <span class="kicker">How It Works</span>
          <h1 class="display-h1">${C.approach.pageHeadline}</h1>
          <div class="grid-2" style="margin-top:2rem;">
            ${C.approach.detailedStages
              .map(
                (st) => `
              <div class="k-card">
                <span class="kicker">${st.stage}</span>
                <h3 style="font-family:var(--font-display);font-size:1.3rem;margin-bottom:0.5rem;">${st.title}</h3>
                <p style="color:var(--muted);margin-bottom:0.65rem;">${st.description}</p>
                ${st.bullets.length ? `<ul style="padding-left:1.15rem;">${st.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>` : ""}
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
          <span class="kicker">Meet Our Team</span>
          <h1 class="display-h1">${C.team.pageHeadline}</h1>
          <p style="color:var(--muted);margin-bottom:2rem;">${C.team.pageIntroduction}</p>
          <div style="display:flex;flex-direction:column;gap:1.5rem;">
            ${C.team.members
              .map(
                (m) => `
              <div class="k-card grid-2" style="align-items:center;">
                <img src="${C.team.image}" alt="${m.name}" style="width:100%;height:320px;object-fit:cover;border-radius:12px;border:2px solid var(--dark);" onerror="ptImgError(this)" />
                <div>
                  <span class="kicker">${m.qualifications}</span>
                  <h2 style="font-family:var(--font-display);font-size:1.6rem;">${m.name}</h2>
                  <p style="color:var(--accent);font-weight:700;margin-bottom:0.6rem;">${m.role} &middot; ${m.experience}</p>
                  <p style="color:var(--muted);margin-bottom:0.9rem;">${m.bio}</p>
                  <p style="font-size:0.88rem;"><strong>Education:</strong> ${m.education}<br/><strong>Certifications:</strong> ${m.certifications}<br/><strong>Clinical Interest:</strong> ${m.interests}<br/><strong>Languages:</strong> ${m.languages}<br/><strong>Memberships:</strong> ${m.memberships}</p>
                </div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderFacility() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <span class="kicker">Our Facility &amp; Programs</span>
          <h1 class="display-h1">Clinical Infrastructure &amp; Specialized Care</h1>
          <div class="grid-2" style="margin-top:2rem;">
            ${C.premiumSections
              .map(
                (m) => `
              <div class="k-card" style="padding:0;overflow:hidden;">
                <img src="${m.image}" alt="${m.title}" style="width:100%;height:230px;object-fit:cover;" onerror="ptImgError(this)" />
                <div style="padding:1.5rem;">
                  <span class="kicker">${m.subtitle}</span>
                  <h3 style="font-family:var(--font-display);font-size:1.3rem;margin-bottom:0.45rem;">${m.title}</h3>
                  <p style="color:var(--muted);">${m.description}</p>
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
          <span class="kicker">Patient Resources</span>
          <h1 class="display-h1">${C.resources.headline}</h1>
          <p style="color:var(--muted);margin-bottom:2rem;">${C.resources.introduction}</p>
          <div class="grid-4">
            ${C.resources.categories
              .map(
                (cat) => `
              <div class="k-card" style="padding:0;overflow:hidden;">
                <img src="${cat.image}" alt="${cat.title}" style="width:100%;height:160px;object-fit:cover;" onerror="ptImgError(this)" />
                <div style="padding:1.15rem;"><h3 style="font-family:var(--font-display);font-size:1.1rem;margin-bottom:0.35rem;">${cat.title}</h3><p style="color:var(--muted);font-size:0.88rem;">${cat.description}</p></div>
              </div>`
              )
              .join("")}
          </div>
          <h2 class="display-h2" style="margin-top:3rem;">Suggested Blog Topics</h2>
          <div class="grid-3" style="margin-top:1.25rem;">
            ${C.resources.blogTopics.map((t, i) => `<div class="k-card"><span class="kicker">${t.category}</span><h3 style="font-family:var(--font-display);font-size:1.05rem;">${i + 1}. ${t.title}</h3><small style="color:var(--muted);">${t.readTime}</small></div>`).join("")}
          </div>
        </div>
      </section>
    `;
  }

  function renderFaqs() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container" style="max-width:900px;">
          <span class="kicker">FAQs</span>
          <h1 class="display-h1">Frequently Asked Questions</h1>
          <input id="faqSearch" class="form-input" style="width:100%;margin:1.5rem 0;" placeholder="Search questions..." />
          <div id="faqList"></div>
        </div>
      </section>
    `;
    const list = document.getElementById("faqList");
    const draw = (q = "") => {
      list.innerHTML = C.faqs
        .filter((f) => f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q))
        .map((f, i) => `<div class="faq-item ${i === 0 ? "open" : ""}"><button class="faq-q"><span>${f.q}</span><i class="fa-solid fa-chevron-down"></i></button><div class="faq-a">${f.a}</div></div>`)
        .join("");
      list.querySelectorAll(".faq-q").forEach((b) => b.addEventListener("click", () => b.parentElement.classList.toggle("open")));
    };
    draw();
    document.getElementById("faqSearch").addEventListener("input", (e) => draw(e.target.value.trim().toLowerCase()));
  }

  function renderAppointment() {
    appRoot.innerHTML = `
      <section class="section">
        <div class="container">
          <div class="hero-split" style="padding-top:0;">
            <div>
              <span class="kicker">Appointment Booking</span>
              <h1 class="display-h1">${C.appointment.headline}</h1>
              <p style="color:var(--muted);">${C.appointment.description}</p>
            </div>
            <div class="hero-frame"><img src="${C.appointment.image}" alt="Appointment" style="height:280px;" onerror="ptImgError(this)" /></div>
          </div>
          <div class="k-card">
            <form id="apptForm" class="form-grid">
              <div class="form-group"><label>Full Name *</label><input required class="form-input" type="text" /></div>
              <div class="form-group"><label>Phone Number *</label><input required class="form-input" type="tel" /></div>
              <div class="form-group"><label>Email Address *</label><input required class="form-input" type="email" /></div>
              <div class="form-group"><label>Date of Birth</label><input class="form-input" type="date" /></div>
              <div class="form-group"><label>Preferred Appointment Date *</label><input required class="form-input" type="date" /></div>
              <div class="form-group"><label>Preferred Time</label><input class="form-input" type="time" /></div>
              <div class="form-group"><label>Select Treatment Service *</label><select required class="form-input"><option value="">Select service...</option>${C.appointment.servicesOptions.map((o) => `<option>${o}</option>`).join("")}</select></div>
              <div class="form-group"><label>Preferred Contact Method</label><select class="form-input"><option>Phone</option><option>WhatsApp</option><option>Email</option></select></div>
              <div class="form-group"><label>Have You Received Previous Treatment?</label><select class="form-input"><option>No</option><option>Yes</option></select></div>
              <div class="form-group"><label>Are You Recovering From Surgery?</label><select class="form-input"><option>No</option><option>Yes</option></select></div>
              <div class="form-group full"><label>Describe Your Concern</label><textarea class="form-input"></textarea></div>
              <div class="form-group full"><button type="submit" class="btn-kinetic btn-accent">${C.appointment.submitText} <i class="fa-solid fa-bolt"></i></button></div>
            </form>
            <div id="apptOk" style="display:none;margin-top:1rem;padding:1rem;background:#dcfce7;border:2px solid #16a34a;border-radius:10px;font-weight:600;"></div>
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
          <span class="kicker">Contact Us</span>
          <h1 class="display-h1">${C.contact.headline}</h1>
          <p style="color:var(--muted);margin-bottom:2rem;">${C.contact.description}</p>
          <div class="grid-2">
            <div class="k-card" style="display:flex;flex-direction:column;gap:0.9rem;">
              <h3 style="font-family:var(--font-display);font-size:1.35rem;">Clinic Information</h3>
              <p><strong>Clinic Address:</strong> ${C.clinic.address}</p>
              <p><strong>Phone:</strong> ${C.clinic.phone}</p>
              <p><strong>Email:</strong> ${C.clinic.email}</p>
              <p><strong>WhatsApp:</strong> ${C.clinic.whatsapp}</p>
              <p><strong>Working Hours:</strong> ${C.clinic.hours}</p>
            </div>
            <div class="k-card">
              <form id="cForm" class="form-grid">
                <div class="form-group"><label>Name *</label><input required class="form-input" type="text" /></div>
                <div class="form-group"><label>Email *</label><input required class="form-input" type="email" /></div>
                <div class="form-group"><label>Phone</label><input class="form-input" type="tel" /></div>
                <div class="form-group"><label>Subject *</label><input required class="form-input" type="text" /></div>
                <div class="form-group full"><label>Message *</label><textarea required class="form-input"></textarea></div>
                <div class="form-group full"><button type="submit" class="btn-kinetic btn-accent">${C.contact.cta}</button></div>
              </form>
              <div id="cOk" style="display:none;margin-top:1rem;padding:1rem;background:#dcfce7;border:2px solid #16a34a;border-radius:10px;font-weight:600;"></div>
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
    appRoot.innerHTML = `
      <section class="section">
        <div class="container" style="max-width:900px;">
          <span class="kicker">Legal &amp; Policies</span>
          <h1 class="display-h1">Privacy Policy &amp; Disclaimers</h1>
          <div style="display:flex;flex-direction:column;gap:1rem;margin-top:1.5rem;">
            <div class="k-card"><h3>Privacy Policy</h3><p style="color:var(--muted);">${C.legal.privacyPolicy}</p></div>
            <div class="k-card"><h3>Terms &amp; Conditions</h3><p style="color:var(--muted);">${C.legal.termsConditions}</p></div>
            <div class="k-card"><h3>Medical Disclaimer</h3><p style="color:var(--muted);">${C.clinic.medicalDisclaimer}</p></div>
            <div class="k-card"><h3>Appointment Policy</h3><p style="color:var(--muted);">${C.legal.appointmentPolicy}</p></div>
          </div>
        </div>
      </section>
    `;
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
