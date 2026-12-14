(function () {
  async function changeChapterGallery(gallery, direction, trigger) {
    if (gallery.hasAttribute("data-sliding")) return;
    const stores = gallery.classList.contains("creator-store-phones");
    if (stores && !matchMedia("(max-width: 991px)").matches) return;
    const slides = Array.from(gallery.querySelectorAll(stores ? ":scope > figure" : ":scope > img"));
    const current = slides.findIndex(slide => stores ? slide.classList.contains("store-current") : !slide.hidden);
    const next = Math.max(0, Math.min(slides.length - 1, current + direction));
    if (next === current) return;
    const outgoing = slides[current];
    const incoming = slides[next];
    const previousButton = gallery.querySelector(".chapter-slide-prev");
    const nextButton = gallery.querySelector(".chapter-slide-next");
    function updateArrows(index) {
      previousButton.classList.toggle("chapter-arrow-hidden", index === 0);
      nextButton.classList.toggle("chapter-arrow-hidden", index === slides.length - 1);
    }
    gallery.setAttribute("data-sliding", "");
    try {
      if (stores) {
        gallery.querySelector(".store-interactive")?.classList.remove("store-interactive");
        outgoing.classList.replace("store-current", "store-outgoing");
        incoming.classList.add("store-current");
      } else {
        incoming.loading = "eager";
        await incoming.decode();
        incoming.hidden = false;
      }
      const hadFocus = trigger && document.activeElement === trigger;
      updateArrows(next);
      if (hadFocus && trigger.classList.contains("chapter-arrow-hidden")) {
        (next === 0 ? nextButton : previousButton).focus({ preventScroll: true });
      }
      if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const timing = { duration: 460, easing: "cubic-bezier(.4, 0, .2, 1)" };
        const center = { transform: "translateX(0)", opacity: 1 };
        await Promise.all([
          outgoing.animate([center, { transform: `translateX(${-direction * 36}%)`, opacity: 0 }], timing).finished,
          incoming.animate([{ transform: `translateX(${direction * 36}%)`, opacity: 0 }, center], timing).finished
        ]);
      }
      if (stores) outgoing.classList.remove("store-outgoing");
      else outgoing.hidden = true;
    } catch {
      if (stores) {
        incoming.classList.remove("store-current");
        outgoing.classList.replace("store-outgoing", "store-current");
      } else incoming.hidden = true;
      updateArrows(current);
    } finally {
      gallery.removeAttribute("data-sliding");
    }
  }

  document.addEventListener("click", (event) => {
    const button = event.target.closest?.("[data-chapter-gallery] > button");
    if (button) changeChapterGallery(button.parentElement, button.classList.contains("chapter-slide-next") ? 1 : -1, button);
  });

  document.addEventListener("focusin", event => {
    if (event.target.matches?.("creator-store-viewport iframe")) event.target.parentElement.classList.add("store-interactive");
  });
  let galleryDrag = null;
  document.addEventListener("pointerdown", (event) => {
    document.querySelector("creator-store-viewport.store-interactive")?.classList.remove("store-interactive");
    const stores = event.target.closest?.(".creator-store-phones[data-chapter-gallery]");
    if (stores && (!matchMedia("(max-width: 991px)").matches || event.target.closest("a,button"))) return;
    const gallery = stores || event.target.closest?.("[data-chapter-gallery] > img:not([hidden])")?.parentElement;
    if (!gallery || !event.isPrimary || event.button !== 0 || gallery.hasAttribute("data-sliding")) return;
    const screen = event.target.closest("creator-store-viewport");
    gallery.setPointerCapture(event.pointerId);
    galleryDrag = { gallery, screen, pointerId: event.pointerId, x: event.clientX, y: event.clientY };
  });

  document.addEventListener("pointerup", (event) => {
    if (!galleryDrag || event.pointerId !== galleryDrag.pointerId) return;
    const { gallery, screen, x, y } = galleryDrag;
    galleryDrag = null;
    const dx = event.clientX - x;
    const dy = event.clientY - y;
    // A tap hands subsequent gestures to the live cross-origin storefront.
    if (screen && Math.hypot(dx, dy) < 7) screen.classList.add("store-interactive");
    if (Math.abs(dx) < 52 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    changeChapterGallery(gallery, dx < 0 ? 1 : -1, null);
  });

  document.addEventListener("lostpointercapture", (event) => {
    if (galleryDrag?.pointerId === event.pointerId) galleryDrag = null;
  });
  document.addEventListener("dragstart", (event) => {
    if (event.target.matches?.("[data-chapter-gallery] > img")) event.preventDefault();
  });

  function createSitePageBehaviors({
    getProjectPageShell,
    getAboutPageShell,
    getContactPageShell,
    waitForWindowLoad,
    pageStyleLink
  }) {
    let footerRevealScrollHandler = null;
    let projectScrollIndicatorHandler = null;
    let projectScrollIndicatorResizeHandler = null;
    let projectScrollIndicatorPointerDownHandler = null;
    let projectScrollIndicatorPointerMoveHandler = null;
    let projectScrollIndicatorPointerUpHandler = null;
    let projectScrollIndicatorInterval = 0;
    let keyboardScrollFrame = 0;
    let keyboardScrollRoot = null;
    let keyboardScrollTargetTop = 0;
    let keyboardScrollBound = false;
    let projectRevealScrollHandler = null;
    let projectRevealResizeHandler = null;
    let aboutMarkerAlignResizeHandler = null;
    let aboutMarkerAlignLanguageHandler = null;
    let homeMobileScrollHandler = null;
    let homeMobileScrollUpdateHandler = null;
    let homeMobileScrollRoot = null;
    let homeMobileStatObserver = null;
    let homeMobileBackTopHandler = null;
    let homeMobileScrollFrame = 0;
    let homeMobileLastScrollTop = 0;
    let projectPullRefreshTouchStartHandler = null;
    let projectPullRefreshTouchMoveHandler = null;
    let projectPullRefreshStartY = 0;
    let projectPullRefreshStartX = 0;
    let projectPullRefreshArmed = false;
    let projectPullRefreshReloading = false;
    let mobilePlanetHeroScrollHandler = null;
    let mobilePlanetHeroScrollRoot = null;
    const markerMeasureCanvas = document.createElement("canvas");
    const markerMeasureContext = markerMeasureCanvas.getContext("2d");
    const contactFormFallbackMessages = {
      en: {
        sending: "Sending...",
        success: "Thank you for contacting me. Your message was sent successfully.",
        error: "Message could not be sent. Please try again or email me directly.",
        notConfigured: "Direct sending is not configured yet. Please email me directly for now.",
        sent: "Sent",
        send: "Send"
      }
    };
    const contactFormMessageKeys = {
      sending: "formSending",
      success: "formSuccess",
      error: "formError",
      notConfigured: "formConfigError",
      sent: "formSent",
      send: "send"
    };

    function getContactFormMessage(key) {
      const translations = window.SiteContent && window.SiteContent.translations
        ? window.SiteContent.translations
        : {};
      const dictionary = translations.en && translations.en.contact
        ? translations.en.contact
        : {};
      const translationKey = contactFormMessageKeys[key];

      return dictionary[translationKey] || contactFormFallbackMessages.en[key] || "";
    }

    function setContactFormStatus(statusElement, key, state) {
      if (!statusElement) return;
      statusElement.textContent = key ? getContactFormMessage(key) : "";
      if (state) {
        statusElement.dataset.state = state;
      } else {
        delete statusElement.dataset.state;
      }
    }

    async function parseContactFormResponse(response) {
      try {
        return await response.json();
      } catch {
        return {};
      }
    }

    function isDocumentScrollRoot(root) {
      return root === window
        || root === document
        || root === document.documentElement
        || root === document.body
        || root === document.scrollingElement;
    }

    function getScrollRootTop(root) {
      if (isDocumentScrollRoot(root)) {
        return Math.max(window.scrollY, document.documentElement.scrollTop || 0, document.body.scrollTop || 0);
      }

      return root ? (root.scrollTop || 0) : 0;
    }

    function setScrollRootTop(root, top) {
      if (isDocumentScrollRoot(root)) {
        window.scrollTo({ top, left: 0, behavior: "auto" });
        return;
      }

      if (root) {
        root.scrollTop = top;
      }
    }

    function isMobileProjectPage() {
      return document.body.classList.contains("project-page")
        && window.matchMedia
        && !window.matchMedia("(min-width: 992px)").matches;
    }

    function clearProjectPullRefreshFallback() {
      if (projectPullRefreshTouchStartHandler) {
        window.removeEventListener("touchstart", projectPullRefreshTouchStartHandler);
      }
      if (projectPullRefreshTouchMoveHandler) {
        window.removeEventListener("touchmove", projectPullRefreshTouchMoveHandler);
      }

      projectPullRefreshTouchStartHandler = null;
      projectPullRefreshTouchMoveHandler = null;
      projectPullRefreshStartY = 0;
      projectPullRefreshStartX = 0;
      projectPullRefreshArmed = false;
      projectPullRefreshReloading = false;
    }

    function setupProjectPullRefreshFallback() {
      clearProjectPullRefreshFallback();

      if (!isMobileProjectPage()) {
        return;
      }

      const getProjectScrollTop = () => getScrollRootTop(getProjectPageShell());

      projectPullRefreshTouchStartHandler = (event) => {
        if (!isMobileProjectPage() || event.touches.length !== 1 || document.body.classList.contains("menu-open")) {
          projectPullRefreshArmed = false;
          return;
        }

        const touch = event.touches[0];
        projectPullRefreshStartY = touch.clientY;
        projectPullRefreshStartX = touch.clientX;
        projectPullRefreshArmed = getProjectScrollTop() <= 1;
      };

      projectPullRefreshTouchMoveHandler = (event) => {
        if (!projectPullRefreshArmed || projectPullRefreshReloading || event.touches.length !== 1) {
          return;
        }

        const touch = event.touches[0];
        const deltaY = touch.clientY - projectPullRefreshStartY;
        const deltaX = Math.abs(touch.clientX - projectPullRefreshStartX);

        if (getProjectScrollTop() > 1 || deltaX > 56) {
          projectPullRefreshArmed = false;
          return;
        }

        if (deltaY > 132) {
          projectPullRefreshReloading = true;
          window.location.reload();
        }
      };

      window.addEventListener("touchstart", projectPullRefreshTouchStartHandler, { passive: true });
      window.addEventListener("touchmove", projectPullRefreshTouchMoveHandler, { passive: true });
    }

    function getKeyboardScrollStep(event, metrics) {
      const viewportHeight = metrics.viewportHeight || window.innerHeight;
      const arrowStep = Math.min(Math.max(Math.round(viewportHeight * 0.12), 72), 128);

      switch (event.key) {
        case "ArrowDown":
          return { delta: arrowStep };
        case "ArrowUp":
          return { delta: -arrowStep };
        case "PageDown":
          return { delta: Math.round(viewportHeight * 0.78) };
        case "PageUp":
          return { delta: -Math.round(viewportHeight * 0.78) };
        case "Home":
          return { target: 0 };
        case "End":
          return { target: metrics.maxScroll };
        default:
          return null;
      }
    }

    function isKeyboardScrollInputTarget(target) {
      if (!target || !(target instanceof Element)) {
        return false;
      }

      const editableSelector = [
        "input",
        "textarea",
        "select",
        "[contenteditable='true']",
        "[role='textbox']",
        "[role='spinbutton']",
        "[role='slider']",
        "[role='combobox']",
        "[role='listbox']"
      ].join(",");

      return Boolean(target.closest(editableSelector));
    }

    function shouldHandleKeyboardScroll(event) {
      if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) {
        return false;
      }

      if (document.body.classList.contains("menu-open") || document.querySelector(".project-panel.is-open")) {
        return false;
      }

      return !isKeyboardScrollInputTarget(event.target);
    }

    function getKeyboardScrollRoot() {
      if (document.body.classList.contains("project-page") || document.body.classList.contains("about-page")) {
        return getProjectScrollRoot();
      }

      return document.scrollingElement || document.documentElement;
    }

    function animateKeyboardScroll(root, targetTop) {
      const reduceMotion = window.matchMedia
        && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const startTop = getScrollRootTop(root);
      const distance = targetTop - startTop;

      window.cancelAnimationFrame(keyboardScrollFrame);
      keyboardScrollRoot = root;
      keyboardScrollTargetTop = targetTop;

      if (reduceMotion || Math.abs(distance) < 1) {
        setScrollRootTop(root, targetTop);
        keyboardScrollFrame = 0;
        return;
      }

      const duration = Math.min(Math.max(Math.abs(distance) * 1.9, 220), 430);
      const startTime = window.performance.now();
      const easeOutCubic = (progress) => 1 - Math.pow(1 - progress, 3);

      const tick = (time) => {
        const progress = Math.min((time - startTime) / duration, 1);
        const eased = easeOutCubic(progress);
        setScrollRootTop(root, startTop + (distance * eased));

        if (progress < 1) {
          keyboardScrollFrame = window.requestAnimationFrame(tick);
          return;
        }

        keyboardScrollFrame = 0;
      };

      keyboardScrollFrame = window.requestAnimationFrame(tick);
    }

    function bindKeyboardScroll() {
      if (keyboardScrollBound) {
        return;
      }
      keyboardScrollBound = true;

      window.addEventListener("keydown", (event) => {
        if (!shouldHandleKeyboardScroll(event)) {
          return;
        }

        const scrollRoot = getKeyboardScrollRoot();
        const metrics = getScrollMetrics(scrollRoot);
        if (!metrics || metrics.maxScroll <= 0) {
          return;
        }

        const scrollIntent = getKeyboardScrollStep(event, metrics);
        if (!scrollIntent) {
          return;
        }

        event.preventDefault();
        const baseTop = keyboardScrollFrame && keyboardScrollRoot === metrics.root
          ? keyboardScrollTargetTop
          : metrics.scrollTop;
        const nextTop = typeof scrollIntent.target === "number"
          ? scrollIntent.target
          : baseTop + scrollIntent.delta;
        const clampedTop = Math.min(Math.max(nextTop, 0), metrics.maxScroll);

        animateKeyboardScroll(metrics.root, clampedTop);
      }, { passive: false });
    }

    function getTextGlyphTopInset(element) {
      if (!element) {
        return 0;
      }

      const styles = window.getComputedStyle(element);
      const fontSize = Number.parseFloat(styles.fontSize) || 0;
      let lineHeight = Number.parseFloat(styles.lineHeight);
      if (!Number.isFinite(lineHeight)) {
        lineHeight = fontSize * 1.2;
      }

      if (!markerMeasureContext) {
        return Math.max((lineHeight - fontSize) * 0.5, 0);
      }

      const fontStyle = styles.fontStyle || "normal";
      const fontVariant = styles.fontVariant || "normal";
      const fontWeight = styles.fontWeight || "400";
      const fontFamily = styles.fontFamily || "sans-serif";
      markerMeasureContext.font = `${fontStyle} ${fontVariant} ${fontWeight} ${fontSize}px ${fontFamily}`;
      markerMeasureContext.textBaseline = "alphabetic";

      const sampleText = (element.textContent || "").trim() || "H";
      const metrics = markerMeasureContext.measureText(sampleText);
      const fontAscent = metrics.fontBoundingBoxAscent || fontSize;
      const fontDescent = metrics.fontBoundingBoxDescent || fontSize * 0.2;
      const actualAscent = metrics.actualBoundingBoxAscent || fontAscent;
      const leading = Math.max(lineHeight - (fontAscent + fontDescent), 0);
      const glyphTopInset = (leading * 0.5) + Math.max(fontAscent - actualAscent, 0);

      return Number.isFinite(glyphTopInset) ? glyphTopInset : 0;
    }

    function clearAboutMarkerAlignmentHandlers() {
      if (aboutMarkerAlignResizeHandler) {
        window.removeEventListener("resize", aboutMarkerAlignResizeHandler);
        aboutMarkerAlignResizeHandler = null;
      }

      if (aboutMarkerAlignLanguageHandler) {
        window.removeEventListener("site:language-change", aboutMarkerAlignLanguageHandler);
        aboutMarkerAlignLanguageHandler = null;
      }
    }

    function clearProjectRevealHandlers() {
      const projectScrollRoot = getProjectPageShell();

      if (projectRevealScrollHandler && projectScrollRoot) {
        projectScrollRoot.removeEventListener("scroll", projectRevealScrollHandler);
      }

      if (projectRevealResizeHandler) {
        window.removeEventListener("resize", projectRevealResizeHandler);
      }

      projectRevealScrollHandler = null;
      projectRevealResizeHandler = null;
    }

    function alignAboutChapterMarkers() {
      if (!document.body.classList.contains("about-page")) {
        return;
      }

      const blocks = Array.from(document.querySelectorAll(".about-story, .about-profile-services, .about-practice"));
      if (!blocks.length) {
        return;
      }

      if (window.innerWidth <= 1100) {
        blocks.forEach((block) => block.style.removeProperty("--about-marker-top"));
        return;
      }

      blocks.forEach((block) => {
        const marker = block.querySelector(":scope > .about-story-intro .about-story-year");
        const heading = block.querySelector(":scope > .glitch-heading");
        if (!marker || !heading) {
          return;
        }

        const blockRect = block.getBoundingClientRect();
        const firstHeadingLine = heading.querySelector(".glitch-heading-line");
        const referenceRect = (firstHeadingLine || heading).getBoundingClientRect();
        const headingGlyphInset = getTextGlyphTopInset(firstHeadingLine || heading);
        const markerGlyphInset = getTextGlyphTopInset(marker);
        const referenceGlyphTop = referenceRect.top + headingGlyphInset;
        const alignedTop = Math.max(referenceGlyphTop - blockRect.top - markerGlyphInset, 0);
        block.style.setProperty("--about-marker-top", `${alignedTop.toFixed(2)}px`);
      });
    }

    function setupAboutMarkerAlignment() {
      if (!document.body.classList.contains("about-page")) {
        clearAboutMarkerAlignmentHandlers();
        return;
      }

      clearAboutMarkerAlignmentHandlers();

      aboutMarkerAlignResizeHandler = () => {
        requestAnimationFrame(alignAboutChapterMarkers);
      };
      aboutMarkerAlignLanguageHandler = () => {
        requestAnimationFrame(() => {
          requestAnimationFrame(alignAboutChapterMarkers);
        });
      };

      window.addEventListener("resize", aboutMarkerAlignResizeHandler, { passive: true });
      window.addEventListener("site:language-change", aboutMarkerAlignLanguageHandler);

      requestAnimationFrame(() => {
        requestAnimationFrame(alignAboutChapterMarkers);
      });
      if (document.fonts && typeof document.fonts.ready?.then === "function") {
        document.fonts.ready.then(() => {
          alignAboutChapterMarkers();
        });
      }
      waitForWindowLoad().then(() => {
        alignAboutChapterMarkers();
      });
    }

    function setupRevealBlocks() {
      const revealBlocks = Array.from(document.querySelectorAll(".reveal-block"));
      if (!revealBlocks.length) return;
      const isAboutPage = document.body.classList.contains("about-page");
      const isProjectPage = document.body.classList.contains("project-page");
      if (isAboutPage) {
        setupAboutMarkerAlignment();
      }
      if (isProjectPage) {
        clearProjectRevealHandlers();
      }
      let revealObserver = null;

      function startRevealObserver() {
        const isMobileAboutPage = isAboutPage
          && window.matchMedia
          && window.matchMedia("(max-width: 700px)").matches;
        const revealRoot = document.body.classList.contains("project-page")
          ? getProjectPageShell()
          : document.body.classList.contains("about-page")
            ? (isMobileAboutPage ? null : getAboutPageShell())
            : null;

        function getRevealBounds() {
          if (!revealRoot) {
            return {
              top: 0,
              bottom: window.innerHeight,
              height: window.innerHeight
            };
          }

          const rootRect = revealRoot.getBoundingClientRect();
          return {
            top: rootRect.top,
            bottom: rootRect.bottom,
            height: rootRect.height || window.innerHeight
          };
        }

        function revealBlockIfAboveFold(block) {
          const bounds = getRevealBounds();
          const rect = block.getBoundingClientRect();
          const revealBottom = bounds.bottom - Math.max(
            bounds.height * (isAboutPage ? 0 : isProjectPage ? 0.3 : 0.22),
            isAboutPage ? 0 : isProjectPage ? 180 : 120
          );
          const revealTop = bounds.top + Math.max(
            bounds.height * (isAboutPage ? 0.12 : isProjectPage ? 0.1 : 0.06),
            isAboutPage ? 56 : isProjectPage ? 48 : 24
          );
          const inView = rect.top <= revealBottom && rect.bottom >= revealTop;

          if (inView) {
            block.classList.add("is-visible");
          }

          return inView;
        }

        if (isProjectPage) {
          const pendingBlocks = revealBlocks.filter((block) => !block.classList.contains("is-visible"));
          if (!pendingBlocks.length) {
            return;
          }

          const updateProjectRevealState = () => {
            if (!document.body.classList.contains("project-page")) {
              return;
            }

            const bounds = getRevealBounds();
            const revealBottom = bounds.bottom - Math.max(bounds.height * 0.18, 140);
            const revealTop = bounds.top + Math.max(bounds.height * 0.08, 36);

            // When the scroll container is at its bottom, the final reveal
            // block(s) can rest in the bottom dead-zone below revealBottom and
            // never satisfy the band test. This is pronounced on tall viewports
            // (e.g. 4K): the dead-zone (18% of height) grows larger than the gap
            // the last section can scroll into, so the closing "explore other
            // projects" links stayed hidden. In the at-bottom state, reveal any
            // pending block that is within the viewport.
            const atBottom = revealRoot
              ? (revealRoot.scrollTop + revealRoot.clientHeight >= revealRoot.scrollHeight - 64)
              : (window.scrollY + window.innerHeight >= (document.documentElement.scrollHeight || 0) - 64);

            pendingBlocks.forEach((block) => {
              if (block.classList.contains("is-visible")) {
                return;
              }

              const rect = block.getBoundingClientRect();
              const inView = rect.top <= revealBottom && rect.bottom >= revealTop;
              const inViewportAtBottom = atBottom
                && rect.top < bounds.bottom
                && rect.bottom > bounds.top;

              if (inView || inViewportAtBottom) {
                block.classList.add("is-visible");
              }
            });

            if (pendingBlocks.every((block) => block.classList.contains("is-visible"))) {
              clearProjectRevealHandlers();
            }
          };

          projectRevealScrollHandler = updateProjectRevealState;
          projectRevealResizeHandler = () => {
            requestAnimationFrame(updateProjectRevealState);
          };

          if (revealRoot) {
            revealRoot.addEventListener("scroll", projectRevealScrollHandler, { passive: true });
          }
          window.addEventListener("resize", projectRevealResizeHandler, { passive: true });

          requestAnimationFrame(() => {
            requestAnimationFrame(updateProjectRevealState);
          });
          window.setTimeout(updateProjectRevealState, 140);
          return;
        }

        if (!("IntersectionObserver" in window)) {
          revealBlocks.forEach((block) => block.classList.add("is-visible"));
          if (isMobileAboutPage) {
            document.querySelectorAll(".about-practice-item").forEach((item) => {
              item.classList.add("is-visible");
            });
          }
          return;
        }

        revealObserver = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          });
        }, {
          root: revealRoot,
          threshold: isAboutPage ? 0.28 : isProjectPage ? 0.24 : 0.3,
          rootMargin: isAboutPage ? "0px" : isProjectPage ? "0px 0px -26% 0px" : "0px 0px -20% 0px"
        });

        revealBlocks.forEach((block) => {
          if (revealBlockIfAboveFold(block)) {
            return;
          }

          revealObserver.observe(block);
        });

        if (isMobileAboutPage) {
          const practiceItems = Array.from(document.querySelectorAll(".about-practice-item"));
          if (!practiceItems.length) {
            return;
          }

          const itemObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              entry.target.classList.add("is-visible");
              itemObserver.unobserve(entry.target);
            });
          }, {
            root: null,
            threshold: 0.42,
            rootMargin: "0px 0px -18% 0px"
          });

          practiceItems.forEach((item) => {
            const rect = item.getBoundingClientRect();
            if (rect.top <= window.innerHeight * 0.74 && rect.bottom >= window.innerHeight * 0.12) {
              item.classList.add("is-visible");
              return;
            }

            itemObserver.observe(item);
          });
        }
      }

      if (isAboutPage && document.fonts && typeof document.fonts.ready?.then === "function") {
        revealBlocks.forEach((block) => block.classList.remove("is-visible"));
        document.fonts.ready.then(() => {
          if (!document.body.classList.contains("about-page")) {
            return;
          }

          requestAnimationFrame(() => {
            requestAnimationFrame(startRevealObserver);
          });
        });
        return;
      }

      startRevealObserver();
    }

    function clearHomeMobileScrollState() {
      const scrollRoot = homeMobileScrollRoot;
      if (homeMobileScrollHandler) {
        window.removeEventListener("scroll", homeMobileScrollHandler);
        window.removeEventListener("resize", homeMobileScrollHandler);
        scrollRoot?.removeEventListener?.("scroll", homeMobileScrollHandler);
        scrollRoot?.removeEventListener?.("scrollend", homeMobileScrollHandler);
        homeMobileScrollHandler = null;
      }
      homeMobileScrollUpdateHandler = null;
      if (homeMobileScrollFrame) {
        cancelAnimationFrame(homeMobileScrollFrame);
        homeMobileScrollFrame = 0;
      }
      if (homeMobileStatObserver) {
        homeMobileStatObserver.disconnect();
        homeMobileStatObserver = null;
      }
      if (homeMobileBackTopHandler) {
        const backTopButton = document.querySelector("[data-home-back-top]");
        backTopButton?.removeEventListener("click", homeMobileBackTopHandler);
        homeMobileBackTopHandler = null;
      }
      document.body.classList.remove("home-mobile-scrolled");
      document.body.classList.remove("home-mobile-dark-zone");
      document.body.classList.remove("home-mobile-globe-off");
      document.body.classList.remove("home-mobile-chrome-hidden");
      document.body.classList.remove("home-mobile-chrome-bar");
      document.body.style.removeProperty("--home-mobile-globe-opacity");
      homeMobileScrollRoot = null;
    }

    function clearMobilePlanetHeroScroll() {
      if (mobilePlanetHeroScrollHandler) {
        if (mobilePlanetHeroScrollRoot && mobilePlanetHeroScrollRoot !== window) {
          mobilePlanetHeroScrollRoot.removeEventListener("scroll", mobilePlanetHeroScrollHandler);
          mobilePlanetHeroScrollRoot.removeEventListener("scrollend", mobilePlanetHeroScrollHandler);
        } else {
          window.removeEventListener("scroll", mobilePlanetHeroScrollHandler);
          window.removeEventListener("scrollend", mobilePlanetHeroScrollHandler);
        }
        mobilePlanetHeroScrollHandler = null;
      }
      mobilePlanetHeroScrollRoot = null;
      document.body.classList.remove("mobile-hero-zone");
      document.body.classList.remove("mobile-hero-scrolled");
      const globeRootEl = document.getElementById("globe-root");
      if (globeRootEl && !(window.matchMedia && window.matchMedia("(min-width: 992px)").matches)) {
        globeRootEl.style.removeProperty("transition");
        globeRootEl.style.removeProperty("opacity");
        globeRootEl.style.removeProperty("pointer-events");
      }
    }

    function setupMobilePlanetHeroScroll(routeId) {
      clearMobilePlanetHeroScroll();

      if (!window.matchMedia || window.matchMedia("(min-width: 992px)").matches) {
        return;
      }

      const globeRootEl = document.getElementById("globe-root");
      if (!globeRootEl) {
        return;
      }

      let scrollTarget;
      if (document.body.classList.contains("about-page")) {
        const isSmallMobile = window.matchMedia("(max-width: 700px)").matches;
        scrollTarget = isSmallMobile
          ? window
          : (document.querySelector(".about-scroll-shell") || window);
      } else {
        scrollTarget = window;
      }

      const viewportHeight = window.innerHeight;

      // Match Mobile Home's globe fade timing so route heroes feel like the same scene.
      const fadeStart = Math.min(92, viewportHeight * 0.11);
      const fadeEnd = Math.max(280, viewportHeight * 0.42);
      const fadeRange = fadeEnd - fadeStart;

      globeRootEl.style.transition = "opacity 120ms linear";

      // Threshold for CSS scroll-out fade on hero copy (same as home-mobile-scrolled)
      const heroScrollThreshold = Math.max(viewportHeight * 0.24, 160);

      function handleHeroPlanetScroll() {
        const scrollTop = (scrollTarget === window)
          ? (window.scrollY || 0)
          : (scrollTarget.scrollTop || 0);

        // Globe opacity
        const progress = Math.min(Math.max((scrollTop - fadeStart) / fadeRange, 0), 1);
        const opacity  = (1 - progress).toFixed(3);
        globeRootEl.style.opacity       = opacity;
        globeRootEl.style.pointerEvents = progress >= 1 ? "none" : "auto";

        // Hero copy: CSS class at same threshold as home-mobile-scrolled
        document.body.classList.toggle("mobile-hero-scrolled", scrollTop > heroScrollThreshold);

        // Hero zone is the first viewport only; route content owns its background after that.
        if (scrollTop < viewportHeight - 1) {
          document.body.classList.add("mobile-hero-zone");
        } else {
          document.body.classList.remove("mobile-hero-zone");
        }
      }

      scrollTarget.addEventListener("scroll", handleHeroPlanetScroll, { passive: true });
      scrollTarget.addEventListener("scrollend", handleHeroPlanetScroll, { passive: true });
      mobilePlanetHeroScrollHandler = handleHeroPlanetScroll;
      mobilePlanetHeroScrollRoot = scrollTarget;

      // Set initial state explicitly — do NOT call handleHeroPlanetScroll() here because
      // during SPA navigation window.scrollY still holds the previous page's scroll
      // position, which would incorrectly set globe opacity and trigger mobile-hero-scrolled.
      // The router always resets scroll to 0 after navigation, so we match that assumption.
      globeRootEl.style.opacity = "1";
      globeRootEl.style.pointerEvents = "auto";
      document.body.classList.remove("mobile-hero-scrolled");
      document.body.classList.add("mobile-hero-zone");
    }

    function getHomeMobileScrollRoot() {
      if (!document.body.classList.contains("home-page")) {
        return getProjectScrollRoot();
      }

      return document.scrollingElement || document.documentElement || document.body;
    }

    function isDocumentScrollRoot(root) {
      return root === document.scrollingElement || root === document.documentElement || root === document.body;
    }

    function getHomeMobileScrollTop(root) {
      return root.scrollTop || window.scrollY || 0;
    }

    function getStableMobileViewportHeight() {
      const globeRoot = document.getElementById("globe-root");
      const globeHeight = globeRoot?.getBoundingClientRect?.().height || 0;
      return Math.round(globeHeight) || document.documentElement.clientHeight || window.innerHeight || 1;
    }

    function scheduleHomeMobileScrollStateUpdate() {
      if (homeMobileScrollFrame) return;
      homeMobileScrollFrame = requestAnimationFrame(() => {
        if (typeof homeMobileScrollUpdateHandler === "function") {
          homeMobileScrollUpdateHandler();
        } else {
          homeMobileScrollFrame = 0;
        }
      });
    }

    function animateHomeMobileStats() {
      const statValues = Array.from(document.querySelectorAll(".home-mobile-stat-value[data-count-to]"));
      if (!statValues.length) return;

      const runCount = (node) => {
        if (node.dataset.countAnimated === "true") return;
        node.dataset.countAnimated = "true";

        const target = Number.parseInt(node.dataset.countTo || "0", 10);
        const suffix = node.dataset.countSuffix || "";
        const duration = target > 100 ? 1250 : 960;
        const start = performance.now();

        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const value = Math.round(target * eased);
          node.textContent = `${value}${suffix}`;
          node.style.setProperty("--stat-roll", String(progress));

          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        };

        node.textContent = suffix ? `0${suffix}` : "0";
        requestAnimationFrame(tick);
      };

      if (!("IntersectionObserver" in window)) {
        statValues.forEach(runCount);
        return;
      }

      homeMobileStatObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          runCount(entry.target);
          homeMobileStatObserver?.unobserve(entry.target);
        });
      }, { threshold: 0.42 });

      statValues.forEach((node) => homeMobileStatObserver.observe(node));
    }

    function setupHomeMobileScrollState() {
      clearHomeMobileScrollState();
      const supportsMobileChrome = document.body.classList.contains("home-page")
        || document.body.classList.contains("about-page")
        || document.body.classList.contains("contact-page")
        || document.body.classList.contains("project-page");

      if (!supportsMobileChrome) {
        return;
      }
      homeMobileScrollRoot = getHomeMobileScrollRoot();
      // For non-home pages (about/contact/project), the router resets scroll to 0
      // AFTER this function runs. Reading window.scrollY here would capture stale
      // scroll from the previous page and immediately re-add home-mobile-chrome-hidden.
      const isHomePage = document.body.classList.contains("home-page");
      homeMobileLastScrollTop = isHomePage
        ? (homeMobileScrollRoot.scrollTop || window.scrollY || 0)
        : 0;

      const updateHomeMobileScrollState = () => {
        homeMobileScrollFrame = 0;
        const isMobileChromeRoute = document.body.classList.contains("home-page")
          || document.body.classList.contains("about-page")
          || document.body.classList.contains("contact-page")
          || document.body.classList.contains("project-page");

        if (!isMobileChromeRoute) {
          clearHomeMobileScrollState();
          return;
        }

        const root = homeMobileScrollRoot || getHomeMobileScrollRoot();
        const scrollTop = getHomeMobileScrollTop(root);
        const delta = scrollTop - homeMobileLastScrollTop;
        const isHomeRoute = document.body.classList.contains("home-page")
          && !document.body.classList.contains("portfolio-page");
        const stableViewportHeight = getStableMobileViewportHeight();
        const darkSection = isHomeRoute ? document.querySelector(".home-mobile-projects") : null;
        const darkZoneStart = darkSection
          ? isDocumentScrollRoot(root)
            ? darkSection.getBoundingClientRect().top + scrollTop - 88
            : darkSection.offsetTop - 88
          : Number.POSITIVE_INFINITY;
        const globeFadeStart = Math.min(92, stableViewportHeight * 0.11);
        const globeFadeEnd = Math.max(280, stableViewportHeight * 0.42);
        const globeFadeProgress = Math.min(Math.max((scrollTop - globeFadeStart) / (globeFadeEnd - globeFadeStart), 0), 1);
        const globeOpacity = isHomeRoute ? (1 - globeFadeProgress).toFixed(3) : "1";

        document.body.style.setProperty("--home-mobile-globe-opacity", globeOpacity);
        document.body.classList.toggle("home-mobile-scrolled", scrollTop > Math.max(stableViewportHeight * 0.24, 160));
        document.body.classList.toggle("home-mobile-dark-zone", isHomeRoute && scrollTop >= darkZoneStart);
        // Render-loop signal: once the hero globe has fully faded out (~280px in,
        // well before the dark zone) it is invisible for the rest of the long
        // mobile-Home scroll — let site-home-visuals.js stop rendering the heavy
        // WebGL scene while it is off-screen. Removed/false on every other route.
        document.body.classList.toggle("home-mobile-globe-off", isHomeRoute && globeFadeProgress >= 1);

        if (scrollTop <= 24) {
          document.body.classList.remove("home-mobile-chrome-hidden");
          document.body.classList.remove("home-mobile-chrome-bar");
        } else if (delta > 6) {
          document.body.classList.add("home-mobile-chrome-hidden");
          document.body.classList.remove("home-mobile-chrome-bar");
        } else if (delta < -4) {
          document.body.classList.remove("home-mobile-chrome-hidden");
          document.body.classList.add("home-mobile-chrome-bar");
        } else if (scrollTop > 24 && !document.body.classList.contains("home-mobile-chrome-bar")) {
          document.body.classList.add("home-mobile-chrome-hidden");
        }

        homeMobileLastScrollTop = scrollTop;
      };

      homeMobileScrollUpdateHandler = updateHomeMobileScrollState;
      homeMobileScrollHandler = scheduleHomeMobileScrollStateUpdate;
      const backTopButton = document.querySelector("[data-home-back-top]");
      if (backTopButton) {
        homeMobileBackTopHandler = () => {
          const root = getHomeMobileScrollRoot();
          root.scrollTo({ top: 0, behavior: "smooth" });
          if (isDocumentScrollRoot(root)) {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }
        };
        backTopButton.addEventListener("click", homeMobileBackTopHandler);
      }
      if (homeMobileScrollRoot && !isDocumentScrollRoot(homeMobileScrollRoot)) {
        homeMobileScrollRoot.addEventListener("scroll", homeMobileScrollHandler, { passive: true });
        homeMobileScrollRoot.addEventListener("scrollend", homeMobileScrollHandler, { passive: true });
      }
      window.addEventListener("scroll", homeMobileScrollHandler, { passive: true });
      window.addEventListener("resize", homeMobileScrollHandler, { passive: true });
      if (isHomePage) {
        // Home: read actual scroll position (browser may restore scroll on refresh).
        updateHomeMobileScrollState();
      } else {
        // Non-home: router resets scroll to 0 after this function. Set known-good
        // initial state instead of reading stale window.scrollY which would re-add
        // home-mobile-chrome-hidden immediately after clearHomeMobileScrollState removed it.
        document.body.style.setProperty("--home-mobile-globe-opacity", "1");
        homeMobileLastScrollTop = 0;
      }
      animateHomeMobileStats();
    }

    function preparePageShellIntro() {
      const pageShell = document.querySelector(".page-shell");
      if (!pageShell) return;
      pageShell.classList.remove("is-page-shell-visible");
      pageShell.classList.add("page-shell-intro-pending");
      requestAnimationFrame(() => {
        pageShell.classList.remove("page-shell-intro-pending");
        pageShell.classList.add("is-page-shell-visible");
      });
    }

    function suppressGridLinesFlashOnce() {
      document.body.classList.add("home-grid-transition");

      // 300ms gives Three.js time to render the sphere before grid-lines
      // fade back in — 2 rAF (~33ms) was too short and the blank canvas
      // made lines appear "above" the planet during navigation.
      window.setTimeout(function () {
        document.body.classList.remove("home-grid-transition");
      }, 300);
    }

    function getProjectScrollCandidates() {
      const candidates = [];
      const pageShell = document.body.classList.contains("project-page")
        ? getProjectPageShell()
        : document.body.classList.contains("about-page")
          ? getAboutPageShell()
          : document.querySelector(".page-shell");
      const pageRootElement = document.getElementById("page-root");
      const scrollingElement = document.scrollingElement || document.documentElement;

      if (document.body.classList.contains("project-page")) {
        [pageShell].forEach((node) => {
          if (!node || candidates.includes(node)) {
            return;
          }

          candidates.push(node);
        });

        return candidates;
      }

      if (document.body.classList.contains("about-page")) {
        [pageShell].forEach((node) => {
          if (!node || candidates.includes(node)) {
            return;
          }

          candidates.push(node);
        });

        return candidates;
      }

      [pageShell, pageRootElement, scrollingElement, document.documentElement, document.body].forEach((node) => {
        if (!node || candidates.includes(node)) {
          return;
        }

        candidates.push(node);
      });

      return candidates;
    }

    function getProjectScrollRoot() {
      if (document.body.classList.contains("project-page")) {
        return getProjectPageShell() || document.scrollingElement || document.documentElement;
      }

      if (document.body.classList.contains("about-page")) {
        return getAboutPageShell() || document.scrollingElement || document.documentElement;
      }

      if (document.body.classList.contains("contact-page") && getContactPageShell) {
        return getContactPageShell() || document.scrollingElement || document.documentElement;
      }

      const candidates = getProjectScrollCandidates();
      let bestCandidate = null;
      let bestRange = 0;

      candidates.forEach((node) => {
        const clientHeight = node === document.documentElement
          ? window.innerHeight
          : node.clientHeight;
        const scrollHeight = node.scrollHeight || 0;
        const scrollRange = Math.max(scrollHeight - clientHeight, 0);

        if (scrollRange > bestRange + 4) {
          bestCandidate = node;
          bestRange = scrollRange;
        }
      });

      return bestCandidate || (document.scrollingElement || document.documentElement);
    }

    function getScrollMetrics(root) {
      const fallbackRoot = root || getProjectScrollRoot();
      const candidates = root ? [root] : getProjectScrollCandidates();
      const metricsList = [];

      candidates.forEach((candidate) => {
        const viewportHeight = candidate === document.documentElement || candidate === document.body
          ? window.innerHeight
          : candidate.clientHeight;
        const scrollHeight = candidate.scrollHeight || 0;
        const scrollTop = candidate === document.documentElement || candidate === document.body
          ? Math.max(window.scrollY, document.documentElement.scrollTop || 0, document.body.scrollTop || 0)
          : candidate.scrollTop;
        const maxScroll = Math.max(scrollHeight - viewportHeight, 0);

        metricsList.push({ root: candidate, viewportHeight, scrollHeight, scrollTop, maxScroll });
      });

      const activelyScrolling = metricsList
        .filter((metrics) => metrics.scrollTop > 1 && metrics.maxScroll > 0)
        .sort((first, second) => second.scrollTop - first.scrollTop);

      if (activelyScrolling.length) {
        return activelyScrolling[0];
      }

      const scrollable = metricsList
        .filter((metrics) => metrics.maxScroll > 0)
        .sort((first, second) => second.maxScroll - first.maxScroll);

      if (scrollable.length) {
        return scrollable[0];
      }

      const bestMetrics = metricsList[0];
      if (bestMetrics) {
        return bestMetrics;
      }

      const viewportHeight = fallbackRoot === document.documentElement || fallbackRoot === document.body
        ? window.innerHeight
        : fallbackRoot.clientHeight;
      const scrollHeight = fallbackRoot.scrollHeight || 0;
      const scrollTop = fallbackRoot === document.documentElement || fallbackRoot === document.body
        ? Math.max(window.scrollY, document.documentElement.scrollTop || 0, document.body.scrollTop || 0)
        : fallbackRoot.scrollTop;

      return {
        root: fallbackRoot,
        viewportHeight,
        scrollHeight,
        scrollTop,
        maxScroll: Math.max(scrollHeight - viewportHeight, 0)
      };
    }

    function clearFooterRevealHandlers() {
      if (!footerRevealScrollHandler) {
        return;
      }

      const aboutScrollRoot = getAboutPageShell();
      if (aboutScrollRoot) {
        aboutScrollRoot.removeEventListener("scroll", footerRevealScrollHandler);
      }

      getProjectScrollCandidates().forEach((node) => {
        if (node && node !== window) {
          node.removeEventListener("scroll", footerRevealScrollHandler);
        }
      });

      window.removeEventListener("scroll", footerRevealScrollHandler);
      window.removeEventListener("resize", footerRevealScrollHandler);
      footerRevealScrollHandler = null;
    }

    function setupAboutFooterReveal() {
      document.body.classList.remove("about-footer-visible");
      clearFooterRevealHandlers();

      const finalStory = document.querySelector(".about-content > :last-child");
      const scrollRoot = getAboutPageShell();
      if (!finalStory) {
        document.body.classList.add("about-footer-visible");
        return;
      }

      footerRevealScrollHandler = () => {
        if (!document.body.classList.contains("about-page")) {
          return;
        }

        const { root, viewportHeight, scrollTop, scrollHeight } = getScrollMetrics(scrollRoot);
        const scrollBottom = scrollTop + viewportHeight;
        const finalStoryRect = finalStory.getBoundingClientRect();
        const rootBottom = root === document.documentElement || root === document.body
          ? window.innerHeight
          : root.getBoundingClientRect().bottom;
        const shouldShowFooter = scrollBottom >= scrollHeight - 56
          || finalStoryRect.bottom <= rootBottom - 8;

        document.body.classList.toggle("about-footer-visible", shouldShowFooter);
      };

      if (scrollRoot) {
        scrollRoot.addEventListener("scroll", footerRevealScrollHandler, { passive: true });
      }
      window.addEventListener("resize", footerRevealScrollHandler, { passive: true });
      // Run the initial footer check only once layout has SETTLED — window load,
      // then a double rAF. A bare double-rAF on first load fired before the route
      // content had laid out (#page-root still ~empty), so scrollHeight read ≈ the
      // viewport and the check false-positived "you're at the footer", flashing the
      // deferred corner texts + logo in at the top until a later event corrected it.
      // (On client nav window load is already resolved, so the rAFs still give the
      // freshly-rendered content a frame to lay out before measuring.)
      waitForWindowLoad().then(() => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            footerRevealScrollHandler();
          });
        });
      });
    }

    function setupContactFooterReveal() {
      document.body.classList.remove("contact-footer-visible");
      clearFooterRevealHandlers();

      const finalSection = document.querySelector(".contact-form-wrap")
        || document.querySelector(".contact-layout");
      if (!finalSection) {
        document.body.classList.add("contact-footer-visible");
        return;
      }

      footerRevealScrollHandler = () => {
        if (!document.body.classList.contains("contact-page")) {
          return;
        }

        const { root } = getScrollMetrics();
        const finalSectionRect = finalSection.getBoundingClientRect();
        const rootBottom = root === document.documentElement || root === document.body
          ? window.innerHeight
          : root.getBoundingClientRect().bottom;
        // The footer chrome (corner text / call to action / © line) is anchored
        // ~100px up from the viewport bottom. Revealing it while the form's last
        // rows are still down in that band glues the footer to the content (the
        // reported bug). Only reveal once the form has cleared the footer zone by
        // a comfortable gap — and if the content never clears it (e.g. a short
        // viewport where the form fills the screen), keep the footer hidden
        // entirely rather than overlapping the content.
        const FOOTER_CLEARANCE = 150;
        const shouldShowFooter = finalSectionRect.bottom <= rootBottom - FOOTER_CLEARANCE;

        document.body.classList.toggle("contact-footer-visible", shouldShowFooter);
      };

      window.addEventListener("scroll", footerRevealScrollHandler, { passive: true });
      window.addEventListener("resize", footerRevealScrollHandler, { passive: true });

      // Initial check only after layout has SETTLED (window load + double rAF) — see
      // setupAboutFooterReveal: a premature check false-positived the footer reveal
      // on first load, flashing the deferred corner text + logo in at the top.
      waitForWindowLoad().then(() => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            footerRevealScrollHandler();
          });
        });
      });
    }

    function setupProjectFooterReveal() {
      document.body.classList.remove("project-footer-visible");
      clearFooterRevealHandlers();

      const finalSection = document.querySelector(".project-explore");
      if (!finalSection) {
        document.body.classList.add("project-footer-visible");
        return;
      }

      footerRevealScrollHandler = () => {
        if (!document.body.classList.contains("project-page")) {
          return;
        }

        const { root, viewportHeight, scrollTop, scrollHeight } = getScrollMetrics();
        const scrollBottom = scrollTop + viewportHeight;
        const finalSectionRect = finalSection.getBoundingClientRect();
        const rootBottom = root === document.documentElement || root === document.body
          ? window.innerHeight
          : root.getBoundingClientRect().bottom;
        const shouldShowFooter = scrollBottom >= scrollHeight - 56
          || finalSectionRect.bottom <= rootBottom - 8;

        document.body.classList.toggle("project-footer-visible", shouldShowFooter);
      };

      getProjectScrollCandidates().forEach((node) => {
        if (node && node !== window) {
          node.addEventListener("scroll", footerRevealScrollHandler, { passive: true });
        }
      });
      window.addEventListener("scroll", footerRevealScrollHandler, { passive: true });
      window.addEventListener("resize", footerRevealScrollHandler, { passive: true });

      // Initial check only after layout has SETTLED (window load + double rAF) — see
      // setupAboutFooterReveal: a premature check false-positived the footer reveal
      // on first load, flashing the deferred corner texts + logo in at the top.
      waitForWindowLoad().then(() => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            footerRevealScrollHandler();
          });
        });
      });
    }

    // Scroll events for the document scroller (Contact keeps native document
    // scroll) fire on window, not on document.scrollingElement — listen there.
    // Element shells (About / project pages) receive "scroll" directly.
    function getScrollIndicatorEventTarget(root) {
      if (root === document.scrollingElement || root === document.documentElement || root === document.body) {
        return window;
      }
      return root;
    }

    function getActiveScrollIndicatorConfig() {
      if (document.body.classList.contains("project-page")) {
        return {
          routeClass: "project-page",
          indicatorSelector: ".project-scroll-indicator",
          trackSelector: ".project-scroll-indicator-track",
          thumbSelector: ".project-scroll-indicator-thumb",
          scrollRoot: getProjectPageShell(),
          baseOpacity: 0.82,
          minThumbHeight: 72,
          progressSelector: ".project-scroll-indicator-progress"
        };
      }

      if (document.body.classList.contains("about-page")) {
        return {
          routeClass: "about-page",
          indicatorSelector: ".about-scroll-indicator",
          trackSelector: ".about-scroll-indicator-track",
          thumbSelector: ".about-scroll-indicator-thumb",
          scrollRoot: getAboutPageShell(),
          baseOpacity: 0.82,
          minThumbHeight: 72,
          progressSelector: ".about-scroll-indicator-progress"
        };
      }

      if (document.body.classList.contains("contact-page")) {
        return {
          routeClass: "contact-page",
          indicatorSelector: ".contact-scroll-indicator",
          trackSelector: ".contact-scroll-indicator-track",
          thumbSelector: ".contact-scroll-indicator-thumb",
          scrollRoot: getContactPageShell ? getContactPageShell() : null,
          baseOpacity: 0.82,
          minThumbHeight: 72,
          progressSelector: ".contact-scroll-indicator-progress"
        };
      }

      return null;
    }

    function teardownProjectScrollIndicator() {
      if (projectScrollIndicatorInterval) {
        window.clearInterval(projectScrollIndicatorInterval);
        projectScrollIndicatorInterval = 0;
      }

      const activeIndicatorConfig = getActiveScrollIndicatorConfig();
      if (projectScrollIndicatorHandler) {
        const scrollRoot = activeIndicatorConfig ? activeIndicatorConfig.scrollRoot : null;
        if (scrollRoot) {
          getScrollIndicatorEventTarget(scrollRoot).removeEventListener("scroll", projectScrollIndicatorHandler);
        }
        projectScrollIndicatorHandler = null;
      }

      if (projectScrollIndicatorResizeHandler) {
        window.removeEventListener("resize", projectScrollIndicatorResizeHandler);
        projectScrollIndicatorResizeHandler = null;
      }

      const indicator = activeIndicatorConfig
        ? document.querySelector(activeIndicatorConfig.indicatorSelector)
        : null;
      if (indicator && projectScrollIndicatorPointerDownHandler) {
        indicator.removeEventListener("pointerdown", projectScrollIndicatorPointerDownHandler);
      }

      if (projectScrollIndicatorPointerMoveHandler) {
        window.removeEventListener("pointermove", projectScrollIndicatorPointerMoveHandler);
        projectScrollIndicatorPointerMoveHandler = null;
      }

      if (projectScrollIndicatorPointerUpHandler) {
        window.removeEventListener("pointerup", projectScrollIndicatorPointerUpHandler);
        window.removeEventListener("pointercancel", projectScrollIndicatorPointerUpHandler);
        projectScrollIndicatorPointerUpHandler = null;
      }

      projectScrollIndicatorPointerDownHandler = null;
    }

    function setupProjectScrollIndicator() {
      teardownProjectScrollIndicator();

      const indicatorConfig = getActiveScrollIndicatorConfig();
      if (!indicatorConfig) {
        return;
      }

      const {
        routeClass,
        indicatorSelector,
        trackSelector,
        thumbSelector,
        scrollRoot,
        baseOpacity,
        minThumbHeight,
        progressSelector
      } = indicatorConfig;
      const indicator = document.querySelector(indicatorSelector);
      const track = indicator ? indicator.querySelector(trackSelector) : null;
      const thumb = indicator ? indicator.querySelector(thumbSelector) : null;
      const progressLabel = progressSelector ? document.querySelector(progressSelector) : null;
      if (!indicator || !track || !thumb || !scrollRoot) {
        return;
      }

      const updateIndicator = () => {
        if (!document.body.classList.contains(routeClass)) {
          return;
        }

        // Contact only: during a pan its indicator's containing block is the
        // transformed #route-shell (Contact has no fixed scroll-shell to anchor
        // it), so its geometry is momentarily wrong and this would set a bad
        // inline opacity:0 that sticks after the pan. Skip — CSS hides it during
        // the pan and the per-tick poll re-runs this once the route settles.
        // About / project pages keep a viewport-sized #route-shell during their
        // pan, so their geometry is correct — they must NOT skip.
        if (routeClass === "contact-page" && /route-pan|route-leaving/.test(document.body.className)) {
          return;
        }

        const viewportHeight = scrollRoot.clientHeight;
        const scrollHeight = scrollRoot.scrollHeight || 0;
        const scrollTop = scrollRoot.scrollTop || 0;
        const maxScroll = Math.max(scrollHeight - viewportHeight, 0);
        const trackHeight = track.clientHeight;

        if (trackHeight <= 0 || maxScroll <= 0) {
          indicator.style.opacity = "0";
          thumb.style.opacity = "0";
          thumb.style.height = "72px";
          thumb.style.transform = "translate3d(0, 0, 0)";
          if (progressLabel) {
            progressLabel.textContent = "00";
          }
          return;
        }

        indicator.style.opacity = String(baseOpacity);
        const thumbHeight = Math.min(trackHeight, Math.max((viewportHeight / scrollHeight) * trackHeight, minThumbHeight));
        const travel = Math.max(trackHeight - thumbHeight, 0);
        const progress = Math.min(Math.max(scrollTop / maxScroll, 0), 1);
        const offset = Math.round(travel * progress);

        thumb.style.opacity = "1";
        thumb.style.height = `${Math.round(thumbHeight)}px`;
        thumb.style.transform = `translate3d(0, ${offset}px, 0)`;
        if (progressLabel) {
          progressLabel.textContent = String(Math.round(progress * 100)).padStart(2, "0");
        }
      };

      projectScrollIndicatorHandler = updateIndicator;
      projectScrollIndicatorResizeHandler = updateIndicator;
      projectScrollIndicatorPointerDownHandler = (event) => {
        if (!document.body.classList.contains(routeClass)) {
          return;
        }

        event.preventDefault();
        const trackRect = track.getBoundingClientRect();
        const currentThumbHeight = thumb.getBoundingClientRect().height || 72;
        const maxScroll = Math.max((scrollRoot.scrollHeight || 0) - scrollRoot.clientHeight, 0);
        if (trackRect.height <= 0 || maxScroll <= 0) {
          return;
        }

        const thumbRect = thumb.getBoundingClientRect();
        const pointerOffset = event.clientY - thumbRect.top;

        const syncFromPointer = (clientY) => {
          const travel = Math.max(trackRect.height - currentThumbHeight, 0);
          if (travel <= 0) {
            scrollRoot.scrollTop = 0;
            return;
          }

          const nextOffset = Math.min(Math.max(clientY - trackRect.top - pointerOffset, 0), travel);
          const progress = nextOffset / travel;
          scrollRoot.scrollTop = progress * maxScroll;
          updateIndicator();
        };

        syncFromPointer(event.clientY);

        projectScrollIndicatorPointerMoveHandler = (moveEvent) => {
          moveEvent.preventDefault();
          syncFromPointer(moveEvent.clientY);
        };

        projectScrollIndicatorPointerUpHandler = () => {
          window.removeEventListener("pointermove", projectScrollIndicatorPointerMoveHandler);
          window.removeEventListener("pointerup", projectScrollIndicatorPointerUpHandler);
          window.removeEventListener("pointercancel", projectScrollIndicatorPointerUpHandler);
          projectScrollIndicatorPointerMoveHandler = null;
          projectScrollIndicatorPointerUpHandler = null;
        };

        window.addEventListener("pointermove", projectScrollIndicatorPointerMoveHandler, { passive: false });
        window.addEventListener("pointerup", projectScrollIndicatorPointerUpHandler, { passive: true });
        window.addEventListener("pointercancel", projectScrollIndicatorPointerUpHandler, { passive: true });
      };

      getScrollIndicatorEventTarget(scrollRoot).addEventListener("scroll", projectScrollIndicatorHandler, { passive: true });
      window.addEventListener("resize", projectScrollIndicatorResizeHandler, { passive: true });
      indicator.addEventListener("pointerdown", projectScrollIndicatorPointerDownHandler);
      updateIndicator();
      let lastScrollTop = scrollRoot.scrollTop || 0;
      let lastScrollHeight = scrollRoot.scrollHeight || 0;
      let lastViewportHeight = scrollRoot.clientHeight || 0;
      const watchIndicatorState = () => {
        const isContact = document.body.classList.contains("contact-page");
        if (!document.body.classList.contains("project-page") && !isContact) {
          return;
        }

        const nextScrollTop = scrollRoot.scrollTop || 0;
        const nextScrollHeight = scrollRoot.scrollHeight || 0;
        const nextViewportHeight = scrollRoot.clientHeight || 0;

        // Contact's scroller is the document, whose geometry does not change after
        // a pan settles — so change-detection would never re-show the indicator
        // that was hidden during the pan. Re-run every tick for Contact (cheap;
        // updateIndicator no-ops when values are unchanged).
        if (
          isContact
          || nextScrollTop !== lastScrollTop
          || nextScrollHeight !== lastScrollHeight
          || nextViewportHeight !== lastViewportHeight
        ) {
          lastScrollTop = nextScrollTop;
          lastScrollHeight = nextScrollHeight;
          lastViewportHeight = nextViewportHeight;
          updateIndicator();
        }
      };
      projectScrollIndicatorInterval = window.setInterval(watchIndicatorState, 50);
      window.setTimeout(updateIndicator, 120);
      window.setTimeout(updateIndicator, 320);
    }

    function scheduleProjectScrollIndicatorSetup() {
      const runSetup = () => {
        if (
          !document.body.classList.contains("project-page")
          && !document.body.classList.contains("about-page")
          && !document.body.classList.contains("contact-page")
        ) {
          return;
        }

        setupProjectScrollIndicator();
      };

      runSetup();
      requestAnimationFrame(() => {
        requestAnimationFrame(runSetup);
      });
      window.setTimeout(runSetup, 120);
      window.setTimeout(runSetup, 420);

      if (pageStyleLink && !pageStyleLink.disabled) {
        pageStyleLink.addEventListener("load", runSetup, { once: true });
      }

      waitForWindowLoad().then(runSetup);
    }

    function bindTitleGlitch() {
      const titleGlitch = document.querySelector(".title-glitch");
      if (!titleGlitch) return;
      let titleGlitchTouchTimer = 0;

      const updateGlitchPointer = (event) => {
        const bounds = titleGlitch.getBoundingClientRect();
        const x = event.clientX - bounds.left;
        const y = event.clientY - bounds.top;
        titleGlitch.style.setProperty("--mx", `${x}px`);
        titleGlitch.style.setProperty("--my", `${y}px`);
      };

      const triggerTouchGlitch = (event) => {
        updateGlitchPointer(event);
        window.clearTimeout(titleGlitchTouchTimer);
        titleGlitch.classList.remove("is-touch-glitch");
        void titleGlitch.offsetWidth;
        titleGlitch.classList.add("is-touch-glitch");
        titleGlitchTouchTimer = window.setTimeout(() => {
          titleGlitch.classList.remove("is-touch-glitch");
        }, 920);
      };

      titleGlitch.addEventListener("pointerenter", updateGlitchPointer);
      titleGlitch.addEventListener("pointermove", updateGlitchPointer);
      titleGlitch.addEventListener("pointerdown", triggerTouchGlitch);
      titleGlitch.addEventListener("pointerleave", () => {
        titleGlitch.style.removeProperty("--mx");
        titleGlitch.style.removeProperty("--my");
      });
    }

    let homeTitleIntroFailsafe = 0;

    function prepareHomeTitleIntro({ delayed = false } = {}) {
      const titleGlitch = document.querySelector(".title-glitch");
      const heroSubtitle = document.querySelector(".hero-subtitle");
      if (!titleGlitch || !heroSubtitle) return;

      [titleGlitch, heroSubtitle].forEach((node) => {
        node.classList.remove("is-title-visible");
        node.classList.add("title-intro-pending");
      });

      window.clearTimeout(homeTitleIntroFailsafe);
      if (!delayed) {
        requestAnimationFrame(() => {
          revealHomeTitleIntro();
        });
      } else {
        // Failsafe: a delayed reveal is driven by the globe render loop. If WebGL is slow
        // or fails to initialise, that loop never fires — leaving the hero name blank, a
        // hard fail for first impressions. Force the reveal after a grace period so the
        // name is never permanently hidden. No-ops if the normal reveal already ran.
        homeTitleIntroFailsafe = window.setTimeout(() => {
          const pendingTitle = document.querySelector(".title-glitch.title-intro-pending");
          // Don't fire the failsafe while we're in Portfolio focus (the big planet):
          // there the title is INTENTIONALLY kept pending/hidden, so revealing it
          // would play the enter animation (name appears) and then home-title-exit
          // hides it again — an intermittent name "flash" after ~3s on the planet.
          // The return-to-home path re-arms this failsafe with focus already off.
          if (pendingTitle && !document.body.classList.contains("home-projects-focus")) {
            revealHomeTitleIntro();
          }
        }, 3000);
      }
    }

    function prepareExploreActionIntro() {
      const exploreAction = document.querySelector(".globe-action");
      if (!exploreAction) return;
      exploreAction.classList.add("globe-action-pending");
      exploreAction.classList.remove("is-globe-action-visible");
    }

    function revealHomeTitleIntro() {
      window.clearTimeout(homeTitleIntroFailsafe);
      const titleGlitch = document.querySelector(".title-glitch");
      const heroSubtitle = document.querySelector(".hero-subtitle");
      if (!titleGlitch || !heroSubtitle) return;

      [titleGlitch, heroSubtitle].forEach((node) => {
        node.classList.remove("is-title-visible");
      });

      void titleGlitch.offsetWidth;
      void heroSubtitle.offsetWidth;

      [titleGlitch, heroSubtitle].forEach((node) => {
        node.classList.remove("title-intro-pending");
        node.classList.add("is-title-visible");
      });
    }

    function revealExploreActionIntro() {
      const exploreAction = document.querySelector(".globe-action");
      if (!exploreAction) return;
      exploreAction.classList.remove("globe-action-pending");
      exploreAction.classList.add("is-globe-action-visible");
    }

    function bindContactForm() {
      const mailForm = document.querySelector("[data-mail-form]");
      if (!mailForm || mailForm.dataset.mailBound === "true") return;
      mailForm.dataset.mailBound = "true";

      const statusElement = mailForm.querySelector("[data-form-status]");
      const submitButton = mailForm.querySelector(".contact-submit");
      const submitLabel = submitButton ? submitButton.querySelector(".contact-submit-label") : null;
      let submitLabelResetTimer = 0;

      mailForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        window.clearTimeout(submitLabelResetTimer);

        const formData = new FormData(mailForm);
        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const phone = String(formData.get("phone") || "").trim();
        const message = String(formData.get("message") || "").trim();
        const company = String(formData.get("company") || "").trim();
        const website = String(formData.get("website") || "").trim();

        if (!mailForm.reportValidity()) {
          return;
        }

        let sentSuccessfully = false;

        if (submitButton) {
          submitButton.disabled = true;
          submitButton.classList.add("is-sending");
        }
        if (submitLabel) {
          submitLabel.textContent = getContactFormMessage("sending");
        }
        setContactFormStatus(statusElement, "sending", "sending");

        try {
          const response = await fetch("/api/contact", {
            method: "POST",
            headers: {
              "Accept": "application/json",
              "Content-Type": "application/json"
            },
            body: JSON.stringify({ name, email, phone, message, company, website })
          });
          const responseData = await parseContactFormResponse(response);

          if (!response.ok || responseData.ok === false) {
            const messageKey = responseData.error === "not_configured" ? "notConfigured" : "error";
            setContactFormStatus(statusElement, messageKey, "error");
            return;
          }

          mailForm.reset();
          sentSuccessfully = true;
          setContactFormStatus(statusElement, "success", "success");
          if (submitLabel) {
            submitLabel.textContent = getContactFormMessage("sent");
            submitLabelResetTimer = window.setTimeout(() => {
              submitLabel.textContent = getContactFormMessage("send");
            }, 4200);
          }
        } catch {
          setContactFormStatus(statusElement, "error", "error");
        } finally {
          if (submitButton) {
            submitButton.disabled = false;
            submitButton.classList.remove("is-sending");
          }
          if (submitLabel && !sentSuccessfully) {
            submitLabel.textContent = getContactFormMessage("send");
          }
        }
      });
    }

    function resetRouteBehaviors() {
      clearFooterRevealHandlers();
      clearProjectRevealHandlers();
      clearAboutMarkerAlignmentHandlers();
      clearProjectPullRefreshFallback();
      clearHomeMobileScrollState();
      clearMobilePlanetHeroScroll();
      teardownProjectScrollIndicator();
    }

    return {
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
      setupProjectPullRefreshFallback,
      setupProjectFooterReveal,
      setupRevealBlocks,
      suppressGridLinesFlashOnce,
      setupMobilePlanetHeroScroll
    };
  }

  window.SitePageBehaviors = {
    create: createSitePageBehaviors
  };
})();
