class SupplyDemo extends HTMLElement {
  connectedCallback() {
    const stage = this.querySelector('.ful-stage');
    const cards = [...stage.children];
    const buttons = [...this.querySelectorAll('nav button')];
    let position = 0, target = 0, drag = null, frame = 0, previousTime = 0;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const wrap = value => ((value % 3) + 3) % 3;
    const render = () => {
      const active = wrap(Math.round(position));
      const spacing = stage.clientWidth < 620 ? stage.clientWidth * .78 : Math.min(stage.clientWidth * .37, 490);
      cards.forEach((card, i) => {
        const offset = wrap(i - position + 1.5) - 1.5;
        const distance = Math.abs(offset);
        const scale = 1 - .18 * Math.min(distance, 1);
        card.style.transform = `translate(-50%, -50%) perspective(1000px) translateX(${offset * spacing}px) rotateY(${-offset * 18}deg) rotateZ(${offset * 2}deg) scale(${scale})`;
        card.style.opacity = String(Math.max(0, 1 - .48 * distance - 1.1 * Math.max(0,distance-1)));
        card.style.zIndex = String(Math.round(100 - distance * 50));
        card.toggleAttribute('inert', i !== active);
        buttons[i].setAttribute('aria-pressed', String(i === active));
      });
    };
    const animate = time => {
      const dt = Math.min(48, time - previousTime || 16);
      previousTime = time;
      position += (target - position) * (1 - Math.exp(-dt / 90));
      if (Math.abs(target-position) < .001 || reduced.matches) position = target;
      render();
      frame = position === target ? 0 : requestAnimationFrame(animate);
    };
    const go = to => {
      target = to;
      if (!frame) { previousTime = 0; frame = requestAnimationFrame(animate); }
    };
    buttons.forEach((button, i) => button.onclick = () => go(position + wrap(i-position+1.5)-1.5));
    stage.onkeydown = event => {
      if (!['ArrowLeft','ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      go(Math.round(target) + (event.key === 'ArrowRight' ? 1 : -1));
    };
    stage.onpointerdown = e => {
      if (!e.isPrimary || e.button !== 0) return;
      cancelAnimationFrame(frame); frame = 0;
      drag = {id:e.pointerId,x:e.clientX,start:position};
      stage.setPointerCapture(e.pointerId);
    };
    stage.onpointermove = e => {
      if (drag?.id !== e.pointerId) return;
      position = drag.start + (drag.x - e.clientX) / (stage.clientWidth * .55);
      render();
    };
    const release = e => {
      if (drag?.id !== e.pointerId) return;
      const delta = position - drag.start;
      let next = Math.round(position);
      if (e.type !== 'pointercancel' && Math.abs(delta) > .12 && next === Math.round(drag.start))
        next += Math.sign(delta);
      if (e.type !== 'pointercancel' && Math.abs(e.clientX-drag.x)<5) {
        const bounds = cards[wrap(Math.round(position))].getBoundingClientRect();
        next += e.clientX < bounds.left ? -1 : e.clientX > bounds.right ? 1 : 0;
      }
      drag = null; go(next);
    };
    stage.onpointerup = stage.onpointercancel = release;
    const resize = new ResizeObserver(render); resize.observe(stage);
    // A centered multi-line label spans the width of its longest line.
    const measureLabels = () => {
      const range = document.createRange();
      const widths = buttons.map(button => {
        range.selectNodeContents(button);
        return range.getBoundingClientRect().width;
      });
      buttons.forEach((button, i) => button.style.setProperty('--label-width', `${widths[i]}px`));
    };
    const labels = new ResizeObserver(measureLabels);
    buttons.forEach(button => labels.observe(button));
    window.addEventListener('site:language-change', measureLabels);
    document.fonts.addEventListener('loadingdone', measureLabels);
    this.cleanup = () => {
      resize.disconnect();
      labels.disconnect();
      window.removeEventListener('site:language-change', measureLabels);
      document.fonts.removeEventListener('loadingdone', measureLabels);
      cancelAnimationFrame(frame);
    };
    render();
  }
  disconnectedCallback() { this.cleanup?.(); }
}
customElements.define('supply-demo', SupplyDemo);
