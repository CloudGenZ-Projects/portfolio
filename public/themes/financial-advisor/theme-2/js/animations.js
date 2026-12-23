/* ==========================================================================
   Boris Advisor — Animations & Generative Canvas Effects
   ========================================================================== */

(function () {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Top Scroll Progress Indicator */
  function initScrollProgress() {
    const bar = document.getElementById('scrollProgress');
    const header = document.getElementById('siteHeader');
    if (!bar && !header) return;

    const update = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (bar && docHeight > 0) {
        const pct = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
        bar.style.width = pct.toFixed(2) + '%';
      }
      if (header) {
        header.classList.toggle('scrolled', scrollTop > 12);
      }
    };

    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* 2. IntersectionObserver Scroll Reveals */
  function initScrollReveals() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* 3. Smooth Clinical Number Counters */
  function animateCounter(el) {
    const target = parseFloat(el.dataset.countTo);
    if (Number.isNaN(target)) return;

    const prefix = el.dataset.prefix || '';
    const suffix = el.dataset.suffix || '';
    const decimals = parseInt(el.dataset.decimals || '0', 10);
    const useCommas = el.dataset.commas !== 'false';
    const duration = prefersReducedMotion ? 0 : 1200;

    if (duration === 0) {
      el.textContent = prefix + formatNumber(target, decimals, useCommas) + suffix;
      return;
    }

    const start = performance.now();
    function step(now) {
      const progress = Math.min(1, (now - start) / duration);
      // Ease out quartic
      const eased = 1 - Math.pow(1 - progress, 4);
      const current = target * eased;
      el.textContent = prefix + formatNumber(current, decimals, useCommas) + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = prefix + formatNumber(target, decimals, useCommas) + suffix;
      }
    }
    requestAnimationFrame(step);
  }

  function formatNumber(val, decimals, useCommas) {
    const fixed = val.toFixed(decimals);
    if (!useCommas) return fixed;
    const parts = fixed.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-count-to]');
    if (!counters.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      counters.forEach((el) => animateCounter(el));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !entry.target.dataset.counted) {
            entry.target.dataset.counted = 'true';
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.35 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  /* 4. Parametric Wireframe Contour Mesh (Screenshot 7 visual signature) */
  function initParametricWave() {
    const canvas = document.getElementById('parametricWaveCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let t = 0;
    let rafId = null;

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      ctx.clearRect(0, 0, width, height);

      const lines = 26;
      const cx = width * 0.56;
      const cy = height * 0.5;
      const rx = Math.min(width * 0.42, 230);
      const ry = Math.min(height * 0.44, 150);

      for (let i = 0; i < lines; i++) {
        const ratio = i / (lines - 1);
        const phase = t + ratio * 1.65;
        const alpha = 0.12 + (1 - Math.abs(ratio - 0.5) * 1.6) * 0.32;

        ctx.beginPath();
        ctx.strokeStyle = `rgba(22, 0, 255, ${Math.max(0.08, alpha).toFixed(3)})`;
        ctx.lineWidth = 1.05;

        const steps = 72;
        for (let s = 0; s <= steps; s++) {
          const theta = (s / steps) * Math.PI * 2;
          // Organic butterfly-like parametric contour ribbon
          const pinch = 0.68 + 0.32 * Math.cos(theta * 2 + phase * 0.7);
          const wave = Math.sin(theta * 3 - t * 0.8 + ratio * 2.2) * (14 + (pointerX - 0.5) * 18);
          const scale = 0.56 + ratio * 0.48;

          const x = cx + Math.cos(theta) * rx * scale * pinch + wave * 0.55;
          const y =
            cy +
            Math.sin(theta) * ry * scale * (0.85 + 0.22 * Math.sin(theta * 2 + ratio * 2)) +
            (pointerY - 0.5) * 14 * ratio;

          if (s === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.closePath();
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        t += 0.011;
        rafId = requestAnimationFrame(draw);
      }
    }

    canvas.parentElement.addEventListener('pointermove', (e) => {
      const rect = canvas.parentElement.getBoundingClientRect();
      pointerX = (e.clientX - rect.left) / Math.max(1, rect.width);
      pointerY = (e.clientY - rect.top) / Math.max(1, rect.height);
    });

    window.addEventListener('resize', resize);
    resize();
    draw();

    window.addEventListener('beforeunload', () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  /* 5. Clinical Crosshair Reticle Field for Dark Bento Card (Screenshot 9) */
  function initReticleCanvas() {
    const canvas = document.getElementById('reticleCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    const reticles = Array.from({ length: 18 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41 + 17) % 100) / 100,
      size: 10 + (i % 4) * 5,
      speed: 0.00018 + (i % 5) * 0.00006,
      alpha: 0.22 + (i % 4) * 0.14,
      phase: i * 0.9
    }));

    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    let time = 0;
    function render() {
      ctx.clearRect(0, 0, width, height);

      // Subtle cobalt radial glow
      const grad = ctx.createRadialGradient(width * 0.72, height * 0.48, 10, width * 0.72, height * 0.48, width * 0.55);
      grad.addColorStop(0, 'rgba(22, 0, 255, 0.24)');
      grad.addColorStop(1, 'rgba(9, 11, 16, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      reticles.forEach((r) => {
        const px = r.x * width + Math.sin(time + r.phase) * 8;
        const py = ((r.y + time * r.speed * 15) % 1.1 - 0.05) * height;
        const pulse = r.alpha + Math.sin(time * 2 + r.phase) * 0.08;

        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.max(0.1, pulse).toFixed(2)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(px - r.size, py);
        ctx.lineTo(px + r.size, py);
        ctx.moveTo(px, py - r.size);
        ctx.lineTo(px, py + r.size);
        ctx.stroke();

        // Small center calibration dot
        ctx.fillStyle = 'rgba(36, 240, 162, 0.55)';
        ctx.fillRect(px - 1, py - 1, 2, 2);
      });

      if (!prefersReducedMotion) {
        time += 0.015;
        requestAnimationFrame(render);
      }
    }

    window.addEventListener('resize', resize);
    resize();
    render();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initScrollProgress();
    initScrollReveals();
    initCounters();
    initParametricWave();
    initReticleCanvas();
  });

  window.BorisAnimations = {
    animateCounter
  };
})();
