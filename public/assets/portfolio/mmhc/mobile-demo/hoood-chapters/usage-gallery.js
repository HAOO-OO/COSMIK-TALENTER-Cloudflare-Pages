function createUsageGallery(firstPage) {
  const pages = firstPage.parentElement;
  const controls = document.querySelector('.usage-controls');
  const previous = controls.querySelector('.usage-prev');
  const next = controls.querySelector('.usage-next');
  const counter = controls.querySelector('output');
  const pageCount = 4;
  const template = firstPage.cloneNode(true);
  template.querySelector('.creator-guide-copy').remove();
  template.querySelector('video').remove();
  const video = firstPage.querySelector('video');
  const slides = [firstPage];
  let index = 0;
  let press = null;
  let progress = 0;
  let destination = 0;
  let animation = 0;
  let lastTime = 0;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  let visible = false;
  function syncVideo() {
    slides.forEach((slide, i) => {
      const clip = slide.querySelector('video');
      if (!clip) return;
      if (visible && !document.hidden && !controls.hidden && index === i) {
        clip.play().catch(error => { if (error.name !== 'AbortError') console.warn('Guide playback:', error.message); });
      } else clip.pause();
    });
  }
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; syncVideo(); }).observe(pages);
  document.addEventListener('visibilitychange', syncVideo);

  function position(slide, offset) {
    slide.style.transform = 'translateX(' + offset * 100 + '%)';
    slide.style.opacity = String(Math.max(0, 1 - Math.abs(offset)));
  }

  function updateControls() {
    const focused = document.activeElement;
    previous.disabled = index === 0;
    next.disabled = index === pageCount - 1;
    counter.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(pageCount).padStart(2, '0');
    if (focused === next && next.disabled) previous.focus({preventScroll: true});
    if (focused === previous && previous.disabled) next.focus({preventScroll: true});
  }

  function ensureSlide(i) {
    if (i < 0 || i >= pageCount || slides[i]) return;
    const slide = template.cloneNode(true);
    const frame = slide.querySelector('iframe');
    const guide = [null, '#store-guide-content', '#product-guide-content', '#studio-guide-content'][i];
    const content = document.querySelector(guide).content.cloneNode(true);
    frame.replaceWith(content.querySelector('video'));
    const guideCopy = content.querySelector('aside');
    localizeGuide(guideCopy);
    slide.append(guideCopy);
    position(slide, i - progress);
    slide.inert = i !== index;
    pages.append(slide);
    slides[i] = slide;
  }

  function draw(now) {
    const dt = Math.max(0, Math.min(64, now - lastTime));
    lastTime = now;
    const easing = reducedMotion.matches ? 1 : 1 - Math.exp(-dt / 85);
    progress += (destination - progress) * easing;
    if (Math.abs(destination - progress) * pages.clientWidth < 0.3) progress = destination;
    slides.forEach((slide, i) => position(slide, i - progress));
    animation = progress === destination ? 0 : requestAnimationFrame(draw);
  }

  function moveTo(value) {
    destination = value;
    if (!animation && progress !== destination) {
      lastTime = performance.now();
      animation = requestAnimationFrame(draw);
    }
  }

  function goTo(target) {
    if (controls.hidden || target < 0 || target >= pageCount) return;
    ensureSlide(target);
    index = target;
    slides.forEach((slide, i) => { slide.inert = i !== index; });
    moveTo(index);
    updateControls();
    syncVideo();
    ensureSlide(index - 1);
    ensureSlide(index + 1);
  }

  previous.addEventListener('click', () => goTo(index - 1));
  next.addEventListener('click', () => goTo(index + 1));
  pages.parentElement.addEventListener('keydown', event => {
    if (controls.hidden || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    goTo(index + (event.key === 'ArrowRight' ? 1 : -1));
  });
  pages.addEventListener('pointerdown', event => {
    if (controls.hidden || !event.isPrimary || event.button !== 0) return;
    cancelAnimationFrame(animation);
    animation = 0;
    press = {id: event.pointerId, x: event.clientX, y: event.clientY, start: progress,
      width: pages.getBoundingClientRect().width, horizontal: event.pointerType === 'mouse'};
    pages.setPointerCapture(event.pointerId);
  });

  function track(event) {
    if (press?.id !== event.pointerId) return;
    const dx = event.clientX - press.x;
    const dy = event.clientY - press.y;
    if (!press.horizontal) {
      if (Math.abs(dx) < 4 || Math.abs(dx) <= Math.abs(dy) * 1.15) return;
      press.horizontal = true;
    }
    const raw = press.start - dx / press.width;
    const bounded = Math.max(0, Math.min(pageCount - 1, raw));
    // Let the phone yield slightly when pulled beyond the first or last page.
    progress = bounded + Math.tanh(raw - bounded) * 0.14;
    slides.forEach((slide, i) => position(slide, i - progress));
  }

  pages.addEventListener('pointermove', track);
  pages.addEventListener('pointerup', event => {
    if (press?.id !== event.pointerId) return;
    track(event);
    const distance = press.x - event.clientX;
    const turn = press.horizontal && Math.abs(distance) >= 30 ? Math.sign(distance) : 0;
    press = null;
    goTo(Math.max(0, Math.min(pageCount - 1, index + turn)));
  });
  function cancelDrag(event) {
    if (press?.id !== event.pointerId) return;
    press = null;
    moveTo(index);
  }
  pages.addEventListener('lostpointercapture', cancelDrag);
  pages.addEventListener('pointercancel', cancelDrag);

  return {
    reset(enabled) {
      press = null;
      cancelAnimationFrame(animation);
      animation = 0;
      destination = progress = index = 0;
      slides.splice(1).forEach(slide => slide.remove());
      firstPage.style.removeProperty('transform');
      firstPage.style.removeProperty('opacity');
      firstPage.inert = false;
      controls.hidden = !enabled;
      if (enabled) goTo(0);
      else { video.pause(); video.currentTime = 0; }
    }
  };
}
