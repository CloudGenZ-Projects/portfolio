/* ==========================================================================
   ALDER & CO. — Pure JS SVG Charts & Visual Gauges (Warm Craft)
   ========================================================================== */

window.ALDER_CHARTS = {
  /**
   * Renders a clean SVG stacked/dual comparison bar chart or retirement curve
   */
  renderComparisonSVG(container, series) {
    if (!container) return;
    const maxVal = Math.max(...series.map(s => s.value), 1);
    const rows = series.map((s) => {
      const pct = Math.max(4, Math.round((s.value / maxVal) * 100));
      return `
        <div style="margin-bottom: 12px;">
          <div style="display:flex;justify-content:space-between;font-size:0.83rem;margin-bottom:5px;">
            <span style="font-weight:600;color:var(--ink-primary);">${s.label}</span>
            <span class="mono" style="font-weight:700;color:${s.color};">${s.formatted}</span>
          </div>
          <div style="height:12px;border-radius:999px;background:rgba(33,24,18,0.08);overflow:hidden;">
            <div style="width:${pct}%;height:100%;border-radius:999px;background:${s.color};transition:width 0.55s cubic-bezier(0.22,1,0.36,1);"></div>
          </div>
        </div>
      `;
    }).join("");

    container.innerHTML = `<div class="chart-bars-wrap">${rows}</div>`;
  },

  /**
   * Renders an animated SVG area trajectory chart for Retirement Corpus
   */
  renderRetirementCurveSVG(container, points, retireAge) {
    if (!container || !points.length) return;
    const w = 520;
    const h = 210;
    const padX = 42;
    const padY = 22;
    const maxY = Math.max(...points.map(p => p.corpus), 1);
    const minAge = points[0].age;
    const maxAge = points[points.length - 1].age;
    const spanAge = Math.max(1, maxAge - minAge);

    const coords = points.map((p) => {
      const x = padX + ((p.age - minAge) / spanAge) * (w - padX * 1.4);
      const y = h - padY - (p.corpus / maxY) * (h - padY * 2);
      return { x, y, age: p.age, corpus: p.corpus };
    });

    const linePath = coords.map((c, i) => `${i === 0 ? "M" : "L"}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(" ");
    const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${h - padY} L${coords[0].x.toFixed(1)},${h - padY} Z`;

    const retirePt = coords.find(c => c.age >= retireAge) || coords[Math.floor(coords.length / 2)];

    container.innerHTML = `
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="auto" role="img" aria-label="Retirement corpus growth and drawdown curve">
        <defs>
          <linearGradient id="warmAreaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#c45b32" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#c45b32" stop-opacity="0.02"/>
          </linearGradient>
        </defs>
        <line x1="${padX}" y1="${h - padY}" x2="${w - 16}" y2="${h - padY}" stroke="rgba(33,24,18,0.18)" stroke-width="1"/>
        <line x1="${retirePt.x.toFixed(1)}" y1="${padY}" x2="${retirePt.x.toFixed(1)}" y2="${h - padY}" stroke="#2e5340" stroke-dasharray="4 4" stroke-width="1.5"/>
        <path d="${areaPath}" fill="url(#warmAreaGrad)"/>
        <path d="${linePath}" fill="none" stroke="#c45b32" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="${retirePt.x.toFixed(1)}" cy="${retirePt.y.toFixed(1)}" r="6" fill="#2e5340" stroke="#fffdf9" stroke-width="2.5"/>
        <text x="${retirePt.x.toFixed(1)}" y="${Math.max(14, retirePt.y - 11).toFixed(1)}" text-anchor="middle" font-size="11" font-family="DM Sans, sans-serif" font-weight="700" fill="#2e5340">Retire (${retireAge})</text>
        <text x="${padX}" y="${h - 5}" font-size="10" font-family="JetBrains Mono, monospace" fill="#7c6b5e">Age ${minAge}</text>
        <text x="${w - 22}" y="${h - 5}" text-anchor="end" font-size="10" font-family="JetBrains Mono, monospace" fill="#7c6b5e">Age ${maxAge}</text>
      </svg>
    `;
  },

  /**
   * Renders a circular SVG Financial Behaviour Score gauge
   */
  renderBehaviourGauge(container, score) {
    if (!container) return;
    const clamped = Math.max(0, Math.min(100, Number(score) || 0));
    const r = 52;
    const c = 2 * Math.PI * r;
    const offset = c - (clamped / 100) * c;
    const color = clamped >= 75 ? "#2e5340" : clamped >= 50 ? "#d89a2b" : "#c45b32";

    container.innerHTML = `
      <svg width="136" height="136" viewBox="0 0 136 136" aria-label="Financial Behaviour Score ${clamped} out of 100">
        <circle cx="68" cy="68" r="${r}" fill="none" stroke="rgba(33,24,18,0.1)" stroke-width="11"/>
        <circle cx="68" cy="68" r="${r}" fill="none" stroke="${color}" stroke-width="11"
          stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
          transform="rotate(-90 68 68)" style="transition:stroke-dashoffset 0.7s cubic-bezier(0.22,1,0.36,1);"/>
        <text x="68" y="66" text-anchor="middle" font-family="Fraunces, serif" font-size="28" font-weight="700" fill="#211812">${clamped}</text>
        <text x="68" y="86" text-anchor="middle" font-family="DM Sans, sans-serif" font-size="11" font-weight="600" fill="#7c6b5e">OUT OF 100</text>
      </svg>
    `;
  }
};
