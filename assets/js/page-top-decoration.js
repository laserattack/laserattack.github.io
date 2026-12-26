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

  const script = document.createElement('script');
  script.src = `/assets/js/${pageTopDecoration}.js${new URL(document.currentScript.src).search}`;
  document.head.appendChild(script);
})();
