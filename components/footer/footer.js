/*=========================================================
  FOOTER.JS
=========================================================*/

(function () {

  /* current year */

  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* back to top */

  const backToTop = document.getElementById('backToTop');
  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* scroll reveal (opt-in only — nothing depends on this for visibility) */

  const revealItems = document.querySelectorAll('footer .reveal-opt-in');

  if (revealItems.length) {

    const observer = new IntersectionObserver((entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add('is-visible');

          observer.unobserve(entry.target);

        }

      });

    }, {

      threshold: 0.15

    });

    revealItems.forEach((item) => observer.observe(item));

  }

})();