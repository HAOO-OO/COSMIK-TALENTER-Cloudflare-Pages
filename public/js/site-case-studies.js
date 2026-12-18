(function () {
  const siteContent = window.SiteContent;

  if (!siteContent || !siteContent.routeTemplates || !siteContent.translations) {
    return;
  }

  const PROJECT_BODY_CLASS = "project-page project-page-dark";
  const PROJECT_PAGE_STYLE = "project.css?v=ef80cb041249008d";
  const PROJECT_THEME_COLOR = "#050608";
  const renderProjectShell = (footer) => `
    <p class="corner-text corner-text-left project-corner-left corner-text-deferred" data-i18n="cornerLeft">Reach
perfection</p>
    <div class="bottom-logo footer-mark-deferred">
      <img class="bottom-logo-base" src="assets/temporary-logo-white.svg" alt="Logo" width="36" height="36" decoding="async">
      <span class="bottom-logo-layer bottom-logo-layer-a" aria-hidden="true"></span>
      <span class="bottom-logo-layer bottom-logo-layer-b" aria-hidden="true"></span>
      <span class="bottom-logo-layer bottom-logo-layer-c" aria-hidden="true"></span>
    </div>
    <div class="site-legal" aria-label="Legal">
      <span class="site-legal-mark"><span class="site-legal-symbol" aria-hidden="true">&copy;</span><span class="site-legal-copy" data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span></span>
      <span class="site-legal-sep" aria-hidden="true">&bull;</span>
      <a class="site-legal-link" href="/privacy.html">
        <span class="site-legal-link-line" aria-hidden="true"></span>
        <span class="site-legal-link-label" data-i18n="privacyLink">Privacy Policy</span>
      </a>
    </div>
    <div class="project-scroll-indicator" aria-hidden="true">
      <span class="project-scroll-indicator-label">Scroll</span>
      <span class="project-scroll-indicator-track"></span>
      <span class="project-scroll-indicator-thumb"></span>
      <span class="project-scroll-indicator-progress">00</span>
    </div>
    <p class="corner-text corner-text-right project-corner-right corner-text-deferred" data-i18n="projectFooter">${escapeHtml(footer)}</p>
  `;

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function createDataText(lines, accent) {
    return [...lines, accent || ""].join(" ").replace(/\s+/g, " ").trim();
  }

  function createImageStyle(media) {
    const styleParts = [`--project-glitch-image: url('${media.src}')`];

    if (media.position) {
      styleParts.push(`--project-glitch-position: ${media.position}`);
      styleParts.push(`--project-media-position: ${media.position}`);
    }

    if (media.frameWidth) {
      styleParts.push(`--project-frame-max-width: ${media.frameWidth}`);
    }

    return escapeHtml(styleParts.join("; "));
  }

  function renderHeroHeading(hero) {
    const lines = hero.titleLines || [];
    const accent = hero.titleAccent || "";
    const dataText = escapeHtml(createDataText(lines, accent));
    const logoMarkup = hero.logoSrc
      ? `
        <span class="glitch-heading-line project-title-logo-line">
          <img
            class="project-title-logo${hero.logoClass ? ` ${escapeHtml(hero.logoClass)}` : ""}"
            src="${escapeHtml(hero.logoSrc)}"
            alt="${escapeHtml(hero.logoAlt || "")}"
            width="${hero.logoSize?.[0] ?? 156}"
            height="${hero.logoSize?.[1] ?? 121}"
            loading="eager"
            decoding="async"
            style="width: var(--project-title-logo-width, clamp(108px, 12vw, 156px)); height: auto; display: block;"
          >
        </span>
      `
      : "";

    return `
      <h1 class="project-contact-heading glitch-heading" data-text="${dataText}">
        ${logoMarkup}
        ${lines.map((line, index) => {
          const key = `projectHeroTitleLine${index + 1}`;

          if (accent && index === lines.length - 1) {
            return `
              <span class="glitch-heading-line glitch-heading-line-inline">
                <span data-i18n="${key}">${escapeHtml(line)}</span>
                <span class="glitch-heading-muted" data-i18n="projectHeroTitleAccent">${escapeHtml(accent)}</span>
              </span>
            `;
          }

          return `<span class="glitch-heading-line" data-i18n="${key}">${escapeHtml(line)}</span>`;
        }).join("")}
      </h1>
    `;
  }

  function renderSectionHeading(lines, keyPrefix) {
    const dataText = escapeHtml(createDataText(lines || []));

    return `
      <h2 class="project-section-title glitch-heading" data-text="${dataText}">
        ${(lines || []).map((line, index) => `
          <span class="glitch-heading-line" data-i18n="${keyPrefix}${index + 1}">${escapeHtml(line)}</span>
        `).join("")}
      </h2>
    `;
  }

  function renderHeroMedia(media) {
    if (media.portraitSrc) {
      return `<div class="project-hero-media project-hero-media-main project-hero-responsive-video">
          <video class="project-hero-video project-glitch-media-base" controls data-lazy-play muted playsinline preload="none" aria-label="${escapeHtml(media.alt)}">
            <source media="(max-width: 991px)" src="${escapeHtml(media.portraitSrc)}" type="video/mp4">
            <source src="${escapeHtml(media.src)}" type="video/mp4">
          </video>
        </div>`;
    }

    if (media.type === "video") {
      const posterAttr = media.poster ? ` poster="${escapeHtml(media.poster)}"` : "";

      return `
        <div class="project-hero-media project-hero-media-main project-glitch-media project-glitch-media-video">
          <div class="project-glitch-layer project-glitch-layer-a" aria-hidden="true">
            <video class="project-glitch-clone" data-lazy-play muted loop playsinline preload="none" tabindex="-1"${posterAttr}>
              <source src="${escapeHtml(media.src)}" type="video/mp4">
            </video>
          </div>
          <div class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></div>
          <div class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></div>
          <div class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></div>
          <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
          <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
          <video class="project-hero-video project-glitch-media-base" data-lazy-play muted loop playsinline preload="none" aria-label="${escapeHtml(media.alt || "")}"${posterAttr}>
            <source src="${escapeHtml(media.src)}" type="video/mp4">
          </video>
        </div>
      `;
    }

    return `
      <figure class="project-hero-media project-hero-media-main project-glitch-media project-glitch-media-image" style="${createImageStyle(media)}">
        <span class="project-glitch-layer project-glitch-layer-a" aria-hidden="true"></span>
        <span class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></span>
        <span class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></span>
        <span class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></span>
        <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
        <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
        <img class="project-glitch-media-base" src="${escapeHtml(media.src)}" alt="${escapeHtml(media.alt || "")}" loading="eager" decoding="async">
      </figure>
    `;
  }

  function renderStats(stats) {
    return (stats || []).map((item, index) => `
      <div class="project-stat">
        <span class="project-stat-label" data-i18n="projectStatLabel${index + 1}">${escapeHtml(item.label)}</span>
        <span class="project-stat-value" data-i18n="projectStatValue${index + 1}">${escapeHtml(item.value)}</span>
      </div>
    `).join("");
  }

  function renderValues(items) {
    return `<ul class="hoood-values">${items.map((item, index) => `
          <li>
            <span class="hoood-value-mark" aria-hidden="true"></span>
            <strong data-i18n="hooodValueTitle${index + 1}">${escapeHtml(item.title)}</strong>
            <span data-i18n="hooodValueCopy${index + 1}">${escapeHtml(item.copy)}</span>
          </li>`).join("")}
        </ul>`;
  }

  function renderDetailRows(items, labelPrefix, valuePrefix) {
    return (items || []).map((item, index) => `
      <div class="project-detail-row">
        <span class="project-detail-label" data-i18n="${labelPrefix}${index + 1}">${escapeHtml(item.label)}</span>
        ${item.values ? renderValues(item.values) : `<span class="project-detail-value" data-i18n="${valuePrefix}${index + 1}">${escapeHtml(item.value)}</span>`}
      </div>
    `).join("");
  }

  function renderMarksSection(marks) {
    if (!marks || !Array.isArray(marks.items) || !marks.items.length) {
      return "";
    }

    if (marks.systemMap) {
      return `
        <section class="project-venues swag-system-map-section reveal-block">
          <div class="project-content-shell project-content-shell-rail">
            <div class="project-copy-column">
              <div class="project-section-head">
                <span class="project-contact-kicker" data-i18n="projectMarksKicker">${escapeHtml(marks.kicker)}</span>
              </div>
              <div class="swag-system-map" aria-label="${escapeHtml(marks.systemMap.aria || marks.kicker)}">
                <div class="swag-system-orbit swag-system-orbit-top">
                  ${renderSwagSystemNode(marks.systemMap.nodes.live, "swagSystemLive", "swag-system-node-secondary")}
                </div>
                <div class="swag-system-connector-vertical" aria-hidden="true"></div>
                <div class="swag-system-row swag-system-row-core">
                  ${renderSwagSystemNode(marks.systemMap.nodes.marketplace, "swagSystemMarketplace", "swag-system-node-side")}
                  <span class="swag-system-connector swag-system-connector-horizontal" aria-hidden="true"></span>
                  ${renderSwagSystemNode(marks.systemMap.nodes.core, "swagSystemCore", "swag-system-node-core")}
                  <span class="swag-system-connector swag-system-connector-horizontal" aria-hidden="true"></span>
                  ${renderSwagSystemNode(marks.systemMap.nodes.creator, "swagSystemCreator", "swag-system-node-side")}
                </div>
                <div class="swag-system-connector-vertical" aria-hidden="true"></div>
                <div class="swag-system-row swag-system-row-support">
                  ${renderSwagSystemNode(marks.systemMap.nodes.rewards, "swagSystemRewards", "swag-system-node-secondary")}
                  <span class="swag-system-connector swag-system-connector-horizontal" aria-hidden="true"></span>
                  ${renderSwagSystemNode(marks.systemMap.nodes.community, "swagSystemCommunity", "swag-system-node-secondary")}
                  <span class="swag-system-connector swag-system-connector-horizontal" aria-hidden="true"></span>
                  ${renderSwagSystemNode(marks.systemMap.nodes.swaggy, "swagSystemSwaggy", "swag-system-node-secondary")}
                </div>
              </div>
            </div>
          </div>
        </section>
      `;
    }

    const logosOnly = marks.items.every((item) => item && typeof item === "object" && item.logoSrc);

    return `
      <section class="project-venues reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="projectMarksKicker">${escapeHtml(marks.kicker)}</span>
            </div>
            <div class="project-venues-grid${logosOnly ? " project-venues-grid-logos-only" : ""}">
              ${marks.items.map((item, index) => `
                <div
                  class="project-venue-mark${item && typeof item === "object" && item.logoSrc ? " project-venue-mark-has-logo" : ""}"
                  ${item && typeof item === "object" && item.logoSrc
                    ? `aria-label="${escapeHtml(item.logoAlt || item.label || "")}"`
                    : `data-i18n="projectMark${index + 1}"`}
                >
                  ${item && typeof item === "object" && item.logoSrc
                    ? `
                      <img
                        class="project-venue-mark-logo${item.logoClass ? ` ${escapeHtml(item.logoClass)}` : ""}"
                        src="${escapeHtml(item.logoSrc)}"
                        alt="${escapeHtml(item.logoAlt || item.label || "")}"
                        loading="lazy"
                        decoding="async"
                      >
                    `
                    : escapeHtml(item && typeof item === "object" ? item.label : item)}
                </div>
              `).join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderRecognitionSection(recognition) {
    if (!recognition || !Array.isArray(recognition.items) || !recognition.items.length) {
      return "";
    }

    return `
      <section class="project-recognition reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="projectRecognitionKicker">${escapeHtml(recognition.kicker)}</span>
            </div>
            <div class="project-recognition-list">
              ${recognition.items.map((item, index) => `
                <article class="project-recognition-item">
                  <h3 data-i18n="projectRecognitionVenue${index + 1}">${escapeHtml(item.venue)}</h3>
                  <p data-i18n="projectRecognitionBody${index + 1}">${escapeHtml(item.body)}</p>
                  <ul>
                    ${(item.entries || []).map((entry, entryIndex) => `
                      <li data-i18n="projectRecognitionItem${index + 1}${entryIndex + 1}">${escapeHtml(entry)}</li>
                    `).join("")}
                  </ul>
                </article>
              `).join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderFrameworkItems(items) {
    return (items || []).map((item, index) => {
      const itemNumber = String(index + 1).padStart(2, "0");

      return `
        <article class="project-framework-item">
          <span class="project-framework-index">${itemNumber}</span>
          <h3 data-i18n="projectFrameworkItem${index + 1}Title">${escapeHtml(item.title)}</h3>
          <p data-i18n="projectFrameworkItem${index + 1}Body">${escapeHtml(item.body)}</p>
        </article>
      `;
    }).join("");
  }

  function renderGalleryCard(item, extraClasses = "") {
    const imageClass = item.imageClass
      ? `${escapeHtml(item.imageClass)} project-glitch-media-base`
      : "project-glitch-media-base";
    const cardClassName = ["project-gallery-card", "project-glitch-media", "project-glitch-media-image", extraClasses]
      .filter(Boolean)
      .join(" ");

    return `
      <figure class="${cardClassName}" style="${createImageStyle(item)}">
        <span class="project-glitch-layer project-glitch-layer-a" aria-hidden="true"></span>
        <span class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></span>
        <span class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></span>
        <span class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></span>
        <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
        <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
        <img class="${imageClass}" src="${escapeHtml(item.src)}" alt="${escapeHtml(item.alt || "")}" loading="lazy" decoding="async">
      </figure>
    `;
  }

  function renderGalleryItems(items) {
    return (items || []).map((item) => {
      if (item.type === "demo") {
        return `<div class="project-gallery-media-band reveal-block">
          <iframe class="project-mobile-demo" data-lazy-src="${escapeHtml(item.src)}" title="${escapeHtml(item.title)}" loading="lazy"></iframe>
        </div>`;
      }
      if (item.layout === "pair" && Array.isArray(item.items) && item.items.length === 2) {
        const shellStyles = [];
        if (item.frameWidth) {
          shellStyles.push(`--project-frame-max-width: ${item.frameWidth}`);
        }

        return `
          <div class="project-gallery-media-band project-gallery-media-band-pair reveal-block">
            <div class="project-gallery-pair-shell"${shellStyles.length ? ` style="${escapeHtml(shellStyles.join("; "))}"` : ""}>
              ${item.items.map((pairItem, index) => renderGalleryCard(
                pairItem,
                `project-gallery-card-pair project-gallery-card-pair-${index + 1}`
              )).join("")}
            </div>
          </div>
        `;
      }

      return `
        <div class="project-gallery-media-band reveal-block">
          ${renderGalleryCard(item, "project-gallery-card-full")}
        </div>
      `;
    }).join("");
  }

  function renderGalleryFocus(content, i18nPrefix = "projectGalleryFocus") {
    if (!content || !content.kicker || !content.href || !content.label) {
      return "";
    }

    return `
      <div class="project-gallery-focus reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-gallery-focus-nav">
              <p class="project-gallery-focus-title" data-i18n="${escapeHtml(i18nPrefix)}Kicker">
                <span class="project-explore-link-label">${escapeHtml(content.kicker)}</span>
              </p>
              <a
                class="project-explore-link project-explore-link-next project-gallery-focus-url"
                href="${escapeHtml(content.href)}"
                target="_blank"
                rel="noreferrer noopener"
                data-i18n="${escapeHtml(i18nPrefix)}Label"
              >
                <span class="project-explore-link-label">${escapeHtml(content.label)}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderFortunasIdentitySection(content, i18nPrefix = "projectFortunas") {
    if (!content || !content.logoSrc || !Array.isArray(content.variations) || !content.variations.length) {
      return "";
    }

    const typography = content.typography || {};
    const renderVariation = (variation) => `
      <img
        class="project-fortunas-variation"
        src="${escapeHtml(variation.src)}"
        alt="${escapeHtml(variation.alt || "")}"
        loading="lazy"
        decoding="async"
      >
    `;

    return `
      <div class="project-fortunas-identity reveal-block">
        <div class="project-fortunas-logo-hero">
          <img
            src="${escapeHtml(content.logoSrc)}"
            alt="${escapeHtml(content.logoAlt || "")}"
            width="1000"
            height="1000"
            loading="lazy"
            decoding="async"
          >
        </div>

        <span class="project-brand-divider" aria-hidden="true"></span>

        <section class="project-fortunas-variations">
          <p class="project-brand-label" data-i18n="${escapeHtml(i18nPrefix)}VariationLabel">${escapeHtml(content.variationLabel || "01. Logo variations")}</p>
          <div class="project-fortunas-variation-grid">
            ${content.variations.map(renderVariation).join("")}
          </div>
        </section>

        <span class="project-brand-divider" aria-hidden="true"></span>

        <section class="project-fortunas-type">
          <p class="project-brand-label" data-i18n="${escapeHtml(i18nPrefix)}TypographyLabel">${escapeHtml(typography.label || "02. Typography")}</p>
          <div class="project-brand-type-grid">
            <div class="project-brand-type-sample" aria-hidden="true">Aa</div>
            <div class="project-brand-type-specimen">
              <p class="project-brand-type-name" data-i18n="${escapeHtml(i18nPrefix)}Typeface">${escapeHtml(typography.typeface || "Averia Serif")}</p>
              <p class="project-brand-type-letters" aria-label="${escapeHtml(typography.typeface || "Averia Serif")} alphabet sample">
                ABCDEFGHIJKLMN<br>
                OPQRSTUVWXYZ<br>
                0123456789
              </p>
              <p class="project-brand-type-meta">
                <span data-i18n="${escapeHtml(i18nPrefix)}Weight">${escapeHtml(typography.weight || "Regular")}</span>
                <span data-i18n="${escapeHtml(i18nPrefix)}Case">${escapeHtml(typography.caseLabel || "All caps")}</span>
              </p>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderSwagSystemNode(node, i18nPrefix, className) {
    return `
      <article class="swag-system-node ${className}">
        <h3 data-i18n="${i18nPrefix}Title">${escapeHtml(node.title)}</h3>
        <p data-i18n="${i18nPrefix}Body">${escapeHtml(node.body)}</p>
      </article>
    `;
  }

  function renderOrchardIdentitySection(content, i18nPrefix = "projectOrchard") {
    if (!content || !content.logoSrc) {
      return "";
    }

    const typography = content.typography || {};

    return `
      <div class="project-fortunas-identity project-orchard-identity reveal-block">
        <div class="project-fortunas-logo-hero project-orchard-logo-hero">
          <img
            class="project-orchard-logo"
            src="${escapeHtml(content.logoSrc)}"
            alt="${escapeHtml(content.logoAlt || "")}"
            width="1000"
            height="1000"
            loading="lazy"
            decoding="async"
          >
        </div>

        <span class="project-brand-divider" aria-hidden="true"></span>

        <section class="project-fortunas-type project-orchard-type">
          <p class="project-brand-label" data-i18n="${escapeHtml(i18nPrefix)}TypographyLabel">${escapeHtml(typography.label || "01. Typography")}</p>
          <div class="project-brand-type-grid">
            <div class="project-brand-type-sample" aria-hidden="true">Aa</div>
            <div class="project-brand-type-specimen">
              <p class="project-brand-type-name" data-i18n="${escapeHtml(i18nPrefix)}Typeface">${escapeHtml(typography.typeface || "Cormorant Garamond")}</p>
              <p class="project-brand-type-letters" aria-label="${escapeHtml(typography.typeface || "Cormorant Garamond")} alphabet sample">
                ABCDEFGHIJKLMN<br>
                OPQRSTUVWXYZ<br>
                0123456789
              </p>
              <p class="project-brand-type-meta">
                <span data-i18n="${escapeHtml(i18nPrefix)}Weight">${escapeHtml(typography.weight || "Bold")}</span>
                <span data-i18n="${escapeHtml(i18nPrefix)}Case">${escapeHtml(typography.caseLabel || "Title case / uppercase")}</span>
              </p>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderBrandIdentitySection(content) {
    if (!content || !content.iconSrc || !content.wordmarkSrc) {
      return "";
    }

    const typography = content.typography || {};

    return `
      <div class="project-brand-identity reveal-block">
        <div class="project-brand-wordmark-hero">
          <img
            src="${escapeHtml(content.wordmarkSrc)}"
            alt="${escapeHtml(content.wordmarkAlt || "")}"
            width="976"
            height="111"
            loading="lazy"
            decoding="async"
          >
        </div>

        <span class="project-brand-divider" aria-hidden="true"></span>

        <div class="project-brand-grid">
          <section class="project-brand-cell project-brand-cell-icon">
            <p class="project-brand-label" data-i18n="projectBrandIdentityIconLabel">${escapeHtml(content.iconLabel || "01. Icon")}</p>
            <img
              class="project-brand-icon"
              src="${escapeHtml(content.iconSrc)}"
              alt="${escapeHtml(content.iconAlt || "")}"
              width="153"
              height="152"
              loading="lazy"
              decoding="async"
            >
          </section>

          <section class="project-brand-cell project-brand-cell-wordmark">
            <p class="project-brand-label" data-i18n="projectBrandIdentityWordmarkLabel">${escapeHtml(content.wordmarkLabel || "02. Wordmark")}</p>
            <img
              class="project-brand-wordmark"
              src="${escapeHtml(content.wordmarkSrc)}"
              alt="${escapeHtml(content.wordmarkAlt || "")}"
              width="976"
              height="111"
              loading="lazy"
              decoding="async"
            >
          </section>
        </div>

        <span class="project-brand-divider" aria-hidden="true"></span>

        <section class="project-brand-typography">
          <p class="project-brand-label" data-i18n="projectBrandIdentityTypographyLabel">${escapeHtml(typography.label || "03. Typography")}</p>
          <div class="project-brand-type-grid">
            <div class="project-brand-type-sample" aria-hidden="true">Aa</div>
            <div class="project-brand-type-specimen">
              <p class="project-brand-type-name" data-i18n="projectBrandIdentityTypeface">${escapeHtml(typography.typeface || "Adobe Devanagari")}</p>
              <p class="project-brand-type-letters" aria-label="${escapeHtml(typography.typeface || "Adobe Devanagari")} alphabet sample">
                ABCDEFGHIJKLMN<br>
                OPQRSTUVWXYZ<br>
                0123456789
              </p>
              <p class="project-brand-type-meta">
                <span data-i18n="projectBrandIdentityWeight">${escapeHtml(typography.weight || "Regular")}</span>
                <span data-i18n="projectBrandIdentityCase">${escapeHtml(typography.caseLabel || "All caps")}</span>
              </p>
            </div>
          </div>
        </section>
      </div>
    `;
  }

  function renderDrinksIconsSection(content) {
    if (!content || !Array.isArray(content.icons) || !content.icons.length) {
      return "";
    }

    return `
      <section class="project-drinks-icons">
        <div class="project-content-shell project-content-shell-rail reveal-block">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="projectDrinksIconsKicker">${escapeHtml(content.kicker)}</span>
            </div>
            <p class="project-overview-lead" data-i18n="projectDrinksIconsBody">${escapeHtml(content.body)}</p>
            <div class="project-drinks-icons-grid">
              ${content.icons.map((icon) => `
                <figure
                  class="project-drinks-icon"
                  aria-label="${escapeHtml(icon.label)}"
                  style="--icon-width: ${escapeHtml(icon.width)}; --icon-height: ${escapeHtml(icon.height)};"
                >
                  <img
                    src="${escapeHtml(icon.src)}"
                    alt="${escapeHtml(icon.label)}"
                    loading="lazy"
                    decoding="async"
                  >
                </figure>
              `).join("")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderFortunasWorkSection(content, galleryItems, i18nPrefix = "projectFortunas") {
    if (!content) {
      return "";
    }

    const sectionClass = i18nPrefix === "projectOrchard" ? "project-orchard-work" : "project-fortunas-row-work";

    return `
      <section class="project-gallery project-fortunas-work ${sectionClass}">
        <div class="project-content-shell project-content-shell-rail reveal-block">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="${escapeHtml(i18nPrefix)}Kicker">${escapeHtml(content.kicker)}</span>
            </div>
            ${renderGalleryIntro(content.intro, `${i18nPrefix}Intro`)}
          </div>
        </div>
        ${renderGalleryFocus(content.focus, `${i18nPrefix}Focus`)}
        <div class="project-gallery-media-band">
          ${content.identity && content.identity.layout === "orchard"
            ? renderOrchardIdentitySection(content.identity, i18nPrefix)
            : renderFortunasIdentitySection(content.identity, i18nPrefix)}
        </div>
        <div class="project-gallery-media-stack">
          ${renderGalleryItems(galleryItems)}
        </div>
      </section>
    `;
  }

  function renderOutcomeItems(items) {
    return (items || []).map((item, index) => `
      <p data-i18n="projectOutcomeItem${index + 1}">${escapeHtml(item)}</p>
    `).join("");
  }

  function renderGalleryIntro(intro, i18nPrefix = "projectGalleryIntro") {
    const introItems = Array.isArray(intro) ? intro : [intro];

    return `
      <div class="project-gallery-intro">
        ${introItems.filter(Boolean).map((item, index) => `
          <p class="project-overview-lead" data-i18n="${escapeHtml(i18nPrefix)}${index + 1}">${escapeHtml(item)}</p>
        `).join("")}
      </div>
    `;
  }

  function renderCreditsSection(credits) {
    if (!credits || !Array.isArray(credits.items) || !credits.items.length) {
      return "";
    }

    return `
      <section class="project-overview project-credits reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="projectCreditsKicker">${escapeHtml(credits.kicker)}</span>
            </div>
            <div class="project-detail-table">
              ${renderDetailRows(credits.items, "projectCreditLabel", "projectCreditValue")}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderExploreSection(explore) {
    const leftLink = explore.previous || {
      href: explore.href || "/#portfolio",
      label: explore.link,
      i18nKey: "projectExploreLink"
    };
    const rightLink = explore.next || null;

    return `
      <section class="project-explore reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <nav class="project-explore-nav" aria-label="Project navigation">
              <a
                class="project-explore-link project-explore-link-prev"
                href="${escapeHtml(leftLink.href)}"
                data-i18n="${escapeHtml(leftLink.i18nKey || "projectExplorePrevious")}"
              >
                <span class="project-explore-link-label">${escapeHtml(leftLink.label)}</span>
              </a>
              ${rightLink ? `
                <a
                  class="project-explore-link project-explore-link-next"
                  href="${escapeHtml(rightLink.href)}"
                  data-i18n="${escapeHtml(rightLink.i18nKey || "projectExploreNext")}"
                >
                  <span class="project-explore-link-label">${escapeHtml(rightLink.label)}</span>
                </a>
              ` : ""}
            </nav>
          </div>
        </div>
      </section>
    `;
  }

  function renderSwagProblemSolution(content) {
    if (!content) {
      return "";
    }

    return `
      <section class="swag-problem-solution reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              ${content.titleLines ? renderSectionHeading(content.titleLines, "swagProblemHeading") : `<span class="project-contact-kicker" data-i18n="swagProblemKicker">${escapeHtml(content.kicker)}</span>`}
            </div>
            <div class="swag-problem-grid">
              <article class="swag-problem-item swag-problem-item-muted">
                <span class="swag-problem-index">01</span>
                <h3 data-i18n="swagProblemTitle">${escapeHtml(content.problem.title)}</h3>
                <p data-i18n="swagProblemBody">${escapeHtml(content.problem.body)}</p>
              </article>
              <article class="swag-problem-item">
                <span class="swag-problem-index">02</span>
                <h3 data-i18n="swagSolutionTitle">${escapeHtml(content.solution.title)}</h3>
                <p data-i18n="swagSolutionBody">${escapeHtml(content.solution.body)}</p>
              </article>
              ${content.opportunity ? `<article class="swag-problem-item swag-problem-item-wide">
                <span class="swag-problem-index">03</span>
                <h3 data-i18n="swagOpportunityTitle">${escapeHtml(content.opportunity.title)}</h3>
                <p data-i18n="swagOpportunityBody">${escapeHtml(content.opportunity.body)}</p>
              </article>` : ""}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderSwagPitchDeckSection(content) {
    if (!content || !content.imageSrc) {
      return "";
    }

    return `
      <section class="swag-pitch-deck reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="swagPitchKicker">${escapeHtml(content.kicker)}</span>
            </div>
            <p class="project-overview-lead" data-i18n="swagPitchIntro">${escapeHtml(content.intro)}</p>
            ${content.siteUrl && document.documentElement.lang === "en" ? `<div class="expansion-page-nav"><a href="${escapeHtml(content.siteUrl)}" target="_blank" rel="noopener noreferrer">Open PARDX.AI website &gt;</a></div>` : ""}
          </div>
        </div>
        <div class="swag-pitch-media-band">
          <figure class="swag-pitch-frame">
            <img src="${escapeHtml(content.imageSrc)}"${content.mobileImageSrc ? ` srcset="${escapeHtml(content.mobileImageSrc)} 960w, ${escapeHtml(content.imageSrc)} ${content.imageWidth}w" sizes="(max-width: 991px) 94vw, 85vw"` : ""} alt="${escapeHtml(content.imageAlt || content.kicker)}" width="${Number(content.imageWidth) || 1920}" height="${Number(content.imageHeight) || 840}" fetchpriority="high" decoding="async">
          </figure>
        </div>
      </section>
    `;
  }

  function renderSwagAppScreensSection(content) {
    if (!content || !content.imageSrc) {
      return "";
    }

    return `
      <section class="swag-app-screens reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="swagAppScreensKicker">${escapeHtml(content.kicker)}</span>
            </div>
            <p class="project-overview-lead" data-i18n="swagAppScreensIntro">${escapeHtml(content.intro)}</p>
          </div>
        </div>
        <div class="swag-app-screens-media-band">
          <figure class="swag-app-screens-frame">
            <img src="${escapeHtml(content.imageSrc)}" alt="${escapeHtml(content.imageAlt || content.kicker)}" width="${Number(content.imageWidth) || 1500}" height="${Number(content.imageHeight) || 2373}" loading="lazy" decoding="async">
          </figure>
        </div>
      </section>
    `;
  }

  // Generic, reusable "titled grid of {title, body} modules" section.
  // Same markup/classes as the always-on framework section, so it inherits all
  // styling + the animated reveal borders. Rendered as a sequence so a project
  // can declare several of these (e.g. Product Systems, Process, Platform Features).
  function renderProjectModuleItems(items, prefix) {
    return (items || []).map((item, index) => {
      const itemNumber = String(index + 1).padStart(2, "0");

      return `
        <article class="project-framework-item">
          <span class="project-framework-index">${itemNumber}</span>
          <h3 data-i18n="${prefix}Item${index + 1}Title">${escapeHtml(item.title)}</h3>
          <p data-i18n="${prefix}Item${index + 1}Body">${escapeHtml(item.body)}</p>
        </article>
      `;
    }).join("");
  }

  function renderProjectModules(modules, basePrefix) {
    return (modules || []).map((module, index) => {
      const prefix = `${basePrefix}${index + 1}`;

      return `
        <section class="project-framework project-module reveal-block">
          <div class="project-content-shell project-content-shell-rail">
            <div class="project-copy-column">
              ${module.kicker ? `<div class="project-section-head">
                <span class="project-contact-kicker" data-i18n="${prefix}Kicker">${escapeHtml(module.kicker)}</span>
              </div>` : ""}
              ${module.lead ? `<p class="project-overview-lead project-module-lead" data-i18n="${prefix}Lead">${escapeHtml(module.lead)}</p>` : ""}
              <div class="project-framework-grid">
                ${renderSectionHeading(module.titleLines, `${prefix}TitleLine`)}
                <div class="project-framework-list">
                  ${renderProjectModuleItems(module.items, prefix)}
                </div>
              </div>
            </div>
          </div>
        </section>
      `;
    }).join("");
  }

  // Generic "copy lead-in + full-bleed image stack" narrative section, reusing
  // the gallery system. Each entry pairs a locale copy block (kicker + intro)
  // with an image array from the definition (language-neutral), aligned by index.
  function renderProjectNarratives(narratives, galleries, basePrefix) {
    return (narratives || []).map((narrative, index) => {
      const prefix = `${basePrefix}${index + 1}`;
      const galleryItems = (galleries && galleries[index]) || [];

      return `
        <section class="project-gallery project-screen-narrative">
          <div class="project-content-shell project-content-shell-rail reveal-block">
            <div class="project-copy-column">
              <div class="project-section-head">
                <span class="project-contact-kicker" data-i18n="${prefix}Kicker">${escapeHtml(narrative.kicker)}</span>
              </div>
              ${renderGalleryIntro(narrative.intro, `${prefix}Intro`)}
            </div>
          </div>
          <div class="project-gallery-media-stack">
            ${renderGalleryItems(galleryItems)}
          </div>
        </section>
      `;
    }).join("");
  }

  function renderSwagPhoneMockup(item, index) {
    return `
      <article class="swag-phone-story">
        <div class="swag-phone-frame">
          <span class="swag-phone-notch" aria-hidden="true"></span>
          <div class="swag-phone-screen">
            <div class="swag-screen-status">
              <span data-i18n="swagMobileStatus${index + 1}">${escapeHtml(item.status)}</span>
              <span>${index + 1 < 10 ? `0${index + 1}` : index + 1}</span>
            </div>
            <div class="swag-screen-hero">
              <span data-i18n="swagMobileScreen${index + 1}">${escapeHtml(item.screen)}</span>
            </div>
            <div class="swag-screen-lines" aria-hidden="true">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <div class="swag-screen-action" data-i18n="swagMobileAction${index + 1}">${escapeHtml(item.action)}</div>
          </div>
        </div>
        <div class="swag-phone-copy">
          <span class="swag-problem-index">${index + 1 < 10 ? `0${index + 1}` : index + 1}</span>
          <h3 data-i18n="swagMobilePhaseTitle${index + 1}">${escapeHtml(item.title)}</h3>
          <p data-i18n="swagMobilePhaseBody${index + 1}">${escapeHtml(item.body)}</p>
        </div>
      </article>
    `;
  }

  function renderSwagMobileChapter(item, index) {
    if (!item) {
      return "";
    }

    const chapterNumber = item.number || `${index + 1 < 10 ? "0" : ""}${index + 1}`;
    const chapterIndex = index + 1;
    const additionalSlides = (item.additionalImages || []).map(image => `
                <img hidden src="${escapeHtml(image.src)}" alt="${escapeHtml(image.alt)}" width="${image.width}" height="${image.height}" loading="lazy" decoding="async">`).join("");
    const chapterNumberClass = `swag-mobile-chapter-${String(chapterNumber).toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

    const chapterClassName = ["swag-mobile-chapter", chapterNumberClass, item.imageLayout === "screenshot" ? "swag-mobile-chapter-screenshot" : "", item.visualSide === "right" ? "swag-mobile-chapter-visual-right" : "", "reveal-block"].filter(Boolean).join(" ");

    return `
      <section class="${chapterClassName}">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="swag-mobile-chapter-shell">
              <figure class="swag-mobile-chapter-visual"${additionalSlides ? ' data-chapter-gallery aria-live="polite"' : ""}>
                <img src="${escapeHtml(item.imageSrc)}"${/\/(ai-site-builder|product-angles)\.webp$/.test(item.imageSrc) ? ` srcset="${escapeHtml(item.imageSrc.replace(".webp", "-mobile.webp"))} 960w, ${escapeHtml(item.imageSrc)} 2280w" sizes="(max-width: 480px) 95vw, (max-width: 991px) 92vw, 75vw"` : ""} alt="${escapeHtml(item.imageAlt || item.title)}" width="${Number(item.imageWidth) || 1500}" height="${Number(item.imageHeight) || 1125}" loading="lazy" decoding="async">${additionalSlides}${additionalSlides ? `
                <button type="button" class="chapter-slide-prev chapter-arrow-hidden" aria-label="Previous screenshot"></button>
                <button type="button" class="chapter-slide-next" aria-label="Next screenshot"></button>` : ""}
              </figure>
              <div class="swag-mobile-chapter-copy">
                <div class="project-section-head">
                  <span class="project-contact-kicker" data-i18n="swagMobileChapter${chapterIndex}Number">${escapeHtml(chapterNumber)}</span>
                </div>
                <h3 data-i18n="swagMobileChapter${chapterIndex}Title">${escapeHtml(item.title)}</h3>
                <p data-i18n="swagMobileChapter${chapterIndex}Body">${escapeHtml(item.body)}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderSwagMobileExperience(content) {
    if (!content) {
      return "";
    }

    const mobileChapters = content.chapters || [];

    const intro = `
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="swagMobileKicker">${escapeHtml(content.kicker)}</span>
            </div>
            <div class="swag-mobile-head">
              ${renderSectionHeading(content.titleLines, "swagMobileTitleLine")}
              ${content.intro ? `<p class="project-overview-lead" data-i18n="swagMobileIntro">${escapeHtml(content.intro)}</p>` : ""}
            </div>
            ${content.creatorGallery ? '<div class="swag-mobile-proof-grid"><creator-photo-gallery></creator-photo-gallery></div>' : content.imageSrc ? `
              <div class="swag-mobile-proof-grid">
                <figure class="swag-mobile-proof-frame">
                  <img src="${escapeHtml(content.imageSrc)}" alt="${escapeHtml(content.imageAlt || "")}" width="${Number(content.imageWidth) || 1672}" height="${Number(content.imageHeight) || 1101}" loading="lazy" decoding="async">
                </figure>
              </div>
            ` : ""}
            ${content.creatorCases ? `
              <div class="project-section-head">
                <span class="project-contact-kicker" data-i18n="creatorCasesKicker">${escapeHtml(content.creatorCases.kicker)}</span>
              </div>
              <div class="swag-mobile-head">
                ${renderSectionHeading(content.creatorCases.titleLines, "creatorCasesTitleLine")}
              </div>
              <div class="swag-mobile-proof-grid creator-store-phones" data-chapter-gallery aria-label="Creator storefronts" aria-live="polite">
                ${content.creatorCases.stores.map((store, index) => `
                  <figure${index === 0 ? ' class="store-current"' : ""}>
                    <div class="creator-store-phone"><div class="creator-store-screen">
                      <div class="creator-store-status" aria-hidden="true"><b>9:41</b><span>▴ ▰</span></div>
                      <creator-store-viewport><iframe data-lazy-src="${escapeHtml(store.url)}" title="${escapeHtml(store.name)} storefront" loading="lazy"></iframe></creator-store-viewport>
                    </div></div>
                    <figcaption><a href="${escapeHtml(store.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(store.name)} <span aria-hidden="true">↗</span></a></figcaption>
                  </figure>
                `).join("")}
                <button type="button" class="chapter-slide-prev chapter-arrow-hidden" aria-label="Previous storefront"></button>
                <button type="button" class="chapter-slide-next" aria-label="Next storefront"></button>
              </div>
              <creator-directory><iframe class="hoood-creator-directory" title="Creator directory" data-lazy-src="/assets/portfolio/mmhc/creators/" loading="lazy"></iframe></creator-directory>
            ` : ""}
          </div>
        </div>
    `;

    return `
      <section class="swag-mobile-experience reveal-block">
        ${content.introAfterChapters ? "" : intro}
        ${content.conclusion ? `
          <div class="project-content-shell project-content-shell-rail reveal-block swag-mobile-proof-copy">
            <div class="project-copy-column">
              <div class="project-section-head">
                <span class="project-contact-kicker" data-i18n="swagMobileConclusionKicker">00</span>
              </div>
              ${renderGalleryIntro(content.conclusion, "swagMobileConclusion")}
            </div>
          </div>
        ` : ""}
        ${mobileChapters.map(renderSwagMobileChapter).join("")}
        ${content.introAfterChapters ? intro : ""}
        ${content.showCardSwap ? '<ai-card-stack></ai-card-stack>' : ''}
        ${renderSwagAppScreensSection(content.appScreens)}
      </section>
    `;
  }

  function addFortunasWorkDictionary(dictionary, content, i18nPrefix) {
    if (!content) {
      return;
    }

    dictionary[`${i18nPrefix}Kicker`] = content.kicker;
    (Array.isArray(content.intro) ? content.intro : [content.intro]).forEach((item, index) => {
      dictionary[`${i18nPrefix}Intro${index + 1}`] = item;
    });

    if (content.focus) {
      dictionary[`${i18nPrefix}FocusKicker`] = content.focus.kicker;
      dictionary[`${i18nPrefix}FocusLabel`] = content.focus.label;
    }

    if (content.identity) {
      const identity = content.identity;
      const typography = identity.typography || {};
      dictionary[`${i18nPrefix}VariationLabel`] = identity.variationLabel || "01. Logo variations";
      dictionary[`${i18nPrefix}TypographyLabel`] = typography.label || "02. Typography";
      dictionary[`${i18nPrefix}Typeface`] = typography.typeface || "Averia Serif";
      dictionary[`${i18nPrefix}Weight`] = typography.weight || "Regular";
      dictionary[`${i18nPrefix}Case`] = typography.caseLabel || "All caps";
    }
  }

  function addSwagDictionary(dictionary, content) {
    if (!content) {
      return;
    }

    if (content.problemSolution) {
      if (content.problemSolution.titleLines) {
        content.problemSolution.titleLines.forEach((line, index) => {
          dictionary[`swagProblemHeading${index + 1}`] = line;
        });
      } else {
        dictionary.swagProblemKicker = content.problemSolution.kicker;
      }
      dictionary.swagProblemTitle = content.problemSolution.problem.title;
      dictionary.swagProblemBody = content.problemSolution.problem.body;
      dictionary.swagSolutionTitle = content.problemSolution.solution.title;
      dictionary.swagSolutionBody = content.problemSolution.solution.body;
      if (content.problemSolution.opportunity) {
        dictionary.swagOpportunityTitle = content.problemSolution.opportunity.title;
        dictionary.swagOpportunityBody = content.problemSolution.opportunity.body;
      }
    }

    if (content.pitchDeck) {
      dictionary.swagPitchKicker = content.pitchDeck.kicker;
      dictionary.swagPitchIntro = content.pitchDeck.intro;
    }

    if (content.mobile) {
      dictionary.swagMobileKicker = content.mobile.kicker;
      dictionary.swagMobileIntro = content.mobile.intro;
      dictionary.swagMobileConclusionKicker = "00";
      (Array.isArray(content.mobile.conclusion) ? content.mobile.conclusion : [content.mobile.conclusion]).filter(Boolean).forEach((item, index) => {
        dictionary[`swagMobileConclusion${index + 1}`] = item;
      });
      (content.mobile.titleLines || []).forEach((line, index) => {
        dictionary[`swagMobileTitleLine${index + 1}`] = line;
      });
      if (content.mobile.creatorCases) {
        dictionary.creatorCasesKicker = content.mobile.creatorCases.kicker;
        content.mobile.creatorCases.titleLines.forEach((line, index) => {
          dictionary[`creatorCasesTitleLine${index + 1}`] = line;
        });
      }
      (content.mobile.chapters || []).forEach((item, index) => {
        dictionary[`swagMobileChapter${index + 1}Number`] = item.number || `${index + 1 < 10 ? "0" : ""}${index + 1}`;
        dictionary[`swagMobileChapter${index + 1}Title`] = item.title;
        dictionary[`swagMobileChapter${index + 1}Body`] = item.body;
      });
      if (content.mobile.appScreens) {
        dictionary.swagAppScreensKicker = content.mobile.appScreens.kicker;
        dictionary.swagAppScreensIntro = content.mobile.appScreens.intro;
      }
    }
  }

  function addProjectModuleDictionary(dictionary, modules, basePrefix) {
    (modules || []).forEach((module, index) => {
      const prefix = `${basePrefix}${index + 1}`;
      dictionary[`${prefix}Kicker`] = module.kicker;
      (module.titleLines || []).forEach((line, lineIndex) => {
        dictionary[`${prefix}TitleLine${lineIndex + 1}`] = line;
      });
      if (module.lead != null) {
        dictionary[`${prefix}Lead`] = module.lead;
      }
      (module.items || []).forEach((item, itemIndex) => {
        dictionary[`${prefix}Item${itemIndex + 1}Title`] = item.title;
        dictionary[`${prefix}Item${itemIndex + 1}Body`] = item.body;
      });
    });
  }

  function addProjectNarrativeDictionary(dictionary, narratives, basePrefix) {
    (narratives || []).forEach((narrative, index) => {
      const prefix = `${basePrefix}${index + 1}`;
      dictionary[`${prefix}Kicker`] = narrative.kicker;
      (Array.isArray(narrative.intro) ? narrative.intro : [narrative.intro]).filter(Boolean).forEach((item, itemIndex) => {
        dictionary[`${prefix}Intro${itemIndex + 1}`] = item;
      });
    });
  }

  function createProjectDictionary(content) {
    const dictionary = {
      projectFooter: content.footer,
      projectHeroKicker: content.hero.kicker,
      projectHeroTitleAccent: content.hero.titleAccent || "",
      projectOverviewKicker: content.overview?.kicker,
      projectOverviewLead: content.overview?.lead,
      projectFrameworkKicker: content.framework?.kicker,
      projectOutcomeKicker: content.outcomes?.kicker,
      projectExploreLink: content.explore.link
    };

    (content.hero.titleLines || []).forEach((line, index) => {
      dictionary[`projectHeroTitleLine${index + 1}`] = line;
    });

    (content.overview?.stats || []).forEach((item, index) => {
      dictionary[`projectStatLabel${index + 1}`] = item.label;
      dictionary[`projectStatValue${index + 1}`] = item.value;
    });

    (content.overview?.details || []).forEach((item, index) => {
      dictionary[`projectDetailLabel${index + 1}`] = item.label;
      if (item.values) {
        item.values.forEach((value, i) => {
          dictionary[`hooodValueTitle${i + 1}`] = value.title;
          dictionary[`hooodValueCopy${i + 1}`] = value.copy;
        });
      } else {
        dictionary[`projectDetailValue${index + 1}`] = item.value;
      }
    });

    if (content.marks && Array.isArray(content.marks.items) && content.marks.items.length) {
      dictionary.projectMarksKicker = content.marks.kicker;
      content.marks.items.forEach((item, index) => {
        dictionary[`projectMark${index + 1}`] = item && typeof item === "object" ? item.label : item;
      });
      if (content.marks.systemMap && content.marks.systemMap.nodes) {
        const systemKeys = [
          ["live", "swagSystemLive"],
          ["marketplace", "swagSystemMarketplace"],
          ["core", "swagSystemCore"],
          ["creator", "swagSystemCreator"],
          ["rewards", "swagSystemRewards"],
          ["community", "swagSystemCommunity"],
          ["swaggy", "swagSystemSwaggy"]
        ];
        systemKeys.forEach(([key, prefix]) => {
          const node = content.marks.systemMap.nodes[key];
          if (node) {
            dictionary[`${prefix}Title`] = node.title;
            dictionary[`${prefix}Body`] = node.body;
          }
        });
      }
    }

    if (content.recognition && Array.isArray(content.recognition.items) && content.recognition.items.length) {
      dictionary.projectRecognitionKicker = content.recognition.kicker;
      content.recognition.items.forEach((item, index) => {
        dictionary[`projectRecognitionVenue${index + 1}`] = item.venue;
        dictionary[`projectRecognitionBody${index + 1}`] = item.body;
        (item.entries || []).forEach((entry, entryIndex) => {
          dictionary[`projectRecognitionItem${index + 1}${entryIndex + 1}`] = entry;
        });
      });
    }

    if (content.gallery) {
      dictionary.projectGalleryKicker = content.gallery.kicker;
      dictionary.projectGalleryIntro = Array.isArray(content.gallery.intro) ? content.gallery.intro.join(" ") : content.gallery.intro;
      (Array.isArray(content.gallery.intro) ? content.gallery.intro : [content.gallery.intro]).forEach((item, index) => {
        dictionary[`projectGalleryIntro${index + 1}`] = item;
      });
    }

    if (content.gallery && content.gallery.focus) {
      dictionary.projectGalleryFocusKicker = content.gallery.focus.kicker;
      dictionary.projectGalleryFocusLabel = content.gallery.focus.label;
    }

    addFortunasWorkDictionary(dictionary, content.fortunasWork, "projectFortunas");
    addFortunasWorkDictionary(dictionary, content.orchardWork, "projectOrchard");
    addSwagDictionary(dictionary, content.swag);
    if (content.mobileIntro) addSwagDictionary(dictionary, { mobile: content.mobileIntro });

    if (content.gallery && content.gallery.brandIdentity) {
      const brandIdentity = content.gallery.brandIdentity;
      const typography = brandIdentity.typography || {};
      dictionary.projectBrandIdentityIconLabel = brandIdentity.iconLabel || "01. Icon";
      dictionary.projectBrandIdentityWordmarkLabel = brandIdentity.wordmarkLabel || "02. Wordmark";
      dictionary.projectBrandIdentityTypographyLabel = typography.label || "03. Typography";
      dictionary.projectBrandIdentityTypeface = typography.typeface || "Adobe Devanagari";
      dictionary.projectBrandIdentityWeight = typography.weight || "Regular";
      dictionary.projectBrandIdentityCase = typography.caseLabel || "All caps";
    }

    if (content.drinksIcons) {
      dictionary.projectDrinksIconsKicker = content.drinksIcons.kicker;
      dictionary.projectDrinksIconsBody = content.drinksIcons.body;
    }

    (content.framework?.titleLines || []).forEach((line, index) => {
      dictionary[`projectFrameworkTitleLine${index + 1}`] = line;
    });

    (content.framework?.items || []).forEach((item, index) => {
      dictionary[`projectFrameworkItem${index + 1}Title`] = item.title;
      dictionary[`projectFrameworkItem${index + 1}Body`] = item.body;
    });

    (content.outcomes?.titleLines || []).forEach((line, index) => {
      dictionary[`projectOutcomeTitleLine${index + 1}`] = line;
    });

    (content.outcomes?.items || []).forEach((item, index) => {
      dictionary[`projectOutcomeItem${index + 1}`] = item;
    });

    if (content.credits && Array.isArray(content.credits.items) && content.credits.items.length) {
      dictionary.projectCreditsKicker = content.credits.kicker;
      content.credits.items.forEach((item, index) => {
        dictionary[`projectCreditLabel${index + 1}`] = item.label;
        dictionary[`projectCreditValue${index + 1}`] = item.value;
      });
    }

    if (content.explore && content.explore.previous) {
      dictionary.projectExplorePrevious = content.explore.previous.label;
    }

    if (content.explore && content.explore.next) {
      dictionary.projectExploreNext = content.explore.next.label;
    }

    addProjectModuleDictionary(dictionary, content.modules, "projectModule");
    addProjectModuleDictionary(dictionary, content.modulesLate, "projectModuleLate");
    addProjectNarrativeDictionary(dictionary, content.narratives, "projectNarrative");

    return dictionary;
  }

  function renderProjectMobileFooter(useBrandMark) {
    return `<footer class="site-mobile-footer">
    <img src="assets/${useBrandMark ? "t-mark-white.svg" : "logo.svg"}" alt="${useBrandMark ? "COSMIC TALENTER" : "Claudiu Angheloni logo"}" width="44" height="44" decoding="async">
    <div class="home-mobile-footer-bottom">
      <p><span class="home-mobile-copyright-symbol">&copy;</span><span data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span> <span class="home-mobile-footer-sep" aria-hidden="true">&bull;</span> <a class="home-mobile-footer-legal" href="/privacy.html" data-i18n="privacyLink">Privacy Policy</a></p>
      <button class="home-mobile-top" type="button" data-home-back-top aria-label="Back to top">
        <span aria-hidden="true"></span>
      </button>
    </div>
    </footer>`;
  }

  function createProjectTemplate(definition, lang = "en") {
    const content = definition.locales[lang];
    const rail = content.hero.rail || definition.rail;
    const heroMedia = content.hero.media || definition.heroMedia;
    const galleryMedia = content.gallery?.media ?? definition.gallery;
    const useBrandMark = ["aiSystem", "projectMmhc"].includes(definition.routeId);

    return {
      route: definition.routeId,
      path: definition.path,
      aliases: definition.aliases.slice(),
      bodyClass: definition.bodyClass || PROJECT_BODY_CLASS,
      pageStyle: PROJECT_PAGE_STYLE,
      title: definition.title,
      description: definition.description,
      themeColor: PROJECT_THEME_COLOR,
      shell: renderProjectShell(content.footer),
      page: `
        <div class="page-shell">
          <div class="project-scroll-shell">
            <main class="project-layout">
              <section class="project-intro">
                <div class="project-contact-layout">
                  <aside class="project-contact-rail" aria-hidden="true">
                    <div class="project-contact-rail-stack">
                      <div class="project-contact-rail-word">${escapeHtml(rail.primary)}</div>
                      ${rail.secondary ? `<div class="project-contact-rail-divider"></div>
                      <div class="project-contact-rail-word project-contact-rail-word-secondary">${escapeHtml(rail.secondary)}</div>` : ""}
                    </div>
                  </aside>

                  <section class="project-contact-content">
                    <div class="project-contact-intro reveal-block is-visible">
                      <div class="project-contact-intro-meta">
                        <span class="project-contact-kicker" data-i18n="projectHeroKicker">${escapeHtml(content.hero.kicker)}</span>
                      </div>

                      ${content.hero.brandMark ? `<img class="project-hero-brand-mark" src="${escapeHtml(content.hero.brandMark.src)}" alt="${escapeHtml(content.hero.brandMark.alt)}" width="16235" height="14305" decoding="async">` : ""}
                      <div class="project-contact-stage">
                        <div class="project-contact-stage-head">
                          ${renderHeroHeading(content.hero)}
                          <p class="project-contact-watermark" aria-hidden="true">${escapeHtml(content.hero.watermark)}</p>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              </section>

              ${heroMedia ? `<section class="project-hero-media-section reveal-block is-visible">
                <div class="project-hero-media-band">
                  ${renderHeroMedia(heroMedia)}
                </div>
              </section>` : ""}

              ${content.overview ? `<section class="project-overview reveal-block">
                <div class="project-content-shell project-content-shell-rail">
                  <div class="project-copy-column">
                    <div class="project-section-head">
                      <span class="project-contact-kicker" data-i18n="projectOverviewKicker">${escapeHtml(content.overview.kicker)}</span>
                    </div>
                    <div class="project-overview-grid">
                      <p class="project-overview-lead" data-i18n="projectOverviewLead">${escapeHtml(content.overview.lead)}</p>
                      <div class="project-overview-stats">
                        ${renderStats(content.overview.stats)}
                      </div>
                    </div>

                    <div class="project-detail-table">
                      ${renderDetailRows(content.overview.details, "projectDetailLabel", "projectDetailValue")}
                    </div>
                  </div>
                </div>
              </section>` : ""}

              ${content.overview?.media ? `<div class="project-gallery-media-stack">${renderGalleryItems(content.overview.media)}</div>` : ""}
              ${renderSwagMobileExperience(content.mobileIntro)}
              ${renderSwagProblemSolution(content.swag && content.swag.problemSolution)}

              ${renderMarksSection(content.marks)}

              ${renderRecognitionSection(content.recognition)}

              ${content.framework ? `<section class="project-framework reveal-block">
                <div class="project-content-shell project-content-shell-rail">
                  <div class="project-copy-column">
                    <div class="project-section-head">
                      <span class="project-contact-kicker" data-i18n="projectFrameworkKicker">${escapeHtml(content.framework.kicker)}</span>
                    </div>
                    <div class="project-framework-grid">
                      ${renderSectionHeading(content.framework.titleLines, "projectFrameworkTitleLine")}
                      <div class="project-framework-list">
                        ${renderFrameworkItems(content.framework.items)}
                      </div>
                    </div>
                  </div>
                </div>
              </section>` : ""}

              ${renderProjectModules(content.modules, "projectModule")}

              ${content.gallery ? `<section class="project-gallery">
                ${content.gallery.kicker || content.gallery.intro ? `<div class="project-content-shell project-content-shell-rail reveal-block">
                  <div class="project-copy-column">
                    <div class="project-section-head">
                      <span class="project-contact-kicker" data-i18n="projectGalleryKicker">${escapeHtml(content.gallery.kicker)}</span>
                    </div>
                    ${renderGalleryIntro(content.gallery.intro)}
                  </div>
                </div>` : ""}
                ${renderGalleryFocus(content.gallery.focus)}
                <div class="project-gallery-media-band">
                  ${renderBrandIdentitySection(content.gallery.brandIdentity)}
                </div>
                ${galleryMedia?.length ? `<div class="project-gallery-media-stack">
                  ${renderGalleryItems(galleryMedia)}
                </div>` : ""}
              </section>` : ""}

              ${renderProjectNarratives(content.narratives, definition.narrativeGalleries, "projectNarrative")}

              ${renderSwagPitchDeckSection(content.swag && content.swag.pitchDeck)}

              ${renderProjectModules(content.modulesLate, "projectModuleLate")}

              ${renderDrinksIconsSection(content.drinksIcons)}

              ${renderFortunasWorkSection(content.fortunasWork, definition.fortunasGallery)}
              ${renderFortunasWorkSection(content.orchardWork, definition.orchardGallery || definition.fortunasGallery, "projectOrchard")}

              ${renderSwagMobileExperience(content.swag && content.swag.mobile)}

              ${content.outcomes ? `<section class="project-outcomes reveal-block">
                <div class="project-content-shell project-content-shell-rail">
                  <div class="project-copy-column">
                    <div class="project-section-head">
                      <span class="project-contact-kicker" data-i18n="projectOutcomeKicker">${escapeHtml(content.outcomes.kicker)}</span>
                    </div>
                    <div class="project-outcomes-grid">
                      ${renderSectionHeading(content.outcomes.titleLines, "projectOutcomeTitleLine")}
                      <div class="project-outcomes-list">
                        ${renderOutcomeItems(content.outcomes.items)}
                      </div>
                    </div>
                  </div>
                </div>
              </section>` : ""}

              ${renderCreditsSection(content.credits)}

              ${renderExploreSection(content.explore)}
            </main>
            ${renderProjectMobileFooter(useBrandMark)}
          </div>
        </div>
      `
    };
  }

  const aiStoreBuilderChapter = {
    number: "01",
    title: "AI STORE BUILDER & THEMES",
    body: "Quickly build an online store for your brand with AI. Choose from a range of themes to give your storefront its own look.",
    imageLayout: "screenshot",
    imageSrc: "assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/ai-site-builder.webp",
    additionalImages: [{ src: "assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/store-theme-templates.webp", alt: "Store theme picker with previews for Day Edit, Form Factor and Ridge Notes", width: 2280, height: 1545 }],
    imageWidth: 2280,
    imageHeight: 1545,
    imageAlt: "AI site builder showing the generated NOVA storefront homepage in dark mode"
  };

  const aiImageGenerationChapter = {
    number: "02",
    title: "AI IMAGE GENERATION",
    body: "Generate consistent product photos on a white background and show each item from multiple angles. Create and edit product images with one click.",
    imageLayout: "screenshot",
    imageSrc: "assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/product-angles.webp",
    imageWidth: 2280,
    imageHeight: 1545,
    imageAlt: "A backpack on a white background with front, angled and rotating views",
    additionalImages: [{ src: "assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/product-variants.webp", alt: "Product image editor showing a blue backpack and color options for each SKU", width: 2280, height: 1545 }],
    visualSide: "right"
  };

  const caseStudies = [
    {
      routeId: "aiSystem",
      path: "/ai-system.html",
      aliases: ["/ai-system.html"],
      title: "AI SYSTEM",
      description: "Explore AI tools for building storefronts, listing products, running campaigns and managing international orders.",
      bodyClass: "project-page project-page-dark project-page-swag",
      rail: {
        primary: "AI",
        secondary: "SYSTEM"
      },
      locales: {
        en: {
          footer: "GLOBAL AI OPS",
          hero: {
            rail: { primary: "GLOBAL", secondary: "AI OPS" },
            brandMark: { src: "assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/yuanbao-white.svg", alt: "Yuanbao" },
            kicker: "AI Site Building / Product Listing / Ad Campaigns / Store Operations / AI Agents / Creative Assets / Pricing / Campaign Delivery / Inspection Submission and Quality Reports / Email Marketing (EDM) / Theme Customization / Planning / Logistics",
            titleLines: ["AI GROWTH", "ENGINE"],
            titleAccent: "",
            watermark: "ITERATION"
          },
          swag: {
            pitchDeck: {
              kicker: "AI-powered commerce ecosystem",
              siteUrl: "https://preview.pardx.cn/",
              intro: "Creators and brands can launch and grow a global business in one place. AI helps them build storefronts, select products, create content, run ads, manage daily operations, serve customers and coordinate cross-border shipping.",
              imageSrc: "assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/commerce-ecosystem.webp",
              mobileImageSrc: "assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/commerce-ecosystem-mobile.webp",
              imageWidth: 1920,
              imageHeight: 1480,
              imageAlt: "Fourteen AI commerce screens covering storefronts, products, ads, email, operations, inspections, market research and shipping"
            },
            mobile: {
              kicker: "More AI tools",
              titleLines: ["MORE AI", "OPERATIONS WORKFLOWS"],
              intro: "Track store performance with AI dashboards, run agent workflows, submit products for inspection and receive quality reports, research new markets, and manage cross-border shipping through cloud warehouses.",
              introAfterChapters: true,
              chapters: [
                aiStoreBuilderChapter,
                aiImageGenerationChapter,
                {
                  number: "03",
                  title: "AI PRODUCT LISTING & LOCAL PRICING",
                  body: "Use AI to select products and list them in your store. Adapt product descriptions and prices to each market.",
                  imageLayout: "screenshot",
                  imageSrc: "assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/product-listings.webp",
                  imageWidth: 2280,
                  imageHeight: 1545,
                  imageAlt: "Three product listing drafts imported from a website",
                  additionalImages: [{ src: "assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/localized-pricing.webp", alt: "Localized product names and selling prices for three items", width: 2280, height: 1545 }]
                },
                {
                  number: "4",
                  title: "AI AD CAMPAIGNS",
                  body: "Plan campaigns and allocate your ad budget with AI. Use performance data to refine your strategy and get more conversions from your spend. Create ad visuals and copy faster with AI assistance.",
                  imageLayout: "screenshot",
                  visualSide: "right",
                  imageSrc: "assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/ad-planning.webp",
                  imageWidth: 2280,
                  imageHeight: 1545,
                  imageAlt: "AI planning tools for Meta ad budgets, audiences and creative",
                  additionalImages: [
                    { src: "assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/ad-performance.webp", alt: "Campaign dashboard showing ad spend, purchases and return on ad spend", width: 2280, height: 1545 },
                    { src: "assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/ad-creative.webp", alt: "Ad editor with product imagery, copy and a backpack ad preview", width: 2280, height: 1545 }
                  ]
                },
                {
                  number: "5",
                  title: "AI EMAIL SUPPORT & EDM TEMPLATES",
                  body: "Use AI to handle customer inquiries and reply faster. Build professional marketing emails with templates for product launches, cart reminders and restock alerts.",
                  imageLayout: "screenshot",
                  imageSrc: "assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/email-support.webp",
                  imageWidth: 2280,
                  imageHeight: 1545,
                  imageAlt: "Email support ticket for an order tracking inquiry with an AI reply assistant",
                  additionalImages: [{ src: "assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/email-templates.webp", alt: "Marketing email template library with launches, welcome emails and reminders", width: 2280, height: 1545 }]
                },
                { ...aiImageGenerationChapter, number: "6" }
              ],
              showCardSwap: true
            }
          },
          explore: {
            link: "Explore my work",
            previous: {
              href: "/",
              label: "HOME"
            },
            next: {
              href: "/project-mmhc.html",
              label: "HOOOD"
            }
          }
        }
      }
    },
    {
      routeId: "projectMmhc",
      path: "/project-mmhc.html",
      aliases: ["/projects/mmhc", "/projects/mmhc/", "/project-mmhc.html"],
      title: "HOOOD",
      description: "HOOOD helps creators launch their own stores, produce content with AI and source products through the Chinese supply chain.",
      bodyClass: "project-page project-page-dark project-page-mmhc",
      rail: {
        primary: "PROJECT",
        secondary: "FOUR"
      },
      locales: {
        en: {
          footer: "HOOOD",
          hero: {
            rail: { primary: "HOOOD" },
            logoSrc: "assets/recognition/hoood-white.svg",
            logoAlt: "HOOOD",
            logoClass: "project-title-logo-hoood",
            logoSize: [400, 400],
            media: {
              src: "assets/portfolio/mmhc/hoood-en-landscape.mp4",
              portraitSrc: "assets/portfolio/mmhc/hoood-en-portrait.mp4",
              alt: "HOOOD Expert Distribution System"
            },
            kicker: "AI operations platform / UX strategy / EXPERT STORE PROMOTION",
            titleLines: ["EXPERT", "DISTRIBUTION", "SYSTEM"],
            titleAccent: "(AI)",
            watermark: "2026-"
          },
          mobileIntro: {
            kicker: "AI CONTENT GENERATION SHOWCASE",
            titleLines: ["AI-GENERATED", "CREATOR LOOKS"],
            intro: "",
            creatorGallery: true,
            creatorCases: {
              kicker: "CASE STUDIES", titleLines: ["FEATURED CREATOR", "CASE STUDIES"],
              stores: [
                { name: "M1KEWARDROBE", url: "https://m1kewardrobe.hoood.com/" },
                { name: "BEBEEPROUVETTEE", url: "https://bebeeprouvettee.hoood.com/" },
                { name: "SCARLETT", url: "https://scarlett.hoood.com/" }
              ]
            },
          },
          overview: {
            media: [{
              type: "demo",
              src: "assets/portfolio/mmhc/mobile-demo/#ai-assistant",
              title: "HOOOD interactive mobile demo"
            }],
            kicker: "Overview",
            lead: "HOOOD gives creators worldwide one place to run an independent store, manage it with AI and source products from suppliers in China. Creators can quickly launch a store, select and list products, create content, run marketing campaigns and analyze sales. These tools help them earn from their content and grow their business globally.",
            stats: [
              { label: "Positioning", value: "Global distribution system for creators" },
              { label: "Slogan", value: "Open Your Store.Own Your Opportunity." },
              { label: "Vision", value: "Where creators own real commerce." }
            ],
            details: [
              { label: "Mission", value: "Build an open AI platform creators own." },
              {
                label: "Values · The Big Three Os",
                values: [
                  { title: "Open systems", copy: "An open hood, no platform lock-in." },
                  { title: "Opportunities", copy: "Extra O, extra opportunities." },
                  { title: "Ownership", copy: "Store, audience and brand belong to creators." }
                ]
              },
              { label: "Scope", value: "Independent storefronts, AI assistants, AI image and video generation, AI product selection and listing, AI-powered operations analytics, smart dashboards, supply chain management, global marketing and promotion, and commission payouts." }
            ]
          },
          swag: {
            problemSolution: {
              titleLines: ["REFLECTION ON", "THE CURRENT SITUATION"],
              problem: {
                title: "Turning influence into income",
                body: "Creators already have an audience. AI can help them use the same approach to set up stores, select products, create content and support customers. As Chinese suppliers expand abroad, creators can connect their stores to those supply chains."
              },
              solution: {
                title: "Operating data and emerging opportunities",
                body: "As creators run their stores, HOOOD is gathering a growing volume of operating data and identifying business opportunities that emerge in practice."
              },
              opportunity: {
                title: "An opening in overseas markets",
                body: "In overseas markets, creators who sell through content still lack independent stores they can run and a way to connect sales, fulfillment and settlement. Feedback from these opportunities will show how large the opening is."
              }
            },
          },
          modules: [
            {
              titleLines: ["HOOOD", "GROWTH PLAN"],
              items: [
                { title: "Validate the model with creators", body: "HOOOD has already signed 100 creators and helped them get started. In North America, the team is working alongside them to test the store model over a full month." },
                { title: "Automate store setup and operations", body: "Once the pilot validates the model, HOOOD will automate more of the work of opening and running stores to reach 500 creator stores." },
                { title: "Grow through creator referrals", body: "Creators will introduce other creators to HOOOD to grow the network to 5,000 stores." },
                { title: "Expand into new markets and categories", body: "HOOOD aims to reach 50,000 creator stores by entering more markets and offering more product categories." }
              ]
            }
          ],
          explore: {
            link: "Explore my work",
            previous: {
              href: "/ai-system.html",
              label: "GLOBAL AI OPS"
            },
            next: {
              href: "/hoood.html",
              label: "PSYLOS1"
            }
          }
        }
      }
    }
  ];

  siteContent.caseStudies = Object.create(null);

  caseStudies.forEach((definition) => {
    siteContent.caseStudies[definition.routeId] = definition;
    siteContent.routeTemplates[definition.routeId] = createProjectTemplate(definition);
    siteContent.translations.en[definition.routeId] = createProjectDictionary(definition.locales.en);
  });

  Object.assign(siteContent.routeTemplates.hoood, {
    bodyClass: "project-page project-page-dark psy-project",
    pageStyle: "/psylos1.css?v=20261214-b1",
    shell: renderProjectShell(siteContent.routeTemplates.hoood.title),
    page: "<div class=\"page-shell\"><div class=\"project-scroll-shell\"><main class=\"project-layout psy-reference\"><section class=\"project-intro\">\n                <div class=\"project-contact-layout\">\n                  <aside class=\"project-contact-rail\" aria-hidden=\"true\">\n                    <div class=\"project-contact-rail-stack\">\n                      <div class=\"project-contact-rail-word\">PSYLOS1</div>\n                    </div>\n                  </aside>\n\n                  <section class=\"project-contact-content\">\n                    <div class=\"project-contact-intro reveal-block is-visible\">\n                      <div class=\"project-contact-intro-meta\">\n                        <span class=\"project-contact-kicker\">Independent retail / Supply chain / Overseas marketing</span>\n                      </div>\n\n                      <div class=\"project-contact-stage\">\n                        <div class=\"project-contact-stage-head\">\n\n      <h1 class=\"project-contact-heading glitch-heading\" data-text=\"GLOBAL STREETWEAR PLATFORM (AI)\">\n\n        <span class=\"glitch-heading-line project-title-logo-line\">\n          <img class=\"project-title-logo project-title-logo-hoood\" src=\"assets/recognition/psylos1-white.svg\" alt=\"PSYLOS1\" width=\"400\" height=\"400\" loading=\"eager\" decoding=\"async\" style=\"width: var(--project-title-logo-width, clamp(108px, 12vw, 156px)); height: var(--project-title-logo-width, clamp(108px, 12vw, 156px)); object-fit: contain; object-position: left center; display: block;\">\n        </span>\n\n        <span class=\"glitch-heading-line\">GLOBAL</span><span class=\"glitch-heading-line\">STREETWEAR</span>\n              <span class=\"glitch-heading-line glitch-heading-line-inline\">\n                <span>PLATFORM</span>\n                <span class=\"glitch-heading-muted\">(AI)</span>\n              </span>\n\n      </h1>\n\n                          <p class=\"project-contact-watermark\" aria-hidden=\"true\">2024-</p>\n                        </div>\n                        <nav class=\"expansion-page-nav psy-demo-links\" aria-label=\"PSYLOS1 demos\">\n                          <a href=\"/assets/psylos1/vote/\" target=\"_blank\" rel=\"noopener noreferrer\">User Voting &gt;</a>\n                          <a href=\"/assets/psylos1/hood/\" target=\"_blank\" rel=\"noopener noreferrer\">HOOD: From Content to Purchase &gt;</a>\n                        </nav>\n                      </div>\n                    </div>\n                  </section>\n                </div>\n              </section><div class=\"project-hero-media-section psy-interactive-space\"><div class=\"project-hero-media-band\"><div class=\"project-hero-media project-hero-media-main project-hero-responsive-video\" id=\"store-gallery\" style=\"position:relative\"><iframe data-lazy-src=\"/assets/store-gallery/\" title=\"PSYLOS1 editorial gallery\" style=\"display:block;position:absolute;inset:0;width:100%;height:100%;border:0\"></iframe></div></div></div><section id=\"psylos-overview\" class=\"project-overview reveal-block\">\n                <div class=\"project-content-shell project-content-shell-rail\">\n                  <div class=\"project-copy-column\">\n                    <div class=\"project-section-head\">\n                      <span class=\"project-contact-kicker\">Overview</span>\n                    </div>\n                    <div class=\"project-overview-grid\">\n                      <p class=\"project-overview-lead\">PSYLOS1 helps emerging streetwear brands enter overseas markets. It starts with a signature piece and works with local creators and media to show how people wear it. Shoppers can buy the piece through the PSYLOS1 store, while wholesale partners bring it to local retailers.</p>\n                      <div class=\"project-overview-stats\">\n\n      <div class=\"project-stat\">\n        <span class=\"project-stat-label\">Positioning</span>\n        <span class=\"project-stat-value\">Brand development and overseas retail for emerging streetwear labels.</span>\n      </div>\n\n\n\n      <div class=\"project-stat\">\n        <span class=\"project-stat-label\">Market focus</span>\n        <span class=\"project-stat-value\">North American streetwear is the starting point for international expansion.</span>\n      </div>\n\n                      </div>\n                    </div>\n\n                    <div class=\"project-detail-table\">\n\n\n      <div class=\"project-detail-row\">\n        <span class=\"project-detail-label\">Scope</span>\n        <span class=\"project-detail-value\">Independent retail, overseas content and advertising, brand supply and fulfilment.</span>\n      </div>\n\n      <div class=\"project-detail-row\">\n        <span class=\"project-detail-label\">For shoppers</span>\n        <span class=\"project-detail-value\">Distinctive designs at accessible prices, discovered through styling stories and the communities that share them.</span>\n      </div>\n\n                    </div>\n                  </div>\n                </div>\n              </section><section class=\"psy-module psy-store-heading\"><header class=\"psy-retail-heading\"><h2 class=\"project-section-title glitch-heading\">PSYLOS1 / Storefront</h2></header><psy-store-preview><figure class=\"retail-zone retail-desktop\"><div class=\"retail-screen\"><iframe data-lazy-src=\"https://psylos1.com/en\" loading=\"lazy\" tabindex=\"0\" title=\"PSYLOS1 desktop store\"></iframe></div></figure><figure class=\"retail-zone retail-mobile\"><div class=\"retail-screen\"><iframe data-lazy-src=\"https://psylos1.com/en\" loading=\"lazy\" tabindex=\"-1\" title=\"PSYLOS1 mobile store\"></iframe></div></figure><button type=\"button\" class=\"retail-edge edge-left\" aria-label=\"Show desktop store\"></button><button type=\"button\" class=\"retail-edge edge-right\" aria-label=\"Show mobile store\"></button></psy-store-preview><div class=\"expansion-page-nav retail-external\"><a href=\"https://psylos1.com/en\" target=\"_blank\" rel=\"noopener\">Open PSYLOS1 store ↗</a></div><store-laptop id=\"storefront-demo\" class=\"store-feature\"><h3 class=\"sf-heading\">Catalog &amp; Tags Demo</h3><div class=\"sf-frame\"><video class=\"sf-device-film\" muted playsinline loop preload=\"none\" aria-label=\"Metal laptop showing the product catalog, categories and style tags\" data-lazy-poster=\"/assets/store-features/laptop-poster.webp\" src=\"/assets/store-features/laptop.mp4\"></video></div><div class=\"sf-bar\"><button type=\"button\" data-index=\"0\" aria-pressed=\"true\">Product catalog</button><button type=\"button\" data-index=\"1\" aria-pressed=\"false\">Categories &amp; tags</button><button type=\"button\" class=\"sf-play\" aria-label=\"Pause animation\">Ⅱ</button></div></store-laptop><store-phones class=\"store-feature\"><h3 class=\"sf-heading\">Mobile</h3><div class=\"sf-frame\"><video class=\"sf-device-film\" muted playsinline loop preload=\"none\" aria-label=\"Stacked mobile screens showing Most Loved, HOOOD, Snap and Scan, and brand browsing\" data-lazy-poster=\"/assets/store-features/phones-poster.webp\" src=\"/assets/store-features/phones.mp4\"></video></div><div class=\"sf-bar\"><button type=\"button\" data-index=\"0\" aria-pressed=\"true\">Most Loved</button><button type=\"button\" data-index=\"1\" aria-pressed=\"false\">HOOOD</button><button type=\"button\" data-index=\"2\" aria-pressed=\"false\">Snap &amp; Scan</button><button type=\"button\" data-index=\"3\" aria-pressed=\"false\">Brand directory</button><button type=\"button\" class=\"sf-play\" aria-label=\"Pause animation\">Ⅱ</button></div></store-phones></section><section class=\"psy-module psy-chapter swag-mobile-experience reveal-block\"><div class=\"project-content-shell project-content-shell-rail\"><div class=\"project-copy-column\"><div class=\"project-section-head\"><span class=\"project-contact-kicker\">Overseas marketing</span></div><div class=\"swag-mobile-head\"><h2 class=\"project-section-title glitch-heading\">Overseas content<br>and advertising</h2></div><p class=\"project-overview-lead\">Local creators introduce a piece through styling. Paid campaigns carry the collection to new audiences and lead shoppers back to the store.</p></div></div><dolly-case data-collapsed=\"\" aria-label=\"Dolly Bae overseas marketing\" id=\"dolly-bae-case\"><section class=\"case-pane\" data-open=\"false\" style=\"--cover:url(/assets/overseas-marketing/dolly-side.webp)\"><button aria-controls=\"case-view-0\" aria-expanded=\"false\" class=\"case-select\" type=\"button\"><strong>Instagram</strong><span>Organic social</span></button><div aria-hidden=\"true\" class=\"case-clip\" inert=\"\"><div class=\"case-view\" id=\"case-view-0\"><div class=\"ig-frame\"><article class=\"ig-post\"><iframe allowfullscreen=\"\" class=\"native-frame\" data-src=\"/assets/overseas-marketing/ig-post-2.html\" title=\"Instagram post by psylos1_\"></iframe><div class=\"source-caption\"><div>75,644 likes  ·  55 comments<small>Snapshot · 13 Dec 2026</small></div><a href=\"https://www.instagram.com/p/De1uPdwzgHT/\" rel=\"noopener noreferrer\" target=\"_blank\">Open post ↗</a></div></article><article class=\"ig-post\" hidden=\"\"><iframe allowfullscreen=\"\" class=\"native-frame\" data-src=\"/assets/overseas-marketing/ig-post-1.html\" title=\"Instagram post by psylos1_\"></iframe><div class=\"source-caption\"><div>10,598 likes  ·  26 comments<small>Snapshot · 13 Dec 2026</small></div><a href=\"https://www.instagram.com/p/DexpTM1nD_J/?img_index=1\" rel=\"noopener noreferrer\" target=\"_blank\">Open post ↗</a></div></article><article class=\"ig-post\" hidden=\"\"><iframe allowfullscreen=\"\" class=\"native-frame\" data-src=\"/assets/overseas-marketing/ig-post-0.html\" title=\"Instagram post by psylos1_\"></iframe><div class=\"source-caption\"><div>20,632 likes  ·  44 comments<small>Snapshot · 13 Dec 2026</small></div><a href=\"https://www.instagram.com/p/DfzhW9zz1b0/\" rel=\"noopener noreferrer\" target=\"_blank\">Open post ↗</a></div></article><nav aria-label=\"Instagram posts\"><button aria-label=\"Previous post\" data-step=\"-1\">←</button><output aria-live=\"polite\">1 / 3</output><button aria-label=\"Next post\" data-step=\"1\">→</button></nav></div></div></div></section><section class=\"case-pane\" data-open=\"false\" style=\"--cover:url(/assets/overseas-marketing/dolly-3.webp)\"><button aria-controls=\"case-view-1\" aria-expanded=\"false\" class=\"case-select\" type=\"button\"><strong>Pinterest</strong><span>Paid promotion</span></button><div aria-hidden=\"true\" class=\"case-clip\" inert=\"\"><div class=\"case-view\" id=\"case-view-1\"><div class=\"native-pin\"><iframe allowfullscreen=\"\" class=\"native-frame\" data-src=\"https://assets.pinterest.com/ext/embed.html?id=1114922451540059141\" title=\"Pinterest video Pin by Psylos1\"></iframe><div class=\"source-caption\"><div><strong>247,951 views</strong><span>178 saves  ·  0 comments</span><small>Snapshot · 13 Dec 2026</small></div><a href=\"https://ca.pinterest.com/pin/1114922451540059141/\" rel=\"noopener noreferrer\" target=\"_blank\">Open Pin ↗</a></div></div></div></div></section><section class=\"case-pane\" data-open=\"false\" style=\"--cover:url(/assets/overseas-marketing/storefront-cover.webp)\"><button aria-controls=\"case-view-2\" aria-expanded=\"false\" class=\"case-select\" type=\"button\"><strong>PSYLOS1</strong><span>Storefront</span></button><div aria-hidden=\"true\" class=\"case-clip\" inert=\"\"><div class=\"case-view\" id=\"case-view-2\"><div class=\"native-shop\"><iframe allowfullscreen=\"\" class=\"native-frame\" data-src=\"https://psylos1.com/en/products/dolly-bae-pink-satin-fang-heel-lace-up-heels?skuId=37381525465915392\" title=\"PSYLOS1 official product page\"></iframe><div class=\"source-caption\"><div>Dolly Bae  ·  Pink satin fang-heel<small>Snapshot · 13 Dec 2026</small></div><a href=\"https://psylos1.com/en/products/dolly-bae-pink-satin-fang-heel-lace-up-heels?skuId=37381525465915392\" rel=\"noopener noreferrer\" target=\"_blank\">Open store ↗</a></div></div></div></div></section></dolly-case></section><section class=\"psy-module psy-chapter swag-mobile-experience reveal-block\"><div class=\"project-content-shell project-content-shell-rail\"><div class=\"project-copy-column\"><div class=\"project-section-head\"><span class=\"project-contact-kicker\">Supply network</span></div><div class=\"swag-mobile-head\"><h2 class=\"project-section-title glitch-heading\">Brand supply<br>and fulfilment</h2></div><p class=\"project-overview-lead\">Brand partners bring their products and supply networks. PSYLOS1 coordinates cross-border logistics so collections can reach customers overseas.</p></div></div><supply-demo id=\"fulfilment-demo\" aria-label=\"Explore the PSYLOS1 supply network\">\n<div class=\"ful-top\"><span>PSYLOS1 / Supply network</span><small>Platform overview</small></div>\n<div class=\"ful-stage\" tabindex=\"0\" aria-label=\"Drag or use arrow keys to explore brand partnerships, shared operations and sales channels\">\n<article class=\"ful-card ful-source\"><header><small>Brand partnerships</small></header><h3>Where brands come in</h3><img class=\"ful-archive\" src=\"/assets/fulfilment/brand-range.webp\" alt=\"Jeans, a studded cap, a jacket and platform shoes from the product archive\" loading=\"lazy\" draggable=\"false\">\n<p>Independent labels bring their products and existing supply networks to PSYLOS1.</p>\n<dl class=\"ful-roles\"><div><dt>Partnership terms</dt><dd>Exclusive rights or semi-managed operations</dd></div><div><dt>Inventory</dt><dd>Brands can retain stock under the agreed terms.</dd></div></dl></article>\n<article class=\"ful-card ful-pick\"><header><small>Cross-border operations</small></header><h3>What PSYLOS1 handles</h3><img class=\"ful-archive\" src=\"/assets/fulfilment/overseas-content.webp\" alt=\"Styling photography and a PSYLOS1 promotional creative\" loading=\"lazy\" draggable=\"false\">\n<p>PSYLOS1 pools services across brands so each label can reach overseas buyers through a shared operation.</p>\n<ul class=\"ful-services\"><li>Logistics</li><li>Payments</li><li>Ad placement</li></ul></article>\n<article class=\"ful-card ful-ship\"><header><small>Overseas distribution</small></header><h3>Two routes to market</h3><img class=\"ful-archive\" src=\"/assets/fulfilment/store-assortment.webp\" alt=\"Product listings from the PSYLOS1 online store\" loading=\"lazy\" draggable=\"false\">\n<dl class=\"ful-roles\"><div><dt>Online retail</dt><dd>The independent store takes orders directly from shoppers.</dd></div><div><dt>Wholesale</dt><dd>Wholesale partners purchase stock and distribute it through local channels.</dd></div></dl></article>\n</div><nav aria-label=\"Supply network topics\"><button type=\"button\" aria-pressed=\"true\">Brand partnerships</button><button type=\"button\" aria-pressed=\"false\">Cross-border operations</button><button type=\"button\" aria-pressed=\"false\">Overseas distribution</button></nav>\n</supply-demo></section><section class=\"psy-closing\" id=\"psylos-outlook\"><div class=\"psy-outlook-copy\"><button class=\"outlook-mark\" type=\"button\" aria-label=\"Animate the PSYLOS1 logo\"><span class=\"mark-art\"><svg aria-hidden=\"true\" viewBox=\"-35 -35 953 892\"><defs><g id=\"outlook-glyph\"><path d=\"M18.5,438.4L0,583.58h106.04l-46.62,238.42h230.94l90.38-483.24h-222.05c-12.95,74.13-74.02,99.64-140.2,99.64Z\"/><path d=\"M471.85,0c-124.17,0-235.48,55.06-310.84,142.1l149.27,137.64c38.17-46.93,96.36-76.91,161.57-76.91,114.97,0,208.17,93.2,208.17,208.17s-93.2,208.17-208.17,208.17c-6.48,0-12.89-.31-19.22-.89v203.27c6.37.29,12.77.45,19.22.45,226.99,0,411-184.01,411-411S698.84,0,471.85,0Z\"/></g></defs><use href=\"#outlook-glyph\" class=\"mark-fill\"/><use href=\"#outlook-glyph\" class=\"mark-dash\"/></svg><svg class=\"mark-word\" aria-hidden=\"true\" viewBox=\"0 0 154 52\"><defs><text id=\"outlook-letters\" x=\"2\" y=\"41\" textLength=\"149\" lengthAdjust=\"spacingAndGlyphs\">PSYLOS1</text></defs><use class=\"mark-fill\" href=\"#outlook-letters\"/><use class=\"mark-dash\" href=\"#outlook-letters\"/></svg></span></button><span class=\"project-contact-kicker\">Market outlook</span><h2>Bringing independent labels to North America</h2><p>PSYLOS1 starts with a signature piece. Local creators show shoppers how to wear it, while the online store and wholesale partners give emerging labels a way to reach buyers overseas.</p></div><outlook-phone role=\"button\" tabindex=\"0\" aria-label=\"Preview the PSYLOS1 store, Instagram and Pinterest\"><div class=\"outlook-screen\">\n<div class=\"outlook-card oc-pin\"><header><b>Pinterest</b></header><img src=\"/assets/overseas-marketing/dolly-3.webp\" alt=\"Pink satin fang-heel campaign Pin\" loading=\"lazy\"><footer>Pink Satin Fang-Heel</footer></div>\n<div class=\"outlook-card oc-ins\"><header><b>Instagram</b><span>psylos1_</span></header><img src=\"/assets/outlook-instagram.webp\" alt=\"PSYLOS1 editorial styling photograph\" loading=\"lazy\"><footer>psylos1_</footer></div>\n<div class=\"outlook-card oc-store\"><img src=\"/assets/outlook-store.webp\" alt=\"PSYLOS1 mobile shop showing the product grid and category navigation\" loading=\"lazy\"></div>\n<div class=\"outlook-lid\"><img src=\"/assets/recognition/psylos1-white.svg\" alt=\"PSYLOS1\"></div>\n</div></outlook-phone></section>\n      <section class=\"project-explore reveal-block\">\n        <div class=\"project-content-shell project-content-shell-rail\">\n          <div class=\"project-copy-column\">\n            <nav class=\"project-explore-nav\" aria-label=\"Project navigation\">\n              <a class=\"project-explore-link project-explore-link-prev\" href=\"/project-mmhc.html\" data-route-link=\"projectMmhc\">HOOOD</a>\n              <a class=\"project-explore-link project-explore-link-next\" href=\"/progress-and-cases.html\" data-route-link=\"progressAndCases\">MORE CASES</a>\n            </nav>\n          </div>\n        </div>\n      </section>\n    </main>" +
      renderProjectMobileFooter(true) + "</div></div>"
  });
})();

class StorePreview extends HTMLElement {
  connectedCallback() {
    import("/assets/store-features/motion.js");
    import("/assets/overseas-marketing/case.js");
    import("/assets/fulfilment/demo.js");
    import("/assets/outlook.js");
    import("/assets/scroll-focus.js");

    this.mobileLayout = matchMedia("(max-width: 991px)");
    this.sizing = new ResizeObserver(entries => {
      for (const {target, contentRect} of entries) {
        if (!contentRect.width) continue;
        const frame = target.querySelector("iframe");
        const width = target.closest(".retail-mobile") ? 390 : 1280;
        const scale = contentRect.width / width;
        frame.style.width = width + "px";
        frame.style.height = contentRect.height / scale + "px";
        frame.style.transform = "scale(" + scale + ")";
      }
    });
    this.querySelectorAll(".retail-screen").forEach(screen => this.sizing.observe(screen));
    const select = device => {
      this.dataset.featured = device;
      for (const zone of this.querySelectorAll(".retail-zone")) {
        zone.inert = this.mobileLayout.matches || !zone.classList.contains("retail-" + device);
        zone.querySelector("iframe").tabIndex = zone.inert ? -1 : 0;
      }
    };
    let swipe = null;
    this.syncPreviewMode = () => {
      swipe = null;
      this.querySelectorAll("[data-wheel-active]").forEach(zone => zone.removeAttribute("data-wheel-active"));
      select("desktop");
    };
    this.syncPreviewMode();
    this.mobileLayout.addEventListener("change", this.syncPreviewMode);
    this.onpointerdown = event => {
      if (!this.mobileLayout.matches || !event.isPrimary || event.button !== 0) return;
      swipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
      event.target.setPointerCapture(event.pointerId);
    };
    this.onpointerup = event => {
      if (swipe?.id !== event.pointerId) return;
      const dx = event.clientX - swipe.x;
      const dy = event.clientY - swipe.y;
      swipe = null;
      if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        select(dx < 0 ? "mobile" : "desktop");
      }
    };
    this.onlostpointercapture = event => {
      if (swipe?.id === event.pointerId) swipe = null;
    };
    for (const edge of this.querySelectorAll(".retail-edge")) {
      const feature = () => select(edge.classList.contains("edge-left") ? "desktop" : "mobile");
      edge.onpointerenter = event => { if (!this.mobileLayout.matches && event.pointerType === "mouse") feature(); };
      edge.onclick = feature;
    }
  }
  disconnectedCallback() {
    this.sizing.disconnect();
    this.mobileLayout.removeEventListener("change", this.syncPreviewMode);
  }
}
customElements.define("psy-store-preview", StorePreview);
