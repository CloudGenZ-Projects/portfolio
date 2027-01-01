/* ==========================================================================
   NotryCanda — Interactive Controls & Scroll Animation Orchestrator
   Lightweight, CSS-first, prefers-reduced-motion aware
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. IntersectionObserver for Scroll-Triggered Animations */
  const animatedSelectors = [
    '.reveal-fade-up',
    '.text-reveal-line',
    '.reveal-slide-left',
    '.reveal-slide-right',
    '.stagger-card',
    '.heading-underline',
    '.reveal-fade-scale'
  ];

  const animatedEls = document.querySelectorAll(animatedSelectors.join(','));

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    animatedEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    animatedEls.forEach((el) => observer.observe(el));
  }

  /* 2. Subtle Parallax Background (Hero & About watermarks) */
  const parallaxLayers = document.querySelectorAll('.parallax-layer');
  if (!prefersReducedMotion && parallaxLayers.length > 0) {
    let ticking = false;
    const updateParallax = () => {
      const scrollY = window.scrollY;
      parallaxLayers.forEach((layer) => {
        const speed = parseFloat(layer.dataset.parallax || '0.15');
        const offset = Math.max(-45, Math.min(45, scrollY * speed));
        layer.style.setProperty('--parallax-y', `${offset.toFixed(1)}px`);
      });
      ticking = false;
    };

    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          window.requestAnimationFrame(updateParallax);
          ticking = true;
        }
      },
      { passive: true }
    );
  }

  /* 3. Mobile Navigation & Active Link Underline */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mainNav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileMenuBtn && mainNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('mobile-open');
      mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.forEach((l) => l.classList.remove('active'));
      link.classList.add('active');
      if (mainNav) mainNav.classList.remove('mobile-open');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  });

  const mobileLoginBtn = mainNav ? mainNav.querySelector('.nav-mobile-login') : null;
  if (mobileLoginBtn) {
    mobileLoginBtn.addEventListener('click', () => {
      mainNav.classList.remove('mobile-open');
      if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    });
  }

  /* 4. Interactive 8-Step Walkthrough & Phone Preview */
  const stepData = {
    1: {
      title: 'Instant Booking',
      subtitle: 'Connect with a Canadian Notary in < 120s',
      checks: ['✓ Ontario, BC, AB & QC Coverage', '✓ Flexible EST / PST / MST Slots', '✓ Transparent $39 CAD Flat Rate']
    },
    2: {
      title: 'Select or Upload Draft',
      subtitle: '100+ pre-vetted Canadian templates',
      checks: ['✓ Affidavit & Statutory Declaration', '✓ Child Travel Consent & POA', '✓ Instant SHA-256 Checksum']
    },
    3: {
      title: 'Quick Identity Check',
      subtitle: 'Canadian Gov ID & Interac® Verified',
      checks: ['✓ Canadian Passport / Driver’s Licence', '✓ AI Facial Liveness Check', '✓ PIPEDA Encrypted Session']
    },
    4: {
      title: 'Video Consultation',
      subtitle: 'Live 1-on-1 video oath & identity check',
      checks: ['✓ Canadian Photo ID Verified In-Hand', '✓ Verbal Oath Recorded & Time-Stamped', '✓ Encrypted Toronto Data Residency']
    },
    5: {
      title: 'Provincial e-Certificate',
      subtitle: 'Automated Notarial Certificate attachment',
      checks: ['✓ Unique CA-ON / CA-BC Serial', '✓ QR Instant Verification Embedded', '✓ Accepted by IRCC & Registries']
    },
    6: {
      title: 'Notary Seals & Signs',
      subtitle: 'Cryptographic Law Society seal applied',
      checks: ['✓ LSO / LSBC / Chambre Seal', '✓ Tamper-Evident PKI Signature', '✓ Hardware-Backed Timestamp']
    },
    7: {
      title: 'Audit Trail Secured',
      subtitle: 'Canada Evidence Act compliance ledger',
      checks: ['✓ Immutable IP & Timezone Log', '✓ Video Attestation Reference', '✓ Court-Admissible PDF/A']
    },
    8: {
      title: 'Download Document',
      subtitle: 'Instant PDF & Xpresspost option',
      checks: ['✓ Instant Court-Admissible Download', '✓ Shareable Verification Link', '✓ Optional Canada Post Xpresspost']
    }
  };

  const stepItems = document.querySelectorAll('.step-item');
  const toggleWalkthroughBtn = document.getElementById('toggleWalkthroughBtn');
  const autoplayStatus = document.getElementById('autoplayStatus');
  const phoneStepBadge = document.getElementById('phoneStepBadge');
  const phoneTitle = document.getElementById('phoneTitle');
  const phoneSubtitle = document.getElementById('phoneSubtitle');
  const phoneChecks = document.getElementById('phoneChecks');
  const phoneStageText = document.getElementById('phoneStageText');

  let currentStep = 4;
  let isPlaying = !prefersReducedMotion;
  let walkthroughTimer = null;

  const setActiveStep = (stepNum) => {
    currentStep = stepNum;
    stepItems.forEach((item) => {
      item.classList.toggle('active', Number(item.dataset.step) === stepNum);
    });
    const info = stepData[stepNum];
    if (info && phoneStepBadge && phoneTitle && phoneSubtitle && phoneChecks && phoneStageText) {
      phoneStepBadge.textContent = `STEP ${stepNum}/8`;
      phoneTitle.textContent = info.title;
      phoneSubtitle.textContent = info.subtitle;
      phoneStageText.textContent = `STAGE: ${stepNum} OF 8`;
      phoneChecks.innerHTML = info.checks.map((c) => `<span>${c}</span>`).join('');
    }
  };

  const startAutoplay = () => {
    if (walkthroughTimer) clearInterval(walkthroughTimer);
    walkthroughTimer = setInterval(() => {
      const next = currentStep >= 8 ? 1 : currentStep + 1;
      setActiveStep(next);
    }, 3600);
  };

  stepItems.forEach((item) => {
    item.addEventListener('click', () => {
      setActiveStep(Number(item.dataset.step));
      if (isPlaying) startAutoplay();
    });
  });

  if (toggleWalkthroughBtn && autoplayStatus) {
    if (!isPlaying) {
      toggleWalkthroughBtn.innerHTML = '&#9654; Play Walkthrough';
      autoplayStatus.textContent = 'Paused (Reduced Motion)';
    } else {
      startAutoplay();
    }

    toggleWalkthroughBtn.addEventListener('click', () => {
      isPlaying = !isPlaying;
      if (isPlaying) {
        toggleWalkthroughBtn.innerHTML = '&#10074;&#10074; Pause Walkthrough';
        autoplayStatus.textContent = 'Auto-playing steps...';
        startAutoplay();
      } else {
        clearInterval(walkthroughTimer);
        toggleWalkthroughBtn.innerHTML = '&#9654; Resume Walkthrough';
        autoplayStatus.textContent = 'Paused by user';
      }
    });
  }

  /* 5. Sample Output Document Inspector */
  const certPaperContent = document.getElementById('certPaperContent');
  const docTabBtns = document.querySelectorAll('.doc-tab-btn');
  const secFeatureBtns = document.querySelectorAll('.sec-feature-btn');

  let activeDocTab = 'cert';
  let activeHighlight = 'seal';

  const renderSampleDoc = () => {
    if (!certPaperContent) return;
    const sealClass = activeHighlight === 'seal' ? 'cert-highlight' : '';
    const signClass = activeHighlight === 'sign' ? 'cert-highlight' : '';
    const auditClass = activeHighlight === 'audit' ? 'cert-highlight' : '';

    if (activeDocTab === 'cert') {
      certPaperContent.innerHTML = `
        <div class="cert-header ${sealClass}">
          <div>
            <strong style="font-size:1.05rem;color:#0f172a;display:block;">PROVINCE OF ONTARIO · CANADA</strong>
            <span style="font-size:0.82rem;color:#059669;font-weight:700;">NOTARIAL e-CERTIFICATE · REMOTE COMMISSIONING</span>
          </div>
          <div style="text-align:right;">
            <span class="comp-badge" style="background:#ecfdf5;color:#059669;border-color:#a7f3d0;">NOTARIAL SEAL</span>
            <small style="display:block;font-family:var(--font-mono);font-size:0.72rem;margin-top:4px;">Ref # CA-ON-382910</small>
          </div>
        </div>
        <div style="font-size:0.85rem;color:var(--text-secondary);display:grid;gap:8px;">
          <div><strong>Certificate No.:</strong> <span style="font-family:var(--font-mono);">CA-ON-38291023928421V</span></div>
          <div><strong>Deponent:</strong> Liam Tremblay (Toronto, ON)</div>
          <div><strong>Notary Public:</strong> Claire Beaumont, LL.B. (LSO #74821)</div>
          <div class="${signClass}" style="padding:8px;border:1px dashed var(--border-medium);border-radius:6px;margin-top:6px;">
            <strong>Cryptographic e-Signature:</strong> Verified via Interac® Verified &amp; Canadian Passport Liveness Check on 24 Dec 2026 at 09:30 EST.
          </div>
          <div class="${auditClass}" style="padding:8px;background:#f8fafc;border-radius:6px;font-family:var(--font-mono);font-size:0.74rem;">
            SHA-256: 9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08
          </div>
        </div>`;
    } else if (activeDocTab === 'affidavit') {
      certPaperContent.innerHTML = `
        <div class="cert-header">
          <div>
            <strong style="font-size:1.05rem;">STATUTORY DECLARATION / AFFIDAVIT</strong>
            <span style="font-size:0.82rem;color:var(--text-muted);display:block;">Executed pursuant to the Canada Evidence Act, R.S.C. 1985</span>
          </div>
          <span class="doc-stamp-red" style="margin:0;">NOTARIZED · CA</span>
        </div>
        <p style="font-size:0.88rem;color:var(--text-secondary);line-height:1.65;">
          I, <strong>Liam Tremblay</strong>, of the City of Toronto, in the Province of Ontario, solemnly declare that the accompanying identity and residency statements are true and accurate, and I make this solemn declaration conscientiously believing it to be true and knowing that it is of the same force and effect as if made under oath.
        </p>
        <div class="${signClass}" style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border-light);font-size:0.82rem;">
          <strong>Signed Digitally:</strong> /s/ Liam Tremblay &nbsp;|&nbsp; <strong>Commissioned by:</strong> Claire Beaumont, Notary Public (Ontario)
        </div>`;
    } else {
      certPaperContent.innerHTML = `
        <div class="cert-header">
          <div>
            <strong style="font-size:1.05rem;">CANADA EVIDENCE ACT AUDIT LOG</strong>
            <span style="font-size:0.82rem;color:var(--text-muted);display:block;">Tamper-Evident Electronic Record Certificate</span>
          </div>
          <span class="comp-badge">TORONTO DATA REGION</span>
        </div>
        <div class="${auditClass}" style="font-family:var(--font-mono);font-size:0.78rem;display:grid;gap:8px;color:var(--text-secondary);">
          <div>[09:28:12 EST] Interac® Verified KYC Passed (Confidence: 99.8%)</div>
          <div>[09:29:04 EST] Live Video Oath Recorded · Notary LSO #74821</div>
          <div>[09:30:11 EST] Deponent Cryptographic Signature Applied</div>
          <div>[09:30:22 EST] Official Notarial Seal &amp; Timestamp Committed</div>
        </div>`;
    }
  };

  renderSampleDoc();

  docTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      docTabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeDocTab = btn.dataset.docTab;
      renderSampleDoc();
    });
  });

  secFeatureBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      secFeatureBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeHighlight = btn.dataset.highlight;
      renderSampleDoc();
    });
  });

  /* 6. Legal PDF Studio Switcher */
  const studioItems = document.querySelectorAll('.studio-item');
  const studioPagePreview = document.getElementById('studioPagePreview');
  const studioViews = {
    margin: {
      badge: '5CM SEAL CLEARANCE ACTIVE',
      title: 'MULTI-DOCUMENT MERGE STUDIO',
      desc: 'Top & bottom 5cm clearance zones reserved for Provincial Notary Public seal, LSO registration number, and QR verification hash.'
    },
    esign: {
      badge: 'CANADA EVIDENCE ACT PKI',
      title: 'CRYPTOGRAPHIC e-SIGN & SEAL',
      desc: 'Hardware-backed digital signature block aligned with Canadian federal & provincial electronic commerce legislation.'
    },
    redact: {
      badge: 'PIPEDA PRIVACY SHIELD',
      title: 'PERMANENT VECTOR REDACTION',
      desc: 'Irreversibly strips Social Insurance Numbers (SIN), bank account digits, and personal metadata prior to notarization.'
    }
  };

  studioItems.forEach((item) => {
    item.addEventListener('click', () => {
      studioItems.forEach((i) => i.classList.remove('active'));
      item.classList.add('active');
      const data = studioViews[item.dataset.studio];
      if (data && studioPagePreview) {
        studioPagePreview.innerHTML = `
          <span class="section-pill pill-crimson" style="margin-bottom:8px;">${data.badge}</span>
          <h4 style="margin-bottom:8px;">${data.title}</h4>
          <p style="font-size:0.8rem;color:var(--text-secondary);">${data.desc}</p>
        `;
      }
    });
  });

  /* 7. Document Legality Filter */
  const legalityFilters = document.querySelectorAll('[data-legality-filter]');
  const legalityItems = document.querySelectorAll('#legalityGrid .legality-item');

  legalityFilters.forEach((btn) => {
    btn.addEventListener('click', () => {
      legalityFilters.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.legalityFilter;
      legalityItems.forEach((item) => {
        const show = filter === 'all' || item.dataset.cat === filter;
        item.style.display = show ? 'flex' : 'none';
      });
    });
  });

  /* 8. Global Gateway Map Hub Selector */
  const hubPills = document.querySelectorAll('.hub-pill');
  const gatewayRouteLabel = document.getElementById('gatewayRouteLabel');
  const gatewayArc = document.getElementById('gatewayArc');
  const remoteHubDot = document.getElementById('remoteHubDot');

  hubPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      hubPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const hub = pill.dataset.hub;
      const x = Number(pill.dataset.x);
      const y = Number(pill.dataset.y);

      if (gatewayRouteLabel) {
        gatewayRouteLabel.textContent = `⚡ 24/7 Encrypted Connection: ${hub} → Toronto / Ottawa Notary Gateway`;
      }
      if (remoteHubDot) {
        remoteHubDot.setAttribute('cx', x);
        remoteHubDot.setAttribute('cy', y);
      }
      if (gatewayArc) {
        const midX = (x + 215) / 2;
        const midY = Math.min(y, 88) - 42;
        gatewayArc.setAttribute('d', `M ${x} ${y} Q ${midX} ${midY} 215 88`);
      }
    });
  });

  /* 9. Live Certificate Verification & Provincial Coverage */
  const verifyForm = document.getElementById('verifyForm');
  const certInput = document.getElementById('certInput');
  const verifyResult = document.getElementById('verifyResult');

  const validCerts = {
    'CA-ON-382910': 'Verified Authentic: Ontario Notarial Affidavit · Sealed 24 Dec 2026 by Claire Beaumont (LSO #74821).',
    'CA-ON-829107R3': 'Verified Authentic: Ontario e-Certificate · Sealed 24 Dec 2026 for Liam Tremblay (Interac® Verified).'
  };

  if (verifyForm && certInput && verifyResult) {
    verifyForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const code = certInput.value.trim().toUpperCase();
      verifyResult.classList.add('show');
      if (validCerts[code]) {
        verifyResult.className = 'verify-result show valid';
        verifyResult.innerHTML = `<strong>&#10003; ${code} — VALID</strong><br>${validCerts[code]}`;
      } else {
        verifyResult.className = 'verify-result show invalid';
        verifyResult.innerHTML = `<strong>&#10007; Not Found</strong><br>No active Canadian certificate matched "${code}". Try CA-ON-382910.`;
      }
    });
  }

  const provinceSelect = document.getElementById('provinceSelect');
  const provinceStatus = document.getElementById('provinceStatus');
  const waitTimes = {
    ON: '● Average wait time in Ontario: under 90 seconds.',
    BC: '● Average wait time in British Columbia: under 2 minutes.',
    AB: '● Average wait time in Alberta: under 2 minutes.',
    QC: '● Average wait time in Quebec (FR/EN): under 3 minutes.',
    ATL: '● Average wait time in Atlantic Canada: under 3 minutes.',
    PR: '● Average wait time in MB & SK: under 3 minutes.'
  };

  if (provinceSelect && provinceStatus) {
    provinceSelect.addEventListener('change', () => {
      provinceStatus.textContent = waitTimes[provinceSelect.value] || '';
    });
  }

  /* 10. Modals */
  const openModalBtns = document.querySelectorAll('[data-open-modal]');
  const closeModalBtns = document.querySelectorAll('[data-close-modal]');
  const videoModalTitle = document.getElementById('videoModalTitle');

  openModalBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const modalId = btn.dataset.openModal;
      const modal = document.getElementById(modalId);
      if (modalId === 'videoModal' && videoModalTitle && btn.dataset.videoTitle) {
        videoModalTitle.textContent = btn.dataset.videoTitle;
      }
      if (modal) modal.classList.add('open');
    });
  });

  closeModalBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.closest('.modal-backdrop')?.classList.remove('open');
    });
  });

  document.querySelectorAll('.modal-backdrop').forEach((backdrop) => {
    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) backdrop.classList.remove('open');
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.open').forEach((m) => m.classList.remove('open'));
    }
  });

  const bookingForm = document.getElementById('bookingForm');
  const bookingFeedback = document.getElementById('bookingFeedback');
  if (bookingForm && bookingFeedback) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      bookingFeedback.style.display = 'block';
      bookingFeedback.textContent = '✓ Session queued! Matching you with a licensed Canadian Notary Public...';
    });
  }

  const loginForm = document.getElementById('loginForm');
  const loginFeedback = document.getElementById('loginFeedback');
  if (loginForm && loginFeedback) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      loginFeedback.style.display = 'block';
      loginFeedback.textContent = '✓ Verification link sent to your Canadian email address.';
    });
  }
});
