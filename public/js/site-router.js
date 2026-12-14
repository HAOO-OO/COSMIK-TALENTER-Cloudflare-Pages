(function () {
  function createSupportedRoutes(routeTemplates) {
    return Object.fromEntries(
      Object.entries(routeTemplates).map(([routeId, template]) => ([
        routeId,
        {
          id: routeId,
          path: template.path || `/${routeId}.html`,
          aliases: Array.isArray(template.aliases) && template.aliases.length
            ? template.aliases
            : [`/${routeId}.html`]
        }
      ]))
    );
  }

  // Image src remains crawlable, with native lazy loading. Defer decorative
  // glitch backgrounds and video playback using the actual scroll container.
  let lazyGalleryObserver = null;

  function lazifyGalleryImages(html) {
    if (typeof html !== "string") {
      return html;
    }
    // Keep real image src attributes for indexing; native loading="lazy" defers downloads.
    // (b) inline --project-glitch-image: url(...): the gallery glitch layers paint the
    // heavy image as a CSS background. createImageStyle() runs the whole style through
    // escapeHtml, so in the raw markup the url reads url(&#39;path&#39;). Strip the
    // (literal or HTML-encoded) quotes to recover a clean path, stash it, and neutralise.
    if (html.indexOf("--project-glitch-image") !== -1) {
      html = html.replace(/style="([^"]*)"/gi, (match, style) => {
        const found = style.match(/--project-glitch-image:\s*url\(([^)]*)\)/i);
        if (!found) return match;
        let path = found[1].trim();
        path = path.replace(/^(?:&#0*39;|&#x0*27;|&apos;|&quot;|['"])/i, "");
        path = path.replace(/(?:&#0*39;|&#x0*27;|&apos;|&quot;|['"])$/i, "");
        path = path.trim();
        if (!path) return match;
        const nextStyle = style.replace(/--project-glitch-image:\s*url\([^)]*\)/i, "--project-glitch-image: none");
        return 'data-lazy-glitch="' + path.replace(/"/g, "&quot;") + '" style="' + nextStyle + '"';
      });
    }
    return html;
  }

  function activateLazyGallery(pageRoot) {
    if (lazyGalleryObserver) {
      lazyGalleryObserver.disconnect();
      lazyGalleryObserver = null;
    }
    if (!pageRoot) return;
    const lazyEls = pageRoot.querySelectorAll("img[data-lazy-src], [data-lazy-glitch], video[data-lazy-play]");
    if (!lazyEls.length) return;

    const loadEl = (el) => {
      const src = el.getAttribute("data-lazy-src");
      if (src) {
        el.setAttribute("src", src);
        el.removeAttribute("data-lazy-src");
      }
      const glitch = el.getAttribute("data-lazy-glitch");
      if (glitch) {
        el.style.setProperty("--project-glitch-image", "url('" + glitch + "')");
        el.removeAttribute("data-lazy-glitch");
        const innerImg = el.querySelector("img[data-lazy-src]");
        if (innerImg) {
          innerImg.setAttribute("src", innerImg.getAttribute("data-lazy-src"));
          innerImg.removeAttribute("data-lazy-src");
          if (lazyGalleryObserver) lazyGalleryObserver.unobserve(innerImg);
        }
      }
      // Preview videos: load + play just-in-time (autoplay was removed so they do not
      // fetch up front; on desktop their cards are display:none so this never fires).
      if (el.hasAttribute && el.hasAttribute("data-lazy-play")) {
        el.removeAttribute("data-lazy-play");
        const playPromise = el.play();
        if (playPromise && typeof playPromise.catch === "function") playPromise.catch(() => {});
      }
    };

    if (typeof IntersectionObserver !== "function") {
      lazyEls.forEach(loadEl);
      return;
    }

    const scrollRoot = pageRoot.querySelector(".project-scroll-shell")
      || pageRoot.querySelector(".about-scroll-shell")
      || null;

    lazyGalleryObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        loadEl(entry.target);
        observer.unobserve(entry.target);
      });
    }, { root: scrollRoot, rootMargin: "1500px 0px", threshold: 0 });

    lazyEls.forEach((el) => lazyGalleryObserver.observe(el));
  }

  function createSiteRouter({
    routeShell,
    pageRoot,
    pageStyleLink,
    metaDescriptionTag,
    metaThemeColorTag,
    globeRoot,
    starsCanvas,
    uiState,
    routeTemplates,
    routeClassNames,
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
    setupProjectPullRefreshFallback,
    setupProjectFooterReveal,
    setupRevealBlocks,
    suppressGridLinesFlashOnce,
    setupMobilePlanetHeroScroll,
    setLanguage,
    setMenuState,
    updateActiveMenu,
    ensureHomeVisuals,
    getHomeVisuals,
    finalizeSiteLoader
  }) {
    const supportedRoutes = createSupportedRoutes(routeTemplates);
    const templateCache = new Map();
    const ROUTE_OUTRO_MS = 560;
    // Spatial layout for camera-pan A→B transitions (desktop only).
    // Negative = left, positive = right. Absent = depth route (no pan).
    // Projects sit on the SAME lateral axis, to the right of Home, in flow order —
    // so "See the full project" pans right (planet slides left), next/previous
    // project pan right/left, and returning to Portfolio pans left. Exactly the
    // same camera-pan as About ↔ Home ↔ Contact.
    const ROUTE_SPATIAL_POSITIONS = {
      privacy: -2,
      about: -1,
      aiSystem: -1,
      globalExpansion: -1,
      hoood: -1,
      home: 0,
      contact: 1,
      projectShgCalgary: 2,
      progressAndCases: document.documentElement.lang === "en" ? -1 : 2,
      projectMmhc: 3,
      projectSwag: 4,
      projectTheNaturalNipple: 5,
      projectPortfolioSystem: 6,
      personalSkullDrawing: 7
    };
    // Exit: 1 s ease-in (builds momentum, departs cleanly).
    // Enter: 1.6 s strong ease-out-expo — translate settles while fade
    // completes in the first 500 ms of the enter phase.
    const PAN_EXIT_MS = 1000;
    const PAN_ENTER_MS = 1600;
    // Time for the open project panel to retract before the Portfolio→project pan.
    const PROJECT_PANEL_RETRACT_MS = 360;
    let renderRequestId = 0;
    let homePortfolioHashBootstrapPending = false;

    function getHomeVisualController() {
      return typeof getHomeVisuals === "function" ? getHomeVisuals() : null;
    }

    // Returns "right" (camera moves right → from exits left, to enters from right),
    // "left" (camera moves left), or null (depth/no-pan route pair).
    function getPanDirection(fromId, toId) {
      const from = ROUTE_SPATIAL_POSITIONS[fromId];
      const to = ROUTE_SPATIAL_POSITIONS[toId];
      if (from == null || to == null) return null;
      if (to > from) return "right";
      if (to < from) return "left";
      return null;
    }

    // Project navigation is an entry-relative JOURNEY, not a fixed chain.
    // PROJECT_JOURNEY_ORDER is the canonical project order; getProjectJourney
    // moves whichever project you entered to the front and lists the rest in
    // this order, so "next" walks through every other project before the end.
    const PROJECT_JOURNEY_ORDER = [
      { id: "projectShgCalgary", href: "project-shg-calgary.html", label: "Syndicate Hospitality Group" },
      { id: "projectMmhc", href: "project-mmhc.html", label: "Manhattan Mental Health Counseling" },
      { id: "projectSwag", href: "project-swag.html", label: "S.W.A.G." },
      { id: "projectTheNaturalNipple", href: "project-the-natural-nipple.html", label: "The Natural Nipple" }
    ];
    // The Skull Drawing is a card in the MOBILE project list, so on mobile it
    // joins the bottom-of-project journey like any other project. On desktop it
    // stays a "Personal orbit" constellation piece with its own archive links
    // (Back to orbit / Start a conversation), so it is NOT in the desktop journey.
    const MOBILE_JOURNEY_EXTRA = { id: "personalSkullDrawing", href: "personal-skull-drawing.html", label: "Skull Drawing" };
    // The shared sky travels a steady step per project advance (continuous feel).
    const PROJECT_ANCHOR_BASE = { x: -0.075, y: 0.01 };
    const PROJECT_ANCHOR_STEP = { x: -0.035, y: -0.006 };
    let journeyEntryRouteId = null;

    function getJourneyOrder() {
      return isMobileViewport()
        ? [...PROJECT_JOURNEY_ORDER, MOBILE_JOURNEY_EXTRA]
        : PROJECT_JOURNEY_ORDER;
    }

    function getProjectJourney(entryId) {
      const order = getJourneyOrder();
      if (entryId === "aiSystem") {
        return [{ id: entryId, href: "ai-system.html", label: "AI SYSTEM" },
          ...order.filter((project) => project.id !== "projectSwag")];
      }
      if (entryId === "progressAndCases") {
        return [{ id: entryId, href: "progress-and-cases.html", label: "PROGRESS AND CASES" },
          ...order.filter((project) => project.id !== "projectShgCalgary")];
      }
      const entry = order.find((project) => project.id === entryId);
      if (!entry) return order.slice();
      return [entry, ...order.filter((project) => project.id !== entryId)];
    }

    function getProjectJourneyAnchor(index) {
      return {
        x: PROJECT_ANCHOR_BASE.x + PROJECT_ANCHOR_STEP.x * index,
        y: PROJECT_ANCHOR_BASE.y + PROJECT_ANCHOR_STEP.y * index
      };
    }

    // Within the project journey, next = right / previous = left, regardless of
    // the fixed spatial axis (which can't represent an entry-relative order).
    function getNavigationPanDirection(fromId, toId, journey) {
      if (journey && fromId && isProjectRoute({ id: fromId }) && isProjectRoute({ id: toId })) {
        const fromIndex = journey.findIndex((project) => project.id === fromId);
        const toIndex = journey.findIndex((project) => project.id === toId);
        if (fromIndex >= 0 && toIndex >= 0 && fromIndex !== toIndex) {
          return toIndex > fromIndex ? "right" : "left";
        }
      }
      return getPanDirection(fromId, toId);
    }

    function normalizePath(pathname) {
      const cleanPath = pathname || "/";
      const normalizedPath = cleanPath.replace(/\\/g, "/");
      const pathSegments = normalizedPath.split("/").filter(Boolean);
      const fileName = pathSegments.length ? `/${pathSegments[pathSegments.length - 1]}` : "/";

      for (const route of Object.values(supportedRoutes)) {
        if (route.path.replace(/\.html$/, "") === cleanPath || route.aliases.includes(cleanPath) || route.aliases.includes(fileName)) {
          return route;
        }
      }
      return supportedRoutes.home;
    }

    function getRouteUrl(route) {
      const htmlAlias = Array.isArray(route.aliases)
        ? route.aliases.find((alias) => /\.html$/i.test(alias))
        : "";

      if (window.location.protocol === "file:") {
        return (htmlAlias || route.path).replace(/^\//, "");
      }

      return window.SiteLocales ? window.SiteLocales.pathFor(route.path) : route.path;
    }

    function routeUsesDarkBackdrop(route) {
      const template = routeTemplates[route.id];
      return Boolean(template && template.themeColor && template.themeColor.toLowerCase() !== "#ffffff");
    }

    function isProjectRoute(route) {
      if (!route) {
        return false;
      }

      const template = routeTemplates[route.id];
      return Boolean(template && /\bproject-page\b/.test(template.bodyClass || ""));
    }

    function syncHomePortfolioUrl(active) {
      if (!uiState.route || uiState.route.id !== "home") {
        return;
      }

      if (homePortfolioHashBootstrapPending && !active) {
        return;
      }

      const baseUrl = getRouteUrl(supportedRoutes.home);
      const nextUrl = active ? `${baseUrl}#portfolio` : baseUrl;
      const currentUrl = `${window.location.pathname}${window.location.hash}`;
      const targetUrl = nextUrl.startsWith("/") ? nextUrl : `/${nextUrl}`;

      if (currentUrl === targetUrl) {
        if (active) {
          homePortfolioHashBootstrapPending = false;
        }
        return;
      }

      window.history.replaceState(
        { route: supportedRoutes.home.id, focus: active ? "portfolio" : "home" },
        "",
        nextUrl
      );

      if (active) {
        homePortfolioHashBootstrapPending = false;
      }
    }

    function shouldOpenHomePortfolioFromUrl() {
      return normalizePath(window.location.pathname).id === "home" && window.location.hash === "#portfolio";
    }

    function isMobileHomeExperience() {
      return window.matchMedia && !window.matchMedia("(min-width: 992px)").matches;
    }

    function isMobileViewport() {
      return window.matchMedia && !window.matchMedia("(min-width: 992px)").matches;
    }

    function forceMobileInitialScrollTop() {
      if (!isMobileViewport()) {
        return;
      }

      const scrollRoots = [
        document.scrollingElement,
        document.documentElement,
        document.body,
        document.querySelector(".project-scroll-shell"),
        document.querySelector(".about-scroll-shell"),
        document.querySelector(".page-shell")
      ].filter(Boolean);

      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      scrollRoots.forEach((root) => {
        if (typeof root.scrollTo === "function") {
          root.scrollTo({ top: 0, left: 0, behavior: "auto" });
        } else {
          root.scrollTop = 0;
          root.scrollLeft = 0;
        }
      });
    }

    function scheduleMobileInitialScrollTop() {
      if (!isMobileViewport()) {
        return;
      }

      forceMobileInitialScrollTop();
      requestAnimationFrame(() => {
        forceMobileInitialScrollTop();
        requestAnimationFrame(forceMobileInitialScrollTop);
      });
      window.setTimeout(forceMobileInitialScrollTop, 80);
      window.setTimeout(forceMobileInitialScrollTop, 260);
      waitForWindowLoad().then(forceMobileInitialScrollTop);
    }

    function scrollToMobilePortfolio({ behavior = "smooth" } = {}) {
      const target = document.getElementById("portfolio");
      if (!target) {
        return false;
      }

      target.scrollIntoView({ behavior, block: "start" });
      if (uiState.route && uiState.route.id === "home") {
        syncHomePortfolioUrl(true);
      }
      return true;
    }

    function navigateToRoute(route, { replace = false } = {}) {
      const method = replace ? "replaceState" : "pushState";
      window.history[method]({ route: route.id }, "", getRouteUrl(route));
      return renderRoute(route, { pushState: false });
    }

    function openPortfolioRoute({ instant = false } = {}) {
      if (isMobileHomeExperience() && supportedRoutes.portfolio) {
        setMenuState(false, { instant: true });
        if (uiState.route && uiState.route.id === "portfolio") {
          return;
        }
        navigateToRoute(supportedRoutes.portfolio);
        return;
      }

      const focusPortfolio = () => {
        if (isMobileHomeExperience() && scrollToMobilePortfolio()) {
          setMenuState(false);
          return;
        }

        const homeVisuals = getHomeVisualController();
        if (!homeVisuals) {
          return;
        }

        homeVisuals.focusProjects();
        setMenuState(false);
      };

      if (uiState.route && uiState.route.id === "home") {
        focusPortfolio();
        return;
      }

      setMenuState(false, { instant: true });
      renderRoute(supportedRoutes.home, { pushState: true, intoPortfolioFocus: true, instant }).then(() => {
        if (isMobileHomeExperience() && scrollToMobilePortfolio()) {
          return;
        }

        const homeVisuals = getHomeVisualController();
        if (homeVisuals) {
          // Instant: globe lands in focus state on first rendered frame —
          // no small→large animation when arriving via SPA navigation.
          homeVisuals.focusProjects({ instant: true });
        }
      });
    }

    function isPortfolioLink(link, url) {
      const href = link.getAttribute("href") || "";
      if (href === "#portfolio") {
        return true;
      }

      const route = normalizePath(url.pathname);
      return route.id === "portfolio" || (url.hash === "#portfolio" && route.id === "home");
    }

    async function fetchTemplate(route) {
      if (templateCache.has(route.id)) {
        return templateCache.get(route.id);
      }

      const template = routeTemplates[route.id];
      if (!template) {
        throw new Error(`Missing template for route ${route.id}`);
      }

      templateCache.set(route.id, template);
      return template;
    }

    function bindInteractiveSounds(routeId) {
      if (!window.SiteAudio) {
        return;
      }

      window.SiteAudio.bindInteractiveSounds([
        ".menu-trigger",
        ".language-option",
        ".menu-link",
        ".home-mobile-cta",
        ".home-mobile-project",
        ".home-mobile-footer-social a",
        ".home-mobile-footer-details a",
        ".home-mobile-top"
      ]);

      if (routeId === "home") {
        window.SiteAudio.bindInteractiveSounds([
          ".globe-action",
          ".personal-star-button",
          ".project-panel-close",
          ".project-panel-cta"
        ]);
      }

      if (routeId === "contact") {
        window.SiteAudio.bindInteractiveSounds([
          ".contact-social-link[href]",
          ".contact-submit"
        ]);
      }

      if (isProjectRoute({ id: routeId })) {
        window.SiteAudio.bindInteractiveSounds([
          ".project-explore-link"
        ]);
      }
    }

    async function renderRoute(route, options = {}) {
      const { pushState = true, initial = false, intoPortfolioFocus = false, instant = false } = options;
      const requestId = ++renderRequestId;

      const isHomeVisualRoute = route.id === "home" || route.id === "portfolio";
      // Mobile About/Contact no longer use the planet hero — hero removed by request.
      const isMobileGlobeRoute = false;
      const needsHomeVisuals = isHomeVisualRoute || routeUsesDarkBackdrop(route) || isMobileGlobeRoute;

      if (needsHomeVisuals && typeof ensureHomeVisuals === "function") {
        await ensureHomeVisuals({ globe: isHomeVisualRoute || isMobileGlobeRoute });
        if (requestId !== renderRequestId) {
          return false;
        }
      }

      const template = await fetchTemplate(route);
      if (requestId !== renderRequestId) {
        return false;
      }

      if (initial && isProjectRoute(route)) {
        const canonicalUrl = getRouteUrl(route);
        if (window.location.protocol !== "file:" && window.location.pathname !== canonicalUrl && window.location.pathname !== canonicalUrl.replace(/\.html$/, "")) {
          window.location.replace(canonicalUrl);
          return false;
        }
      }

      const homeVisuals = getHomeVisualController();
      const previousRouteId = uiState.route ? uiState.route.id : null;

      // Build the entry-relative project journey for this render. If you arrived
      // from a NON-project route (Portfolio globe, direct load, etc.) the current
      // project becomes the new entry/start; arriving from another project keeps
      // the existing entry so the journey stays stable as you walk it.
      let projectJourney = null;
      let projectJourneyIndex = -1;
      if (isProjectRoute(route)) {
        const arrivedFromProject = !!(previousRouteId && isProjectRoute({ id: previousRouteId }));
        if (!arrivedFromProject || !journeyEntryRouteId) {
          journeyEntryRouteId = route.id;
        }
        projectJourney = getProjectJourney(journeyEntryRouteId);
        projectJourneyIndex = projectJourney.findIndex((entry) => entry.id === route.id);
        if (projectJourneyIndex < 0) {
          journeyEntryRouteId = route.id;
          projectJourney = getProjectJourney(journeyEntryRouteId);
          projectJourneyIndex = projectJourney.findIndex((entry) => entry.id === route.id);
        }
      }

      const shouldAnimateHomeFromFocus = !initial
        && previousRouteId === "home"
        && document.body.classList.contains("home-projects-focus");

      document.body.classList.remove("about-footer-visible");
      document.body.classList.remove("project-footer-visible");
      resetRouteBehaviors();
      // Clean up lingering pan animation classes from any interrupted navigation.
      ["route-pan-exit-left", "route-pan-exit-right", "route-pan-entering-from-right", "route-pan-entering-from-left"].forEach((cls) => {
        document.body.classList.remove(cls);
      });

      // Cross-route content outro: let the current route content wipe away
      // before the DOM swaps, the starfield travels, and the next route
      // enters — mirrors the Home → Portfolio focus choreography (content
      // leaves first, motion follows). Skipped on initial load, same-route
      // renders, the portfolio-focus return, reduced motion, and mobile.
      const reducedMotion = window.matchMedia
        && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Compute pan direction early so the outro guard can distinguish:
      //   - home-focus → spatial route (About, Contact): allow pan exit to fire
      //   - home-focus → non-spatial route (Portfolio, Project): block outro as before
      const potentialPanDirection = (previousRouteId && previousRouteId !== route.id)
        ? getNavigationPanDirection(previousRouteId, route.id, projectJourney)
        : null;
      const shouldPlayRouteOutro = !initial
        && !instant
        && previousRouteId
        && previousRouteId !== route.id
        && !(shouldAnimateHomeFromFocus && potentialPanDirection === null)
        && !isMobileViewport()
        && !reducedMotion;

      // "See the full project" — from the Portfolio focus state into a project:
      // retract the open project panel first, then the normal lateral pan (below)
      // slides the planet/stars across and brings in the project content, exactly
      // like the About ↔ Contact pan.
      if (shouldAnimateHomeFromFocus
        && isProjectRoute(route)
        && potentialPanDirection
        && !isMobileViewport()
        && !reducedMotion
        && homeVisuals
        && typeof homeVisuals.closeProjectPanel === "function") {
        homeVisuals.closeProjectPanel();
        await new Promise((resolve) => window.setTimeout(resolve, PROJECT_PANEL_RETRACT_MS));
        if (requestId !== renderRequestId) {
          return false;
        }
      }

      let panDirection = null;
      if (shouldPlayRouteOutro) {
        panDirection = potentialPanDirection;
        if (panDirection) {
          // Pre-trigger starfield anchor so stars start moving at the same
          // moment as the exit animation, not after the DOM swap. When this pan
          // lands in the Portfolio focus state (e.g. Back from a project), aim the
          // anchor straight at the portfolio target so it does not first head to
          // the Home anchor and then get redirected when focus engages (a jump).
          if (homeVisuals && typeof homeVisuals.setRouteStarfieldAnchor === "function") {
            if (intoPortfolioFocus) {
              homeVisuals.setRouteStarfieldAnchor("portfolio", { animate: true });
            } else if (isProjectRoute(route) && projectJourneyIndex >= 0) {
              homeVisuals.setRouteStarfieldAnchor(route.id, { animate: true, anchor: getProjectJourneyAnchor(projectJourneyIndex) });
            } else {
              homeVisuals.setRouteStarfieldAnchor(route.id, { animate: true });
            }
          }
          // Camera-pan exit: current content + globe slide in direction of travel.
          const exitClass = panDirection === "right" ? "route-pan-exit-left" : "route-pan-exit-right";
          document.body.classList.add(exitClass);
          // Fade the globe out WITH the pan so it is gone before the destination
          // content arrives — kills the first-nav flash and the over-content flash.
          if (globeRoot) {
            globeRoot.style.opacity = "0";
          }
          await new Promise((resolve) => window.setTimeout(resolve, PAN_EXIT_MS));
          // NOTE: the exit class is intentionally LEFT applied here. Its `both`
          // fill keeps the outgoing #route-shell/#page-root/#globe-root pinned at
          // the exit keyframe (opacity:0) through the route-CSS load await + DOM
          // swap below; it is removed and swapped for the enter class atomically
          // in the pan-enter block AFTER the swap. Removing it here let the
          // outgoing content revert to opacity:1 + centred during the CSS-load
          // gap, flashing the OLD page back in for a frame (longer on a cold CSS
          // cache, e.g. right after a cache-bust) before the new route arrived.
          if (requestId !== renderRequestId) {
            return false;
          }
        } else {
          document.body.classList.add("route-leaving");
          await new Promise((resolve) => window.setTimeout(resolve, ROUTE_OUTRO_MS));
          if (requestId !== renderRequestId) {
            return false;
          }
        }
      }
      document.body.classList.remove("route-leaving");

      // Load the route stylesheet BEFORE injecting the new markup so the page
      // never paints a frame with base styles (the FOUC flash -> blue links /
      // white background on the first navigation to a route whose CSS is not yet
      // cached). Route CSS is body-class scoped and the body class is still the
      // PREVIOUS route's here, so loading it now does not restyle the old page.
      // On a warm cache onload fires on the next tick (no perceptible delay); a
      // timeout guards against a stalled fetch so navigation can never hang.
      if (template.pageStyle) {
        if (pageStyleLink.getAttribute("href") !== template.pageStyle) {
          pageStyleLink.disabled = false;
          await new Promise((resolve) => {
            let settled = false;
            const done = () => {
              if (settled) return;
              settled = true;
              pageStyleLink.onload = null;
              pageStyleLink.onerror = null;
              resolve();
            };
            pageStyleLink.onload = done;
            pageStyleLink.onerror = done;
            pageStyleLink.href = template.pageStyle;
            window.setTimeout(done, 1500);
          });
          if (requestId !== renderRequestId) {
            return false;
          }
        } else {
          pageStyleLink.disabled = false;
        }
      } else {
        pageStyleLink.href = "";
        pageStyleLink.disabled = true;
      }

      routeShell.innerHTML = template.shell;
      pageRoot.innerHTML = lazifyGalleryImages(template.localizedPages?.[uiState.lang] ?? template.page);
      activateLazyGallery(pageRoot);
      document.title = template.title;
      if (window.SiteSeo) window.SiteSeo.apply(template, uiState.lang);
      if (!window.SiteSeo && metaDescriptionTag && template.description) {
        metaDescriptionTag.setAttribute("content", template.description);
      }
      if (metaThemeColorTag && template.themeColor) {
        metaThemeColorTag.setAttribute("content", template.themeColor);
      }

      routeClassNames.forEach((className) => document.body.classList.remove(className));
      template.bodyClass.split(/\s+/).filter(Boolean).forEach((className) => {
        document.body.classList.add(className);
      });

      // Camera-pan enter: new content slides in from the opposite direction.
      // Runs in parallel with route setup; cleanup is scheduled via setTimeout.
      if (panDirection) {
        // Swap exit -> enter ATOMICALLY (one synchronous block, no frame in
        // between) so the outgoing scene — held hidden at opacity:0 by the exit
        // class through the CSS load + DOM swap above — never reverts to
        // opacity:1 before the enter fade takes over. The globe stays hidden
        // across the swap: its inline opacity is 0 (set at exit start) and the
        // enter-fade is scoped to globe routes only, so it can't re-light here.
        const exitClass = panDirection === "right" ? "route-pan-exit-left" : "route-pan-exit-right";
        document.body.classList.remove(exitClass);
        const enterClass = panDirection === "right" ? "route-pan-entering-from-right" : "route-pan-entering-from-left";
        document.body.classList.add(enterClass);
        window.setTimeout(() => document.body.classList.remove(enterClass), PAN_ENTER_MS + 100);
      }

      if (isMobileGlobeRoute) {
        document.body.classList.add("mobile-hero-zone");
      } else {
        document.body.classList.remove("mobile-hero-zone");
      }

      uiState.route = route;
      updateActiveMenu(route.id);
      setLanguage(uiState.lang);
      setMenuState(false, { instant: true });

      if (globeRoot) {
        globeRoot.style.pointerEvents = (isHomeVisualRoute || isMobileGlobeRoute) ? "auto" : "none";
      }
      if (starsCanvas) {
        starsCanvas.style.pointerEvents = "none";
      }

      bindInteractiveSounds(route.id);

      if (isHomeVisualRoute) {
        if (!initial) {
          suppressGridLinesFlashOnce();
        }
        if (route.id === "home") {
          // Play the title intro on pan too (arriving from About/Contact) so the
          // name reveals consistently. When heading straight into the enlarged
          // Portfolio focus, keep the title hidden so it never flashes before the
          // planet takes over.
          if (intoPortfolioFocus) {
            prepareHomeTitleIntro({ delayed: true });
          } else {
            prepareHomeTitleIntro({ delayed: shouldAnimateHomeFromFocus });
          }
        } else {
          // Skip page-shell intro on pan: content is visible when entering.
          if (!panDirection) preparePageShellIntro();
        }
        if (homeVisuals) {
          homeVisuals.show(true, { animateFromFocus: route.id === "home" && shouldAnimateHomeFromFocus });
          // Starfield anchor already pre-triggered for pan; don't reset here.
          if (!panDirection && typeof homeVisuals.setRouteStarfieldAnchor === "function") {
            homeVisuals.setRouteStarfieldAnchor(route.id, { animate: !initial });
          }
        }
        if (route.id === "home") {
          bindTitleGlitch();
        }
        setupRevealBlocks();
        if (typeof setupHomeMobileScrollState === "function") {
          setupHomeMobileScrollState();
        }
      } else {
        if (homeVisuals) {
          if (isMobileGlobeRoute) {
            homeVisuals.show(true, { animateFromFocus: false });
          } else {
            homeVisuals.show(false, { keepStars: routeUsesDarkBackdrop(route) });
          }
          // Starfield anchor already pre-triggered for pan; don't reset here.
          if (!panDirection && typeof homeVisuals.setRouteStarfieldAnchor === "function") {
            if (isProjectRoute(route) && projectJourneyIndex >= 0) {
              homeVisuals.setRouteStarfieldAnchor(route.id, { animate: !initial, anchor: getProjectJourneyAnchor(projectJourneyIndex) });
            } else {
              homeVisuals.setRouteStarfieldAnchor(route.id, { animate: !initial });
            }
          }
        }
        if (isMobileGlobeRoute && !initial) {
          suppressGridLinesFlashOnce();
        }
        // Run the page-shell intro on pan too so the route content (e.g. the
        // Contact "LET'S TALK" rail + heading) reveals on arrival, matching a
        // direct load. About stays excluded: the page-shell-enter animation uses
        // filter:blur and transform, both of which create a containing block for
        // position:fixed descendants. about-scroll-shell (position:fixed; inset:0
        // on desktop) would resolve inset:0 against .page-shell's collapsed height
        // instead of the viewport, tearing the layout. About reveals via its rail
        // animation + reveal-blocks instead.
        // Project PANS are also excluded: their page-shell-enter is suppressed
        // while the pan slides (it would enter diagonally), but leaving the intro
        // set up meant the enter animation REPLAYED the instant the pan class was
        // removed — ~2s after the content had already settled — which read as the
        // page "jolting/refreshing/reloading" after it stabilised. The pan slide
        // is the entrance, so skip the shell intro; a direct project load (no pan)
        // still gets it.
        if (!document.body.classList.contains("about-page") && !(isProjectRoute(route) && panDirection)) preparePageShellIntro();
        setupRevealBlocks();
        if (document.body.classList.contains("about-page")) {
          setupAboutFooterReveal();
          scheduleProjectScrollIndicatorSetup();
        }
        if (isProjectRoute(route)) {
          // Set BOTH bottom links from the entry-relative journey:
          //   left  = previous project in the journey, or "Explore my work" at
          //           the start (you came from the Portfolio)
          //   right = next project in the journey, or "Explore my work" at the
          //           very end (after every other project has been shown)
          const useFixedExploreLinks = uiState.lang === "en" && ["projectMmhc", "aiSystem", "hoood"].includes(route.id);
          if (!useFixedExploreLinks && projectJourney && projectJourneyIndex >= 0) {
            const exploreLabel = "Explore my work";
            const applyExploreLink = (linkEl, target) => {
              if (!linkEl) return;
              if (target) {
                linkEl.setAttribute("href", target.href);
                linkEl.removeAttribute("data-i18n");
                linkEl.textContent = target.label;
              } else {
                linkEl.setAttribute("href", "portfolio.html");
                linkEl.setAttribute("data-i18n", "projectExploreLink");
                linkEl.textContent = exploreLabel;
              }
            };
            applyExploreLink(
              document.querySelector(".project-explore-nav .project-explore-link-prev"),
              projectJourneyIndex > 0 ? projectJourney[projectJourneyIndex - 1] : null
            );
            applyExploreLink(
              document.querySelector(".project-explore-nav .project-explore-link-next"),
              projectJourneyIndex < projectJourney.length - 1 ? projectJourney[projectJourneyIndex + 1] : null
            );
          }
          setupProjectFooterReveal();
          scheduleProjectScrollIndicatorSetup();
          if (typeof setupProjectPullRefreshFallback === "function") {
            setupProjectPullRefreshFallback();
          }
        }
        if (route.id === "contact") {
          bindContactForm();
          configureExternalLinks(".contact-social-link[href]", "Profile link coming soon");
          scheduleProjectScrollIndicatorSetup();
          setupContactFooterReveal();
        }
        if (typeof setupHomeMobileScrollState === "function") {
          setupHomeMobileScrollState();
        }
        if (isMobileGlobeRoute && typeof setupMobilePlanetHeroScroll === "function") {
          setupMobilePlanetHeroScroll(route.id);
        }
      }

      if (!initial && pushState) {
        window.history.pushState({ route: route.id }, "", getRouteUrl(route));
      }

      if (document.body.classList.contains("about-page")) {
        // About uses about-scroll-shell (position:fixed on desktop, relative on
        // mobile). Chrome's session-history scroll restoration fires asynchronously
        // and does NOT always dispatch a 'scroll' event, so event listeners are
        // unreliable. Instead: poll every rAF for 400ms. Per the HTML spec, the
        // IntersectionObserver step runs AFTER the rAF step in each rendering
        // update — so resetting scrollTop in our rAF always beats the observer,
        // preventing wrong reveal-blocks from lighting up. 400ms is safe because
        // the pan animation holds pointer-events:none for 1600ms.
        const aboutShell = document.querySelector(".about-scroll-shell");
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        if (aboutShell) aboutShell.scrollTop = 0;
        const scrollProtectEnd = Date.now() + 400;
        const scrollProtectLoop = () => {
          if (!document.body.classList.contains("about-page")) return;
          if (aboutShell && aboutShell.scrollTop !== 0) aboutShell.scrollTop = 0;
          if (Date.now() < scrollProtectEnd) requestAnimationFrame(scrollProtectLoop);
        };
        requestAnimationFrame(scrollProtectLoop);
      } else if (isProjectRoute(route)) {
        const projectScrollRoot = getProjectScrollRoot();
        if (projectScrollRoot && typeof projectScrollRoot.scrollTo === "function") {
          projectScrollRoot.scrollTo({ top: 0, left: 0, behavior: "auto" });
        } else if (projectScrollRoot) {
          projectScrollRoot.scrollTop = 0;
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: "auto" });
        }
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      }

      if (initial) {
        const canonicalUrl = route.id === "home" && shouldOpenHomePortfolioFromUrl()
          ? `${getRouteUrl(route)}#portfolio`
          : getRouteUrl(route);
        window.history.replaceState({ route: route.id }, "", canonicalUrl);
      }
      window.dispatchEvent(new CustomEvent('site:route-ready', { detail: { path: getRouteUrl(route) } }));
      return true;
    }

    function handleLinkNavigation(event) {
      const link = event.target.closest("a[href]");
      if (!link) return;
      if (link.target && link.target !== "_self") return;
      const href = link.getAttribute("href") || "";
      const url = new URL(link.href, window.location.href);

      if (isPortfolioLink(link, url)) {
        event.preventDefault();
        openPortfolioRoute();
        return;
      }
      if (href.startsWith("#")) return;

      if (url.origin !== window.location.origin) return;
      if (url.hash && !link.dataset.routeLink) return;

      const route = normalizePath(url.pathname);
      if (!supportedRoutes[route.id]) return;

      event.preventDefault();
      if (uiState.route && route.id === uiState.route.id) {
        if (route.id === "home" && document.body.classList.contains("home-projects-focus")) {
          const homeVisuals = getHomeVisualController();
          if (homeVisuals) {
            homeVisuals.returnToHome();
          }
          setMenuState(false);
          return;
        }
        setMenuState(false);
        return;
      }
      setMenuState(false, { instant: true });
      navigateToRoute(route);
    }

    function revealInitialPage(route) {
      const homeVisuals = getHomeVisualController();

      if (route.id === "portfolio") {
        if (typeof finalizeSiteLoader === "function") {
          finalizeSiteLoader({ hideImmediately: true });
        } else {
          document.body.classList.remove("is-loading");
          document.body.classList.remove("is-revealing");
          document.body.classList.add("is-ready");
        }

        if (homeVisuals) {
          homeVisuals.show(true);
        }
        return waitForWindowLoad();
      }

      if (route.id !== "home") {
        // Hold the loader until the web font is ready, so the route reveals with
        // its text already set in Barlow Condensed instead of a ~50%-wider system
        // fallback that then reflows the moment the font swaps in — the FOUT
        // "jolt"/"flash" the user reported on first/cold load of About, Contact
        // and project pages. Home/Portfolio are exempt because their loader
        // already waits ~1.4s for the globe, by which time the font has loaded.
        // Warm cache resolves instantly (no added delay); the timeout guarantees
        // a slow or failed font can never block the reveal.
        // Use document.fonts.load() (NOT document.fonts.ready) — ready resolves
        // immediately here because the browser hasn't requested the Barlow woff2
        // yet (fonts load lazily, only once a layout actually needs them, which
        // is after this microtask). load() explicitly kicks off + awaits the
        // specific faces, so the loader genuinely holds until the font is in.
        const loadFont = (spec) => (document.fonts && typeof document.fonts.load === "function")
          ? document.fonts.load(spec).catch(() => {})
          : Promise.resolve();
        const fontSpecs = [
          '400 1em "Barlow Condensed"',
          '500 1em "Barlow Condensed"',
          '600 1em "Barlow Condensed"',
          '700 1em "Barlow Condensed"'
        ];
        // Project pages render the mockup UI in Poppins (~89 elements per page);
        // load it up front too, so the loader only lifts once Poppins is in
        // rather than letting it swap-reflow the whole page after the content has
        // already entered (the project-page-only "enters then refreshes" jolt).
        if (isProjectRoute(route)) {
          fontSpecs.push('400 1em "Poppins"', '500 1em "Poppins"', '600 1em "Poppins"');
        }
        const fontsReady = withTimeout(Promise.all(fontSpecs.map(loadFont)), 1500, () => {});

        return fontsReady.then(() => {
          if (typeof finalizeSiteLoader === "function") {
            finalizeSiteLoader({ hideImmediately: true });
          } else {
            document.body.classList.remove("is-loading");
            document.body.classList.remove("is-revealing");
            document.body.classList.add("is-ready");
          }

          if (homeVisuals) {
            homeVisuals.show(false, { keepStars: routeUsesDarkBackdrop(route) });
          }
          return waitForWindowLoad();
        }).then(() => {
          if (!window.SiteAudio) {
            return;
          }

          const shouldRestoreAmbient = typeof window.SiteAudio.shouldRestoreAmbient === "function"
            ? window.SiteAudio.shouldRestoreAmbient()
            : false;

          if (!shouldRestoreAmbient) {
            return;
          }

          if (typeof window.SiteAudio.restoreAmbient === "function") {
            window.SiteAudio.restoreAmbient();
          } else if (typeof window.SiteAudio.startAmbient === "function") {
            window.SiteAudio.startAmbient();
          }

          if (typeof window.SiteAudio.prime === "function") {
            window.SiteAudio.prime();
          }
        });
      }

      const loaderMinimumTime = 1400;
      const loaderMaxWait = 3200;
      const loaderStartedAt = performance.now();
      const visualsReady = withTimeout(homeVisuals ? homeVisuals.ready : Promise.resolve(), loaderMaxWait, () => {
        console.warn("Home visuals reveal timed out; continuing with progressive asset loading.");
      });

      return Promise.all([
        waitForWindowLoad(),
        visualsReady
      ]).then(() => {
        const elapsed = performance.now() - loaderStartedAt;
        const remaining = Math.max(loaderMinimumTime - elapsed, 0);

        return new Promise((resolve) => {
          window.setTimeout(() => {
            if (typeof finalizeSiteLoader === "function") {
              finalizeSiteLoader({
                revealing: true,
                markReady: false,
                clearLoading: false
              });
            } else {
              document.body.classList.add("is-revealing");
            }

            if (homeVisuals) {
              homeVisuals.show(true);
            }
            window.setTimeout(() => {
              if (typeof finalizeSiteLoader === "function") {
                finalizeSiteLoader({ revealing: true });
              } else {
                document.body.classList.add("is-ready");
                document.body.classList.remove("is-loading");
              }

              if (window.SiteAudio) {
                if (typeof window.SiteAudio.startAmbient === "function") {
                  window.SiteAudio.startAmbient();
                }
                if (typeof window.SiteAudio.prime === "function") {
                  window.SiteAudio.prime();
                }
              }
              resolve();
            }, 640);
          }, remaining);
        });
      });
    }

    function bindDocumentNavigation() {
      document.addEventListener("click", handleLinkNavigation);
    }

    function bindHistoryNavigation() {
      window.addEventListener("popstate", () => {
        const normalizedRoute = normalizePath(window.location.pathname);
        // Real portfolio projects are only ever reached from the Portfolio focus
        // state, so Back from one to Home means returning to Portfolio focus (the
        // big planet). The Skull Drawing is the exception: it shares the
        // project-page body class for styling but is a personal-archive piece
        // opened from the Home constellation on plain Home (URL "/"), NOT from
        // Portfolio — so leaving it must NOT force the focus restore. Whether Back
        // then lands on plain Home or Portfolio focus is decided purely by the
        // Home entry's URL (#portfolio reliably survives via syncHomePortfolioUrl,
        // which runs on every focus activation), which is correct for every entry
        // path — including opening the skull while already in Portfolio focus.
        const cameFromProject = !!(uiState.route && isProjectRoute(uiState.route)
          && uiState.route.id !== "personalSkullDrawing");
        const route = shouldOpenHomePortfolioFromUrl() && supportedRoutes.portfolio && isMobileHomeExperience()
          ? supportedRoutes.portfolio
          : normalizedRoute.id === "portfolio" && !isMobileHomeExperience()
            ? supportedRoutes.home
            : normalizedRoute;
        const willFocus = route.id === "home"
          && (shouldOpenHomePortfolioFromUrl() || cameFromProject || normalizedRoute.id === "portfolio");
        renderRoute(route, { pushState: false, intoPortfolioFocus: willFocus }).then((didRender) => {
          if (!didRender) {
            return;
          }

          if (willFocus) {
            if (isMobileHomeExperience() && scrollToMobilePortfolio({ behavior: "auto" })) {
              return;
            }

            const homeVisuals = getHomeVisualController();
            if (homeVisuals) {
              homeVisuals.focusProjects({
                instant: true,
                motionDelay: 0
              });
            }
          }
        });
      });
    }

    // Portfolio is the only surface that is a DIFFERENT route per tier
    // (desktop = home #portfolio focus, mobile = portfolio.html), so unlike the
    // other routes it cannot reflow via CSS when the window is resized across the
    // 992 breakpoint — it would otherwise stay stuck in the wrong experience
    // (a desktop globe under the mobile "Selected work" markup, or vice versa).
    // On a tier crossing while a portfolio experience is active, re-route to the
    // correct one; openPortfolioRoute() already resolves the right experience for
    // the current viewport (the same way initialize() and popstate do).
    function bindViewportTierNavigation() {
      if (!window.matchMedia) {
        return;
      }
      const desktopMq = window.matchMedia("(min-width: 992px)");
      let wasDesktop = desktopMq.matches;
      const handleTierChange = () => {
        const nowDesktop = desktopMq.matches;
        // Only act when the viewport actually crosses the 992 boundary. The guard
        // also dedupes the two listeners below (a real crossing usually fires both
        // a resize and a matchMedia change).
        if (nowDesktop === wasDesktop) {
          return;
        }
        wasDesktop = nowDesktop;
        const portfolioActive = uiState.route
          && (uiState.route.id === "portfolio"
            || (uiState.route.id === "home" && document.body.classList.contains("home-projects-focus")));
        if (!portfolioActive) {
          return;
        }
        // Instant swap (no outro/pan): a resize is not a navigation, so jump
        // straight to the correct experience instead of playing the lateral pan.
        openPortfolioRoute({ instant: true });
      };
      // Use BOTH resize and matchMedia change: resize is the reliable signal for a
      // dragged window, matchMedia change covers cases resize can miss (zoom,
      // devtools metrics). The wasDesktop guard makes double-firing harmless.
      window.addEventListener("resize", handleTierChange, { passive: true });
      if (typeof desktopMq.addEventListener === "function") {
        desktopMq.addEventListener("change", handleTierChange);
      } else if (typeof desktopMq.addListener === "function") {
        desktopMq.addListener(handleTierChange);
      }
    }

    function initialize() {
      bindViewportTierNavigation();
      const normalizedInitialRoute = normalizePath(window.location.pathname);
      const shouldFocusDesktopPortfolio = normalizedInitialRoute.id === "portfolio" && !isMobileHomeExperience();
      const initialRoute = shouldOpenHomePortfolioFromUrl() && supportedRoutes.portfolio && isMobileHomeExperience()
        ? supportedRoutes.portfolio
        : shouldFocusDesktopPortfolio
          ? supportedRoutes.home
        : normalizedInitialRoute;
      uiState.initialRoute = initialRoute;
      homePortfolioHashBootstrapPending = shouldOpenHomePortfolioFromUrl();

      return renderRoute(initialRoute, { pushState: false, initial: true })
        .then(() => revealInitialPage(initialRoute))
        .then(() => {
          if (!shouldOpenHomePortfolioFromUrl() && !shouldFocusDesktopPortfolio) {
            scheduleMobileInitialScrollTop();
          }

          if (shouldOpenHomePortfolioFromUrl() || shouldFocusDesktopPortfolio) {
            if (isMobileHomeExperience() && scrollToMobilePortfolio({ behavior: "auto" })) {
              return;
            }

            const homeVisuals = getHomeVisualController();
            if (homeVisuals) {
              homeVisuals.focusProjects();
            }
          }

          return initialRoute;
        });
    }

    return {
      bindDocumentNavigation,
      bindHistoryNavigation,
      initialize,
      navigateToRoute,
      normalizePath,
      syncHomePortfolioUrl
    };
  }

  window.SiteRouter = {
    preparePageHtml: lazifyGalleryImages,
    create: createSiteRouter
  };
})();
