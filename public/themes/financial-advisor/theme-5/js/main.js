/* ==========================================================================
   ALDER & PARTNERS — Main Interactive Controller (Theme 5: Warm Craft)
   Responsive Navbar, Drawer, Hero Decision Ledger, Advisor Slot Picker,
   Cashflow Router, Family Constellation, Calculators & Concierge
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const DATA = window.ALDER_DATA;
  const CALC = window.ALDER_CALC;
  const CHARTS = window.ALDER_CHARTS;

  /* ---------- 1. Scroll Progress & Sticky Header ---------- */
  const progressEl = document.getElementById("scrollProgress");
  const headerEl = document.getElementById("siteHeader");

  const onScroll = () => {
    const top = window.scrollY || document.documentElement.scrollTop;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progressEl && max > 0) {
      progressEl.style.width = `${Math.min(100, (top / max) * 100)}%`;
    }
    headerEl?.classList.toggle("is-scrolled", top > 20);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- 2. Top Ribbon ---------- */
  const ribbon = document.getElementById("topRibbon");
  document.getElementById("closeRibbon")?.addEventListener("click", () => {
    ribbon?.classList.add("is-hidden");
  });

  /* ---------- 3. Desktop Dropdowns ---------- */
  const navItems = document.querySelectorAll(".nav-item[data-dropdown]");
  const closeDropdowns = (except = null) => {
    navItems.forEach((item) => {
      if (item !== except) {
        item.classList.remove("is-open");
        item.querySelector(".nav-trigger")?.setAttribute("aria-expanded", "false");
      }
    });
  };

  navItems.forEach((item) => {
    const trigger = item.querySelector(".nav-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = !item.classList.contains("is-open");
      closeDropdowns(willOpen ? item : null);
      item.classList.toggle("is-open", willOpen);
      trigger.setAttribute("aria-expanded", String(willOpen));
    });

    let timer;
    item.addEventListener("mouseenter", () => {
      if (window.innerWidth > 1120) {
        clearTimeout(timer);
        closeDropdowns(item);
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });

    item.addEventListener("mouseleave", () => {
      if (window.innerWidth > 1120) {
        timer = setTimeout(() => {
          item.classList.remove("is-open");
          trigger.setAttribute("aria-expanded", "false");
        }, 160);
      }
    });
  });

  /* ---------- 4. Responsive Mobile Drawer ---------- */
  const hamburger = document.getElementById("hamburgerBtn");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileBackdrop = document.getElementById("mobileBackdrop");
  const mobileClose = document.getElementById("mobileCloseBtn");

  const openDrawer = () => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    hamburger?.classList.add("is-active");
    hamburger?.setAttribute("aria-expanded", "true");
    document.body.classList.add("no-scroll");
  };

  const closeDrawer = () => {
    if (!mobileDrawer) return;
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    hamburger?.classList.remove("is-active");
    hamburger?.setAttribute("aria-expanded", "false");
    document.body.classList.remove("no-scroll");
  };

  hamburger?.addEventListener("click", () => {
    mobileDrawer?.classList.contains("is-open") ? closeDrawer() : openDrawer();
  });
  mobileBackdrop?.addEventListener("click", closeDrawer);
  mobileClose?.addEventListener("click", closeDrawer);

  document.querySelectorAll(".mobile-acc-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.closest(".mobile-acc-item")?.classList.toggle("is-open");
    });
  });
  mobileDrawer?.querySelectorAll("a, [data-open-modal]").forEach((el) => {
    el.addEventListener("click", closeDrawer);
  });

  /* ---------- 5. Modals (Search, Login, Book Call) ---------- */
  const modals = document.querySelectorAll(".modal-backdrop");
  const closeAllModals = () => {
    modals.forEach((m) => m.classList.remove("is-open"));
    document.body.classList.remove("no-scroll");
  };

  const openModal = (id) => {
    closeDrawer();
    closeAllModals();
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("is-open");
    document.body.classList.add("no-scroll");
    const firstInput = el.querySelector("input");
    if (firstInput) setTimeout(() => firstInput.focus(), 60);
  };
  window.openAlderModal = openModal;

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openModal(btn.dataset.openModal);
    });
  });

  modals.forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
    backdrop.querySelector(".modal-close")?.addEventListener("click", closeAllModals);
  });

  document.addEventListener("click", () => closeDropdowns());
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDropdowns();
      closeDrawer();
      closeAllModals();
    }
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openModal("searchModal");
    }
  });

  /* Search Logic */
  const searchInput = document.getElementById("commandSearchInput");
  const searchResults = document.getElementById("commandSearchResults");
  if (searchInput && searchResults && DATA) {
    const index = [
      ...DATA.calculatorsList.map((c) => ({ title: c.title, type: "Calculator", href: c.href })),
      ...DATA.advisoryPillars.map((p) => ({ title: p.title, type: "Advisory", href: "index.html#advisory-pillars" })),
      ...DATA.insights.map((a) => ({ title: a.title, type: "Journal", href: "insights.html" })),
      { title: "Wealth DNA Assessment", type: "Diagnostic", href: "scoring.html#wealth-dna" },
      { title: "Product Scoring & Rankings", type: "Rankings", href: "scoring.html" },
      { title: "Household Wealth Ledger", type: "Platform", href: "index.html#family-lens" }
    ];

    const renderHits = (q = "") => {
      const term = q.trim().toLowerCase();
      const hits = term ? index.filter((x) => x.title.toLowerCase().includes(term) || x.type.toLowerCase().includes(term)) : index.slice(0, 6);
      searchResults.innerHTML = hits.length
        ? hits.slice(0, 8).map((h) => `
            <a class="search-hit" href="${h.href}">
              <span>${h.title}</span>
              <span class="calc-badge calc-badge--warm">${h.type}</span>
            </a>`).join("")
        : `<p style="color:var(--ink-3);font-size:0.88rem;margin:6px 0;">No matches for "${q}".</p>`;
    };
    renderHits("");
    searchInput.addEventListener("input", (e) => renderHits(e.target.value));
  }

  /* Booking & Login Forms */
  const bookingForm = document.getElementById("bookingForm");
  const bookingSuccess = document.getElementById("bookingSuccess");
  if (bookingForm && bookingSuccess) {
    bookingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = bookingForm.querySelector("[name='clientName']").value.trim() || "Client";
      const goal = bookingForm.querySelector("[name='primaryGoal']").value;
      const mode = bookingForm.querySelector("[name='meetMode']").value;
      bookingForm.style.display = "none";
      bookingSuccess.style.display = "block";
      bookingSuccess.innerHTML = `
        <div style="text-align:center;padding:12px 0;">
          <h3 style="color:var(--olive);margin-bottom:8px;">Consultation Reserved, ${name}</h3>
          <p style="font-size:0.9rem;color:var(--ink-2);">Your Qualified Financial Advisor is scheduled for <strong>${goal}</strong> (${mode}). Pre-call ledger checklist sent.</p>
          <button type="button" class="btn btn--dark btn--sm" id="resetBookingBtn" style="margin-top:8px;">Book Another Slot</button>
        </div>`;
      document.getElementById("resetBookingBtn")?.addEventListener("click", () => {
        bookingForm.reset();
        bookingForm.style.display = "block";
        bookingSuccess.style.display = "none";
      });
    });
  }

  const loginForm = document.getElementById("loginForm");
  const loginStatus = document.getElementById("loginStatus");
  if (loginForm && loginStatus) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = loginForm.querySelector("input[type='email']").value.trim();
      loginStatus.innerHTML = `<div style="margin-top:12px;padding:10px 12px;border-radius:6px;background:var(--olive-soft);color:var(--olive);font-size:0.86rem;font-weight:600;">One-time passcode sent to ${email}. Demo household ledger is unlocked in Section 03 below.</div>`;
    });
  }

  /* ---------- 6. Hero Dilemma Switcher + Live Decision Ledger ---------- */
  const dilemmaTabs = document.getElementById("dilemmaTabs");
  if (dilemmaTabs && DATA && CALC) {
    const eyebrow = document.getElementById("heroEyebrow");
    const headline = document.getElementById("heroHeadline");
    const sub = document.getElementById("heroSub");
    const cta = document.getElementById("heroPrimaryCta");
    const hLoan = document.getElementById("heroLoanInput");
    const hSurplus = document.getElementById("heroSurplusInput");
    const hLoanOut = document.getElementById("heroLoanOut");
    const hSurplusOut = document.getElementById("heroSurplusOut");
    const hDeltaVal = document.getElementById("heroDeltaVal");
    const hDeltaNote = document.getElementById("heroDeltaNote");

    const updateHeroLedger = () => {
      if (!hLoan || !hSurplus || !hDeltaVal) return;
      const loan = +hLoan.value;
      const surplus = +hSurplus.value;
      if (hLoanOut) hLoanOut.textContent = CALC.formatINR(loan);
      if (hSurplusOut) hSurplusOut.textContent = `${CALC.formatExactINR(surplus)}/mo`;

      const res = CALC.loanPrepay({
        principal: loan,
        rate: 8.6,
        tenureYears: 18,
        extraMonthly: surplus,
        expectedInvestReturn: 12
      });
      const delta = res.keepLoanInvestFV - res.prepayAndInvestFV;
      hDeltaVal.textContent = `${delta >= 0 ? "+" : "-"}${CALC.formatINR(Math.abs(delta))}`;
      if (hDeltaNote) {
        hDeltaNote.textContent = `${res.winner} · Prepay saves ${CALC.formatINR(res.interestSaved)} interest (${Math.floor(res.monthsSaved / 12)}y ${res.monthsSaved % 12}m faster)`;
      }
    };

    hLoan?.addEventListener("input", updateHeroLedger);
    hSurplus?.addEventListener("input", updateHeroLedger);
    updateHeroLedger();

    dilemmaTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-chip");
      if (!btn) return;
      const item = DATA.dilemmas.find((d) => d.id === btn.dataset.id);
      if (!item) return;
      dilemmaTabs.querySelectorAll(".tab-chip").forEach((b) => b.classList.toggle("is-active", b === btn));
      if (eyebrow) eyebrow.textContent = item.eyebrow;
      if (headline) headline.textContent = item.headline;
      if (sub) sub.textContent = item.sub;
      if (cta) {
        cta.textContent = `${item.ctaText} →`;
        cta.setAttribute("href", item.ctaHref);
      }
    });
  }

  /* ---------- 7. Inline Advisor Match & Slot Picker ---------- */
  const advisorRoster = document.getElementById("advisorRoster");
  const slotPills = document.getElementById("advisorSlots");
  const advisorSummary = document.getElementById("advisorSelectionSummary");
  const quickReserveBtn = document.getElementById("quickReserveBtn");

  if (advisorRoster && slotPills && DATA) {
    let selectedAdvisor = DATA.advisorsRoster[0];
    let selectedSlot = selectedAdvisor.slots[0];

    const renderAdvisorControls = () => {
      advisorRoster.innerHTML = DATA.advisorsRoster.map((a) => `
        <button type="button" class="advisor-chip ${a.id === selectedAdvisor.id ? "is-active" : ""}" data-adv="${a.id}">
          <div style="font-weight:700;font-size:0.88rem;">${a.name}</div>
          <div style="font-size:0.75rem;color:var(--sienna);font-weight:600;">${a.specialty}</div>
          <div style="font-size:0.73rem;color:var(--ink-3);margin-top:2px;">${a.experience}</div>
        </button>`).join("");

      slotPills.innerHTML = selectedAdvisor.slots.map((s) => `
        <button type="button" class="slot-pill ${s === selectedSlot ? "is-active" : ""}" data-slot="${s}">${s}</button>`).join("");

      if (advisorSummary) {
        advisorSummary.innerHTML = `<strong>${selectedAdvisor.name}</strong> — ${selectedAdvisor.note}`;
      }
    };

    advisorRoster.addEventListener("click", (e) => {
      const chip = e.target.closest(".advisor-chip");
      if (!chip) return;
      selectedAdvisor = DATA.advisorsRoster.find((a) => a.id === chip.dataset.adv) || DATA.advisorsRoster[0];
      selectedSlot = selectedAdvisor.slots[0];
      renderAdvisorControls();
    });

    slotPills.addEventListener("click", (e) => {
      const pill = e.target.closest(".slot-pill");
      if (!pill) return;
      selectedSlot = pill.dataset.slot;
      renderAdvisorControls();
    });

    quickReserveBtn?.addEventListener("click", () => {
      const modal = document.getElementById("bookModal");
      const sel = modal?.querySelector("[name='primaryGoal']");
      if (sel) {
        const opt = document.createElement("option");
        opt.textContent = `${selectedAdvisor.name} (${selectedSlot})`;
        opt.selected = true;
        sel.prepend(opt);
      }
      openModal("bookModal");
    });

    renderAdvisorControls();
  }

  /* ---------- 8. 7 Advisory Pillars Inspector ---------- */
  const pillarsGrid = document.getElementById("pillarsGrid");
  const pillarInspector = document.getElementById("pillarInspector");
  if (pillarsGrid && pillarInspector && DATA) {
    const showPillar = (id) => {
      const p = DATA.advisoryPillars.find((x) => x.id === id) || DATA.advisoryPillars[0];
      pillarsGrid.querySelectorAll(".pillar-card").forEach((c) => c.classList.toggle("is-selected", c.dataset.pillar === p.id));
      pillarInspector.innerHTML = `
        <div>
          <span class="pillar-card__index">${p.badge}</span>
          <h3 style="font-size:1.5rem;margin:6px 0 8px;">${p.title}</h3>
          <p style="margin:0;color:var(--ink-2);">${p.short}</p>
          <ul class="pillar-inspector__list">
            ${p.deliverables.map((d) => `<li><span style="color:var(--olive);font-weight:700;">—</span><span>${d}</span></li>`).join("")}
          </ul>
        </div>
        <div class="pillar-inspector__note">
          <div style="font-family:var(--font-mono);font-size:0.72rem;text-transform:uppercase;color:var(--sienna);margin-bottom:6px;">Advisor Desk Note</div>
          <p style="margin:0 0 14px;font-size:0.9rem;">"${p.advisorNote}"</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <a href="${p.toolLink}" class="btn btn--primary btn--sm">${p.toolLabel} →</a>
            <button type="button" class="btn btn--outline btn--sm" data-open-modal="bookModal">Book Review</button>
          </div>
        </div>`;
      pillarInspector.querySelector("[data-open-modal]")?.addEventListener("click", () => openModal("bookModal"));
    };

    pillarsGrid.addEventListener("click", (e) => {
      const card = e.target.closest(".pillar-card");
      if (card?.dataset.pillar) showPillar(card.dataset.pillar);
    });
    showPillar(DATA.advisoryPillars[0].id);
  }

  /* ---------- 9. Family Wealth Constellation ---------- */
  const familyNodesWrap = document.getElementById("familyNodesWrap");
  const ledgerPreview = document.getElementById("ledgerPreview");
  if (familyNodesWrap && ledgerPreview && DATA) {
    const showMember = (id) => {
      const m = DATA.familyMembers.find((f) => f.id === id) || DATA.familyMembers[0];
      familyNodesWrap.querySelectorAll(".family-node").forEach((n) => n.classList.toggle("is-active", n.dataset.member === m.id));
      const colors = { Equity: "#e6b450", Debt: "#6ca684", Gold: "#d8835a", RealEstate: "#b8a898" };
      const bars = Object.entries(m.allocation).map(([k, v]) => `
        <div class="alloc-row">
          <span>${k === "RealEstate" ? "Real Estate" : k}</span>
          <div class="alloc-track"><div class="alloc-fill" style="width:${v}%;background:${colors[k]};"></div></div>
          <span class="mono" style="text-align:right;">${v}%</span>
        </div>`).join("");

      ledgerPreview.innerHTML = `
        <div>
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
            <div>
              <span style="font-family:var(--font-mono);font-size:0.72rem;text-transform:uppercase;color:var(--ochre-bright);">Consolidated Ledger</span>
              <h3 style="font-size:1.45rem;color:#fff;margin-top:3px;">${m.name}</h3>
              <p style="margin:2px 0 0;font-size:0.82rem;color:var(--walnut-muted);">${m.role}</p>
            </div>
            <span class="calc-badge" style="background:rgba(230,180,80,0.18);color:var(--ochre-bright);">Direct XIRR</span>
          </div>
          <div class="ledger-stats">
            <div class="ledger-stat"><span>Net Worth</span><strong>${m.netWorth}</strong></div>
            <div class="ledger-stat"><span>Portfolio XIRR</span><strong>${m.xirr}</strong></div>
            <div class="ledger-stat"><span>Folios Synced</span><strong>${m.accounts}</strong></div>
          </div>
        </div>
        <div style="display:grid;gap:9px;">${bars}</div>
        <div>
          <div class="broker-chips">${m.brokers.map((b) => `<span class="broker-chip">${b}</span>`).join("")}</div>
          <p style="margin:12px 0 0;font-size:0.84rem;color:var(--walnut-muted);border-top:1px solid var(--line-dark);padding-top:10px;">
            <strong style="color:var(--ochre-bright);">Audit Note:</strong> ${m.note}
          </p>
        </div>`;
    };

    familyNodesWrap.addEventListener("click", (e) => {
      const node = e.target.closest(".family-node");
      if (node) showMember(node.dataset.member);
    });
    showMember(DATA.familyMembers[0].id);
  }

  /* ---------- 10. Monthly Cashflow & Surplus Router ---------- */
  const cfIncome = document.getElementById("cfIncome");
  const cfFixed = document.getElementById("cfFixed");
  if (cfIncome && cfFixed && CALC) {
    const updateCashflow = () => {
      const inc = +cfIncome.value;
      const fix = Math.min(inc * 0.85, +cfFixed.value);
      const surplus = Math.max(0, inc - fix);
      const emergency = Math.round(fix * 6);
      const lifeShield = Math.round(surplus * 0.12);
      const taxBucket = Math.round(surplus * 0.22);
      const goalSip = Math.max(0, surplus - lifeShield - taxBucket);

      document.getElementById("cfIncomeOut").textContent = `${CALC.formatExactINR(inc)}/mo`;
      document.getElementById("cfFixedOut").textContent = `${CALC.formatExactINR(fix)}/mo`;
      document.getElementById("cfSurplusOut").textContent = `${CALC.formatExactINR(surplus)}/mo`;
      document.getElementById("cfEmergOut").textContent = CALC.formatINR(emergency);
      document.getElementById("cfShieldOut").textContent = `${CALC.formatExactINR(lifeShield)}/mo`;
      document.getElementById("cfTaxOut").textContent = `${CALC.formatExactINR(taxBucket)}/mo`;
      document.getElementById("cfSipOut").textContent = `${CALC.formatExactINR(goalSip)}/mo`;
    };
    cfIncome.addEventListener("input", updateCashflow);
    cfFixed.addEventListener("input", updateCashflow);
    updateCashflow();
  }

  /* ---------- 11. Home Embedded Calculator Workbench ---------- */
  const workbenchEl = document.getElementById("homeWorkbench");
  const calcTiles = document.getElementById("homeCalcHub");
  if (workbenchEl && calcTiles && CALC && CHARTS) {
    const loadEmbedded = (key) => {
      calcTiles.querySelectorAll(".calc-tile").forEach((t) => t.classList.toggle("is-active", t.dataset.embed === key));
      const inEl = document.getElementById("wbInputs");
      const outEl = document.getElementById("wbOutput");
      if (!inEl || !outEl) return;

      if (key === "loan") {
        inEl.innerHTML = `
          <h3 style="margin-bottom:4px;">Loan Prepayment vs Invest</h3>
          <p style="font-size:0.86rem;color:var(--ink-2);margin:0 0 14px;">Compare extra mortgage repayments against an equity index SIP.</p>
          <div class="field-group"><label class="field-label">Outstanding Loan <output id="oLoanP">₹65.00 L</output></label><input type="range" id="iLoanP" min="1000000" max="30000000" step="250000" value="6500000"></div>
          <div class="field-group"><label class="field-label">Loan Rate (% p.a.) <output id="oLoanR">8.6%</output></label><input type="range" id="iLoanR" min="6.5" max="12.5" step="0.1" value="8.6"></div>
          <div class="field-group"><label class="field-label">Remaining Tenure <output id="oLoanT">18 yrs</output></label><input type="range" id="iLoanT" min="3" max="30" step="1" value="18"></div>
          <div class="field-group"><label class="field-label">Monthly Surplus <output id="oLoanE">₹25,000</output></label><input type="range" id="iLoanE" min="5000" max="150000" step="2500" value="25000"></div>`;
        const run = () => {
          const p = +iLoanP.value, r = +iLoanR.value, t = +iLoanT.value, e = +iLoanE.value;
          oLoanP.textContent = CALC.formatINR(p); oLoanR.textContent = `${r.toFixed(1)}%`; oLoanT.textContent = `${t} yrs`; oLoanE.textContent = CALC.formatExactINR(e);
          const res = CALC.loanPrepay({ principal: p, rate: r, tenureYears: t, extraMonthly: e, expectedInvestReturn: 12 });
          outEl.innerHTML = `
            <div class="result-hero"><span>Verdict</span><strong>${res.winner}</strong></div>
            <div class="result-kpis">
              <div class="result-kpi"><span>Regular EMI</span><strong>${CALC.formatExactINR(res.emi)}</strong></div>
              <div class="result-kpi"><span>Interest Saved</span><strong>${CALC.formatINR(res.interestSaved)}</strong></div>
              <div class="result-kpi"><span>Tenure Cut</span><strong>${Math.floor(res.monthsSaved / 12)}y ${res.monthsSaved % 12}m</strong></div>
              <div class="result-kpi"><span>12% SIP Corpus</span><strong>${CALC.formatINR(res.keepLoanInvestFV)}</strong></div>
            </div>
            <div id="wbChartSlot"></div>
            <a href="calculators.html#loan-prepay" class="btn btn--dark btn--sm">Open Full Loan Tool →</a>`;
          CHARTS.renderComparisonSVG(document.getElementById("wbChartSlot"), [
            { label: "Prepay Then Invest", value: res.prepayAndInvestFV, formatted: CALC.formatINR(res.prepayAndInvestFV), color: "#b84b27" },
            { label: "Keep Loan & Invest", value: res.keepLoanInvestFV, formatted: CALC.formatINR(res.keepLoanInvestFV), color: "#2b4f3d" }
          ]);
        };
        inEl.querySelectorAll("input").forEach((i) => i.addEventListener("input", run));
        run();
      } else if (key === "regime") {
        inEl.innerHTML = `
          <h3 style="margin-bottom:4px;">Old vs New Tax Regime</h3>
          <p style="font-size:0.86rem;color:var(--ink-2);margin:0 0 14px;">FY 2026–27 slabs including 4% cess.</p>
          <div class="field-group"><label class="field-label">Gross Annual Income <output id="oTaxInc">₹28.00 L</output></label><input type="range" id="iTaxInc" min="600000" max="7500000" step="100000" value="2800000"></div>
          <div class="field-group"><label class="field-label">80C (Max ₹1.5L) <output id="o80C">₹1,50,000</output></label><input type="range" id="i80C" min="0" max="150000" step="10000" value="150000"></div>
          <div class="field-group"><label class="field-label">HRA / Home Loan 24(b) <output id="oHRA">₹2,40,000</output></label><input type="range" id="iHRA" min="0" max="600000" step="20000" value="240000"></div>
          <div class="field-group"><label class="field-label">80D + NPS 80CCD(1B) <output id="oNPS">₹1,00,000</output></label><input type="range" id="iNPS" min="0" max="125000" step="5000" value="100000"></div>`;
        const run = () => {
          const inc = +iTaxInc.value, c80 = +i80C.value, hra = +iHRA.value, extra = +iNPS.value;
          oTaxInc.textContent = CALC.formatINR(inc); o80C.textContent = CALC.formatExactINR(c80); oHRA.textContent = CALC.formatExactINR(hra); oNPS.textContent = CALC.formatExactINR(extra);
          const res = CALC.taxRegime({ annualIncome: inc, ded80C: c80, ded80D: Math.min(75000, extra), hraOrHomeLoan: hra, npsExtra: Math.max(0, extra - 50000) });
          outEl.innerHTML = `
            <div class="result-hero"><span>Recommended</span><strong>${res.better}</strong></div>
            <div class="result-kpis">
              <div class="result-kpi"><span>New Regime Tax</span><strong>${CALC.formatExactINR(res.taxNew)}</strong></div>
              <div class="result-kpi"><span>Old Regime Tax</span><strong>${CALC.formatExactINR(res.taxOld)}</strong></div>
              <div class="result-kpi"><span>Annual Tax Saved</span><strong>${CALC.formatExactINR(res.savings)}</strong></div>
              <div class="result-kpi"><span>Old Deductions</span><strong>${CALC.formatExactINR(res.totalOldDed)}</strong></div>
            </div>
            <div id="wbChartSlot"></div>
            <a href="calculators.html#tax-regime" class="btn btn--dark btn--sm">Full Tax Suite →</a>`;
          CHARTS.renderComparisonSVG(document.getElementById("wbChartSlot"), [
            { label: "New Regime Tax", value: res.taxNew, formatted: CALC.formatExactINR(res.taxNew), color: "#2b4f3d" },
            { label: "Old Regime Tax", value: res.taxOld, formatted: CALC.formatExactINR(res.taxOld), color: "#b84b27" }
          ]);
        };
        inEl.querySelectorAll("input").forEach((i) => i.addEventListener("input", run));
        run();
      } else if (key === "commission") {
        inEl.innerHTML = `
          <h3 style="margin-bottom:4px;">Regular vs Direct Mutual Fund Leak</h3>
          <p style="font-size:0.86rem;color:var(--ink-2);margin:0 0 14px;">See the compounding cost of a 1.1% annual trail commission.</p>
          <div class="field-group"><label class="field-label">Current Portfolio <output id="oMFL">₹25.00 L</output></label><input type="range" id="iMFL" min="0" max="20000000" step="250000" value="2500000"></div>
          <div class="field-group"><label class="field-label">Monthly SIP <output id="oMFS">₹50,000</output></label><input type="range" id="iMFS" min="5000" max="300000" step="5000" value="50000"></div>
          <div class="field-group"><label class="field-label">Horizon <output id="oMFY">15 yrs</output></label><input type="range" id="iMFY" min="3" max="30" step="1" value="15"></div>`;
        const run = () => {
          const l = +iMFL.value, s = +iMFS.value, y = +iMFY.value;
          oMFL.textContent = CALC.formatINR(l); oMFS.textContent = CALC.formatExactINR(s); oMFY.textContent = `${y} yrs`;
          const res = CALC.mfCommission({ lumpSum: l, monthlySIP: s, years: y, grossReturn: 12.5, regularTER: 1.75, directTER: 0.65 });
          outEl.innerHTML = `
            <div class="result-hero"><span>Commission Saved with Direct</span><strong>${CALC.formatINR(res.commissionLost)}</strong></div>
            <div class="result-kpis">
              <div class="result-kpi"><span>Direct Corpus</span><strong>${CALC.formatINR(res.fvDirect)}</strong></div>
              <div class="result-kpi"><span>Regular Corpus</span><strong>${CALC.formatINR(res.fvRegular)}</strong></div>
            </div>
            <div id="wbChartSlot"></div>`;
          CHARTS.renderComparisonSVG(document.getElementById("wbChartSlot"), [
            { label: "Direct Plan (0.65% TER)", value: res.fvDirect, formatted: CALC.formatINR(res.fvDirect), color: "#2b4f3d" },
            { label: "Regular Plan (1.75% TER)", value: res.fvRegular, formatted: CALC.formatINR(res.fvRegular), color: "#b84b27" }
          ]);
        };
        inEl.querySelectorAll("input").forEach((i) => i.addEventListener("input", run));
        run();
      } else {
        inEl.innerHTML = `
          <h3 style="margin-bottom:4px;">Retirement Corpus Preview</h3>
          <p style="font-size:0.86rem;color:var(--ink-2);margin:0 0 14px;">Adjusted for 6.5% lifestyle inflation.</p>
          <div class="field-group"><label class="field-label">Current Age <output id="oRA">32 yrs</output></label><input type="range" id="iRA" min="22" max="55" step="1" value="32"></div>
          <div class="field-group"><label class="field-label">Target Retirement Age <output id="oRR">55 yrs</output></label><input type="range" id="iRR" min="42" max="68" step="1" value="55"></div>
          <div class="field-group"><label class="field-label">Monthly Expense <output id="oRE">₹1,10,000</output></label><input type="range" id="iRE" min="30000" max="400000" step="10000" value="110000"></div>`;
        const run = () => {
          const ca = +iRA.value, ra = Math.max(ca + 2, +iRR.value), me = +iRE.value;
          oRA.textContent = `${ca} yrs`; oRR.textContent = `${ra} yrs`; oRE.textContent = CALC.formatExactINR(me);
          const res = CALC.retirement({ currentAge: ca, retireAge: ra, lifeExpectancy: 88, monthlyExpense: me, inflationRate: 6.5, preReturn: 12, postReturn: 7.8, existingCorpus: 3500000 });
          outEl.innerHTML = `
            <div class="result-hero"><span>Target Corpus at Age ${ra}</span><strong>${CALC.formatINR(res.corpusNeeded)}</strong></div>
            <div class="result-kpis">
              <div class="result-kpi"><span>Monthly SIP Needed</span><strong>${CALC.formatExactINR(res.monthlySIP)}</strong></div>
              <div class="result-kpi"><span>Expense at ${ra}</span><strong>${CALC.formatExactINR(res.monthlyAtRetire)}</strong></div>
            </div>
            <div id="wbChartSlot"></div>
            <a href="retirement.html" class="btn btn--primary btn--sm">Full Retirement Planner →</a>`;
          CHARTS.renderRetirementCurveSVG(document.getElementById("wbChartSlot"), res.points, ra);
        };
        inEl.querySelectorAll("input").forEach((i) => i.addEventListener("input", run));
        run();
      }
    };

    calcTiles.addEventListener("click", (e) => {
      const tile = e.target.closest(".calc-tile");
      if (!tile) return;
      if (tile.dataset.embed) loadEmbedded(tile.dataset.embed);
      else if (tile.dataset.href) window.location.href = tile.dataset.href;
    });
    loadEmbedded("loan");
  }

  /* ---------- 12. Responsive Scoring & Ranking Table ---------- */
  const scoringTabs = document.getElementById("scoringTabs");
  const scoringBody = document.getElementById("scoringTableBody");
  const scoringSub = document.getElementById("scoringSubtitle");
  if (scoringTabs && scoringBody && DATA) {
    const showCategory = (cat) => {
      const grp = DATA.scoringRankings[cat];
      if (!grp) return;
      scoringTabs.querySelectorAll(".tab-chip").forEach((b) => b.classList.toggle("is-active", b.dataset.scoreCat === cat));
      if (scoringSub) scoringSub.textContent = grp.subtitle;
      scoringBody.innerHTML = grp.items.map((item) => `
        <tr>
          <td>
            <div style="font-weight:700;">${item.name}</div>
            <div style="font-size:0.78rem;color:var(--ink-3);">${item.category}</div>
          </td>
          <td data-label="Alder Score"><span class="score-pill">${item.score}/100</span></td>
          <td data-label="${item.metric1Label}"><span class="mono" style="font-weight:700;">${item.metric1}</span></td>
          <td data-label="${item.metric2Label}"><span class="mono" style="font-weight:700;">${item.metric2}</span></td>
          <td data-label="Role"><span class="calc-badge calc-badge--sage">${item.verdict}</span></td>
        </tr>`).join("");
    };
    scoringTabs.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-chip");
      if (btn) showCategory(btn.dataset.scoreCat);
    });
    showCategory("mutual-funds");
  }

  /* ---------- 13. Client Stories Carousel ---------- */
  const storyStage = document.getElementById("testimonialStage");
  if (storyStage && DATA) {
    let idx = 0;
    const renderStory = () => {
      const t = DATA.testimonials[idx];
      storyStage.innerHTML = `
        <div class="testimonial-photo"><img src="${t.photo}" alt="${t.name}"></div>
        <div>
          <span class="editorial-kicker">Client Case Record · 0${idx + 1}/0${DATA.testimonials.length}</span>
          <blockquote class="testimonial-quote">“${t.quote}”</blockquote>
          <div style="font-weight:700;">${t.name}</div>
          <div style="font-size:0.86rem;color:var(--ink-3);margin-bottom:8px;">${t.role}</div>
          <span class="calc-badge calc-badge--warm">${t.metric}</span>
          <div style="display:flex;gap:8px;margin-top:16px;align-items:center;">
            <button type="button" class="icon-btn" id="prevStory" aria-label="Previous story">←</button>
            <button type="button" class="icon-btn" id="nextStory" aria-label="Next story">→</button>
          </div>
        </div>`;
      document.getElementById("prevStory")?.addEventListener("click", () => {
        idx = (idx - 1 + DATA.testimonials.length) % DATA.testimonials.length;
        renderStory();
      });
      document.getElementById("nextStory")?.addEventListener("click", () => {
        idx = (idx + 1) % DATA.testimonials.length;
        renderStory();
      });
    };
    renderStory();
  }

  /* ---------- 14. Floating Advisor Concierge ---------- */
  const fab = document.getElementById("conciergeFab");
  const box = document.getElementById("conciergeBox");
  const msgFeed = document.getElementById("conciergeMessages");
  const conciergeForm = document.getElementById("conciergeForm");
  const conciergeInput = document.getElementById("conciergeInput");

  const replies = {
    loan: "If your loan rate (e.g. 8.6%) sits >2.5% below expected 12% long-term equity returns, running your SIP usually wins—unless clearing debt within 5 years frees major cashflow.",
    tax: "Under FY 2026–27 slabs, the New Regime wins unless combined deductions (80C + 80D + HRA/24(b) + NPS) exceed ₹4.25L–₹5.5L. Check the Tax Regime calculator above.",
    fee: "The ₹10,000/yr + GST plan includes a dedicated SEBI-registered advisor, unlimited quarterly check-ins, full family dashboard, ITR filing, and Will creation."
  };

  const addBubble = (txt, who) => {
    if (!msgFeed) return;
    const d = document.createElement("div");
    d.className = `msg-bubble msg-bubble--${who}`;
    d.textContent = txt;
    msgFeed.appendChild(d);
    msgFeed.scrollTop = msgFeed.scrollHeight;
  };

  fab?.addEventListener("click", () => box?.classList.toggle("is-open"));
  document.getElementById("conciergeClose")?.addEventListener("click", () => box?.classList.remove("is-open"));

  document.querySelectorAll(".quick-prompt").forEach((b) => {
    b.addEventListener("click", () => {
      addBubble(b.textContent, "user");
      setTimeout(() => addBubble(replies[b.dataset.reply] || replies.fee, "bot"), 280);
    });
  });

  conciergeForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const txt = conciergeInput.value.trim();
    if (!txt) return;
    addBubble(txt, "user");
    conciergeInput.value = "";
    const low = txt.toLowerCase();
    const reply = low.includes("loan") ? replies.loan : low.includes("tax") ? replies.tax : low.includes("fee") || low.includes("price") ? replies.fee : "Thanks for asking—use the Advisor Slot Picker in Section 01 or click Book Review to go through your exact numbers 1-on-1.";
    setTimeout(() => addBubble(reply, "bot"), 320);
  });

  /* ---------- 15. Scroll Reveal & Impact Count-Up ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-visible");
          io.unobserve(en.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach((el) => io.observe(el));

    const cIo = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const target = Number(el.dataset.countup);
        const suffix = el.dataset.suffix || "";
        const start = performance.now();
        const tick = (now) => {
          const p = Math.min(1, (now - start) / 950);
          el.textContent = `${Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-IN")}${suffix}`;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        cIo.unobserve(el);
      });
    }, { threshold: 0.35 });
    document.querySelectorAll("[data-countup]").forEach((el) => cIo.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
});
