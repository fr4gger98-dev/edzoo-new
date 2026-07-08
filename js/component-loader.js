/* =========================================================
   COMPONENT LOADER
   Fetches each component's HTML partial, injects its scoped
   CSS + JS, and mounts the markup into its placeholder div.

   NOTE: fetch() of local files needs an HTTP server (CORS
   blocks file:// access). Run e.g.:
     npx live-server company-website
     python3 -m http.server --directory company-website
   ========================================================= */

const COMPONENTS = [
  { name: 'navbar',   target: '#navbar-placeholder' },
  { name: 'hero',     target: '#hero-placeholder' },
  { name: 'about',    target: '#about-placeholder' },
  { name: 'services', target: '#services-placeholder' },
  { name: 'contact',  target: '#contact-placeholder' },
  { name: 'footer',   target: '#footer-placeholder' },
];

function loadCSS(href) {
  return new Promise((resolve) => {
    if (document.querySelector(`link[data-component-css="${href}"]`)) {
      resolve();
      return;
    }
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.dataset.componentCss = href;
    link.onload = () => resolve();
    link.onerror = () => resolve(); // don't block the page on a missing stylesheet
    document.head.appendChild(link);
  });
}

function loadJS(src) {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = () => resolve();
    script.onerror = () => resolve();
    document.body.appendChild(script);
  });
}

async function loadComponent({ name, target }) {
  const mount = document.querySelector(target);
  if (!mount) return;

  const base = `components/${name}/${name}`;

  try {
    await loadCSS(`${base}.css`);
    const res = await fetch(`${base}.html`);
    if (!res.ok) throw new Error(`Failed to fetch ${base}.html (${res.status})`);
    mount.innerHTML = await res.text();
    await loadJS(`${base}.js`);
  } catch (err) {
    console.error(`[component-loader] "${name}" failed to load:`, err);
  }
}

function initScrollReveal() {
  const revealEls = document.querySelectorAll('.reveal, .cap-card, .tl-step');
  if (!revealEls.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach((el) => io.observe(el));
}

async function initApp() {
  // Load in dependency order so header/hero paint first, but don't block on one another
  await Promise.all(COMPONENTS.map(loadComponent));

  // Let component scripts (navbar.js scrollspy, hero/about counters, etc.)
  // know that the whole page is assembled.
  document.dispatchEvent(new CustomEvent('components:loaded'));

  initScrollReveal();
}

document.addEventListener('DOMContentLoaded', initApp);
