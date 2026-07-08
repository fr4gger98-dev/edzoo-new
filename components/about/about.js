/*=========================================================
  PROCESS.JS
  Scroll reveal + timeline draw-in + counters
=========================================================*/

(function () {

  /* ---------- generic scroll reveal (.reveal, .tl-step) ---------- */

  function initScrollReveal() {

    const items = document.querySelectorAll('.reveal, .tl-step');
    if (!items.length) return;

    const reveal = (el) => el.classList.add('is-visible');

    if (!('IntersectionObserver' in window)) {
      // No IO support — just show everything immediately.
      items.forEach(reveal);
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          reveal(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    items.forEach((el) => io.observe(el));

    // Safety net: if for any reason an element never gets flagged
    // intersecting (observer edge case, layout thrash, etc.), force
    // it visible after a short delay so content is never permanently
    // hidden behind a JS timing issue.
    setTimeout(() => {
      items.forEach(reveal);
    }, 2500);

  }

  /* ---------- timeline draw-in line ---------- */

  function initTimelineDraw() {

    const timeline = document.querySelector('.timeline');
    if (!timeline) return;

    if (!('IntersectionObserver' in window)) {
      timeline.classList.add('is-visible');
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          timeline.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    io.observe(timeline);

  }

  /* ---------- impact counters ---------- */

  function animateCount(el) {
    const target = Number(el.dataset.countTo || 0);
    const pad = Number(el.dataset.countPad || 0);
    const smallSuffix = el.dataset.countSuffixSmall;
    const duration = 1000;
    const start = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      const value = Math.round(eased * target);
      el.textContent = String(value).padStart(pad, '0');
      if (progress < 1) {
        requestAnimationFrame(tick);
      } else if (smallSuffix) {
        const small = document.createElement('small');
        small.textContent = smallSuffix;
        el.appendChild(small);
      }
    }
    requestAnimationFrame(tick);
  }

  function initImpactCounters() {
    const counters = document.querySelectorAll('.impact-num[data-count-to]');
    if (!counters.length) return;

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCount);
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCount(entry.target);
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.4 });

    counters.forEach((el) => io.observe(el));
  }

  initScrollReveal();
  initTimelineDraw();
  initImpactCounters();

})();