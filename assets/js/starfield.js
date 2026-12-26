(() => {
  const script = document.createElement('script');
  script.src = '/assets/starfield/starfield.js';
  script.addEventListener('load', () => {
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
    document.body.classList.add('has-page-top-decoration-starfield');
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
})();
