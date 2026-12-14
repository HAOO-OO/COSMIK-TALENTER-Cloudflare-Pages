// Load this script in the HOOOD storefront layout. The portfolio enables it
// only in its phone previews, including after a storefront navigation.
(() => {
  if (parent === window || window.hooodPhoneGesturesInstalled) return;
  window.hooodPhoneGesturesInstalled = true;
  const enable = 'hoood:enable-phone-gestures';
  const ready = 'hoood:phone-gestures-ready';
  let enabled = false;
  window.addEventListener('message', event => {
    if (event.source !== parent || event.data !== enable || enabled) return;
    enabled = true;
    installGestures();
  });
  parent.postMessage(ready, '*');

  function installGestures() {
    const style = document.createElement('style');
    style.textContent = 'html,body,*{scrollbar-width:none}::-webkit-scrollbar{display:none}';
    document.head.append(style);
    const editable = 'input,textarea,select,[contenteditable]:not([contenteditable="false"]),[role="slider"]';
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    let press, momentum, suppressClick = false;

    function scrollTargets(el, horizontal) {
      const targets = [];
      for (let node = el; node && node !== document.scrollingElement; node = node.parentElement) {
        const css = getComputedStyle(node);
        if (/^(auto|scroll|overlay)$/.test(horizontal ? css.overflowX : css.overflowY) &&
            (horizontal ? node.scrollWidth > node.clientWidth : node.scrollHeight > node.clientHeight)) targets.push(node);
      }
      if (document.scrollingElement) targets.push(document.scrollingElement);
      return targets;
    }

    function pan(targets, prop, delta) {
      for (const node of targets) {
        const before = node[prop];
        node.scrollBy({ [prop === 'scrollTop' ? 'top' : 'left']: delta, behavior: 'instant' });
        const moved = node[prop] - before;
        if (moved) return true;
      }
      return false;
    }

    document.addEventListener('pointerdown', e => {
      cancelAnimationFrame(momentum);
      suppressClick = false;
      if (e.pointerType !== 'mouse' || e.button !== 0 || !e.isPrimary || e.target.closest(editable)) return;
      press = { id: e.pointerId, el: e.target, x: e.clientX, y: e.clientY, last: performance.now(), speed: 0 };
    }, true);
    for (const type of ['selectstart', 'dragstart']) {
      document.addEventListener(type, e => { if (press) e.preventDefault(); }, true);
    }
    document.addEventListener('pointermove', e => {
      if (!press || e.pointerId !== press.id) return;
      const dx = press.x - e.clientX, dy = press.y - e.clientY;
      if (!press.targets) {
        if (Math.hypot(dx, dy) < 6) return;
        const horizontal = Math.abs(dx) > Math.abs(dy);
        press.targets = scrollTargets(press.el, horizontal);
        press.prop = horizontal ? 'scrollLeft' : 'scrollTop';
        press.el.setPointerCapture(e.pointerId);
        suppressClick = true;
      }
      e.preventDefault();
      const now = performance.now(), delta = press.prop === 'scrollTop' ? dy : dx;
      pan(press.targets, press.prop, delta);
      press.speed = Math.max(-3, Math.min(3, delta / Math.max(8, now - press.last)));
      Object.assign(press, { x: e.clientX, y: e.clientY, last: now });
    }, true);
    document.addEventListener('pointerup', e => {
      if (!press || e.pointerId !== press.id) return;
      const drag = press;
      press = null;
      if (!drag.targets || reduced.matches || performance.now() - drag.last > 90) return;
      let last = performance.now();
      function glide(now) {
        const dt = Math.min(32, now - last);
        last = now;
        drag.speed *= Math.exp(-dt / 145);
        if (Math.abs(drag.speed) > 0.045 && pan(drag.targets, drag.prop, drag.speed * dt)) momentum = requestAnimationFrame(glide);
      }
      momentum = requestAnimationFrame(glide);
    }, true);
    document.addEventListener('pointercancel', () => { press = null; }, true);
    window.addEventListener('blur', () => { press = null; cancelAnimationFrame(momentum); });
    document.addEventListener('click', e => {
      if (!suppressClick || !e.detail) return;
      suppressClick = false;
      e.preventDefault();
      e.stopImmediatePropagation();
    }, true);
  }
})();
