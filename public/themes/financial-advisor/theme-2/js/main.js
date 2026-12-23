/* ==========================================================================
   Boris Advisor — Shared Navigation, Modals & Quantitative Portfolio Data
   ========================================================================== */

(function () {
  'use strict';

  /* Curated Clinical Portfolios (Powers Monitor, Home Diagnostic, & Backtest Lab) */
  const BORIS_PORTFOLIOS = {
    ivy: {
      id: 'ivy',
      name: 'Boris Ivy Endowment Core',
      shortName: 'Ivy Endowment',
      ytd: 13.12,
      y1: 13.15,
      y3: 13.22,
      startBalance: 10000,
      endBalance: 27015,
      benchEndBalance: 75420,
      cagr: 6.89,
      benchCagr: 14.51,
      stdDev: 10.61,
      benchStdDev: 13.91,
      bestYear: 22.42,
      benchBestYear: 32.31,
      worstYear: -10.18,
      benchWorstYear: -18.17,
      maxDrawdown: -21.97,
      benchMaxDrawdown: -23.93,
      sharpe: 0.52,
      benchSharpe: 0.93,
      sortino: 0.74,
      benchSortino: 1.49,
      activeReturn: -7.62,
      slices: [
        { ticker: 'VTI', label: 'Vanguard US Total Market ETF', weight: 20, color: '#1600ff', category: 'Large Blend', secYield: 1.02, expRatio: 0.03 },
        { ticker: 'VXUS', label: 'Vanguard Total Intl Stock ETF', weight: 20, color: '#24f0a2', category: 'Foreign Large Blend', secYield: 2.48, expRatio: 0.05 },
        { ticker: 'BND', label: 'Vanguard Total Bond Market ETF', weight: 20, color: '#6b93c9', category: 'Intermediate Core Bond', secYield: 5.03, expRatio: 0.03 },
        { ticker: 'VNQ', label: 'Vanguard Real Estate ETF', weight: 20, color: '#1e6b7b', category: 'Real Estate', secYield: 3.58, expRatio: 0.13 },
        { ticker: 'GSG', label: 'iShares GSCI Commodity Trust', weight: 20, color: '#39c0e8', category: 'Commodities Basket', secYield: 0.00, expRatio: 0.75 }
      ],
      years: ['2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'],
      series: [10000, 11250, 12180, 11420, 12490, 14120, 13260, 15640, 16920, 19450, 17480, 19820, 22410, 24980, 27015],
      benchSeries: [10000, 13240, 15020, 15210, 17030, 20750, 19840, 26040, 30820, 39640, 32410, 40920, 51150, 63400, 75420]
    },
    swedroe: {
      id: 'swedroe',
      name: 'Boris Precision Value Tilt',
      shortName: 'Precision Value',
      ytd: 5.96,
      y1: 8.16,
      y3: 11.44,
      startBalance: 10000,
      endBalance: 38420,
      benchEndBalance: 75420,
      cagr: 9.42,
      benchCagr: 14.51,
      stdDev: 8.84,
      benchStdDev: 13.91,
      bestYear: 19.65,
      benchBestYear: 32.31,
      worstYear: -7.92,
      benchWorstYear: -18.17,
      maxDrawdown: -14.20,
      benchMaxDrawdown: -23.93,
      sharpe: 0.89,
      benchSharpe: 0.93,
      sortino: 1.31,
      benchSortino: 1.49,
      activeReturn: -5.09,
      slices: [
        { ticker: 'VTI', label: 'Vanguard US Total Market ETF', weight: 30, color: '#1600ff', category: 'Large Blend', secYield: 1.02, expRatio: 0.03 },
        { ticker: 'VXUS', label: 'Vanguard Total Intl Stock ETF', weight: 20, color: '#24f0a2', category: 'Foreign Large Blend', secYield: 2.48, expRatio: 0.05 },
        { ticker: 'BND', label: 'Vanguard Total Bond Market ETF', weight: 35, color: '#6b93c9', category: 'Intermediate Core Bond', secYield: 5.03, expRatio: 0.03 },
        { ticker: 'VNQ', label: 'Vanguard Real Estate ETF', weight: 10, color: '#1e6b7b', category: 'Real Estate', secYield: 3.58, expRatio: 0.13 },
        { ticker: 'GSG', label: 'iShares GSCI Commodity Trust', weight: 5, color: '#39c0e8', category: 'Commodities Basket', secYield: 0.00, expRatio: 0.75 }
      ],
      years: ['2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'],
      series: [10000, 11840, 13010, 13180, 14600, 16920, 16120, 19810, 22450, 26100, 23890, 27650, 31420, 35210, 38420],
      benchSeries: [10000, 13240, 15020, 15210, 17030, 20750, 19840, 26040, 30820, 39640, 32410, 40920, 51150, 63400, 75420]
    },
    threefund: {
      id: 'threefund',
      name: 'Boris Clinical Three-Fund 60/40',
      shortName: 'Clinical 60/40',
      ytd: 6.04,
      y1: 7.12,
      y3: 14.93,
      startBalance: 10000,
      endBalance: 46890,
      benchEndBalance: 75420,
      cagr: 10.86,
      benchCagr: 14.51,
      stdDev: 10.12,
      benchStdDev: 13.91,
      bestYear: 23.14,
      benchBestYear: 32.31,
      worstYear: -13.45,
      benchWorstYear: -18.17,
      maxDrawdown: -18.64,
      benchMaxDrawdown: -23.93,
      sharpe: 0.94,
      benchSharpe: 0.93,
      sortino: 1.42,
      benchSortino: 1.49,
      activeReturn: -3.65,
      slices: [
        { ticker: 'VTI', label: 'Vanguard US Total Market ETF', weight: 40, color: '#1600ff', category: 'Large Blend', secYield: 1.02, expRatio: 0.03 },
        { ticker: 'VXUS', label: 'Vanguard Total Intl Stock ETF', weight: 20, color: '#24f0a2', category: 'Foreign Large Blend', secYield: 2.48, expRatio: 0.05 },
        { ticker: 'BND', label: 'Vanguard Total Bond Market ETF', weight: 40, color: '#6b93c9', category: 'Intermediate Core Bond', secYield: 5.03, expRatio: 0.03 },
        { ticker: 'VNQ', label: 'Vanguard Real Estate ETF', weight: 0, color: '#1e6b7b', category: 'Real Estate', secYield: 3.58, expRatio: 0.13 },
        { ticker: 'GSG', label: 'iShares GSCI Commodity Trust', weight: 0, color: '#39c0e8', category: 'Commodities Basket', secYield: 0.00, expRatio: 0.75 }
      ],
      years: ['2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'],
      series: [10000, 12190, 13480, 13720, 15290, 18110, 17420, 21950, 25410, 30220, 26150, 31480, 36920, 42100, 46890],
      benchSeries: [10000, 13240, 15020, 15210, 17030, 20750, 19840, 26040, 30820, 39640, 32410, 40920, 51150, 63400, 75420]
    },
    growth: {
      id: 'growth',
      name: 'Boris Global Growth Alpha',
      shortName: 'Global Growth',
      ytd: 6.74,
      y1: 8.11,
      y3: 13.62,
      startBalance: 10000,
      endBalance: 59410,
      benchEndBalance: 75420,
      cagr: 12.64,
      benchCagr: 14.51,
      stdDev: 12.45,
      benchStdDev: 13.91,
      bestYear: 27.80,
      benchBestYear: 32.31,
      worstYear: -15.92,
      benchWorstYear: -18.17,
      maxDrawdown: -21.10,
      benchMaxDrawdown: -23.93,
      sharpe: 0.96,
      benchSharpe: 0.93,
      sortino: 1.48,
      benchSortino: 1.49,
      activeReturn: -1.87,
      slices: [
        { ticker: 'VTI', label: 'Vanguard US Total Market ETF', weight: 55, color: '#1600ff', category: 'Large Blend', secYield: 1.02, expRatio: 0.03 },
        { ticker: 'VXUS', label: 'Vanguard Total Intl Stock ETF', weight: 25, color: '#24f0a2', category: 'Foreign Large Blend', secYield: 2.48, expRatio: 0.05 },
        { ticker: 'BND', label: 'Vanguard Total Bond Market ETF', weight: 10, color: '#6b93c9', category: 'Intermediate Core Bond', secYield: 5.03, expRatio: 0.03 },
        { ticker: 'VNQ', label: 'Vanguard Real Estate ETF', weight: 10, color: '#1e6b7b', category: 'Real Estate', secYield: 3.58, expRatio: 0.13 },
        { ticker: 'GSG', label: 'iShares GSCI Commodity Trust', weight: 0, color: '#39c0e8', category: 'Commodities Basket', secYield: 0.00, expRatio: 0.75 }
      ],
      years: ['2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'],
      series: [10000, 12780, 14210, 14420, 16210, 19780, 18940, 24480, 29100, 36280, 30510, 37840, 45600, 52910, 59410],
      benchSeries: [10000, 13240, 15020, 15210, 17030, 20750, 19840, 26040, 30820, 39640, 32410, 40920, 51150, 63400, 75420]
    }
  };

  /* Desktop Nav Dropdown Controller */
  function initNavDropdowns() {
    const dropdowns = document.querySelectorAll('.nav-item-dropdown');
    if (!dropdowns.length) return;

    dropdowns.forEach((dd) => {
      const trigger = dd.querySelector('.nav-dropdown-trigger');
      if (!trigger) return;
      trigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = dd.classList.contains('open');
        dropdowns.forEach((other) => other.classList.remove('open'));
        dd.classList.toggle('open', !isOpen);
        trigger.setAttribute('aria-expanded', String(!isOpen));
      });
    });

    document.addEventListener('click', () => {
      dropdowns.forEach((dd) => {
        dd.classList.remove('open');
        const trigger = dd.querySelector('.nav-dropdown-trigger');
        if (trigger) trigger.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        dropdowns.forEach((dd) => dd.classList.remove('open'));
      }
    });
  }

  /* Mobile Drawer Logic */
  function initMobileDrawer() {
    const toggleBtn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileDrawer');
    const closeBtn = document.getElementById('mobileDrawerClose');
    const backdrop = document.getElementById('mobileDrawerBackdrop');
    if (!toggleBtn || !drawer) return;

    const openDrawer = () => {
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const closeDrawer = () => {
      drawer.classList.remove('open');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    toggleBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    drawer.querySelectorAll('a, button[data-close-drawer]').forEach((el) => {
      el.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) {
        closeDrawer();
      }
    });
  }

  /* Universal Modal Controller */
  function initModals() {
    const openTriggers = document.querySelectorAll('[data-open-modal]');
    const closeTriggers = document.querySelectorAll('[data-close-modal]');
    const overlays = document.querySelectorAll('.modal-overlay');

    function openModal(id) {
      const target = document.getElementById(id);
      if (!target) return;
      target.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeAll() {
      overlays.forEach((ov) => ov.classList.remove('open'));
      document.body.style.overflow = '';
    }

    openTriggers.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        const modalId = btn.dataset.openModal;
        if (modalId) {
          e.preventDefault();
          openModal(modalId);
        }
      });
    });

    closeTriggers.forEach((btn) => {
      btn.addEventListener('click', closeAll);
    });

    overlays.forEach((ov) => {
      ov.addEventListener('click', (e) => {
        if (e.target === ov) closeAll();
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAll();
    });

    window.BorisModals = { openModal, closeAll };
  }

  /* Consultation Booking Form Handler */
  function initBookingForm() {
    const form = document.getElementById('bookingForm');
    const successBox = document.getElementById('bookingSuccess');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (document.getElementById('clientName')?.value || '').trim();
      const email = (document.getElementById('clientEmail')?.value || '').trim();
      const tier = document.getElementById('clientTier')?.value || 'Private Wealth Diagnostic';
      if (!name || !email) return;

      form.style.display = 'none';
      if (successBox) {
        successBox.style.display = 'block';
        const summary = successBox.querySelector('[data-booking-summary]');
        if (summary) {
          summary.textContent = `Thank you, ${name}. Your ${tier} briefing confirmation has been dispatched to ${email}. Boris Advisor's clinical desk will follow up within 1 business day.`;
        }
      }
    });

    const resetBtn = document.getElementById('bookingResetBtn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        form.reset();
        form.style.display = 'grid';
        if (successBox) successBox.style.display = 'none';
      });
    }
  }

  /* Region Toggle Pill */
  function initRegionToggle() {
    const btn = document.getElementById('regionToggleBtn');
    if (!btn) return;
    const regions = ['US · USD', 'UK · GBP', 'EU · EUR', 'SG · SGD'];
    let idx = 0;
    btn.addEventListener('click', () => {
      idx = (idx + 1) % regions.length;
      const label = btn.querySelector('[data-region-label]');
      if (label) label.textContent = regions[idx];
    });
  }

  /* Homepage Live Diagnostic Preview Widget */
  function initHomeDiagnostic() {
    const presetBtns = document.querySelectorAll('[data-home-preset]');
    const donutSvg = document.getElementById('homeDonutSvg');
    const donutLegend = document.getElementById('homeDonutLegend');
    const growthCanvas = document.getElementById('homeGrowthCanvas');
    const growthTooltip = document.getElementById('homeGrowthTooltip');

    if (!presetBtns.length || !growthCanvas || !window.BorisCharts) return;

    const chartCtrl = window.BorisCharts.createGrowthChart(growthCanvas, growthTooltip, {
      labels: BORIS_PORTFOLIOS.ivy.years,
      portfolioSeries: BORIS_PORTFOLIOS.ivy.series,
      benchmarkSeries: BORIS_PORTFOLIOS.ivy.benchSeries,
      portfolioName: BORIS_PORTFOLIOS.ivy.shortName,
      benchmarkName: 'S&P 500 ETF'
    });

    function renderModel(key) {
      const model = BORIS_PORTFOLIOS[key] || BORIS_PORTFOLIOS.ivy;

      // Update active preset pill
      presetBtns.forEach((b) => b.classList.toggle('active', b.dataset.homePreset === key));

      // Update allocation table
      const tbody = document.getElementById('homeAllocBody');
      if (tbody) {
        tbody.innerHTML = model.slices
          .filter((s) => s.weight > 0)
          .map(
            (s) => `
            <tr>
              <td><span class="ticker-badge">${s.ticker}</span></td>
              <td>${s.label}</td>
              <td class="num"><strong>${s.weight.toFixed(2)}%</strong></td>
            </tr>
          `
          )
          .join('');
      }

      // Update Donut
      window.BorisCharts.renderDonutChart(donutSvg, model.slices, donutLegend);

      // Update Highlights Pills
      const mapText = (id, txt) => {
        const el = document.getElementById(id);
        if (el) el.textContent = txt;
      };
      mapText('homePortfolioTitle', model.name);
      mapText('homeLegendPort', model.name);
      mapText('homeHighlightReturn', `${model.cagr.toFixed(1)}%`);
      mapText('homeHighlightRelative', `${model.activeReturn.toFixed(1)}%`);
      mapText('homeHighlightStd', `${model.stdDev.toFixed(1)}%`);
      mapText('homeHighlightDrawdown', `${Math.abs(model.maxDrawdown).toFixed(1)}%`);

      // Update Performance Summary Table
      mapText('sumPortCol', model.name);
      mapText('sumEndPort', '$' + model.endBalance.toLocaleString('en-US'));
      mapText('sumCagrPort', model.cagr.toFixed(2) + '%');
      mapText('sumStdPort', model.stdDev.toFixed(2) + '%');
      mapText('sumBestPort', model.bestYear.toFixed(2) + '%');
      mapText('sumWorstPort', model.worstYear.toFixed(2) + '%');
      mapText('sumDdPort', model.maxDrawdown.toFixed(2) + '%');
      mapText('sumSharpePort', model.sharpe.toFixed(2));
      mapText('sumSortinoPort', model.sortino.toFixed(2));
      mapText('sumActivePort', model.activeReturn.toFixed(2) + '%');

      // Update Growth Chart
      chartCtrl.update({
        labels: model.years,
        portfolioSeries: model.series,
        benchmarkSeries: model.benchSeries,
        portfolioName: model.shortName,
        benchmarkName: 'S&P 500 ETF'
      });
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => renderModel(btn.dataset.homePreset));
    });

    // Clicking a row in the Hero Market Monitor selects that model & scrolls smoothly to diagnostic!
    document.querySelectorAll('[data-monitor-model]').forEach((row) => {
      row.addEventListener('click', () => {
        const key = row.dataset.monitorModel;
        renderModel(key);
        const target = document.getElementById('diagnostic-lab');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    renderModel('ivy');
  }

  document.addEventListener('DOMContentLoaded', () => {
    initNavDropdowns();
    initMobileDrawer();
    initModals();
    initBookingForm();
    initRegionToggle();
    initHomeDiagnostic();
  });

  window.BORIS_PORTFOLIOS = BORIS_PORTFOLIOS;
})();
