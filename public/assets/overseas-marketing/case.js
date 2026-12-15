class DollyCase extends HTMLElement {
  connectedCallback() {
    const panes = [...this.querySelectorAll('.case-pane')];
    const posts = [...this.querySelectorAll('.ig-post')];
    let post = 0;
    const loadVisible = () => {
      const pane = this.querySelector('[data-open="true"]');
      if (!pane) return;
      const current = pane.querySelector('.ig-post:not([hidden])') || pane;
      const frame = current.querySelector('iframe');
      if (frame && !frame.hasAttribute('src')) {
        const source = new URL(frame.dataset.src, document.baseURI);
        if (source.origin === location.origin && location.protocol === 'https:') {
          source.pathname = source.pathname.replace(/\.html$/, '');
        }
        frame.src = source.href;
      }
    };
    const desktopMotion = matchMedia('(min-width: 701px) and (prefers-reduced-motion: no-preference)');
    let resize;
    const select = selected => {
      const changingHeight = this.hasAttribute('data-collapsed') === Boolean(selected);
      const animate = changingHeight && desktopMotion.matches;
      const from = animate && this.getBoundingClientRect().height;
      if (changingHeight) resize?.cancel();
      panes.forEach(pane => {
        const open = pane === selected;
        pane.dataset.open = String(open);
        pane.querySelector('.case-select').setAttribute('aria-expanded', String(open));
        const clip = pane.querySelector('.case-clip');
        clip.inert = !open;
        clip.setAttribute('aria-hidden', String(!open));
        if (!open && pane.querySelector('iframe[src]')) {
          const unload = () => {
            if (clip.inert) pane.querySelectorAll('iframe[src]').forEach(frame => frame.removeAttribute('src'));
          };
          const fade = clip.getAnimations().find(animation => animation.transitionProperty === 'opacity');
          if (fade) fade.finished.then(unload, unload);
          else unload();
        }
      });
      this.toggleAttribute('data-collapsed', selected === null);
      if (animate) {
        const to = this.getBoundingClientRect().height;
        resize = this.animate([{ height: from + 'px' }, { height: to + 'px' }], {
          duration: 480, easing: 'cubic-bezier(.25,.65,.25,1)'
        });
      }
      if (selected) loadVisible();
    };
    this.events = new AbortController();
    document.addEventListener('click', event => {
      if (!this.contains(event.target) && this.querySelector('[data-open="true"]')) select(null);
    }, {capture:true, signal:this.events.signal});
    window.addEventListener('blur', () => {
      setTimeout(() => {
        const focused = document.activeElement;
        if (this.isConnected && focused?.tagName === 'IFRAME' && !this.contains(focused)) select(null);
      }, 0);
    }, {signal:this.events.signal});
    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) loadVisible();
    }, {rootMargin:'250px'});
    this.observer.observe(this);
    this.onclick = event => {
      const button = event.target.closest('button');
      if (!button) return;
      if (button.hasAttribute('data-step')) {
        post = (post + Number(button.dataset.step) + posts.length) % posts.length;
        posts.forEach((item, index) => { item.hidden = index !== post; if (item.hidden) item.querySelector('iframe').removeAttribute('src'); });
        this.querySelector('output').textContent = (post + 1) + ' / ' + posts.length;
        loadVisible();
        return;
      }
      if (!button.matches('.case-select')) return;
      select(button.getAttribute('aria-expanded') === 'true' ? null : button.closest('.case-pane'));
    };
  }
  disconnectedCallback() { this.observer?.disconnect(); this.events?.abort(); }
}
customElements.define('dolly-case', DollyCase);
