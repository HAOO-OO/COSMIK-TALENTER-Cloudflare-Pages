// Drive the same local demo controls a visitor would use. Each action waits for
// its card to exist and for the viewer to have time to see the preceding result.
const find = selector => () => document.querySelector(selector);
const choice = (prefix, scope = '#chatMessages button') => () =>
  [...document.querySelectorAll(scope)].findLast(el => el.textContent.trim().startsWith(prefix) && el.getClientRects().length);
const quizTag = name => choice(name, '#assistantQuizCard .assistant-tag-options button');
const chat = document.querySelector('#chat');
const home = document.querySelector('#home');
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const slide = window.frameElement?.closest('.phone-stage');
let onScreen = false;
const observer = new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; });
observer.observe(document.documentElement);

function playing() {
  return !document.hidden && onScreen && !slide?.inert && document.body.style.visibility === 'visible';
}

async function waitBeat(ms) {
  let previous = performance.now();
  while (ms > 0) {
    await sleep(Math.min(100, ms));
    const now = performance.now();
    if (playing()) ms -= Math.min(120, now - previous);
    previous = now;
  }
}

function showTarget(el) {
  const messages = document.querySelector('#chatMessages');
  if (messages.contains(el)) {
    const rect = el.getBoundingClientRect();
    const box = messages.getBoundingClientRect();
    messages.scrollBy({top: rect.top - box.top - (box.height - rect.height) / 2,
      behavior: reduced.matches ? 'instant' : 'smooth'});
  }
  el.classList.add('creator-guide-target');
}

async function tap(locate, beat = 1200) {
  await waitBeat(beat);
  let el;
  for (let tries = 0; tries < 80; tries++) {
    el = locate();
    if (el && !el.disabled && el.getClientRects().length) break;
    await waitBeat(100);
  }
  if (!el || el.disabled || !el.getClientRects().length) throw new Error('Guide action is unavailable');
  showTarget(el);
  await waitBeat(550);
  el.classList.remove('creator-guide-target');
  if (!el.isConnected) throw new Error('Guide action was replaced');
  el.click();
}

async function play() {
  await waitBeat(1750);
  if (!home.getClientRects().length) return;
  if (chat.classList.contains('hidden')) {
    const cat = document.querySelector('#nav-assistant');
    showTarget(cat);
    await waitBeat(550);
    cat.classList.remove('creator-guide-target');
    if (chat.classList.contains('hidden')) cat.click();
  }
  setChatExpanded(true);
  await tap(choice('Discover my interests'));
  await tap(choice('Answer a few questions'));
  await tap(quizTag('Streetwear'));
  await tap(quizTag('Vintage'), 500);
  await tap(find('#assistantQuizCard .assistant-primary'));
  await tap(quizTag('T-shirts'));
  await tap(quizTag('Bags'), 500);
  await tap(find('#assistantQuizCard .assistant-primary'));
  await tap(find('#demo01-card .assistant-primary'), 1700);
  await tap(choice('Recommend products'));
  for (let i = 0; i < 3; i++) {
    await tap(find('#recommendation-card [role="checkbox"][aria-checked="false"]'), i === 0 ? 1600 : 550);
  }
  await tap(find('#recommendation-card .assistant-primary'));
  await tap(choice('Create an image with these products'));
  await tap(find('#assistant-creation-card .assistant-select-grid button'));
  await tap(find('#assistant-creation-card .assistant-primary'));
  await tap(choice('Use a different photo'));
  await tap(choice('Use sample photo'));
  await tap(choice('Create avatar'));
  await tap(choice('Replace My Avatar'), 1600);
  await tap(choice('Generate image'));
  await tap(choice('Use in my shop'), 2200);
  await tap(choice('ALLOW USE OF SELECTED PHOTOS'), 1600);
  await tap(choice('Review shop'), 2100);
  await tap(choice('Confirm & publish'), 1800);
  const messages = document.querySelector('#chatMessages');
  for (let tries = 0; tries < 100; tries++) {
    if (messages.textContent.includes('Your demo shop is published.')) {
      await waitBeat(3500);
      // Restart only this phone. Its demo data is scoped to the current document.
      location.reload();
      return;
    }
    await waitBeat(100);
  }
  throw new Error('Shop confirmation did not appear');
}

const style = document.createElement('style');
style.textContent = '.creator-guide-target { outline: 2px solid #879da7 !important; outline-offset: -2px; }';
document.head.append(style);
play().catch(error => console.warn('Creator guide playback stopped:', error.message)).finally(() => observer.disconnect());
