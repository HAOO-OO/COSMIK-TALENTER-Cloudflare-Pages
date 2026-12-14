class OutlookPhone extends HTMLElement {
  connectedCallback() {
    const mark = this.closest('section').querySelector('.outlook-mark');
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const trace = () => {
      mark.classList.remove('tracing');
      void mark.offsetWidth;
      mark.classList.add('tracing');
    };
    const reset = () => {
      mark.style.removeProperty('--mx');
      mark.style.removeProperty('--my');
    };
    mark.onpointerenter = mark.onfocus = mark.onclick = trace;
    mark.onpointermove = event => {
      if (reduce.matches) return;
      const r = mark.getBoundingClientRect();
      const gain = event.buttons ? 16 : 5;
      mark.style.setProperty('--mx', ((event.clientX-r.left)/r.width-.5)*gain+'px');
      mark.style.setProperty('--my', ((event.clientY-r.top)/r.height-.5)*gain+'px');
    };
    mark.onpointerleave = mark.onpointerup = reset;
    this.events = new AbortController();
    const options = {signal:this.events.signal};
    const play = () => {
      if (this.classList.contains('running')) return;
      this.classList.add('running');
      this.timer = setTimeout(() => this.classList.remove('running'), 5000);
    };
    this.addEventListener('pointerenter', event => { if (event.pointerType === 'mouse') play(); }, options);
    this.addEventListener('click', play, options);
    this.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); play(); }
    }, options);
    this.observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < .4) return;
      this.observer.disconnect();
      if (!reduce.matches) { trace(); play(); }
    }, {threshold:.4});
    this.observer.observe(this);
  }
  disconnectedCallback() {
    this.observer?.disconnect(); this.events?.abort();
    clearTimeout(this.timer); this.classList.remove('running');
  }
}
customElements.define('outlook-phone', OutlookPhone);
