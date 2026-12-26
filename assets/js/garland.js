(() => {
  // Ready-made lights: https://github.com/ToX82/lightrope.js (v1.0.2).
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = '/assets/lightrope/lightrope.css';

  const garland = document.createElement('ul');
  garland.className = 'page-top-decoration-garland lightrope';
  garland.setAttribute('aria-hidden', 'true');

  const fillGarland = () => {
    const bulbs = document.createDocumentFragment();
    const count = Math.ceil(window.innerWidth / 28) + 1;

    for (let i = 0; i < count; i += 1) {
      const bulb = document.createElement('li');
      bulbs.appendChild(bulb);
    }

    garland.replaceChildren(bulbs);
  };

  stylesheet.addEventListener('load', () => {
    fillGarland();
    document.body.prepend(garland);
    document.body.classList.add('has-page-top-decoration-garland');
    window.addEventListener('resize', fillGarland);
  }, { once: true });
  document.head.appendChild(stylesheet);
})();
