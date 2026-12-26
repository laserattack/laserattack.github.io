(() => {
  const today = new Date();
  const month = today.getMonth();
  const day = today.getDate();
  const preview = new URLSearchParams(window.location.search).get('decoration');
  const isHoliday = (month === 11 && day >= 20) || (month === 0 && day <= 10);

  // December 20 through January 10, inclusive, in the visitor's timezone.
  if (preview === 'starfield' || (preview !== 'garland' && !isHoliday)) {
    const script = document.createElement('script');
    script.src = '/assets/starfield/starfield.js';
    script.addEventListener('load', () => {
      const strip = document.createElement('div');
      strip.className = 'everyday-starfield';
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
      document.body.classList.add('has-everyday-starfield');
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
    }, { once: true });
    document.head.appendChild(script);
    return;
  }

  // Ready-made lights: https://github.com/ToX82/lightrope.js (v1.0.2).
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = '/assets/lightrope/lightrope.css';

  const garland = document.createElement('ul');
  garland.className = 'holiday-garland lightrope';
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
    document.body.classList.add('has-holiday-garland');
    window.addEventListener('resize', fillGarland);
  }, { once: true });
  document.head.appendChild(stylesheet);
})();
