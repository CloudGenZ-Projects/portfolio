/* ==========================================================================
   Boris Advisor — Interactive Charts (Portfolio Growth Canvas & Donut SVG)
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /**
   * Renders an animated SVG Donut Chart with crisp segment borders
   * @param {SVGElement} svgEl
   * @param {Array<{label: string, ticker: string, weight: number, color: string}>} slices
   * @param {HTMLElement} legendEl
   */
  function renderDonutChart(svgEl, slices, legendEl) {
    if (!svgEl) return;
    const size = 178;
    const cx = size / 2;
    const cy = size / 2;
    const radius = 64;
    const strokeWidth = 30;
    const circumference = 2 * Math.PI * radius;

    svgEl.setAttribute('viewBox', `0 0 ${size} ${size}`);
    svgEl.innerHTML = '';

    let accumulated = 0;
    slices.forEach((slice, idx) => {
      if (slice.weight <= 0) return;
      const fraction = slice.weight / 100;
      const dashLen = fraction * circumference;
      const gapLen = circumference - dashLen;

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', String(cx));
      circle.setAttribute('cy', String(cy));
      circle.setAttribute('r', String(radius));
      circle.setAttribute('fill', 'none');
      circle.setAttribute('stroke', slice.color);
      circle.setAttribute('stroke-width', String(strokeWidth));
      circle.setAttribute('stroke-dasharray', `${dashLen} ${gapLen}`);
      circle.setAttribute('stroke-dashoffset', String(-accumulated * circumference));
      circle.setAttribute('transform', `rotate(-90 ${cx} ${cy})`);
      circle.style.transition = prefersReducedMotion
        ? 'none'
        : `stroke-dasharray 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 0.05}s, opacity 0.2s ease`;

      // Subtle white divider ring
      svgEl.appendChild(circle);
      accumulated += fraction;
    });

    if (legendEl) {
      legendEl.innerHTML = slices
        .filter((s) => s.weight > 0)
        .map(
          (s) => `
          <div class="donut-legend-item">
            <span class="donut-legend-left">
              <span class="donut-swatch" style="background:${s.color}"></span>
              <span>${s.ticker} · ${s.label}</span>
            </span>
            <strong class="tabular-nums">${s.weight.toFixed(1)}%</strong>
          </div>
        `
        )
        .join('');
    }
  }

  /**
   * Draws an interactive, animated Portfolio Growth line chart on Canvas
   * with hover crosshair and floating clinical tooltip.
   */
  function createGrowthChart(canvas, tooltipEl, options) {
    if (!canvas) return null;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    let currentConfig = options;
    let progress = prefersReducedMotion ? 1 : 0;
    let animRaf = null;
    let hoverIndex = -1;

    function formatCurrency(num, compact) {
      if (compact && num >= 1000) {
        return '$' + Math.round(num / 1000) + 'k';
      }
      return '$' + Math.round(num).toLocaleString('en-US');
    }

    function drawFrame() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(180, rect.width);
      const h = Math.max(190, rect.height);
      const isNarrow = w < 420;

      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const { labels, portfolioSeries, benchmarkSeries } = currentConfig;
      const padLeft = isNarrow ? 44 : 62;
      const padRight = isNarrow ? 10 : 18;
      const padTop = 18;
      const padBottom = 32;
      const plotW = Math.max(40, w - padLeft - padRight);
      const plotH = Math.max(40, h - padTop - padBottom);

      const allVals = [...portfolioSeries, ...benchmarkSeries];
      const rawMax = Math.max(...allVals);
      const minVal = 0;
      const stepNice = rawMax > 60000 ? 15000 : rawMax > 30000 ? 10000 : 5000;
      const maxVal = Math.ceil((rawMax * 1.08) / stepNice) * stepNice;

      const getX = (i) => padLeft + (i / Math.max(1, labels.length - 1)) * plotW;
      const getY = (val) => padTop + plotH - ((val - minVal) / (maxVal - minVal)) * plotH;

      // Grid lines & Y axis labels
      ctx.font = isNarrow
        ? '500 10px "IBM Plex Mono", monospace'
        : '500 11px "IBM Plex Mono", monospace';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';

      const ySteps = 5;
      for (let g = 0; g <= ySteps; g++) {
        const val = (maxVal / ySteps) * g;
        const y = getY(val);
        ctx.beginPath();
        ctx.strokeStyle = g === 0 ? '#cfd5e3' : '#eef0f6';
        ctx.lineWidth = 1;
        ctx.moveTo(padLeft, y);
        ctx.lineTo(w - padRight, y);
        ctx.stroke();

        ctx.fillStyle = '#768096';
        ctx.fillText(formatCurrency(val, isNarrow), padLeft - 8, y);
      }

      // X axis year labels
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      const labelStep = Math.max(1, Math.ceil(labels.length / (w < 520 ? 5 : 9)));
      labels.forEach((lbl, idx) => {
        if (idx % labelStep === 0 || idx === labels.length - 1) {
          ctx.fillStyle = '#768096';
          ctx.fillText(lbl, getX(idx), padTop + plotH + 10);
        }
      });

      // Draw clipped line curves based on animation progress
      const visibleCount = Math.max(2, Math.floor(labels.length * progress));

      // Benchmark soft area gradient
      ctx.save();
      ctx.beginPath();
      ctx.rect(padLeft, padTop, plotW * progress + 2, plotH + 2);
      ctx.clip();

      // Benchmark line (Mint #23e39b)
      ctx.beginPath();
      benchmarkSeries.forEach((val, i) => {
        const x = getX(i);
        const y = getY(val);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = '#23e39b';
      ctx.lineWidth = 2.2;
      ctx.lineJoin = 'round';
      ctx.stroke();

      // Portfolio line (Electric Cobalt #1600ff)
      ctx.beginPath();
      portfolioSeries.forEach((val, i) => {
        const x = getX(i);
        const y = getY(val);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = '#1600ff';
      ctx.lineWidth = 2.5;
      ctx.lineJoin = 'round';
      ctx.stroke();

      ctx.restore();

      // Hover vertical guideline + dots
      if (hoverIndex >= 0 && hoverIndex < visibleCount) {
        const hx = getX(hoverIndex);
        const hyPort = getY(portfolioSeries[hoverIndex]);
        const hyBench = getY(benchmarkSeries[hoverIndex]);

        ctx.beginPath();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = '#9aa4b8';
        ctx.lineWidth = 1;
        ctx.moveTo(hx, padTop);
        ctx.lineTo(hx, padTop + plotH);
        ctx.stroke();
        ctx.setLineDash([]);

        // Benchmark dot
        ctx.beginPath();
        ctx.arc(hx, hyBench, 5, 0, Math.PI * 2);
        ctx.fillStyle = '#23e39b';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();

        // Portfolio dot
        ctx.beginPath();
        ctx.arc(hx, hyPort, 5.5, 0, Math.PI * 2);
        ctx.fillStyle = '#1600ff';
        ctx.fill();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#ffffff';
        ctx.stroke();
      }
    }

    function animateIn() {
      if (animRaf) cancelAnimationFrame(animRaf);
      if (prefersReducedMotion) {
        progress = 1;
        drawFrame();
        return;
      }
      progress = 0;
      const start = performance.now();
      const duration = 850;
      function step(now) {
        const t = Math.min(1, (now - start) / duration);
        progress = 1 - Math.pow(1 - t, 3);
        drawFrame();
        if (t < 1) {
          animRaf = requestAnimationFrame(step);
        }
      }
      animRaf = requestAnimationFrame(step);
    }

    function handlePointer(clientX) {
      const rect = canvas.getBoundingClientRect();
      const isNarrow = rect.width < 420;
      const padLeft = isNarrow ? 44 : 62;
      const padRight = isNarrow ? 10 : 18;
      const plotW = Math.max(40, rect.width - padLeft - padRight);
      const relX = clientX - rect.left - padLeft;
      const ratio = Math.min(1, Math.max(0, relX / Math.max(1, plotW)));
      const idx = Math.round(ratio * (currentConfig.labels.length - 1));
      hoverIndex = idx;
      drawFrame();

      if (tooltipEl) {
        const portVal = currentConfig.portfolioSeries[idx];
        const benchVal = currentConfig.benchmarkSeries[idx];
        const px = padLeft + (idx / Math.max(1, currentConfig.labels.length - 1)) * plotW;
        const clampedX = Math.min(rect.width - 95, Math.max(95, px));

        tooltipEl.style.left = clampedX + 'px';
        tooltipEl.style.top = '18px';
        tooltipEl.innerHTML = `
          <div class="tt-year">${currentConfig.labels[idx]}</div>
          <div class="tt-row">
            <span style="color:#8b84ff">${currentConfig.portfolioName}:</span>
            <strong class="tabular-nums">${formatCurrency(portVal)}</strong>
          </div>
          <div class="tt-row">
            <span style="color:#4df5b4">${currentConfig.benchmarkName}:</span>
            <strong class="tabular-nums">${formatCurrency(benchVal)}</strong>
          </div>
        `;
        tooltipEl.classList.add('visible');
      }
    }

    canvas.addEventListener('pointermove', (e) => handlePointer(e.clientX));
    canvas.addEventListener('touchmove', (e) => {
      if (e.touches[0]) handlePointer(e.touches[0].clientX);
    }, { passive: true });
    canvas.addEventListener('pointerleave', () => {
      hoverIndex = -1;
      drawFrame();
      if (tooltipEl) tooltipEl.classList.remove('visible');
    });

    window.addEventListener('resize', drawFrame);
    animateIn();

    return {
      update(newConfig) {
        currentConfig = newConfig;
        hoverIndex = -1;
        if (tooltipEl) tooltipEl.classList.remove('visible');
        animateIn();
      },
      redraw: drawFrame
    };
  }

  window.BorisCharts = {
    renderDonutChart,
    createGrowthChart
  };
})();
