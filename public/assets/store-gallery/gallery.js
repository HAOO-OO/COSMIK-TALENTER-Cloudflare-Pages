const viewport = document.querySelector('#viewport');
const wall = document.querySelector('#wall');
const viewer = document.querySelector('dialog');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const names = await fetch('images.json').then(r => r.json());
let period = 1, drag = null, moved = false;
let lastTime = 0, resumeAt = 0, inView = false;

// Observe within the moving strips, including a small buffer on both axes.
const tiles = new IntersectionObserver(entries => {
  for (const {target, isIntersecting} of entries) {
    if (!isIntersecting || !target.isConnected) continue;
    tiles.unobserve(target);
    target.src = `/assets/cache-v1/8b132167eb1f59c1c4ea/assets/store-gallery/thumbs/${target.dataset.original.replace(/\.\w+$/, '')}.webp`;
  }
}, { root: viewport, rootMargin: '8% 6%' });

function card(index) {
  const button = document.createElement('button');
  button.className = 'tile';
  const image = new Image();
  image.dataset.original = names[index].src;
  image.decoding = 'async';
  image.fetchPriority = 'low';
  image.onerror = () => { image.onerror = null; image.src = image.dataset.original; };
  tiles.observe(image);
  image.alt = names[index].alt;
  image.draggable = false;
  button.append(image);
  return button;
}

let stageHeight = 0, tileHeight = 0;
let tracks = [];
let hoveredStrip = null;
let focusedStrip = null;
function moveTrack(track, distance) {
  track.offset = ((track.offset + distance) % period + period) % period;
  track.strip.style.transform = `translate3d(0,${-track.offset}px,0)`;
  const radius = stageHeight / 2;
  if (!radius) return;
  for (const {button, center} of track.tiles) {
    const y = center - track.offset - radius;
    if (Math.abs(y) > radius + tileHeight) continue;
    const t = Math.max(-1.25, Math.min(1.25, y / radius));
    const depth = t * t;
    button.style.setProperty('--vertical-pose',
      `translateY(${-.065 * y * depth}px) rotateX(${-30 * t}deg) scale(${1 - .07 * depth})`);
  }
}

function move(distance) {
  for (const track of tracks) moveTrack(track, distance);
}

let strips = [], pitch = 1, horizontal = 0, stageWidth = 0;
function pan(dx) {
  horizontal = (horizontal + dx / pitch) % strips.length;
  const span = strips.length * pitch;
  const center = stageWidth / 2;
  for (const [col, strip] of strips.entries()) {
    const raw = (col + horizontal) * pitch;
    const x = ((raw + span/2) % span + span) % span - span/2;
    const bend = Math.max(0, (Math.abs(x)/center - .10) / .90);
    const angle = Math.sign(x) * 21 * Math.min(1, bend);
    const depth = Math.min(1, bend * bend);
    const projectedX = x * (1 - .045 * depth);
    strip.style.left = (center + projectedX - (pitch - Math.max(5, Math.min(12, stageWidth * .009)))/2) + 'px';

    strip.style.setProperty('--card-scale', 1 - .09 * depth);
    strip.style.setProperty('--tilt', angle + 'deg');
  }
}
function layout() {
  tiles.disconnect();
  const fractions = tracks.map(track => track.offset / period);
  hoveredStrip = focusedStrip = null;
  stageWidth = viewport.clientWidth;
  const visible = stageWidth < 620 ? 5 : 9;
  const columns = visible + 3;
  const gap = Math.max(5, Math.min(12, viewport.clientWidth * .009));
  const width = (viewport.clientWidth - (visible + 1) * gap) / visible;
  pitch = width + gap;
  stageHeight = viewport.clientHeight;
  tileHeight = width * 1.25;
  tracks = [];
  const step = tileHeight + gap;
  const rows = Math.ceil(names.length / columns);
  period = rows * step;

  const fragment = document.createDocumentFragment();
  strips = Array.from({length: columns}, (_, col) => {
    const strip = document.createElement('div');
    strip.className = 'strip'; strip.style.width = width + 'px'; fragment.append(strip);
    const variation = ((col * .6180339887 + .35) % 1) * 2 - 1;
    tracks.push({strip, tiles: [], offset: (fractions[col] || 0) * period,
      speed: (col % 2 ? -1 : 1) * 22 * (1 + .45 * variation), velocity: 0});
    return strip;
  });
  // Duplicate only the visible rows across each end, including the staggered overhang.
  for (let row = -1; row < rows + Math.ceil(viewport.clientHeight / step) + 1; row++) {
    for (let col = 0; col < columns; col++) {
      const index = (((row % rows + rows) % rows) * columns + col) % names.length;
      const button = card(index);
      button.style.width = width + 'px';
      button.style.left = '0';
      const top = (row + (col % 2) * .32) * step;
      button.style.top = top + 'px';
      tracks[col].tiles.push({button, center: top + tileHeight / 2});
      strips[col].append(button);
    }
  }
  wall.replaceChildren(fragment);
  pan(0);
  move(0);
}
new ResizeObserver(layout).observe(viewport);
let frame = 0;
function syncAnimation() {
  cancelAnimationFrame(frame);
  if (inView && !document.hidden && !viewer.open && !reduced.matches) {
    lastTime = performance.now();
    frame = requestAnimationFrame(animate);
  }
}
new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; syncAnimation(); }).observe(viewport);
document.addEventListener('visibilitychange', syncAnimation);
reduced.addEventListener('change', syncAnimation);
viewer.addEventListener('close', syncAnimation);
function animate(time) {
  const elapsed = Math.min(50, time - lastTime);
  lastTime = time;
  if (inView && !document.hidden && !drag && !viewer.open && !reduced.matches && time > resumeAt) {
    for (const track of tracks) {
      const paused = track.strip === hoveredStrip || track.strip === focusedStrip;
      const target = paused ? 0 : track.speed;
      track.velocity += (target - track.velocity) * (1 - Math.exp(-elapsed / (paused ? 160 : 280)));
      if (Math.abs(track.velocity) > .04) moveTrack(track, track.velocity * elapsed / 1000);
    }
  }
  frame = requestAnimationFrame(animate);
}
wall.addEventListener('pointerover', e => {
  if (e.pointerType === 'mouse') hoveredStrip = e.target.closest('.tile')?.parentElement;
});
wall.addEventListener('pointerleave', () => { hoveredStrip = null; });
wall.addEventListener('focusin', e => {
  focusedStrip = e.target.matches('.tile:focus-visible') ? e.target.parentElement : null;
});
wall.addEventListener('focusout', () => { focusedStrip = null; });
viewport.addEventListener('pointerdown', e => {
  if (!e.isPrimary || e.button !== 0) return;
  drag = {id:e.pointerId,x:e.clientX,y:e.clientY}; moved = false;
});
window.addEventListener('pointermove', e => {
  if (!drag || drag.id !== e.pointerId) return;
  const delta = drag.y - e.clientY;
  const dx = e.clientX - drag.x;
  if (!moved && Math.hypot(dx, delta) < 4) return;
  if (!moved) viewport.setPointerCapture(e.pointerId);
  moved = true;
  viewport.classList.add('dragging');
  pan(dx); drag.x = e.clientX;
  move(delta); drag.y = e.clientY;
});
function release(e) {
  if (!drag || e.pointerId !== drag.id) return;
  drag = null; viewport.classList.remove('dragging');
  resumeAt = performance.now() + 1000;
}
window.addEventListener('pointerup', release);
window.addEventListener('pointercancel', release);
const large = viewer.querySelector('img');
let previewSource = null;
let zoom = null;

function poseAt(rect, base) {
  const x = rect.left - base.left + (rect.width - base.width) / 2;
  const y = rect.top - base.top + (rect.height - base.height) / 2;
  return `translate(${x}px,${y}px) scale(${rect.width / base.width},${rect.height / base.height})`;
}

wall.addEventListener('click', e => {
  const image = e.target.closest('.tile')?.firstElementChild;
  if (!image || viewer.open || (moved && e.detail)) return;
  previewSource = image;
  const from = image.getBoundingClientRect();
  const filter = getComputedStyle(image).filter;
  large.src = image.dataset.original;
  large.alt = image.alt;
  viewer.showModal();
  syncAnimation();
  image.classList.add('preview-source');
  if (!reduced.matches) {
    zoom = large.animate([
      {transform: poseAt(from, large.getBoundingClientRect()), filter},
      {transform: 'none', filter: 'none'}
    ], {duration: 580, easing: 'cubic-bezier(.22,.68,.22,1)'});
  }
});

async function closePreview() {
  if (!viewer.open || viewer.hasAttribute('data-closing')) return;
  viewer.setAttribute('data-closing', '');
  const from = large.getBoundingClientRect();
  const filter = getComputedStyle(large).filter;
  zoom?.cancel();
  if (!reduced.matches && previewSource?.isConnected) {
    const base = large.getBoundingClientRect();
    zoom = large.animate([
      {transform: poseAt(from, base), filter},
      {transform: poseAt(previewSource.getBoundingClientRect(), base), filter: getComputedStyle(previewSource).filter}
    ], {duration: 440, easing: 'cubic-bezier(.42,0,.24,1)', fill: 'forwards'});
    await zoom.finished.catch(() => {});
  }
  viewer.close();
  zoom?.cancel();
  zoom = null;
  previewSource?.classList.remove('preview-source');
  previewSource = null;
  viewer.removeAttribute('data-closing');
  resumeAt = performance.now() + 900;
}
viewer.addEventListener('click', e => { if (e.target !== large) closePreview(); });
viewer.addEventListener('cancel', e => { e.preventDefault(); closePreview(); });
