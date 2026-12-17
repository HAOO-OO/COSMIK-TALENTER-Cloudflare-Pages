// Decode a chapter before replacing the current frame. The controls and the
// visibility observer belong to the frame, independent of the active clip.
class DeviceFilm extends HTMLElement {
  connectedCallback() {
    this.frame = this.querySelector(".sf-frame");
    this.video = this.frame.querySelector("video");
    this.keys = [...this.querySelectorAll("[data-index]")];
    this.toggle = this.querySelector(".sf-play");
    this.laptop = this.localName === "store-laptop";
    this.starts = this.laptop ? [0, 7.2] : [0, 2.5, 5, 13.8];
    this.holds = this.laptop ? [3.25, 10.75] : [1.1, 3.6, 6.1, 14.9];
    this.reduced = matchMedia("(prefers-reduced-motion: reduce)");
    this.paused = this.reduced.matches;
    this.visible = false;
    this.locked = null;
    this.video.muted = true;
    this.video.loop = true;
    const initial = this.source(null);
    if (this.video.src !== initial) this.video.src = initial;
    this.video.ontimeupdate = this.video.onseeked = () => this.sync();
    this.video.onloadedmetadata = () => {
      if (this.paused && !this.video.currentTime) this.video.currentTime = this.holds[0];
    };
    this.update = () => {
      if (!this.visible || document.hidden || this.pending || this.paused) {
        this.video.pause();
        if (this.visible && this.paused) this.video.preload = "auto";
      } else if (!this.video.ended || this.video.loop) {
        this.video.play().catch(() => {});
      }
    };
    this.onclick = event => {
      const button = event.target.closest("button");
      if (!button) return;
      const locked = this.pending ? this.pending.index : this.locked;
      if (button !== this.toggle) {
        const index = Number(button.dataset.index);
        if (index !== locked) this.show(index);
      } else if (locked !== null) {
        this.show(null, this.laptop ? 0 : this.holds[locked]);
      } else if (this.laptop || this.paused) {
        if (this.pending) this.pending.paused = !this.pending.paused;
        else this.paused = !this.paused;
        this.sync();
        this.update();
      } else {
        this.show(this.chapter());
      }
    };
    this.syncLanguage = () => {
      if (this.laptop) {
        const index = this.pending ? this.pending.index : this.locked;
        this.show(index, this.pending?.time ?? this.video.currentTime, this.pending?.paused ?? this.paused);
      }
      this.sync();
    };
    window.addEventListener("site:language-change", this.syncLanguage);
    if (this.laptop) {
      // Buffer the approach before the frame scrolls into view, without starting playback.
      this.preloadObserver = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        this.video.preload = "auto";
        this.preloadObserver.disconnect();
      }, { root: this.closest(".project-scroll-shell"), rootMargin: "360px 0px" });
      this.preloadObserver.observe(this.frame);
    }
    this.observer = new IntersectionObserver(([entry]) => {
      this.visible = entry.isIntersecting;
      this.update();
    });
    this.observer.observe(this.frame);
    document.addEventListener("visibilitychange", this.update);
    this.sync();
  }
  source(index) {
    const suffix = document.documentElement.lang === "zh" ? "-zh" : "";
    const name = this.laptop
      ? (index === null ? "laptop" : `laptop-note-${index}`) + suffix
      : index === null ? "phones" : `phone-loop-${index}`;
    return new URL(`${name}.mp4`, this.video.src).href;
  }
  chapter() {
    return this.starts.findLastIndex(start => this.video.currentTime >= start);
  }
  cancelPending() {
    if (!this.pending) return;
    const { video } = this.pending;
    this.pending = null;
    video.oncanplay = video.onerror = null;
    this.release(video);
  }
  release(video) {
    // Detaching alone can leave a paused movie downloading in the background.
    video.remove();
    video.removeAttribute("src");
    video.load();
  }
  show(index, time = 0, paused = false) {
    const src = this.source(index);
    this.cancelPending();
    const old = this.video;
    if (src === old.src && !old.error) {
      this.sync();
      this.update();
      return;
    }
    if (!this.visible && !old.readyState && old.preload === "none" && index === null) {
      old.src = src;
      return;
    }
    const video = document.createElement("video");
    video.className = "sf-device-film";
    video.setAttribute("aria-label", old.getAttribute("aria-label"));
    video.muted = video.playsInline = true;
    video.preload = "auto";
    video.loop = !this.laptop || index === null;
    this.pending = { video, index, time, paused };
    this.sync();
    this.update();
    video.onerror = () => {
      this.cancelPending();
      this.sync();
      this.update();
    };
    video.oncanplay = async () => {
      if (video.seeking || video.readyState < 2) return;
      video.oncanplay = null;
      // Coalesce rapid taps during a dissolve instead of stacking more layers.
      if (this.fade) await this.fade;
      if (video !== this.pending?.video) return;
      video.onerror = null;
      old.ontimeupdate = old.onseeked = old.onloadedmetadata = null;
      old.setAttribute("aria-hidden", "true");
      this.paused = this.pending.paused;
      this.pending = null;
      this.video = video;
      this.locked = index;
      video.ontimeupdate = video.onseeked = () => this.sync();
      this.sync();
      old.before(video);
      this.update();
      if (this.reduced.matches || !this.visible) this.release(old);
      else {
        const fade = old.animate({opacity: [1, 0]}, {duration: 200, easing: "ease-out", fill: "forwards"});
        this.fade = fade.finished.finally(() => {
          this.release(old);
          this.fade = null;
        });
      }
    };
    video.src = src;
    if (time) video.currentTime = time;
  }
  sync() {
    const locked = this.pending ? this.pending.index : this.locked;
    const current = locked ?? this.chapter();
    this.keys.forEach((button, i) => button.setAttribute("aria-pressed", String(current === i)));
    const zh = document.documentElement.lang === "zh";
    const labels = this.laptop
      ? [zh ? "暂停演示" : "Pause animation", zh ? "重新播放演示" : "Restart feature sequence"]
      : [zh ? "循环播放当前功能" : "Loop current feature", zh ? "继续播放演示" : "Resume feature sequence"];
    const paused = this.pending?.paused ?? this.paused;
    const symbol = paused || locked !== null ? "▶" : "Ⅱ";
    if (this.toggle.textContent !== symbol) this.toggle.textContent = symbol;
    this.toggle.setAttribute("aria-label", paused ? (zh ? "播放演示" : "Play animation") : labels[Number(locked !== null)]);
  }
  disconnectedCallback() {
    this.cancelPending();
    this.video.pause();
    this.video.ontimeupdate = this.video.onseeked = this.video.onloadedmetadata = null;
    this.observer.disconnect();
    this.preloadObserver?.disconnect();
    window.removeEventListener("site:language-change", this.syncLanguage);
    document.removeEventListener("visibilitychange", this.update);
  }
}
customElements.define("store-laptop", class extends DeviceFilm {});
customElements.define("store-phones", class extends DeviceFilm {});
