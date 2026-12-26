document.addEventListener('keydown', event => {
  if (event.key !== '/' || event.ctrlKey || event.altKey || event.metaKey ||
      event.isComposing || event.repeat || event.defaultPrevented) return;

  const target = event.target;
  if (target.isContentEditable || target.closest('input, textarea, select')) return;

  event.preventDefault();

  const search = document.getElementById('search');
  if (search) {
    search.focus();
  } else {
    window.location.assign('/search/');
  }
});
