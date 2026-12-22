// Animate meaningful page sections as they enter the viewport. Content remains
// visible without JavaScript.
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const selector = 'main > section, main [data-year-group], main [data-era-heading], main [data-year-heading], main [data-phone-card], main .brand-index-card, main .phone-story, main .phone-story-section, main .phone-spec-surface, main .home-cover-feature, main .home-topic-nav, main .home-story-section, .site-footer';
  const animatedContent = '[data-era-heading], [data-year-heading], [data-phone-card], .brand-index-card, .phone-story-section, .phone-spec-surface, .home-cover-feature, .home-topic-nav, .home-story-section';
  // No measuring here: blocks already on screen are skipped in the observer below,
  // so the catalog does not lay out every card while the page loads.
  const candidates = [...document.querySelectorAll<HTMLElement>(selector)].filter(element => !element.closest('[hidden]'));
  const running = new Map<Element, Animation>();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      // Both editions reveal cards and section markers individually. A block that
      // contains animated content is not moved itself, so motions never stack.
      observer.unobserve(entry.target);
      if (reducedMotion.matches) continue;
      const element = entry.target as HTMLElement;
      if (element.querySelector(animatedContent)) continue;
      // After a fast scroll the block may already be on screen. Moving it now
      // would read as a flicker, so only blocks still below the edge animate.
      if (element.getBoundingClientRect().top < innerHeight) continue;
      const motion = getComputedStyle(document.documentElement);
      const isCard = element.matches('[data-phone-card],.brand-index-card,.home-cover-feature');
      const parentIndex = element.parentElement ? Array.from(element.parentElement.children).indexOf(element) : 0;
      const animation = element.animate([
        { translate: `0 ${isCard ? 16 : 10}px` },
        { translate: '0 0' },
      ], {
        duration: 480,
        delay: isCard ? (parentIndex % 4) * 45 : 0,
        // Position only, never opacity: a fading block blinks while scrolling.
        // Hold the start position during the stagger delay.
        fill: 'backwards',
        easing: motion.getPropertyValue('--motion-easing').trim() || 'ease-out',
      });
      running.set(element, animation);
      animation.finished.then(() => running.delete(element)).catch(() => running.delete(element));
    }
  }, { threshold: 0, rootMargin: '0px 0px 8% 0px' });

  candidates.forEach(element => observer.observe(element));
  document.addEventListener('focusin', event => {
    if (!(event.target instanceof Element)) return;
    for (const [element, animation] of running) {
      if (element.contains(event.target)) animation.cancel();
    }
  });
  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches) return;
    observer.disconnect();
    candidates.forEach(element => element.getAnimations().forEach(animation => animation.cancel()));
  });
}
