// Fade in photos that are still loading. Images already in the cache are left
// alone, and nothing runs when the system asks for reduced motion.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  for (const img of document.querySelectorAll<HTMLImageElement>('main img')) {
    if (img.complete) continue;
    img.classList.add('motion-img-pending');
    const done = (loaded: boolean) => {
      img.classList.remove('motion-img-pending');
      if (loaded) img.classList.add('motion-img-loaded');
    };
    img.addEventListener('load', () => done(true), { once: true });
    img.addEventListener('error', () => done(false), { once: true });
  }
}
