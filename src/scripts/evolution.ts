export function initEvolution(timeline: HTMLElement, dialog: HTMLDialogElement) {
  const frames = [...timeline.querySelectorAll<HTMLElement>('[data-evolution-frame]')];
  const stories = [...timeline.querySelectorAll<HTMLElement>('.story')];
  const steps = [...timeline.querySelectorAll<HTMLButtonElement>('[data-evolution-step]')];
  const controls = timeline.querySelector<HTMLElement>('[data-evolution-controls]');
  const previous = timeline.querySelector<HTMLButtonElement>('[data-evolution-prev]');
  const next = timeline.querySelector<HTMLButtonElement>('[data-evolution-next]');
  const status = timeline.querySelector<HTMLElement>('[data-evolution-status]');
  const rail = timeline.querySelector<HTMLElement>('[data-evolution-rail]');
  const years = timeline.querySelector<HTMLElement>('[data-evolution-years]');
  if (frames.length === 0 || !controls || !previous || !next || !status) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const touch = window.matchMedia('(pointer: coarse)');
  const shortViewport = window.matchMedia('(max-height: 22rem), (max-width: 39.99rem) and (max-height: 28rem)');
  const upright = window.matchMedia('(max-width: 39.99rem)');
  const last = frames.length - 1;
  let active = -1;
  let stepDistance = 1;
  let request = 0;
  let transition: { started: number; next?: number } | undefined;
  let lastWheelAt = -Infinity;
  let wheelHandled = false;
  let touchStart: { id: number; x: number; y: number; scrolls: boolean } | undefined;

  const clamp = (value: number) => Math.max(0, Math.min(1, value));
  const ease = (value: number) => value * value * (3 - 2 * value);
  const fadeOut = 145;
  const fadeIn = 205;

  function requestedIndex() {
    return Math.max(0, Math.min(last, Math.round(dialog.scrollTop / stepDistance)));
  }

  function updateRail() {
    if (!rail || !years) return;
    rail.toggleAttribute('data-more-start', years.scrollLeft > 1);
    rail.toggleAttribute('data-more-end', years.scrollLeft + years.clientWidth < years.scrollWidth - 1);
  }

  function revealYear(button?: HTMLButtonElement) {
    if (!years || !button) return;
    const viewport = years.getBoundingClientRect();
    const item = button.getBoundingClientRect();
    const start = years.scrollLeft > 1 ? viewport.left + 20 : viewport.left;
    const end = years.scrollLeft + years.clientWidth < years.scrollWidth - 1 ? viewport.right - 20 : viewport.right;
    const centerYear = years.scrollWidth > years.clientWidth;
    if (!centerYear && item.left >= start && item.right <= end) return;
    years.scrollBy({ left: (item.left + item.right - viewport.left - viewport.right) / 2, behavior: reduced.matches ? 'instant' : 'smooth' });
  }

  function loadPhoto(frame?: HTMLElement, lazy = false) {
    const image = frame?.querySelector<HTMLImageElement>('[data-evolution-src]');
    const src = image?.dataset.evolutionSrc;
    if (!image || !src) return;
    delete image.dataset.evolutionSrc;
    image.loading = lazy ? 'lazy' : 'eager';
    image.addEventListener('load', () => {
      image.classList.remove('hidden');
      frame?.querySelector('[data-image-fallback-placeholder]')?.classList.add('hidden');
    }, { once: true });
    image.setAttribute('data-image-fallback', '');
    image.src = src;
  }

  function render(now: number) {
    request = 0;
    if (shortViewport.matches || !dialog.open) return;

    const requested = requestedIndex();
    let current = requested;
    let opacity = 1;
    if (reduced.matches) transition = undefined;
    else if (!transition && active >= 0 && active !== requested) {
      transition = { started: now };
      loadPhoto(frames[requested]);
    }

    if (transition) {
      const elapsed = now - transition.started;
      if (elapsed < fadeOut) {
        current = active;
        opacity = 1 - ease(clamp(elapsed / fadeOut));
      } else {
        // Follow the latest scroll position until the new photo begins to appear.
        transition.next ??= requested;
        current = transition.next;
        opacity = ease(clamp((elapsed - fadeOut) / fadeIn));
        if (elapsed >= fadeOut + fadeIn) transition = undefined;
      }
      if (transition || current !== requested) schedule();
    }

    frames[current].style.setProperty('--frame-opacity', String(opacity));

    if (active === current) return;
    timeline.dispatchEvent(new Event('evolution-frame-change'));
    loadPhoto(frames[current]);
    loadPhoto(frames[current + 1]);
    loadPhoto(frames[current - 1]);
    frames.forEach((frame, index) => {
      frame.inert = index !== current;
      frame.toggleAttribute('data-active', index === current);
    });
    fit(frames[current]);
    const currentYear = frames[current].dataset.evolutionYear;
    let yearButton: HTMLButtonElement | undefined;
    for (const button of steps) {
      if (button.dataset.evolutionYear === currentYear) {
        if (!button.hasAttribute('aria-current')) yearButton = button;
        button.setAttribute('aria-current', 'step');
      } else {
        button.removeAttribute('aria-current');
      }
    }
    revealYear(yearButton);
    previous!.setAttribute('aria-disabled', String(current === 0));
    next!.setAttribute('aria-disabled', String(current === last));
    if (active >= 0) status!.textContent = frames[current].dataset.announcement ?? '';
    active = current;
  }

  function schedule() {
    if (!request) request = window.requestAnimationFrame(render);
  }

  /** Tightens a frame only as far as its text needs; scrolling stays the last resort. */
  function fit(frame?: HTMLElement) {
    const story = frame?.querySelector<HTMLElement>('.story');
    if (!frame || !story) return;
    delete frame.dataset.fit;
    story.removeAttribute('data-overflow');
    for (const level of ['1', '2', '3']) {
      if (story.scrollHeight <= story.clientHeight + 1) return;
      frame.dataset.fit = level;
    }
    markOverflow(story);
  }

  /** On an upright phone all frames share one text height, so the photo never changes its size. */
  function shareStoryRow() {
    timeline.style.removeProperty('--story-row');
    if (!upright.matches) return;
    const room = frames[0].clientHeight;
    const needed = (story: HTMLElement) => story.scrollHeight;
    const set = (height: number) => timeline.style.setProperty('--story-row', `${Math.ceil(height)}px`);
    for (const frame of frames) delete frame.dataset.fit;
    // Longer texts are tightened first; the photo gives way only to what is still left.
    set(0);
    const heights = stories.map(needed);
    let row = Math.min(Math.max(...heights), room * .58);
    const long = frames.filter((_, index) => heights[index] > row);
    for (const level of ['1', '2']) {
      for (const frame of long) frame.dataset.fit = level;
      const tallest = Math.max(0, ...long.map(frame => needed(frame.querySelector<HTMLElement>('.story')!)));
      if (tallest <= row || level === '2') { row = Math.max(row, Math.min(tallest, room * .7)); break; }
    }
    for (const frame of long) delete frame.dataset.fit;
    set(row);
  }

  function markOverflow(story?: HTMLElement | null) {
    story?.toggleAttribute('data-overflow', story.scrollHeight > story.clientHeight + 1);
  }

  function measure() {
    if (!dialog.open) return;
    stepDistance = touch.matches ? 120 : 100;
    timeline.style.setProperty('--walk', `${stepDistance * last}px`);
    timeline.toggleAttribute('data-scroll', !shortViewport.matches);
    controls!.hidden = shortViewport.matches || last === 0;
    updateRail();
    revealYear(steps.find(button => button.hasAttribute('aria-current')));
    //  Measure the tallest caption at this width so each title shares the same starting point.
    timeline.style.removeProperty('--story-height');
    if (shortViewport.matches) {
      transition = undefined;
      for (const frame of frames) {
        frame.inert = false;
        loadPhoto(frame, true);
      }
      active = -1;
    } else {
      const storyHeight = Math.ceil(Math.max(...stories.map((story) => story.getBoundingClientRect().height)));
      timeline.style.setProperty('--story-height', `${storyHeight}px`);
      shareStoryRow();
      fit(frames[active]);
    }
    schedule();
  }

  function goTo(index: number) {
    if (index < 0 || index > last) return;
    loadPhoto(frames[index]);
    dialog.scrollTo({ top: index * stepDistance, behavior: 'instant' });
    schedule();
  }

  function moveOne(direction: number) {
    if (transition || active !== requestedIndex()) return;
    goTo(active + direction);
  }

  dialog.addEventListener('wheel', (event) => {
    if (controls.hidden || event.ctrlKey || event.shiftKey) return;
    const story = event.target instanceof Element ? event.target.closest<HTMLElement>('.story') : null;
    if (story && story.scrollHeight > story.clientHeight + 1) {
      if (event.deltaY < 0 ? story.scrollTop > 1 : story.scrollTop + story.clientHeight < story.scrollHeight - 1) return;
    }
    const vertical = Math.abs(event.deltaY) > Math.abs(event.deltaX);
    if (!vertical && years?.contains(event.target as Node)) return;
    event.preventDefault();
    if (!vertical) return;

    // A trackpad gesture emits a burst of wheel events, including the momentum tail.
    const now = performance.now();
    if (now - lastWheelAt > 130) wheelHandled = false;
    lastWheelAt = now;
    if (wheelHandled || Math.abs(event.deltaY) < 1) return;
    wheelHandled = true;
    moveOne(Math.sign(event.deltaY));
  }, { passive: false });

  dialog.addEventListener('touchstart', (event) => {
    const point = event.touches[0];
    const target = event.target instanceof Element ? event.target : null;
    // The year rail scrolls sideways itself.
    if (target?.closest('[data-evolution-rail]')) {
      touchStart = undefined;
      return;
    }
    const story = target?.closest<HTMLElement>('.story');
    // Long text keeps the vertical gesture for reading; a sideways swipe still changes the model.
    const scrolls = Boolean(story && story.scrollHeight > story.clientHeight + 1);
    touchStart = !controls.hidden && event.touches.length === 1
      ? { id: point.identifier, x: point.clientX, y: point.clientY, scrolls }
      : undefined;
  }, { passive: true });
  dialog.addEventListener('touchcancel', () => { touchStart = undefined; }, { passive: true });
  dialog.addEventListener('touchend', (event) => {
    if (!touchStart) return;
    const start = touchStart;
    touchStart = undefined;
    if (controls.hidden) return;
    const end = [...event.changedTouches].find((point) => point.identifier === start.id);
    if (!end) return;
    const down = start.y - end.clientY;
    const across = start.x - end.clientX;
    const sideways = Math.abs(across) > Math.abs(down);
    if (!sideways && start.scrolls) return;
    const distance = sideways ? across : down;
    if (Math.abs(distance) >= 40) moveOne(Math.sign(distance));
  }, { passive: true });

  steps.forEach(button => button.addEventListener('click', () => goTo(Number(button.dataset.evolutionStep))));
  years?.addEventListener('scroll', updateRail, { passive: true });
  years?.addEventListener('focusin', (event) => {
    // Moving the rail between pointerdown and pointerup can cancel the year click.
    if (event.target instanceof HTMLButtonElement && event.target.matches(':focus-visible')) revealYear(event.target);
  });
  previous.addEventListener('click', () => goTo(requestedIndex() - 1));
  next.addEventListener('click', () => goTo(requestedIndex() + 1));
  timeline.addEventListener('keydown', (event) => {
    if (controls.hidden || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const direction = ['ArrowRight', 'ArrowDown', 'PageDown'].includes(event.key) ? 1
      : ['ArrowLeft', 'ArrowUp', 'PageUp'].includes(event.key) ? -1 : 0;
    if (!direction) return;
    event.preventDefault();
    goTo(requestedIndex() + direction);
  });
  dialog.addEventListener('scroll', schedule, { passive: true });
  dialog.addEventListener('close', () => {
    transition = undefined;
    active = -1;
    lastWheelAt = -Infinity;
    wheelHandled = false;
    touchStart = undefined;
  });
  window.addEventListener('resize', measure);
  // The window height in CSS can settle after the resize event, so the rows follow the frames themselves.
  const list = frames[0].parentElement;
  if (list) new ResizeObserver(() => {
    if (!dialog.open || shortViewport.matches) return;
    shareStoryRow();
    fit(frames[active]);
  }).observe(list);
  document.fonts?.ready.then(measure);
  reduced.addEventListener('change', schedule);
  measure();
  return measure;
}
