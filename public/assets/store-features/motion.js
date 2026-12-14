// Native video decoding keeps the 60 fps projection, grain and depth of field
// off the main thread. Controls only change playback and the current chapter.
class DeviceFilm extends HTMLElement {
  connectedCallback() {
    this.video = this.querySelector("video");
    this.keys = [...this.querySelectorAll("[data-index]")];
    const laptop = this.localName === "store-laptop";
    this.starts = laptop ? [0, 7.2] : [0, 2.5, 5, 13.8];
    this.holds = laptop ? [3.25, 10.75] : [1.1, 3.6, 6.1, 14.9];
    this.paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.toggle = this.querySelector(".sf-play");
    this.video.muted = true;
    const fullSource = this.video.getAttribute("src");
    this.locked = null;
    const show = (index, resume = false) => {
      this.locked = resume ? null : index;
      const source = resume ? fullSource : new URL("phone-loop-" + index + ".mp4", this.video.currentSrc || new URL(fullSource, document.baseURI)).href;
      this.video.src = source;
      this.video.currentTime = resume ? this.holds[index] : 0;
      this.paused = false;
    };
    const label = () => {
      this.toggle.textContent = this.paused || this.locked !== null ? "▶" : "Ⅱ";
      this.toggle.setAttribute("aria-label", this.paused ? "Play animation" : laptop ? (this.locked === null ? "Pause animation" : "Restart feature sequence") : this.locked === null ? "Loop current feature" : "Resume feature sequence");
    };
    this.update = () => {
      if (this.paused || !this.visible || document.hidden) this.video.pause();
      else if (!(laptop && this.locked !== null && this.video.ended)) this.video.play().catch(() => {});
    };
    this.onclick = event => {
      const button = event.target.closest("button");
      if (!button) return;
      if (laptop && (button !== this.toggle || this.locked !== null)) {
        const restart = button === this.toggle;
        this.locked = restart ? null : Number(button.dataset.index);
        this.video.loop = restart;
        this.video.src = restart ? fullSource : new URL(
          "laptop-note-" + this.locked + ".mp4", new URL(fullSource, document.baseURI)
        ).href;
        this.video.currentTime = 0;
        this.paused = false;
      } else if (!laptop && button === this.toggle && !this.paused) {
        const index = this.locked ?? this.starts.findLastIndex(time => this.video.currentTime >= time);
        show(index, this.locked !== null);
      } else if (!laptop && button !== this.toggle) { 
        const index = Number(button.dataset.index);
        if (index !== this.locked) show(index);
      }
      else if (button === this.toggle) this.paused = !this.paused;
      else this.video.currentTime = this.holds[Number(button.dataset.index)];
      this.sync(); label(); this.update();
    };
    this.video.ontimeupdate = () => this.sync();
    this.video.onseeked = () => this.sync();
    this.video.onloadedmetadata = () => {
      if (this.paused && this.video.currentTime === 0) this.video.currentTime = this.holds[0];
    };
    if (this.video.readyState >= 1) this.video.onloadedmetadata();
    this.observer = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting; this.update();
    });
    this.observer.observe(this.video);
    document.addEventListener("visibilitychange", this.update);
    this.sync(); label();
  }
  sync() {
    const time = this.video.currentTime;
    const current = this.locked ?? this.starts.findLastIndex(start => time >= start);
    if (this.localName === "store-laptop") {
      // The poster, feature clips and two wide shots have extra backdrop above the laptop.
      const wide = (this.paused && !this.video.readyState) || this.locked !== null ||
        (time >= 1.6 && time < 5.4) || (time >= 8.8 && time < 15.3);
      this.video.classList.toggle("is-wide-shot", wide);
    }
    this.keys.forEach((button, i) => button.setAttribute("aria-pressed", String(current === i)));
  }
  disconnectedCallback() {
    this.video.pause(); this.observer.disconnect();
    document.removeEventListener("visibilitychange", this.update);
  }
}
customElements.define("store-laptop", class extends DeviceFilm {});
customElements.define("store-phones", class extends DeviceFilm {});
