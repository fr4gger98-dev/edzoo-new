/*=========================================================
  SERVICES.JS
=========================================================*/

(function () {

  /* ---------- staggered card reveal ---------- */

  function initStaggerReveal() {

    const grid = document.querySelector('.cap-grid');
    if (!grid) return;

    const cards = grid.querySelectorAll('.cap-card');
    if (!cards.length) return;

    const revealAll = () => {
      cards.forEach((card, i) => {
        setTimeout(() => card.classList.add('is-visible'), i * 90);
      });
    };

    if (!('IntersectionObserver' in window)) {
      revealAll();
      return;
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        revealAll();
        io.unobserve(entry.target);
      });
    }, { threshold: 0.2 });

    io.observe(grid);

    // Safety net: force reveal if the observer never fires.
    setTimeout(() => {
      cards.forEach((card) => card.classList.add('is-visible'));
    }, 3000);

  }

  /* ---------- generic .reveal handling (self-contained) ---------- */

  function initReveal() {

    const items = document.querySelectorAll('.services .reveal, .cta-band .reveal');
    if (!items.length) return;

    const reveal = (el) => el.classList.add('is-visible');

    if (!('IntersectionObserver' in window)) {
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

    setTimeout(() => items.forEach(reveal), 2500);

  }

  /* ---------- cursor spotlight on cap-cards ---------- */

  function initSpotlight() {

    const cards = document.querySelectorAll('.cap-card');

    cards.forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        card.style.setProperty('--x', `${x}px`);
        card.style.setProperty('--y', `${y}px`);
      });
    });

  }

  /* ---------- hover-dim: focus one card, fade the rest ---------- */

  function initGridFocus() {

    const grid = document.querySelector('.cap-grid');
    if (!grid) return;

    const cards = grid.querySelectorAll('.cap-card');

    cards.forEach((card) => {
      card.addEventListener('mouseenter', () => {
        grid.classList.add('is-hovering');
        card.classList.add('is-active');
      });

      card.addEventListener('mouseleave', () => {
        grid.classList.remove('is-hovering');
        card.classList.remove('is-active');
      });
    });

  }

  /* ---------- CTA band parallax tilt ---------- */

  function initCtaParallax() {

    const cta = document.querySelector('.cta-band-inner');
    if (!cta) return;

    cta.addEventListener('mousemove', (e) => {
      const rect = cta.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      cta.style.transform = `translate(${x * 10}px, ${y * 10}px)`;
    });

    cta.addEventListener('mouseleave', () => {
      cta.style.transform = 'translate(0,0)';
    });

  }

  /* ---------- magnetic buttons (cta band + card CTA) ---------- */

  function initMagneticButtons() {

    const buttons = document.querySelectorAll(
      '.cta-band-actions .btn, .cap-cta'
    );

    buttons.forEach((button) => {
      button.addEventListener('mousemove', (e) => {
        const rect = button.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const moveX = (x - rect.width / 2) * 0.18;
        const moveY = (y - rect.height / 2) * 0.18;

        button.style.transform = `translate(${moveX}px, ${moveY}px)`;
      });

      button.addEventListener('mouseleave', () => {
        button.style.transform = 'translate(0,0)';
      });
    });

  }

  /* ---------- services background scroll parallax ---------- */

  function initScrollParallax() {

    const services = document.querySelector('.services');
    if (!services) return;

    window.addEventListener('scroll', () => {
      const rect = services.getBoundingClientRect();
      const progress = rect.top * 0.1;
      services.style.setProperty('--scroll', `${progress}px`);
    }, { passive: true });

  }

  initStaggerReveal();
  initReveal();
  initSpotlight();
  initGridFocus();
  initCtaParallax();
  initMagneticButtons();
  initScrollParallax();

})();