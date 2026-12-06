const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
let observer: IntersectionObserver | undefined;

function observePageEntrance() {
  observer?.disconnect();
  if (!motion.matches || window.self !== window.top || !('IntersectionObserver' in window)) return;

  const entranceObserver = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting);
    const step = Math.min(60, 300 / Math.max(1, visible.length - 1));
    for (const [index, { target }] of visible.entries()) {
      if (!(target instanceof HTMLElement)) continue;
      target.style.setProperty('--entrance-delay', `${index * step}ms`);
      target.dataset.entrance = 'visible';
      entranceObserver.unobserve(target);
    }
  });
  observer = entranceObserver;

  for (const element of document.querySelectorAll<HTMLElement>('[data-enter], [data-enter-group] > :not([hidden])')) {
    if (element.dataset.entrance === 'visible') continue;
    element.dataset.entrance = 'waiting';
    observer.observe(element);
  }
}

observePageEntrance();
document.addEventListener('astro:after-swap', observePageEntrance);
motion.addEventListener('change', observePageEntrance);
