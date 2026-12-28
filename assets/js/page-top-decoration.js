(() => {
  const today = new Date();
  const month = today.getMonth();
  const day = today.getDate();
  const preview = new URLSearchParams(window.location.search).get('page-top-decoration');

  // December 20 through January 10, inclusive, in the visitor's timezone.
  const isHoliday = (month === 11 && day >= 20) || (month === 0 && day <= 10);
  const pageTopDecoration = preview === 'garland' || preview === 'starfield'
    ? preview
    : isHoliday ? 'garland' : 'starfield';

  if (pageTopDecoration === 'garland') {
    // Ready-made lights: https://github.com/ToX82/lightrope.js (v1.0.2).
    const garland = document.createElement('ul');
    garland.className = 'page-top-decoration-garland lightrope';
    garland.setAttribute('aria-hidden', 'true');

    const fillGarland = () => {
      const bulbs = document.createDocumentFragment();
      const count = Math.ceil(window.innerWidth / 28) + 1;

      for (let i = 0; i < count; i += 1) {
        bulbs.appendChild(document.createElement('li'));
      }

      garland.replaceChildren(bulbs);
    };

    fillGarland();
    document.body.prepend(garland);
    window.addEventListener('resize', fillGarland);
  } else {
    const strip = document.createElement('div');
    strip.className = 'page-top-decoration-starfield';
    strip.setAttribute('aria-hidden', 'true');
    document.body.prepend(strip);

    const field = new Starfield();
    field.stars = Math.max(20, Math.ceil(window.innerWidth / 18));
    field.minVelocity = 3;
    field.maxVelocity = 9;
    field.initialise(strip);
    if (!field.canvas.getContext('2d')) {
      strip.remove();
      return;
    }
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    field.start();
    const syncAnimation = () => {
      if (document.hidden || motion.matches) field.stop();
      else field.start();
    };
    syncAnimation();
    motion.addEventListener('change', syncAnimation);
    document.addEventListener('visibilitychange', syncAnimation);
    window.addEventListener('pagehide', () => field.stop());
    window.addEventListener('pageshow', syncAnimation);
  }
})();
