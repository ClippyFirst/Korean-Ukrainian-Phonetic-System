(() => {
  const button = document.querySelector('[data-back-to-top]');
  if (!button) return;

  const visibilityThreshold = 480;
  let framePending = false;

  const syncVisibility = () => {
    button.hidden = window.scrollY < visibilityThreshold;
  };

  window.addEventListener('scroll', () => {
    if (framePending) return;
    framePending = true;
    window.requestAnimationFrame(() => {
      framePending = false;
      syncVisibility();
    });
  }, { passive: true });

  button.addEventListener('click', () => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  syncVisibility();
})();
