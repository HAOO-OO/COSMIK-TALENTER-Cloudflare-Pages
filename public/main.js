// Cut the directory out of the fixed page grid without hiding lines elsewhere.
customElements.define("creator-directory", class extends HTMLElement {
  connectedCallback() {
    const grid = document.querySelector(".grid-lines");
    const frame = this.querySelector("iframe");
    if (!grid || !frame) return;
    const controller = new AbortController();
    const { signal } = controller;
    const update = () => {
      const table = frame.contentDocument?.querySelector(".table-frame");
      if (!table) return;
      const box = table.getBoundingClientRect();
      const host = frame.getBoundingClientRect();
      const lines = grid.getBoundingClientRect();
      for (const edge of ["top", "bottom", "left", "right"]) {
        const axis = edge === "top" || edge === "bottom" ? "y" : "x";
        grid.style.setProperty(`--table-${edge}`, `${host[axis] + box[edge] - lines[axis]}px`);
      }
    };
    const size = new ResizeObserver(update);
    const visible = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        update();
        window.addEventListener("scroll", update, { capture: true, passive: true, signal });
      } else {
        window.removeEventListener("scroll", update, true);
        clearMask();
      }
    });
    function clearMask() {
      for (const edge of ["top", "bottom", "left", "right"]) grid.style.removeProperty(`--table-${edge}`);
    }
    frame.addEventListener("load", update, { signal });
    size.observe(frame);
    visible.observe(frame);
    this.cleanup = () => { controller.abort(); visible.disconnect(); size.disconnect(); clearMask(); };
  }
  disconnectedCallback() { this.cleanup?.(); }
});

customElements.define("creator-store-viewport", class extends HTMLElement {
  connectedCallback() {
    this.onStoreReady = event => {
      const frame = this.querySelector('iframe');
      if (event.data !== 'hoood:phone-gestures-ready' || !frame?.src || event.source !== frame.contentWindow || event.origin !== new URL(frame.src).origin) return;
      event.source.postMessage('hoood:enable-phone-gestures', event.origin);
    };
    window.addEventListener('message', this.onStoreReady);
    const loadedFrame = this.querySelector('iframe');
    if (loadedFrame?.src) loadedFrame.contentWindow?.postMessage('hoood:enable-phone-gestures', new URL(loadedFrame.src).origin);
    this.observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (!width || !height) return;
      const phoneWidth = 390;
      const scale = width / phoneWidth;
      this.style.setProperty("--store-width", `${phoneWidth}px`);
      this.style.setProperty("--store-height", `${height / scale}px`);
      this.style.setProperty("--store-scale", scale);
    });
    this.observer.observe(this);
  }

  disconnectedCallback() {
    window.removeEventListener('message', this.onStoreReady);
    this.observer.disconnect();
  }
});

// Mount interactive galleries once, just before they scroll into view.
const galleryMounts = new IntersectionObserver(entries => {
  for (const { target, isIntersecting } of entries) {
    if (!isIntersecting || !target.isConnected) continue;
    galleryMounts.unobserve(target);
    target.mount();
  }
}, { rootMargin: "480px 0px" });

function defineGallery(name, load) {
  customElements.define(name, class extends HTMLElement {
    connectedCallback() { galleryMounts.observe(this); }
    async mount() {
      const render = await load();
      if (this.isConnected && !this.root) this.root = render(this);
    }
    disconnectedCallback() {
      galleryMounts.unobserve(this);
      this.root?.unmount();
      this.root = null;
    }
  });
}

defineGallery("creator-photo-gallery", async () => (await import("./assets/accordion-gallery/gallery.js")).mountCreatorGallery);
defineGallery("ai-card-stack", async () => (await import("./assets/card-swap/stack.js")).mountCardStack);

const routeShell = document.getElementById("route-shell");
const pageRoot = document.getElementById("page-root");
const pageStyleLink = document.getElementById("page-style");
const metaDescriptionTag = document.getElementById("meta-description");
const metaThemeColorTag = document.getElementById("meta-theme-color");
const menuTrigger = document.querySelector(".menu-trigger");
const menuPanel = document.querySelector(".menu-panel");
const menuRouteIds = Array.from(document.querySelectorAll(".menu-nav [data-route-link]"), link => link.dataset.routeLink);
const uiInner = document.querySelector(".ui-inner");
const languageOptions = Array.from(document.querySelectorAll(".language-option"));
const starsCanvas = document.getElementById("stars");
const starsContext = starsCanvas ? starsCanvas.getContext("2d") : null;
const globeRoot = document.getElementById("globe-root");
const reducedMotionQuery = typeof window.matchMedia === "function"
  ? window.matchMedia("(prefers-reduced-motion: reduce)")
  : null;
const MENU_CLOSE_DURATION = 520;
const MENU_HOME_REVEAL_DELAY = 180;
const HOME_PIXEL_RATIO_LIMIT = 1.5;
const RUNTIME_SCRIPT_VERSION = "20261214-b1";
const CONTACT_EMAIL = "claudiuangheloni@gmail.com";
const PLACEHOLDER_LINKS = new Set([
  "https://facebook.com/",
  "https://www.facebook.com/",
  "https://upwork.com/",
  "https://www.upwork.com/",
  "https://linkedin.com/",
  "https://www.linkedin.com/",
  "https://behance.net/",
  "https://www.behance.net/"
]);

// Disable browser scroll restoration on all viewports. This is a SPA —
// the router explicitly resets scroll on every route render. With "auto",
// Chrome saves and restores per-element scrollTop (e.g. about-scroll-shell)
// through session history, which overrides our scroll resets and causes the
// About page to appear mid-scrolled after SPA navigation.
if ("scrollRestoration" in window.history) {
  window.history.scrollRestoration = "manual";
}
const MENU_FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])"
].join(", ");
const PROTECTED_MEDIA_SELECTOR = [
  "img",
  "video",
  "canvas",
  "svg",
  ".project-glitch-media",
  ".project-panel-media-layer",
  ".project-panel-media-screen",
  ".project-panel-media-glitch",
  ".project-panel-media-fracture"
].join(", ");

const uiState = {
  lang: window.SiteLocales.initialLanguage(),
  route: null,
  initialRoute: null
};
window.SiteLocales.syncLoaderLabel(uiState.lang);
const siteContent = window.SiteContent || {};
const translations = siteContent.translations || {};
const portfolioPins = Array.isArray(siteContent.portfolioPins) ? siteContent.portfolioPins : [];
const portfolioProjectDetails = siteContent.portfolioProjectDetails || {};

function getProtectedMediaTarget(target) {
  if (!target || !(target instanceof Element)) {
    return null;
  }

  return target.closest(PROTECTED_MEDIA_SELECTOR);
}

function bindMediaProtection() {
  document.addEventListener("contextmenu", (event) => {
    if (getProtectedMediaTarget(event.target)) {
      event.preventDefault();
    }
  }, { capture: true });

  document.addEventListener("dragstart", (event) => {
    if (getProtectedMediaTarget(event.target)) {
      event.preventDefault();
    }
  }, { capture: true });
}

function isPortfolioActive() {
  return Boolean(
    uiState.route
    && (
      uiState.route.id === "portfolio"
      || (uiState.route.id === "home" && document.body.classList.contains("home-projects-focus"))
    )
  );
}

function getProjectPageShell() {
  return document.querySelector(".project-page .project-scroll-shell")
    || document.querySelector(".project-page .page-shell")
    || document.querySelector(".page-shell");
}

function getAboutPageShell() {
  if (window.matchMedia && window.matchMedia("(max-width: 700px)").matches) {
    return document.scrollingElement || document.documentElement;
  }

  return document.querySelector(".about-page .about-scroll-shell")
    || document.querySelector(".about-page .page-shell")
    || document.querySelector(".page-shell");
}

function getContactPageShell() {
  // Contact keeps native DOCUMENT scroll (the native bar is hidden visually via
  // scrollbar-color in contact.css, but keeps its width so the grid stays put).
  // The custom scroll indicator reads/drives the document scroll position.
  return document.scrollingElement || document.documentElement;
}

const siteUtils = window.SiteUtils.create({
  uiInner,
  pageRoot,
  starsCanvas,
  starsContext,
  globeRoot,
  reducedMotionQuery,
  contactEmail: CONTACT_EMAIL,
  placeholderLinks: PLACEHOLDER_LINKS,
  menuFocusableSelector: MENU_FOCUSABLE_SELECTOR
});

const {
  captureProjectPanelFocus,
  configureExternalLinks,
  createHomeVisualFallback,
  finalizeSiteLoader,
  focusFirstProjectPanelElement,
  getActiveProjectPanel,
  getProjectPanelFocusableElements,
  isInternalUrl,
  isPlaceholderLink,
  loadScriptOnce,
  prefersReducedMotion,
  restoreProjectPanelFocus,
  setPlaceholderLinkState,
  setProjectPanelBackgroundInert,
  waitForWindowLoad,
  withTimeout
} = siteUtils;

const siteShell = window.SiteShell.create({
  routeShell,
  pageRoot,
  menuTrigger,
  menuPanel,
  languageOptions,
  uiState,
  translations,
  menuFocusableSelector: MENU_FOCUSABLE_SELECTOR,
  menuCloseDuration: MENU_CLOSE_DURATION,
  menuHomeRevealDelay: MENU_HOME_REVEAL_DELAY,
  isPortfolioActive
});

const {
  bindLanguageOptions,
  bindMenuInteractions,
  getMenuFocusableElements,
  setLanguage,
  setMenuState,
  setProjectPanelCloseHandler,
  updateActiveMenu
} = siteShell;

const sitePageBehaviors = window.SitePageBehaviors.create({
  getProjectPageShell,
  getAboutPageShell,
  getContactPageShell,
  waitForWindowLoad
});

const {
  bindContactForm,
  bindKeyboardScroll,
  bindTitleGlitch,
  getProjectScrollRoot,
  prepareExploreActionIntro,
  prepareHomeTitleIntro,
  preparePageShellIntro,
  resetRouteBehaviors,
  revealExploreActionIntro,
  revealHomeTitleIntro,
  scheduleProjectScrollIndicatorSetup,
  setupAboutFooterReveal,
  setupContactFooterReveal,
  setupHomeMobileScrollState,
  setupMobilePlanetHeroScroll,
  setupProjectFooterReveal,
  setupRevealBlocks,
  suppressGridLinesFlashOnce
} = sitePageBehaviors;

let homeVisuals = createHomeVisualFallback();
let homeVisualsHydrated = false;
let homeVisualsReadyPromise = null;

const siteRouter = window.SiteRouter.create({
  menuRouteIds,
  routeShell,
  pageRoot,
  pageStyleLink,
  metaDescriptionTag,
  metaThemeColorTag,
  globeRoot,
  starsCanvas,
  uiState,
  routeTemplates: siteContent.routeTemplates || {},
  routeClassNames: ["home-page", "portfolio-page", "about-page", "about-theme-light", "progress-and-cases-page", "contact-page", "project-page", "project-page-dark", "project-page-swag", "project-page-mmhc", "psy-project", "privacy-page", "legal-page"],
  waitForWindowLoad,
  withTimeout,
  configureExternalLinks,
  getProjectScrollRoot,
  bindContactForm,
  bindTitleGlitch,
  prepareHomeTitleIntro,
  preparePageShellIntro,
  resetRouteBehaviors,
  scheduleProjectScrollIndicatorSetup,
  setupAboutFooterReveal,
  setupContactFooterReveal,
  setupHomeMobileScrollState,
  setupMobilePlanetHeroScroll,
  setupProjectFooterReveal,
  setupRevealBlocks,
  suppressGridLinesFlashOnce,
  setLanguage,
  setMenuState,
  updateActiveMenu,
  ensureHomeVisuals: options => ensureHomeVisualsReady(options),
  getHomeVisuals: () => homeVisuals,
  finalizeSiteLoader
});

const {
  bindDocumentNavigation,
  bindHistoryNavigation,
  initialize,
  navigateToRoute,
  normalizePath,
  syncHomePortfolioUrl
} = siteRouter;

function createHomeVisualsInstance() {
  if (!window.SiteHomeVisuals || typeof window.SiteHomeVisuals.create !== "function") {
    return createHomeVisualFallback();
  }

  return window.SiteHomeVisuals.create({
    menuRouteIds,
    createHomeVisualFallback,
    focusFirstProjectPanelElement,
    captureProjectPanelFocus,
    restoreProjectPanelFocus,
    isInternalUrl,
    isPlaceholderLink,
    setPlaceholderLinkState,
    setProjectPanelBackgroundInert,
    prefersReducedMotion,
    prepareExploreActionIntro,
    prepareHomeTitleIntro,
    revealExploreActionIntro,
    revealHomeTitleIntro,
    navigateToRoute,
    normalizePath,
    syncHomePortfolioUrl,
    updateActiveMenu,
    uiState,
    portfolioPins,
    portfolioProjectDetails,
    starsCanvas,
    starsContext,
    globeRoot,
    homePixelRatioLimit: HOME_PIXEL_RATIO_LIMIT,
    isPortfolioActive
  });
}

function wireProjectPanelCloseHandler() {
  setProjectPanelCloseHandler(() => {
    homeVisuals.closeProjectPanel();
  });
}

function getRuntimeScriptPath(src) {
  if (window.location.protocol === "file:") {
    return src;
  }

  const separator = src.includes("?") ? "&" : "?";
  return `/${src.replace(/^\/+/, "")}${separator}v=${RUNTIME_SCRIPT_VERSION}`;
}

function ensureHomeVisualsReady({ globe = true } = {}) {
  if (!globe) return Promise.resolve(homeVisuals);
  if (homeVisualsHydrated) {
    return globe && homeVisuals.ensureGlobeReady
      ? homeVisuals.ensureGlobeReady().then(() => homeVisuals)
      : Promise.resolve(homeVisuals);
  }

  if (homeVisualsReadyPromise) {
    return homeVisualsReadyPromise.then(controller => globe && controller.ensureGlobeReady
      ? controller.ensureGlobeReady().then(() => controller) : controller);
  }

  homeVisualsReadyPromise = Promise.all([
    loadScriptOnce(getRuntimeScriptPath("js/site-home-visuals.js")),
    loadScriptOnce(getRuntimeScriptPath("assets/cache-v1/6b1ab6a622c2884fd7e4/js/three.min.js"))
  ])
    .then(() => {
      homeVisuals.show(false);
      homeVisuals = createHomeVisualsInstance();
      homeVisualsHydrated = true;
      wireProjectPanelCloseHandler();
      return globe && homeVisuals.ensureGlobeReady ? homeVisuals.ensureGlobeReady() : Promise.resolve();
    })
    .then(() => homeVisuals)
    .catch((error) => {
      console.warn("Home visual runtime failed to load lazily.", error);
      homeVisuals = createHomeVisualFallback();
      homeVisualsHydrated = false;
      wireProjectPanelCloseHandler();
      return homeVisuals;
    })
    .finally(() => {
      homeVisualsReadyPromise = null;
    });

  return homeVisualsReadyPromise;
}

wireProjectPanelCloseHandler();

bindLanguageOptions();
bindMenuInteractions();
bindDocumentNavigation();
bindHistoryNavigation();
bindKeyboardScroll();
bindMediaProtection();

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    const projectPanelCloseButton = document.querySelector(".project-panel.is-open .project-panel-close");
    if (projectPanelCloseButton) {
      projectPanelCloseButton.click();
      return;
    }

    if (
      uiState.route
      && uiState.route.id === "home"
      && document.body.classList.contains("home-projects-focus")
      && !document.body.classList.contains("menu-open")
    ) {
      if (homeVisuals.returnToHome()) {
        event.preventDefault();
        return;
      }
    }
  }

  if (event.key === "Tab") {
    const projectPanelFocusableElements = getProjectPanelFocusableElements();
    if (projectPanelFocusableElements.length) {
      const activeProjectPanel = getActiveProjectPanel();
      const firstFocusable = projectPanelFocusableElements[0];
      const lastFocusable = projectPanelFocusableElements[projectPanelFocusableElements.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey && (activeElement === firstFocusable || !activeProjectPanel?.contains(activeElement))) {
        event.preventDefault();
        lastFocusable.focus();
        return;
      }

      if (!event.shiftKey && (activeElement === lastFocusable || !activeProjectPanel?.contains(activeElement))) {
        event.preventDefault();
        firstFocusable.focus();
        return;
      }
    }
  }

  if (event.key === "Tab" && document.body.classList.contains("menu-open") && !document.body.classList.contains("menu-closing")) {
    const focusableElements = [menuTrigger, ...getMenuFocusableElements()];
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    if (focusableElements.length && firstFocusable && lastFocusable) {
      const activeElement = document.activeElement;

      if (event.shiftKey && (activeElement === firstFocusable || activeElement === menuPanel)) {
        event.preventDefault();
        lastFocusable.focus();
        return;
      }

      if (!event.shiftKey && (activeElement === lastFocusable || !menuPanel.contains(activeElement))) {
        event.preventDefault();
        firstFocusable.focus();
        return;
      }
    }
  }

  if (event.key === "Escape" && document.body.classList.contains("menu-open")) {
    setMenuState(false);
  }
});

document.addEventListener("click", (event) => {
  const placeholderLink = event.target.closest("[data-placeholder-link='true']");
  if (!placeholderLink) return;
  event.preventDefault();
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Tab") {
    document.body.classList.add("using-keyboard");
  }
}, { passive: true });

window.addEventListener("pointerdown", () => {
  document.body.classList.remove("using-keyboard");
}, { passive: true });

window.addEventListener("pointermove", () => {
  document.body.classList.remove("pointer-idle");
  document.body.classList.add("menu-hover-enabled");
}, { once: true, passive: true });

// iOS bfcache restore — when user swipes back, the page is thawed from cache.
// JS state is frozen so Three.js canvas + grid lines are in a stale state.
// We trigger a resize/redraw and suppress the grid-lines flash.
window.addEventListener("pageshow", (event) => {
  if (!event.persisted) return; // normal load, not bfcache

  // Suppress grid line flash (same as during SPA navigation)
  suppressGridLinesFlashOnce();

  // Force Three.js to redraw at correct size after bfcache thaw.
  // resizeHome() inside site-home-visuals.js listens to window resize event.
  window.dispatchEvent(new Event("resize"));

  // Mobile About/Contact no longer use the planet hero — nothing to restore here.
});

const initialRoute = normalizePath(window.location.pathname);
const initializeSite = initialRoute.id === "home"
  ? ensureHomeVisualsReady().then(() => initialize())
  : initialize();
const initialLoaderFailsafeDelay = initialRoute.id === "home" ? 5200 : 2600;
const initialLoaderFailsafeId = window.setTimeout(() => {
  finalizeSiteLoader({ hideImmediately: true });
}, initialLoaderFailsafeDelay);

initializeSite
  .then(() => {
    window.clearTimeout(initialLoaderFailsafeId);
  })
  .catch(() => {
    window.clearTimeout(initialLoaderFailsafeId);
    finalizeSiteLoader({ hideImmediately: true });
  });

// Re-select the matching video source when crossing the mobile breakpoint.
window.matchMedia("(max-width: 991px)").addEventListener("change", () => {
  document.querySelector(".project-hero-responsive-video video")?.load();
});
