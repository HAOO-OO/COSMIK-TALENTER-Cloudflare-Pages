(function () {
  const siteContent = window.SiteContent;

  if (!siteContent || !siteContent.routeTemplates || !siteContent.translations) {
    return;
  }

  const PROJECT_BODY_CLASS = "project-page project-page-dark";
  const PROJECT_PAGE_STYLE = "project.css?v=20260610-skullhero-v1";
  const PROJECT_THEME_COLOR = "#050608";
  const SHELTER_DRINKS_ICON_DEFS = [
    { src: "assets/portfolio/shg-project/shelter-icons-01.svg", label: "Shelter drinks icon 01", width: 28.58, height: 51.966 },
    { src: "assets/portfolio/shg-project/shelter-icons-02.svg", label: "Shelter drinks icon 02", width: 22.97, height: 48.052 },
    { src: "assets/portfolio/shg-project/shelter-icons-03.svg", label: "Shelter drinks icon 03", width: 29.382, height: 46.83 },
    { src: "assets/portfolio/shg-project/shelter-icons-04.svg", label: "Shelter drinks icon 04", width: 24.339, height: 59.513 },
    { src: "assets/portfolio/shg-project/shelter-icons-05.svg", label: "Shelter drinks icon 05", width: 29.71, height: 54.37 },
    { src: "assets/portfolio/shg-project/shelter-icons-06.svg", label: "Shelter drinks icon 06", width: 24.366, height: 55.052 },
    { src: "assets/portfolio/shg-project/shelter-icons-07.svg", label: "Shelter drinks icon 07", width: 21.434, height: 48.981 },
    { src: "assets/portfolio/shg-project/shelter-icons-08.svg", label: "Shelter drinks icon 08", width: 20.114, height: 35.328 },
    { src: "assets/portfolio/shg-project/shelter-icons-09.svg", label: "Shelter drinks icon 09", width: 35.897, height: 25.256 },
    { src: "assets/portfolio/shg-project/shelter-icons-10.svg", label: "Shelter drinks icon 10", width: 24.358, height: 42.167 },
    { src: "assets/portfolio/shg-project/shelter-icons-11.svg", label: "Shelter drinks icon 11", width: 22.658, height: 52.295 },
    { src: "assets/portfolio/shg-project/shelter-icons-12.svg", label: "Shelter drinks icon 12", width: 32.187, height: 48.951 }
  ];

  const PROJECT_SHELL = `
    <p class="corner-text corner-text-left project-corner-left corner-text-deferred" data-i18n="cornerLeft">Reach
perfection</p>
    <div class="bottom-logo footer-mark-deferred">
      <img class="bottom-logo-base" src="assets/temporary-logo-white.svg" alt="Logo" width="36" height="36" decoding="async">
      <span class="bottom-logo-layer bottom-logo-layer-a" aria-hidden="true"></span>
      <span class="bottom-logo-layer bottom-logo-layer-b" aria-hidden="true"></span>
      <span class="bottom-logo-layer bottom-logo-layer-c" aria-hidden="true"></span>
    </div>
    <div class="site-legal" aria-label="Legal">
      <span class="site-legal-mark"><span class="site-legal-symbol" aria-hidden="true">&copy;</span><span class="site-legal-copy" data-i18n="mobileFooterLine">2026 COSMIK TALENTER</span></span>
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
    <p class="corner-text corner-text-right project-corner-right corner-text-deferred" data-i18n="projectFooter">Case
study</p>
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
          <video class="project-hero-video project-glitch-media-base" controls autoplay muted playsinline preload="metadata" aria-label="${escapeHtml(media.alt)}">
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
            <video class="project-glitch-clone" autoplay muted loop playsinline preload="metadata" tabindex="-1"${posterAttr}>
              <source src="${escapeHtml(media.src)}" type="video/mp4">
            </video>
          </div>
          <div class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></div>
          <div class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></div>
          <div class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></div>
          <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
          <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
          <video class="project-hero-video project-glitch-media-base" autoplay muted loop playsinline preload="metadata" aria-label="${escapeHtml(media.alt || "")}"${posterAttr}>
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

  function renderDetailRows(items, labelPrefix, valuePrefix) {
    return (items || []).map((item, index) => `
      <div class="project-detail-row">
        <span class="project-detail-label" data-i18n="${labelPrefix}${index + 1}">${escapeHtml(item.label)}</span>
        <span class="project-detail-value" data-i18n="${valuePrefix}${index + 1}">${escapeHtml(item.value)}</span>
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
          <iframe class="project-mobile-demo" src="${escapeHtml(item.src)}" title="${escapeHtml(item.title)}" loading="lazy"></iframe>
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
      href: explore.href || "portfolio.html",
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

  function renderSwagBrandGuidelines(content) {
    if (!content) {
      return "";
    }

    return `
      <section class="swag-brand-guidelines reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="swagBrandKicker">${escapeHtml(content.kicker)}</span>
            </div>
            <div class="swag-brand-system">
              <div class="swag-color-strip" aria-label="${escapeHtml(content.colorAria || "S.W.A.G. color system")}">
                ${(content.colors || []).map((item, index) => `
                  <div class="swag-color-swatch" style="--swag-color: ${escapeHtml(item.value)}">
                    <span data-i18n="swagColorName${index + 1}">${escapeHtml(item.name)}</span>
                    <strong>${escapeHtml(item.value)}</strong>
                  </div>
                `).join("")}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  function renderSwagSocialSection(content) {
    if (!content) {
      return "";
    }

    const socialActions = `
      <div class="swag-social-actions" aria-hidden="true">
        <span class="swag-social-action-group">
          <svg viewBox="0 0 24 24" focusable="false"><path d="M20.8 4.6c-2-2-5.2-1.9-7.1.1L12 6.4l-1.7-1.7c-1.9-2-5.1-2.1-7.1-.1-2 2-2 5.3 0 7.3L12 20.7l8.8-8.8c2-2 2-5.3 0-7.3Z"/></svg>
          <svg viewBox="0 0 24 24" focusable="false"><path d="M21 11.6a8.4 8.4 0 0 1-8.4 8.4H5l2.5-2.5A8.4 8.4 0 1 1 21 11.6Z"/></svg>
          <svg viewBox="0 0 24 24" focusable="false"><path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/></svg>
        </span>
        <svg class="swag-social-save" viewBox="0 0 24 24" focusable="false"><path d="M6 3h12v18l-6-4-6 4V3Z"/></svg>
      </div>
    `;

    return `
      <section class="swag-social reveal-block">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="swagSocialKicker">${escapeHtml(content.kicker)}</span>
            </div>
            <p class="project-overview-lead" data-i18n="swagSocialIntro">${escapeHtml(content.intro)}</p>
            <div class="swag-social-row">
              ${(content.items || []).map((item, index) => `
                <article class="swag-social-frame${item.imageSrc ? " swag-social-frame-image" : ""}">
                  ${item.imageSrc
                    ? `
                      <div class="swag-social-post-head">
                        <span class="swag-social-avatar">
                          <img src="assets/portfolio/swag-project/swag-logo.svg" alt="" loading="lazy" decoding="async">
                        </span>
                        <span class="swag-social-account">
                          <strong>S.W.A.G.</strong>
                          <small>Stuff We All Get</small>
                        </span>
                      </div>
                      <img class="swag-social-post-image" src="${escapeHtml(item.imageSrc)}" alt="${escapeHtml(item.imageAlt || item.title)}" loading="lazy" decoding="async">
                      <div class="swag-social-post-foot">
                        ${socialActions}
                      </div>
                    `
                    : `
                      <span class="swag-social-frame-label" data-i18n="swagSocialTitle${index + 1}">${escapeHtml(item.title)}</span>
                      <p data-i18n="swagSocialBody${index + 1}">${escapeHtml(item.body)}</p>
                    `}
                </article>
              `).join("")}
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
            <img src="${escapeHtml(content.imageSrc)}" alt="${escapeHtml(content.imageAlt || content.kicker)}" width="${Number(content.imageWidth) || 1920}" height="${Number(content.imageHeight) || 840}" loading="lazy" decoding="async">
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
                <img src="${escapeHtml(item.imageSrc)}" alt="${escapeHtml(item.imageAlt || item.title)}" width="${Number(item.imageWidth) || 1500}" height="${Number(item.imageHeight) || 1125}" loading="lazy" decoding="async">${additionalSlides}${additionalSlides ? `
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

  function renderSwagComponentField(content) {
    if (!content) {
      return "";
    }

    const componentImageSrc = content.imageSrc || "assets/portfolio/swag-project/app-components.webp";
    const componentImageAlt = content.imageAlt || content.aria || "S.W.A.G. interface components";

    return `
      <section class="swag-component-field reveal-block" aria-label="${escapeHtml(content.aria || "S.W.A.G. interface components")}">
        <div class="project-content-shell project-content-shell-rail">
          <div class="project-copy-column">
            <div class="project-section-head">
              <span class="project-contact-kicker" data-i18n="swagComponentKicker">${escapeHtml(content.kicker || "Graphic Elements")}</span>
            </div>
            <p class="project-overview-lead" data-i18n="swagComponentIntro">${escapeHtml(content.intro || "")}</p>
            <div class="swag-component-canvas">
              <figure class="swag-component-frame">
                <img src="${escapeHtml(componentImageSrc)}" alt="${escapeHtml(componentImageAlt)}" width="${Number(content.imageWidth) || 1672}" height="${Number(content.imageHeight) || 1015}" loading="lazy" decoding="async">
              </figure>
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
              <div class="swag-mobile-proof-grid creator-store-phones">
                ${content.creatorCases.stores.map(store => `
                  <figure>
                    <div class="creator-store-phone"><div class="creator-store-screen">
                      <div class="creator-store-status" aria-hidden="true"><b>9:41</b><span>▴ ▰</span></div>
                      <creator-store-viewport><iframe src="${escapeHtml(store.url)}" title="${escapeHtml(store.name)} storefront" loading="lazy"></iframe></creator-store-viewport>
                    </div></div>
                    <figcaption><a href="${escapeHtml(store.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(store.name)} <span aria-hidden="true">↗</span></a></figcaption>
                  </figure>
                `).join("")}
              </div>
              <iframe class="hoood-creator-directory" title="Creator directory" src="/assets/portfolio/mmhc/creators/index.html" loading="lazy"></iframe>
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
        ${renderSwagComponentField(content.componentField)}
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

    if (content.brandGuidelines) {
      dictionary.swagBrandKicker = content.brandGuidelines.kicker;
      (content.brandGuidelines.colors || []).forEach((item, index) => {
        dictionary[`swagColorName${index + 1}`] = item.name;
      });
    }

    if (content.social) {
      dictionary.swagSocialKicker = content.social.kicker;
      dictionary.swagSocialIntro = content.social.intro;
      (content.social.items || []).forEach((item, index) => {
        dictionary[`swagSocialTitle${index + 1}`] = item.title;
        dictionary[`swagSocialBody${index + 1}`] = item.body;
      });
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
      if (content.mobile.componentField) {
        const field = content.mobile.componentField;
        dictionary.swagComponentKicker = field.kicker;
        dictionary.swagComponentIntro = field.intro;
      }
      if (content.mobile.appScreens) {
        dictionary.swagAppScreensKicker = content.mobile.appScreens.kicker;
        dictionary.swagAppScreensIntro = content.mobile.appScreens.intro;
      }
      (content.mobile.phases || []).forEach((item, index) => {
        dictionary[`swagMobileStatus${index + 1}`] = item.status;
        dictionary[`swagMobileScreen${index + 1}`] = item.screen;
        dictionary[`swagMobileAction${index + 1}`] = item.action;
        dictionary[`swagMobilePhaseTitle${index + 1}`] = item.title;
        dictionary[`swagMobilePhaseBody${index + 1}`] = item.body;
      });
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
      dictionary[`projectDetailValue${index + 1}`] = item.value;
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

  function createProjectTemplate(definition, lang = "en") {
    const content = definition.locales[lang];
    const rail = content.hero.rail || definition.rail;
    const heroMedia = content.hero.media || definition.heroMedia;
    const galleryMedia = content.gallery?.media ?? definition.gallery;

    return {
      route: definition.routeId,
      path: definition.path,
      aliases: definition.aliases.slice(),
      bodyClass: definition.bodyClass || PROJECT_BODY_CLASS,
      pageStyle: PROJECT_PAGE_STYLE,
      title: definition.title,
      description: definition.description,
      themeColor: PROJECT_THEME_COLOR,
      shell: PROJECT_SHELL,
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

              ${renderSwagBrandGuidelines(content.swag && content.swag.brandGuidelines)}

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

              ${renderSwagSocialSection(content.swag && content.swag.social)}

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
            <footer class="site-mobile-footer">
            <img src="assets/logo.svg" alt="Claudiu Angheloni logo" width="44" height="44" decoding="async">
            <div class="home-mobile-footer-bottom">
              <p><span class="home-mobile-copyright-symbol">&copy;</span><span data-i18n="mobileFooterLine">2026 COSMIK TALENTER</span> <span class="home-mobile-footer-sep" aria-hidden="true">&bull;</span> <a class="home-mobile-footer-legal" href="/privacy.html" data-i18n="privacyLink">Privacy Policy</a></p>
              <button class="home-mobile-top" type="button" data-home-back-top aria-label="Back to top">
                <span aria-hidden="true"></span>
              </button>
            </div>
            </footer>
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
    imageSrc: "assets/portfolio/ai-system/ai-site-builder.png",
    additionalImages: [{ src: "assets/portfolio/ai-system/store-theme-templates.png", alt: "Store theme picker with previews for Day Edit, Form Factor and Ridge Notes", width: 2280, height: 1545 }],
    imageWidth: 2280,
    imageHeight: 1545,
    imageAlt: "AI site builder showing the generated NOVA storefront homepage in dark mode"
  };

  const aiImageGenerationChapter = {
    number: "02",
    title: "AI IMAGE GENERATION",
    body: "Generate consistent product photos on a white background and show each item from multiple angles. Create and edit product images with one click.",
    imageLayout: "screenshot",
    imageSrc: "assets/portfolio/ai-system/product-angles.png",
    imageWidth: 2280,
    imageHeight: 1545,
    imageAlt: "A backpack on a white background with front, angled and rotating views",
    additionalImages: [{ src: "assets/portfolio/ai-system/product-variants.png", alt: "Product image editor showing a blue backpack and color options for each SKU", width: 2280, height: 1545 }],
    visualSide: "right"
  };

  const caseStudies = [
    {
      routeId: "projectShgCalgary",
      pinId: "calgary-ca",
      path: "/project-shg-calgary.html",
      aliases: ["/projects/linxx", "/projects/linxx/", "/project-shg-calgary.html"],
      title: "Syndicate Hospitality Group | Claudiu Angheloni",
      description: "A dedicated case study exploring hospitality brand systems, menus, campaigns and immersive guest-facing design work created for Syndicate Hospitality Group.",
      bodyClass: "project-page project-page-dark project-page-shg",
      rail: {
        primary: "PROJECT",
        secondary: "ONE"
      },
      heroMedia: {
        type: "video",
        src: "assets/portfolio/shg-project/shg-1-optimized.mp4",
        alt: "Syndicate Hospitality Group hero reel"
      },
      gallery: [
        {
          src: "assets/portfolio/shg-project/shelter-01.webp",
          alt: "Shelter Cocktail Bar hospitality brand application overview",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          layout: "pair",
          frameWidth: "1440px",
          items: [
            {
              src: "assets/portfolio/shg-project/shelter-02.webp",
              alt: "Shelter Cocktail Bar branded print detail",
              position: "50% 50%"
            },
            {
              src: "assets/portfolio/shg-project/shelter-04.webp",
              alt: "Shelter Cocktail Bar branded collateral detail",
              position: "50% 50%"
            }
          ]
        },
        {
          src: "assets/portfolio/shg-project/shelter-03.webp",
          alt: "Shelter Cocktail Bar menu and identity presentation",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          src: "assets/portfolio/shg-project/shelter-06.webp",
          alt: "Shelter Cocktail Bar brand system surface",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          layout: "pair",
          frameWidth: "1440px",
          items: [
            {
              src: "assets/portfolio/shg-project/shelter-05.webp",
              alt: "Shelter Cocktail Bar menu composition detail",
              position: "50% 50%"
            },
            {
              src: "assets/portfolio/shg-project/shelter-07.webp",
              alt: "Shelter Cocktail Bar campaign framing detail",
              position: "50% 50%"
            }
          ]
        },
        {
          src: "assets/portfolio/shg-project/shelter-09.webp",
          alt: "Shelter Cocktail Bar hospitality brand presentation wide layout",
          position: "50% 50%",
          frameWidth: "1440px"
        }
      ],
      fortunasGallery: [
        {
          src: "assets/portfolio/shg-project/fortunas-row-00.webp",
          alt: "Fortuna's Row exterior entrance and event signage",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          layout: "pair",
          frameWidth: "1440px",
          items: [
            {
              src: "assets/portfolio/shg-project/fortunas-row-02.webp",
              alt: "Fortuna's Row warm bar interior detail",
              position: "50% 50%"
            },
            {
              src: "assets/portfolio/shg-project/fortunas-row-03.webp",
              alt: "Fortuna's Row dining room and chandelier atmosphere",
              position: "50% 50%"
            }
          ]
        },
        {
          src: "assets/portfolio/shg-project/fortunas-row-07.webp",
          alt: "Fortuna's Row main dining room interior",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          src: "assets/portfolio/shg-project/fortunas-row-04.webp",
          alt: "Fortuna's Row editorial menu spread",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          layout: "pair",
          frameWidth: "1440px",
          items: [
            {
              src: "assets/portfolio/shg-project/fortunas-row-05.webp",
              alt: "Fortuna's Row embossed menu cover detail",
              position: "50% 50%"
            },
            {
              src: "assets/portfolio/shg-project/fortunas-row-06.webp",
              alt: "Fortuna's Row leather menu and monogram detail",
              position: "50% 50%"
            }
          ]
        },
        {
          src: "assets/portfolio/shg-project/fortunas-row-08.webp",
          alt: "Fortuna's Row printed collateral and menu detail",
          position: "50% 50%",
          frameWidth: "1440px"
        }
      ],
      orchardGallery: [
        {
          src: "assets/portfolio/shg-project/orchard-02.webp",
          alt: "Orchard Restaurant atmospheric dining room and guest experience",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          src: "assets/portfolio/shg-project/orchard-03.webp",
          alt: "Orchard Restaurant interior composition with layered natural textures",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          layout: "pair",
          frameWidth: "1440px",
          items: [
            {
              src: "assets/portfolio/shg-project/orchard-04.webp",
              alt: "Orchard Restaurant vertical menu and hospitality collateral detail",
              position: "50% 50%"
            },
            {
              src: "assets/portfolio/shg-project/orchard-05.webp",
              alt: "Orchard Restaurant vertical print system detail",
              position: "50% 50%"
            }
          ]
        },
        {
          src: "assets/portfolio/shg-project/orchard-06.webp",
          alt: "Orchard Restaurant dining atmosphere and cinematic interior framing",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          layout: "pair",
          frameWidth: "1440px",
          items: [
            {
              src: "assets/portfolio/shg-project/orchard-07.webp",
              alt: "Orchard Restaurant branded guest-facing touchpoint",
              position: "50% 50%"
            },
            {
              src: "assets/portfolio/shg-project/orchard-08.webp",
              alt: "Orchard Restaurant elevated dining brand application",
              position: "50% 50%"
            }
          ]
        },
        {
          src: "assets/portfolio/shg-project/orchard-09.webp",
          alt: "Orchard Restaurant print and campaign presentation",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          layout: "pair",
          frameWidth: "1440px",
          items: [
            {
              src: "assets/portfolio/shg-project/orchard-10.webp",
              alt: "Orchard Restaurant vertical brand collateral composition",
              position: "50% 50%"
            },
            {
              src: "assets/portfolio/shg-project/orchard-11.webp",
              alt: "Orchard Restaurant vertical menu and print detail",
              position: "50% 50%"
            }
          ]
        }
      ],
      panel: {
        title: "Syndicate Hospitality Group",
        clientName: "SHG - Syndicate Hospitality Group",
        logoSrc: "assets/portfolio/logos.svg",
        logoSymbol: "shg",
        logoViewBox: "663.021 0 55.873 65.839",
        logoHeight: 65,
        logoAlt: "Syndicate Hospitality Group logo",
        logoClass: "project-panel-logo-shg",
        meta: "Brand systems / hospitality / campaigns",
        year: "2017 - Present",
        status: "Active collaboration",
        description: "Visual systems for hospitality concepts, launch assets, menus, event moments and high-touch brand storytelling tailored for premium guest experiences.",
        mediaType: "video",
        mediaSrc: "assets/portfolio/shg-project/shg-1-optimized.mp4",
        highlights: [
          "Identity evolution across multiple restaurant brands",
          "Menu systems and seasonal campaign rollout",
          "Immersive brand moments for in-venue touchpoints"
        ],
        ctaHref: "/project-shg-calgary.html",
        ctaLabel: "See the full project"
      },
      locales: {
        en: {
          footer: "Case\nstudy",
          hero: {
            kicker: "Hospitality brand system",
            titleLines: ["SYNDICATE", "HOSPITALITY", "GROUP"],
            titleAccent: "(SHG)",
            watermark: "SHG",
            logoSrc: "assets/portfolio/shg-project/syndicate-hospitality-group.svg",
            logoAlt: "Syndicate Hospitality Group logo",
            logoClass: "project-title-logo-shg"
          },
          overview: {
            kicker: "Overview",
            lead: "A long-term hospitality branding collaboration focused on building cinematic, guest-facing visual systems across multiple premium venues, campaigns and experiential touchpoints.",
            stats: [
              { label: "Deliverables", value: "Brand systems, editorial menus, launch campaigns, venue collateral and experiential touchpoints" },
              { label: "Focus", value: "Creating cohesion across venues while allowing each brand to retain its own atmosphere and character" },
              { label: "Tone", value: "Cinematic, elevated, immersive and experience-driven" }
            ],
            details: [
              { label: "Location", value: "Calgary, Alberta, Canada" },
              { label: "Collaboration", value: "2017 - Present" },
              { label: "Industry", value: "Hospitality / Food & Beverage" },
              { label: "Services", value: "Visual identity systems, hospitality art direction, editorial menu design, campaign rollouts, launch assets and guest-facing brand experiences" }
            ]
          },
          marks: {
            kicker: "Venues included",
            items: [
              {
                label: "FORTUNA'S ROW",
                logoSrc: "assets/portfolio/shg-project/fortunas-row.svg",
                logoAlt: "Fortuna's Row logo",
                logoClass: "project-venue-mark-logo-fortunas-row"
              },
              {
                label: "SHELTER COCKTAIL BAR",
                logoSrc: "assets/portfolio/shg-project/shelter.svg",
                logoAlt: "Shelter Cocktail Bar logo",
                logoClass: "project-venue-mark-logo-shelter"
              },
              {
                label: "ORCHARD",
                logoSrc: "assets/portfolio/shg-project/orchard.svg",
                logoAlt: "Orchard logo",
                logoClass: "project-venue-mark-logo-orchard"
              },
              {
                label: "MASA MAMA",
                logoSrc: "assets/portfolio/shg-project/masa-mama.svg",
                logoAlt: "Masa Mama logo",
                logoClass: "project-venue-mark-logo-masa-mama"
              }
            ]
          },
          recognition: {
            kicker: "Recognition",
            items: [
              {
                venue: "Fortuna's Row",
                body: "Contemporary Latin American supper club recognized among Calgary's leading hospitality concepts through editorial features, industry recognition and national restaurant nominations.",
                entries: [
                  "Avenue Magazine - Best Restaurants Calgary",
                  "Air Canada EnRoute - Best New Restaurants Longlist"
                ]
              },
              {
                venue: "Shelter Cocktail Bar",
                body: "A nightlife-driven cocktail experience recognized within Canada's contemporary bar scene through national rankings and hospitality industry features.",
                entries: [
                  "Canada's Best Bars - Top 20",
                  "North America's 50 Best Bars ecosystem"
                ]
              },
              {
                venue: "Orchard Restaurant",
                body: "A refined contemporary dining concept recognized through editorial features highlighting its elevated atmosphere, culinary direction and guest experience.",
                entries: [
                  "Canada's 100 Best - Editorial Feature",
                  "Calgary contemporary dining features"
                ]
              },
              {
                venue: "Masa Mama Taqueria",
                body: "A modern taqueria concept recognized for bringing a fresh and energetic approach to contemporary hospitality within Calgary's dining scene.",
                entries: [
                  "Avenue Magazine - Best New Restaurants 2025",
                  "Calgary hospitality editorial features"
                ]
              }
            ]
          },
          framework: {
            kicker: "Goals of the project",
            titleLines: ["BUILT TO SCALE", "WITH ATMOSPHERE"],
            items: [
              {
                title: "DEVELOP A COHESIVE VISUAL ECOSYSTEM ACROSS MULTIPLE VENUES",
                body: "Establish a premium visual standard across hospitality concepts while allowing each venue to maintain its own identity, mood and guest experience."
              },
              {
                title: "TRANSFORM OPERATIONAL DESIGN INTO PART OF THE ATMOSPHERE",
                body: "Menus, printed materials and campaign assets were designed to feel intentional, immersive and integrated into the overall guest journey."
              },
              {
                title: "CREATE A SYSTEM BUILT FOR EVOLUTION AND EXPANSION",
                body: "Develop scalable design foundations capable of supporting seasonal campaigns, venue launches and ongoing refinement without losing consistency."
              }
            ]
          },
          gallery: {
            kicker: "Selected work",
            intro: [
              "A closer look into Shelter Cocktail Bar - an atmospheric cocktail concept within the SHG ecosystem focused on immersive nightlife experiences, elevated presentation and cinematic hospitality design.",
              "The visual direction centered around building a darker and more refined identity across menus, campaigns, print systems and guest-facing touchpoints, creating a cohesive experience inspired by contemporary cocktail culture and nightlife atmosphere."
            ],
            focus: {
              kicker: "Shelter Cocktail Bar",
              href: "https://shelteryyc.com/",
              label: "shelteryyc.com"
            },
            brandIdentity: {
              iconSrc: "assets/portfolio/shg-project/shelter.svg",
              iconAlt: "Shelter icon",
              wordmarkSrc: "assets/portfolio/shg-project/shelter-wordmark.svg",
              wordmarkAlt: "Shelter wordmark",
              iconLabel: "01. Icon",
              wordmarkLabel: "02. Wordmark",
              typography: {
                label: "03. Typography",
                typeface: "Adobe Devanagari",
                weight: "Regular",
                caseLabel: "All caps"
              }
            }
          },
          drinksIcons: {
            kicker: "Drinks icons",
            body: "A modular icon language for presenting glassware, ingredients and drink details in a way that feels tactile, inventive and unmistakably Shelter.",
            icons: SHELTER_DRINKS_ICON_DEFS
          },
          fortunasWork: {
            kicker: "Selected work",
            intro: [
              "A closer look into Fortuna's Row - a contemporary Latin American supper club within the SHG ecosystem blending immersive dining, cocktail culture and cinematic hospitality experiences.",
              "The visual direction focused on translating the venue's expressive and atmospheric identity across menus, campaigns, print systems and guest-facing touchpoints, creating a cohesive experience inspired by elevated dining, nightlife energy and modern supper club culture."
            ],
            focus: {
              kicker: "Fortuna's Row",
              href: "https://fortunasrow.com/",
              label: "fortunasrow.com"
            },
            identity: {
              logoSrc: "assets/portfolio/shg-project/fortunas-row.svg",
              logoAlt: "Fortuna's Row logo",
              variationLabel: "01. Logo variations",
              variations: [
                { src: "assets/portfolio/shg-project/fortunas-row-logo-variations-01.svg", alt: "Fortuna's Row logo variation 01" },
                { src: "assets/portfolio/shg-project/fortunas-row-logo-variations-02.svg", alt: "Fortuna's Row logo variation 02" },
                { src: "assets/portfolio/shg-project/fortunas-row-logo-variations-03.svg", alt: "Fortuna's Row logo variation 03" },
                { src: "assets/portfolio/shg-project/fortunas-row-logo-variations-04.svg", alt: "Fortuna's Row logo variation 04" },
                { src: "assets/portfolio/shg-project/fortunas-row-logo-variations-05.svg", alt: "Fortuna's Row logo variation 05" }
              ],
              typography: {
                label: "02. Typography",
                typeface: "Averia Serif",
                weight: "Regular",
                caseLabel: "Title case / uppercase"
              }
            }
          },
          orchardWork: {
            kicker: "Selected work",
            intro: [
              "A closer look into Orchard Restaurant - a contemporary dining concept within the SHG ecosystem built around Asian Mediterranean cuisine, elevated hospitality and immersive guest experiences.",
              "The visual direction focused on translating Orchard's refined and atmospheric identity across menus, campaigns, print systems and guest-facing touchpoints, creating a cohesive experience inspired by contemporary dining, natural elegance and cinematic presentation."
            ],
            focus: {
              kicker: "Orchard Restaurant",
              href: "https://orchardyyc.com/",
              label: "orchardyyc.com"
            },
            identity: {
              layout: "orchard",
              logoSrc: "assets/portfolio/shg-project/orchard.svg",
              logoAlt: "Orchard Restaurant logo",
              typography: {
                label: "01. Typography",
                typeface: "Cormorant Garamond",
                weight: "Bold",
                caseLabel: "Title case / uppercase"
              }
            }
          },
          outcomes: {
            kicker: "Outcome",
            titleLines: ["BUILDING", "ATMOSPHERE", "AT SCALE"],
            items: [
              "A long-term design partnership focused on shaping hospitality experiences across multiple concepts, guest journeys and evolving brand identities.",
              "From immersive cocktail venues to elevated dining experiences, each project required its own atmosphere while remaining connected to a larger visual ecosystem.",
              "The result is an ongoing body of work built to support growth, consistency and future expansion across the SHG portfolio."
            ]
          },
          credits: {
            kicker: "Project details",
            items: [
              { label: "Role", value: "Senior Brand & Experience Designer" },
              { label: "Collaboration model", value: "Embedded long-term hospitality partner" },
              { label: "Core surfaces", value: "Identity systems, editorial menus, campaigns, venue experiences and guest-facing touchpoints" },
              { label: "Status", value: "Active collaboration since 2017" }
            ]
          },
          explore: {
            link: "Explore my work",
            next: {
              href: "project-mmhc.html",
              label: "Manhattan Mental Health Counseling"
            }
          }
        }
      }
    },
    {
      routeId: "progressAndCases",
      path: "/progress-and-cases.html",
      aliases: ["/progress-and-cases.html"],
      title: "PROGRESS AND CASES",
      description: "A dedicated case study exploring hospitality brand systems, menus, campaigns and immersive guest-facing design work created for Syndicate Hospitality Group.",
      bodyClass: "project-page project-page-dark project-page-shg",
      rail: {
        primary: "PROJECT",
        secondary: "ONE"
      },
      heroMedia: {
        type: "video",
        src: "assets/portfolio/shg-project/shg-1-optimized.mp4",
        alt: "Syndicate Hospitality Group hero reel"
      },
      gallery: [
        {
          src: "assets/portfolio/shg-project/shelter-01.webp",
          alt: "Shelter Cocktail Bar hospitality brand application overview",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          layout: "pair",
          frameWidth: "1440px",
          items: [
            {
              src: "assets/portfolio/shg-project/shelter-02.webp",
              alt: "Shelter Cocktail Bar branded print detail",
              position: "50% 50%"
            },
            {
              src: "assets/portfolio/shg-project/shelter-04.webp",
              alt: "Shelter Cocktail Bar branded collateral detail",
              position: "50% 50%"
            }
          ]
        },
        {
          src: "assets/portfolio/shg-project/shelter-03.webp",
          alt: "Shelter Cocktail Bar menu and identity presentation",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          src: "assets/portfolio/shg-project/shelter-06.webp",
          alt: "Shelter Cocktail Bar brand system surface",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          layout: "pair",
          frameWidth: "1440px",
          items: [
            {
              src: "assets/portfolio/shg-project/shelter-05.webp",
              alt: "Shelter Cocktail Bar menu composition detail",
              position: "50% 50%"
            },
            {
              src: "assets/portfolio/shg-project/shelter-07.webp",
              alt: "Shelter Cocktail Bar campaign framing detail",
              position: "50% 50%"
            }
          ]
        },
        {
          src: "assets/portfolio/shg-project/shelter-09.webp",
          alt: "Shelter Cocktail Bar hospitality brand presentation wide layout",
          position: "50% 50%",
          frameWidth: "1440px"
        }
      ],
      fortunasGallery: [
        {
          src: "assets/portfolio/shg-project/fortunas-row-00.webp",
          alt: "Fortuna's Row exterior entrance and event signage",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          layout: "pair",
          frameWidth: "1440px",
          items: [
            {
              src: "assets/portfolio/shg-project/fortunas-row-02.webp",
              alt: "Fortuna's Row warm bar interior detail",
              position: "50% 50%"
            },
            {
              src: "assets/portfolio/shg-project/fortunas-row-03.webp",
              alt: "Fortuna's Row dining room and chandelier atmosphere",
              position: "50% 50%"
            }
          ]
        },
        {
          src: "assets/portfolio/shg-project/fortunas-row-07.webp",
          alt: "Fortuna's Row main dining room interior",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          src: "assets/portfolio/shg-project/fortunas-row-04.webp",
          alt: "Fortuna's Row editorial menu spread",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          layout: "pair",
          frameWidth: "1440px",
          items: [
            {
              src: "assets/portfolio/shg-project/fortunas-row-05.webp",
              alt: "Fortuna's Row embossed menu cover detail",
              position: "50% 50%"
            },
            {
              src: "assets/portfolio/shg-project/fortunas-row-06.webp",
              alt: "Fortuna's Row leather menu and monogram detail",
              position: "50% 50%"
            }
          ]
        },
        {
          src: "assets/portfolio/shg-project/fortunas-row-08.webp",
          alt: "Fortuna's Row printed collateral and menu detail",
          position: "50% 50%",
          frameWidth: "1440px"
        }
      ],
      orchardGallery: [
        {
          src: "assets/portfolio/shg-project/orchard-02.webp",
          alt: "Orchard Restaurant atmospheric dining room and guest experience",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          src: "assets/portfolio/shg-project/orchard-03.webp",
          alt: "Orchard Restaurant interior composition with layered natural textures",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          layout: "pair",
          frameWidth: "1440px",
          items: [
            {
              src: "assets/portfolio/shg-project/orchard-04.webp",
              alt: "Orchard Restaurant vertical menu and hospitality collateral detail",
              position: "50% 50%"
            },
            {
              src: "assets/portfolio/shg-project/orchard-05.webp",
              alt: "Orchard Restaurant vertical print system detail",
              position: "50% 50%"
            }
          ]
        },
        {
          src: "assets/portfolio/shg-project/orchard-06.webp",
          alt: "Orchard Restaurant dining atmosphere and cinematic interior framing",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          layout: "pair",
          frameWidth: "1440px",
          items: [
            {
              src: "assets/portfolio/shg-project/orchard-07.webp",
              alt: "Orchard Restaurant branded guest-facing touchpoint",
              position: "50% 50%"
            },
            {
              src: "assets/portfolio/shg-project/orchard-08.webp",
              alt: "Orchard Restaurant elevated dining brand application",
              position: "50% 50%"
            }
          ]
        },
        {
          src: "assets/portfolio/shg-project/orchard-09.webp",
          alt: "Orchard Restaurant print and campaign presentation",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          layout: "pair",
          frameWidth: "1440px",
          items: [
            {
              src: "assets/portfolio/shg-project/orchard-10.webp",
              alt: "Orchard Restaurant vertical brand collateral composition",
              position: "50% 50%"
            },
            {
              src: "assets/portfolio/shg-project/orchard-11.webp",
              alt: "Orchard Restaurant vertical menu and print detail",
              position: "50% 50%"
            }
          ]
        }
      ],
      locales: {
        en: {
          footer: "Case\nstudy",
          hero: {
            rail: { primary: "PROGRESS", secondary: "AND CASES" },
            kicker: "Case collection",
            titleLines: ["CASE", "SHOWCASE"],
            watermark: "+",
            logoSrc: "assets/portfolio/shg-project/syndicate-hospitality-group.svg",
            logoAlt: "Syndicate Hospitality Group logo",
            logoClass: "project-title-logo-shg"
          },
          overview: {
            kicker: "Overview",
            lead: "A long-term hospitality branding collaboration focused on building cinematic, guest-facing visual systems across multiple premium venues, campaigns and experiential touchpoints.",
            stats: [
              { label: "Deliverables", value: "Brand systems, editorial menus, launch campaigns, venue collateral and experiential touchpoints" },
              { label: "Focus", value: "Creating cohesion across venues while allowing each brand to retain its own atmosphere and character" },
              { label: "Tone", value: "Cinematic, elevated, immersive and experience-driven" }
            ],
            details: [
              { label: "Location", value: "Calgary, Alberta, Canada" },
              { label: "Collaboration", value: "2017 - Present" },
              { label: "Industry", value: "Hospitality / Food & Beverage" },
              { label: "Services", value: "Visual identity systems, hospitality art direction, editorial menu design, campaign rollouts, launch assets and guest-facing brand experiences" }
            ]
          },
          marks: {
            kicker: "Venues included",
            items: [
              {
                label: "FORTUNA'S ROW",
                logoSrc: "assets/portfolio/shg-project/fortunas-row.svg",
                logoAlt: "Fortuna's Row logo",
                logoClass: "project-venue-mark-logo-fortunas-row"
              },
              {
                label: "SHELTER COCKTAIL BAR",
                logoSrc: "assets/portfolio/shg-project/shelter.svg",
                logoAlt: "Shelter Cocktail Bar logo",
                logoClass: "project-venue-mark-logo-shelter"
              },
              {
                label: "ORCHARD",
                logoSrc: "assets/portfolio/shg-project/orchard.svg",
                logoAlt: "Orchard logo",
                logoClass: "project-venue-mark-logo-orchard"
              },
              {
                label: "MASA MAMA",
                logoSrc: "assets/portfolio/shg-project/masa-mama.svg",
                logoAlt: "Masa Mama logo",
                logoClass: "project-venue-mark-logo-masa-mama"
              }
            ]
          },
          recognition: {
            kicker: "Recognition",
            items: [
              {
                venue: "Fortuna's Row",
                body: "Contemporary Latin American supper club recognized among Calgary's leading hospitality concepts through editorial features, industry recognition and national restaurant nominations.",
                entries: [
                  "Avenue Magazine - Best Restaurants Calgary",
                  "Air Canada EnRoute - Best New Restaurants Longlist"
                ]
              },
              {
                venue: "Shelter Cocktail Bar",
                body: "A nightlife-driven cocktail experience recognized within Canada's contemporary bar scene through national rankings and hospitality industry features.",
                entries: [
                  "Canada's Best Bars - Top 20",
                  "North America's 50 Best Bars ecosystem"
                ]
              },
              {
                venue: "Orchard Restaurant",
                body: "A refined contemporary dining concept recognized through editorial features highlighting its elevated atmosphere, culinary direction and guest experience.",
                entries: [
                  "Canada's 100 Best - Editorial Feature",
                  "Calgary contemporary dining features"
                ]
              },
              {
                venue: "Masa Mama Taqueria",
                body: "A modern taqueria concept recognized for bringing a fresh and energetic approach to contemporary hospitality within Calgary's dining scene.",
                entries: [
                  "Avenue Magazine - Best New Restaurants 2025",
                  "Calgary hospitality editorial features"
                ]
              }
            ]
          },
          framework: {
            kicker: "Goals of the project",
            titleLines: ["BUILT TO SCALE", "WITH ATMOSPHERE"],
            items: [
              {
                title: "DEVELOP A COHESIVE VISUAL ECOSYSTEM ACROSS MULTIPLE VENUES",
                body: "Establish a premium visual standard across hospitality concepts while allowing each venue to maintain its own identity, mood and guest experience."
              },
              {
                title: "TRANSFORM OPERATIONAL DESIGN INTO PART OF THE ATMOSPHERE",
                body: "Menus, printed materials and campaign assets were designed to feel intentional, immersive and integrated into the overall guest journey."
              },
              {
                title: "CREATE A SYSTEM BUILT FOR EVOLUTION AND EXPANSION",
                body: "Develop scalable design foundations capable of supporting seasonal campaigns, venue launches and ongoing refinement without losing consistency."
              }
            ]
          },
          gallery: {
            kicker: "Selected work",
            intro: [
              "A closer look into Shelter Cocktail Bar - an atmospheric cocktail concept within the SHG ecosystem focused on immersive nightlife experiences, elevated presentation and cinematic hospitality design.",
              "The visual direction centered around building a darker and more refined identity across menus, campaigns, print systems and guest-facing touchpoints, creating a cohesive experience inspired by contemporary cocktail culture and nightlife atmosphere."
            ],
            focus: {
              kicker: "Shelter Cocktail Bar",
              href: "https://shelteryyc.com/",
              label: "shelteryyc.com"
            },
            brandIdentity: {
              iconSrc: "assets/portfolio/shg-project/shelter.svg",
              iconAlt: "Shelter icon",
              wordmarkSrc: "assets/portfolio/shg-project/shelter-wordmark.svg",
              wordmarkAlt: "Shelter wordmark",
              iconLabel: "01. Icon",
              wordmarkLabel: "02. Wordmark",
              typography: {
                label: "03. Typography",
                typeface: "Adobe Devanagari",
                weight: "Regular",
                caseLabel: "All caps"
              }
            }
          },
          drinksIcons: {
            kicker: "Drinks icons",
            body: "A modular icon language for presenting glassware, ingredients and drink details in a way that feels tactile, inventive and unmistakably Shelter.",
            icons: SHELTER_DRINKS_ICON_DEFS
          },
          fortunasWork: {
            kicker: "Selected work",
            intro: [
              "A closer look into Fortuna's Row - a contemporary Latin American supper club within the SHG ecosystem blending immersive dining, cocktail culture and cinematic hospitality experiences.",
              "The visual direction focused on translating the venue's expressive and atmospheric identity across menus, campaigns, print systems and guest-facing touchpoints, creating a cohesive experience inspired by elevated dining, nightlife energy and modern supper club culture."
            ],
            focus: {
              kicker: "Fortuna's Row",
              href: "https://fortunasrow.com/",
              label: "fortunasrow.com"
            },
            identity: {
              logoSrc: "assets/portfolio/shg-project/fortunas-row.svg",
              logoAlt: "Fortuna's Row logo",
              variationLabel: "01. Logo variations",
              variations: [
                { src: "assets/portfolio/shg-project/fortunas-row-logo-variations-01.svg", alt: "Fortuna's Row logo variation 01" },
                { src: "assets/portfolio/shg-project/fortunas-row-logo-variations-02.svg", alt: "Fortuna's Row logo variation 02" },
                { src: "assets/portfolio/shg-project/fortunas-row-logo-variations-03.svg", alt: "Fortuna's Row logo variation 03" },
                { src: "assets/portfolio/shg-project/fortunas-row-logo-variations-04.svg", alt: "Fortuna's Row logo variation 04" },
                { src: "assets/portfolio/shg-project/fortunas-row-logo-variations-05.svg", alt: "Fortuna's Row logo variation 05" }
              ],
              typography: {
                label: "02. Typography",
                typeface: "Averia Serif",
                weight: "Regular",
                caseLabel: "Title case / uppercase"
              }
            }
          },
          orchardWork: {
            kicker: "Selected work",
            intro: [
              "A closer look into Orchard Restaurant - a contemporary dining concept within the SHG ecosystem built around Asian Mediterranean cuisine, elevated hospitality and immersive guest experiences.",
              "The visual direction focused on translating Orchard's refined and atmospheric identity across menus, campaigns, print systems and guest-facing touchpoints, creating a cohesive experience inspired by contemporary dining, natural elegance and cinematic presentation."
            ],
            focus: {
              kicker: "Orchard Restaurant",
              href: "https://orchardyyc.com/",
              label: "orchardyyc.com"
            },
            identity: {
              layout: "orchard",
              logoSrc: "assets/portfolio/shg-project/orchard.svg",
              logoAlt: "Orchard Restaurant logo",
              typography: {
                label: "01. Typography",
                typeface: "Cormorant Garamond",
                weight: "Bold",
                caseLabel: "Title case / uppercase"
              }
            }
          },
          outcomes: {
            kicker: "Outcome",
            titleLines: ["BUILDING", "ATMOSPHERE", "AT SCALE"],
            items: [
              "A long-term design partnership focused on shaping hospitality experiences across multiple concepts, guest journeys and evolving brand identities.",
              "From immersive cocktail venues to elevated dining experiences, each project required its own atmosphere while remaining connected to a larger visual ecosystem.",
              "The result is an ongoing body of work built to support growth, consistency and future expansion across the SHG portfolio."
            ]
          },
          credits: {
            kicker: "Project details",
            items: [
              { label: "Role", value: "Senior Brand & Experience Designer" },
              { label: "Collaboration model", value: "Embedded long-term hospitality partner" },
              { label: "Core surfaces", value: "Identity systems, editorial menus, campaigns, venue experiences and guest-facing touchpoints" },
              { label: "Status", value: "Active collaboration since 2017" }
            ]
          },
          explore: {
            link: "Explore my work",
            next: {
              href: "project-mmhc.html",
              label: "Manhattan Mental Health Counseling"
            }
          }
        }
      }
    },
    {
      routeId: "aiSystem",
      path: "/ai-system.html",
      aliases: ["/ai-system.html"],
      title: "AI SYSTEM",
      description: "An AI-powered live commerce marketplace combining creator tools, gamification and an AI voice concierge.",
      bodyClass: "project-page project-page-dark project-page-swag",
      rail: {
        primary: "AI",
        secondary: "SYSTEM"
      },
      locales: {
        en: {
          footer: "Case\nstudy",
          hero: {
            rail: { primary: "GLOBAL", secondary: "AI OPS" },
            brandMark: { src: "assets/portfolio/ai-system/yuanbao-white.svg", alt: "Yuanbao" },
            kicker: "AI Site Building / Product Listing / Ad Campaigns / Store Operations / AI Agents / Creative Assets / Pricing / Campaign Delivery / Inspection Submission and Quality Reports / Email Marketing (EDM) / Theme Customization / Planning / Logistics",
            titleLines: ["AI GROWTH", "ENGINE"],
            titleAccent: "",
            watermark: "ITERATION"
          },
          swag: {
            pitchDeck: {
              kicker: "AI-powered commerce ecosystem",
              siteUrl: "assets/portfolio/ai-system/pardx/index.html",
              intro: "Creators and brands can launch and grow a global business in one place. AI helps them build storefronts, select products, create content, run ads, manage daily operations, serve customers and coordinate cross-border shipping.",
              imageSrc: "assets/portfolio/ai-system/commerce-ecosystem.webp",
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
                  imageSrc: "assets/portfolio/ai-system/product-listings.png",
                  imageWidth: 2280,
                  imageHeight: 1545,
                  imageAlt: "Three product listing drafts imported from a website",
                  additionalImages: [{ src: "assets/portfolio/ai-system/localized-pricing.png", alt: "Localized product names and selling prices for three items", width: 2280, height: 1545 }]
                },
                {
                  number: "4",
                  title: "AI AD CAMPAIGNS",
                  body: "Plan campaigns and allocate your ad budget with AI. Use performance data to refine your strategy and get more conversions from your spend. Create ad visuals and copy faster with AI assistance.",
                  imageLayout: "screenshot",
                  visualSide: "right",
                  imageSrc: "assets/portfolio/ai-system/ad-planning.png",
                  imageWidth: 2280,
                  imageHeight: 1545,
                  imageAlt: "AI planning tools for Meta ad budgets, audiences and creative",
                  additionalImages: [
                    { src: "assets/portfolio/ai-system/ad-performance.png", alt: "Campaign dashboard showing ad spend, purchases and return on ad spend", width: 2280, height: 1545 },
                    { src: "assets/portfolio/ai-system/ad-creative.png", alt: "Ad editor with product imagery, copy and a backpack ad preview", width: 2280, height: 1545 }
                  ]
                },
                {
                  number: "5",
                  title: "AI EMAIL SUPPORT & EDM TEMPLATES",
                  body: "Use AI to handle customer inquiries and reply faster. Build professional marketing emails with templates for product launches, cart reminders and restock alerts.",
                  imageLayout: "screenshot",
                  imageSrc: "assets/portfolio/ai-system/email-support.png",
                  imageWidth: 2280,
                  imageHeight: 1545,
                  imageAlt: "Email support ticket for an order tracking inquiry with an AI reply assistant",
                  additionalImages: [{ src: "assets/portfolio/ai-system/email-templates.png", alt: "Marketing email template library with launches, welcome emails and reminders", width: 2280, height: 1545 }]
                },
                { ...aiImageGenerationChapter, number: "6" }
              ],
              showCardSwap: true,
              phases: [
                {
                  status: "ONBOARDING",
                  screen: "Meet SWAGGY",
                  action: "Start guided setup",
                  title: "AI-led onboarding",
                  body: "SWAGGY introduces the marketplace, reduces friction and helps users understand the product through guided, branded interaction."
                },
                {
                  status: "LIVE ROOM",
                  screen: "Auction Wars",
                  action: "Join live bid",
                  title: "Live commerce as performance",
                  body: "Auction rooms are designed as participatory moments with tension, status and visible actions instead of passive browsing."
                },
                {
                  status: "SELLER",
                  screen: "Show prep",
                  action: "Build seller flow",
                  title: "Creator-first selling tools",
                  body: "Sellers are treated as performers and brands, with tools for preparation, presentation, identity and confidence before going live."
                },
                {
                  status: "REWARDS",
                  screen: "XP season",
                  action: "Claim reward",
                  title: "Gamified retention loops",
                  body: "XP, badges, cosmetics, seasons and treasure hunts turn repeated commerce behavior into progress users can see and return to."
                }
              ]
            }
          },
          explore: {
            link: "Explore my work",
            previous: {
              href: "/",
              label: "HOME"
            },
            next: {
              href: "/global-expansion.html",
              label: "GLOBAL EXPANSION"
            }
          }
        }
      }
    },
    {
      routeId: "projectSwag",
      pinId: "maryland-us",
      path: "/project-swag.html",
      aliases: ["/projects/swag", "/projects/swag/", "/project-swag.html"],
      title: "S.W.A.G. | Claudiu Angheloni",
      description: "A founder-level product design case study for S.W.A.G., an AI-powered live commerce and resale marketplace built around creator tools, gamification and SWAGGY, an AI voice concierge.",
      bodyClass: "project-page project-page-dark project-page-swag",
      rail: {
        primary: "PROJECT",
        secondary: "TWO"
      },
      heroMedia: {
        type: "video",
        src: "assets/portfolio/swag-project/video-optimized.mp4",
        alt: "S.W.A.G. product vision reel"
      },
      gallery: [],
      panel: {
        title: "S.W.A.G. - Stuff We All Get",
        clientName: "S.W.A.G.",
        logoSrc: "assets/portfolio/logos.svg",
        logoSymbol: "swag",
        logoViewBox: "494.845 0 58.906 65.839",
        logoHeight: 65,
        logoAlt: "S.W.A.G. wordmark",
        logoClass: "project-panel-logo-swag",
        meta: "Co-Founder / CDO / product design",
        year: "Startup product",
        status: "AI live commerce concept",
        description: "An AI-powered live commerce and resale marketplace shaped around creator identity, live auctions, gamification, rewards and SWAGGY, a branded voice concierge.",
        mediaType: "video",
        mediaSrc: "assets/portfolio/swag-project/video-project-panel-optimized.mp4",
        highlights: [
          "Founder-level product vision and experience direction",
          "Marketplace, creator and gamification systems",
          "AI concierge concept, onboarding and retention loops"
        ],
        ctaHref: "/project-swag.html",
        ctaLabel: "See the full project"
      },
      locales: {
        en: {
          footer: "Case\nstudy",
          hero: {
            kicker: "AI live commerce / marketplace systems / product design",
            titleLines: ["S.W.A.G.", "STUFF WE", "ALL GET"],
            titleAccent: "",
            watermark: "SWAG",
            logoSrc: "assets/portfolio/swag-project/swag-logo.svg",
            logoAlt: "S.W.A.G. logo",
            logoClass: "project-title-logo-swag"
          },
          overview: {
            kicker: "Overview",
            lead: "S.W.A.G. is an AI-powered live commerce and resale marketplace designed to turn shopping into participation, selling into performance and AI into a guided marketplace companion.",
            stats: [
              { label: "Positioning", value: "The first AI voice concierge for live commerce." },
              { label: "Location", value: "Maryland, USA" },
              { label: "Role", value: "Co-Founder and Chief Design Officer shaping product vision, UX strategy, brand direction and mobile experience." },
              { label: "Product thesis", value: "Commerce becomes stronger when marketplace behavior, creator identity, gamification and AI assistance work as one system." }
            ],
            details: [
              { label: "Type", value: "Startup product / live commerce marketplace" },
              { label: "Scope", value: "Product vision, UX strategy, mobile app design, gamification, AI interaction concepts, brand system and investor narrative" },
              { label: "Core idea", value: "Shopping as entertainment, selling as performance, users as identities and AI as guidance." }
            ]
          },
          swag: {
            problemSolution: {
              kicker: "Problem and solution",
              problem: {
                title: "Marketplace behavior was too transactional",
                body: "Most resale and live shopping experiences focus on listings, bids and checkout, but they rarely create identity, ritual or long-term emotional retention."
              },
              solution: {
                title: "Turn commerce into participation",
                body: "S.W.A.G. combines live auctions, creator tools, rewards, progression and SWAGGY, an AI concierge designed to guide buyers, help sellers and make the marketplace feel alive."
              }
            },
            brandGuidelines: {
              kicker: "Brand guidelines",
              colorAria: "S.W.A.G. color system",
              colors: [
                { name: "AI mint", value: "#94FFBF" },
                { name: "Commerce teal", value: "#007F7D" },
                { name: "Signal green", value: "#59CCA4" },
                { name: "Deep base", value: "#21212B" },
                { name: "Surface graphite", value: "#292C35" }
              ]
            },
            social: {
              kicker: "Social media",
              intro: "The social layer should behave like campaign proof: compact, high-signal frames that can later hold launch posts, feature drops or creator-led announcements.",
              items: [
                { title: "Launch signal", body: "AI concierge positioning and first-product promise.", imageSrc: "assets/portfolio/swag-project/instagram-1.webp", imageAlt: "S.W.A.G. Instagram launch post" },
                { title: "Creator economy", body: "Seller identity, rituals and live selling behavior.", imageSrc: "assets/portfolio/swag-project/instagram-2.webp", imageAlt: "S.W.A.G. Instagram creator economy post" },
                { title: "Reward loop", body: "XP, badges, seasons and participation mechanics.", imageSrc: "assets/portfolio/swag-project/instagram-3.webp", imageAlt: "S.W.A.G. Instagram reward loop post" }
              ]
            },
            pitchDeck: {
              kicker: "Pitch deck design",
              intro: "The investor deck translated the product thesis into a clear narrative: market behavior, AI differentiation, creator economy mechanics and the retention system behind S.W.A.G.",
              imageSrc: "assets/portfolio/swag-project/pitch-deck-2.webp",
              imageWidth: 1920,
              imageHeight: 1480,
              imageAlt: "S.W.A.G. pitch deck design overview"
            },
            mobile: {
              kicker: "Mobile application design",
              titleLines: ["A MARKETPLACE BUILT", "LIKE A LIVE GAME"],
              intro: "The app story is structured around the moments that create retention: onboarding, live action, seller preparation, AI guidance and visible progression.",
              imageSrc: "assets/portfolio/swag-project/people-streaming-2.webp?v=20260610-skullhero-v1",
              imageWidth: 1672,
              imageHeight: 941,
              imageAlt: "People streaming through the S.W.A.G. live commerce mobile experience",
              conclusion: "The S.W.A.G. mobile app was designed as a complete live commerce ecosystem, combining discovery, live auctions, messaging, rewards, user profiles, and AI assistance into one mobile-first experience. The goal was to make resale feel faster, more social, more competitive, and easier to navigate through a clear interface built around real-time shopping behavior.",
              chapters: [
                {
                  number: "01",
                  title: "ONBOARDING",
                  body: "A fast first step into the marketplace: social login, email access and guided setup keep the entry simple while making the product feel branded from the first tap.",
                  imageSrc: "assets/portfolio/swag-project/mockups/onboarding.webp",
                  imageWidth: 1500,
                  imageHeight: 1125,
                  imageAlt: "S.W.A.G. onboarding mobile mockups"
                },
                {
                  number: "02",
                  title: "FOR YOU, DISCOVERY & PROFILE",
                  body: "For You, Explore and Profile turn browsing into a live commerce loop: active auctions, seller discovery, product drops, profile progress and storefront identity in one flow.",
                  imageSrc: "assets/portfolio/swag-project/mockups/02-for-you.webp",
                  imageWidth: 1500,
                  imageHeight: 1125,
                  imageAlt: "S.W.A.G. For You, discovery and profile mobile mockups",
                  visualSide: "right"
                },
                {
                  number: "03",
                  title: "LIVE AUCTIONS",
                  body: "The live auction screen keeps seller video, item details, timer, chat, bid controls and reward feedback visible without slowing down the moment of buying.",
                  imageSrc: "assets/portfolio/swag-project/03.webp",
                  imageWidth: 1500,
                  imageHeight: 1203,
                  imageAlt: "S.W.A.G. live auctions mobile mockups"
                }
              ],
              componentField: {
                kicker: "Graphic Elements",
                intro: "The graphic elements translate the core flows into reusable UI moments: auction states, messaging cards, social entry points, progress cues and micro-actions that keep the marketplace fast, recognizable and ready to scale.",
                aria: "S.W.A.G. interface component field",
                imageSrc: "assets/portfolio/swag-project/app-components.webp",
                imageWidth: 1672,
                imageHeight: 1015,
                imageAlt: "S.W.A.G. app interface components",
                privateTitle: "Private Auctions",
                privateMeta: " • Invitation",
                privateBody: "invited you to a private auction",
                joinLabel: "Join",
                auctionTitle: "Auctions",
                auctionMeta: " • Invitation",
                auctionBody: "invited you to a private auction",
                declineLabel: "Decline",
                acceptLabel: "Accept",
                messageBody: "I'll give you $24, what do you think?",
                nowLabel: "Now",
                haggleTitle: "Haggles",
                haggleBody: "Rob@122 started following...",
                facebookLabel: "Continue with Facebook",
                googleLabel: "Continue with Google",
                appleLabel: "Continue with Apple",
                scheduleLabel: "Schedule",
                itemsLabel: "Items",
                setupLabel: "Setup",
                finishLabel: "Finish",
                addItemLabel: "Add new item"
              },
              appScreens: {
                kicker: "Application screen system",
                intro: "The complete screen set shows how S.W.A.G. scales beyond the hero flows into a broader product surface: discovery, messaging, profile behavior, offers, checkout states and account controls working as one marketplace system.",
                imageSrc: "assets/portfolio/swag-project/app-screens-2.webp",
                imageWidth: 1460,
                imageHeight: 2353,
                imageAlt: "S.W.A.G. mobile application screen system"
              },
              phases: [
                {
                  status: "ONBOARDING",
                  screen: "Meet SWAGGY",
                  action: "Start guided setup",
                  title: "AI-led onboarding",
                  body: "SWAGGY introduces the marketplace, reduces friction and helps users understand the product through guided, branded interaction."
                },
                {
                  status: "LIVE ROOM",
                  screen: "Auction Wars",
                  action: "Join live bid",
                  title: "Live commerce as performance",
                  body: "Auction rooms are designed as participatory moments with tension, status and visible actions instead of passive browsing."
                },
                {
                  status: "SELLER",
                  screen: "Show prep",
                  action: "Build seller flow",
                  title: "Creator-first selling tools",
                  body: "Sellers are treated as performers and brands, with tools for preparation, presentation, identity and confidence before going live."
                },
                {
                  status: "REWARDS",
                  screen: "XP season",
                  action: "Claim reward",
                  title: "Gamified retention loops",
                  body: "XP, badges, cosmetics, seasons and treasure hunts turn repeated commerce behavior into progress users can see and return to."
                }
              ]
            }
          },
          marks: {
            kicker: "Product systems",
            items: ["LIVE AUCTIONS", "CREATOR TOOLS", "AI CONCIERGE", "XP REWARDS", "COMMUNITY"],
            systemMap: {
              aria: "S.W.A.G. application system diagram",
              nodes: {
                live: { title: "Live Auctions", body: "Watch / Bid / Win" },
                marketplace: { title: "Marketplace", body: "Browse / Buy" },
                core: { title: "S.W.A.G. Core", body: "Buy + Sell" },
                creator: { title: "Creator Tools", body: "List / Sell / Go Live" },
                rewards: { title: "Rewards + XP", body: "Progression" },
                community: { title: "Community", body: "Social" },
                swaggy: { title: "SWAGGY AI", body: "Guidance" }
              }
            }
          },
          framework: {
            kicker: "Process",
            titleLines: ["PRODUCT", "THINKING BEFORE", "INTERFACE"],
            items: [
              {
                title: "Define the product world",
                body: "The starting point was not a screen library, but a behavior model: why people buy, why sellers perform, what creates trust and what brings users back."
              },
              {
                title: "Shape creator and buyer journeys",
                body: "The marketplace needed to support listing, discovery, live auction energy, seller preparation, onboarding and repeat participation without feeling fragmented."
              },
              {
                title: "Design retention into the system",
                body: "Progression, levels, badges, treasure hunts, seasons and rewards were treated as product mechanics, not decorative engagement features."
              }
            ]
          },
          gallery: {
            kicker: "Logo concept design",
            intro: [
              "The S.W.A.G. identity needed to feel like a marketplace signal: digital, energetic, friendly and built for repetition across app UI, social drops and investor storytelling.",
              "The visual system uses mint and teal as active signals against a dark product world, keeping the brand playful without weakening the premium portfolio tone."
            ],
            brandIdentity: {
              iconLabel: "01. Mark",
              iconSrc: "assets/portfolio/swag-project/swag-logo.svg",
              iconAlt: "S.W.A.G. mark",
              wordmarkLabel: "02. Wordmark",
              wordmarkSrc: "assets/portfolio/swag-project/swag-wordmark.svg",
              wordmarkAlt: "S.W.A.G. wordmark",
              typography: {
                label: "03. Typography",
                typeface: "Poppins",
                weight: "Regular / Medium / Semibold",
                caseLabel: "Product UI and brand display"
              }
            }
          },
          outcomes: {
            kicker: "Founder contribution",
            titleLines: ["FROM IDEA", "TO PRODUCT", "SYSTEM"],
            items: [
              "A product vision connecting live shopping, resale behavior, creator identity, gamification and AI assistance into one marketplace experience.",
              "A CDO-level contribution spanning UX strategy, product structure, feature ideation, AI interaction concepts, onboarding, rewards and investor-level narrative.",
              "A design direction that positions S.W.A.G. as a differentiated commerce platform, not another marketplace."
            ]
          },
          credits: {
            kicker: "Project details",
            items: [
              { label: "Role", value: "Co-Founder and Chief Design Officer" },
              { label: "Contribution", value: "Product vision, UX strategy, product design, brand direction, gamification systems and AI interaction concepts" },
              { label: "Core product", value: "AI-powered live commerce and resale marketplace" },
              { label: "AI layer", value: "SWAGGY, a branded voice concierge for onboarding, selling strategy and engagement" }
            ]
          },
          explore: {
            link: "Explore my work",
            previous: {
              href: "project-mmhc.html",
              label: "Manhattan Mental Health Counseling"
            },
            next: {
              href: "project-the-natural-nipple.html",
              label: "The Natural Nipple"
            }
          }
        }
      }
    },
    {
      routeId: "projectPortfolioSystem",
      pinId: "lugoj-ro",
      path: "/project-portfolio-system.html",
      aliases: ["/projects/portfolio-system", "/projects/portfolio-system/", "/project-portfolio-system.html"],
      title: "Portfolio System | Claudiu Angheloni",
      description: "A case study of the Claudiu Angheloni portfolio system, blending cinematic interaction, modular content architecture and a custom-built frontend shell.",
      rail: {
        primary: "PROJECT",
        secondary: "TWO"
      },
      heroMedia: {
        type: "image",
        src: "assets/portfolio/portfolio-system/portfolio-state.png",
        alt: "Claudiu Angheloni portfolio system overview",
        position: "50% 62%",
        frameWidth: "1440px"
      },
      gallery: [
        {
          src: "assets/portfolio/portfolio-system/home-desktop.png",
          alt: "Home scene of the Claudiu Angheloni portfolio",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          layout: "pair",
          frameWidth: "1440px",
          items: [
            {
              src: "assets/portfolio/portfolio-system/about-desktop-mid.png",
              alt: "About page editorial layout focused on the chapter marker and title",
              position: "28% 50%"
            },
            {
              src: "assets/portfolio/portfolio-system/about-desktop-mid.png",
              alt: "About page editorial layout focused on the story body and oversized year marker",
              position: "72% 50%"
            }
          ]
        },
        {
          src: "assets/portfolio/portfolio-system/contact-desktop.png",
          alt: "Contact page interaction surface",
          position: "50% 50%",
          frameWidth: "1440px"
        }
      ],
      panel: {
        title: "Claudiu Angheloni Portfolio System",
        clientName: "Claudiu Angheloni",
        logoSrc: "assets/logo.svg",
        logoAlt: "Claudiu Angheloni logo",
        logoClass: "project-panel-logo-mark project-panel-logo-ca",
        meta: "Art direction / frontend system / motion language",
        year: "2026",
        status: "Case study coming soon",
        description: "A self-initiated portfolio system built to feel cinematic, modular and scalable, turning personal presentation into a stronger case-study platform.",
        mediaType: "image",
        mediaSrc: "assets/portfolio/portfolio-system/portfolio-state.png",
        highlights: [
          "Globe-led home scene and interactive portfolio focus",
          "Bilingual route system with modular page architecture",
          "A reusable case-study layer for future client work"
        ],
        ctaHref: "#",
        ctaLabel: "Project coming soon"
      },
      locales: {
        en: {
          footer: "Case\nstudy",
          hero: {
            kicker: "Portfolio system / art direction / frontend build",
            titleLines: ["PORTFOLIO", "SYSTEM"],
            titleAccent: "(CA)",
            watermark: "CA"
          },
          overview: {
            kicker: "Overview",
            lead: "A personal portfolio rebuilt as a presentation system: globe-led navigation, bilingual routing, modular content and a case-study structure designed to scale without losing atmosphere.",
            stats: [
              { label: "Deliverables", value: "Interface system, motion direction, content architecture" },
              { label: "Focus", value: "Turn a personal site into a living, authored showcase" },
              { label: "Stack", value: "Vanilla JS, Three.js, modular frontend architecture" }
            ],
            details: [
              { label: "Location", value: "Lugoj, Romania" },
              { label: "Timeline", value: "2026 - Current" },
              { label: "Type", value: "Personal brand / portfolio system" },
              { label: "Services", value: "Creative direction, UI systems, motion, frontend development" }
            ]
          },
          marks: {
            kicker: "System surfaces",
            items: ["HOME SCENE", "ABOUT TIMELINE", "CONTACT DESK", "PROJECT PAGES"]
          },
          framework: {
            kicker: "Goals of the project",
            titleLines: ["BUILT FOR", "IMMERSION AND", "EXPANSION"],
            items: [
              {
                title: "Give the first screen one unforgettable idea",
                body: "The home page had to behave like a poster with depth: globe, stars, wordmark and minimal UI working as one composition."
              },
              {
                title: "Keep every route distinct while preserving one language",
                body: "About, contact and project pages shift tone, but stay tied together through typography, pacing, grids and controlled motion."
              },
              {
                title: "Turn one custom case study into a reusable system",
                body: "The site needed a content layer that could absorb future projects without rebuilding templates or weakening the visual direction."
              }
            ]
          },
          gallery: {
            kicker: "Selected surfaces",
            intro: "Each surface handles a different job: home as poster, about as editorial rhythm, contact as interaction desk and project pages as proof structure."
          },
          outcomes: {
            kicker: "Outcome",
            titleLines: ["A PORTFOLIO", "THAT FEELS", "AUTHORED"],
            items: [
              "A stronger first impression built around one visual thesis instead of a generic portfolio layout.",
              "A modular frontend shell that can grow into more case studies without collapsing into one-off pages.",
              "A clearer bridge between visual identity, interaction design and the actual proof of work."
            ]
          },
          credits: {
            kicker: "Project details",
            items: [
              { label: "Role", value: "Creative direction, design, frontend engineering" },
              { label: "Motion language", value: "CSS choreography and custom runtime behaviors" },
              { label: "Core tools", value: "HTML, CSS, Vanilla JS, Three.js" },
              { label: "Status", value: "In active development" }
            ]
          },
          explore: {
            link: "Explore my work",
            previous: {
              href: "project-the-natural-nipple.html",
              label: "The Natural Nipple"
            },
            next: {
              href: "portfolio.html",
              label: "Explore my work"
            }
          }
        }
      }
    },
    {
      routeId: "projectTheNaturalNipple",
      pinId: "florida-us",
      path: "/project-the-natural-nipple.html",
      aliases: ["/projects/the-natural-nipple", "/projects/the-natural-nipple/", "/project-the-natural-nipple.html"],
      title: "The Natural Nipple | Claudiu Angheloni",
      description: "A complete brand and product design project developed in Florida, translating a complex research-driven feeding system into a clear and emotionally reassuring experience.",
      bodyClass: "project-page project-page-dark project-page-the-natural-nipple",
      rail: {
        primary: "PROJECT",
        secondary: "THREE"
      },
      heroMedia: {
        type: "image",
        src: "assets/portfolio/the-natural-nipple-project/the-natural-nipple-hero-02.webp",
        alt: "The Natural Nipple cinematic hero image",
        position: "50% 50%",
        frameWidth: "1440px"
      },
      gallery: [
        {
          src: "assets/portfolio/the-natural-nipple-project/the-natural-nipple-06.webp",
          alt: "The Natural Nipple product and packaging overview",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          layout: "pair",
          frameWidth: "1440px",
          items: [
            {
              src: "assets/portfolio/the-natural-nipple-project/the-natural-nipple-03.webp",
              alt: "The Natural Nipple product system detail image",
              position: "50% 50%"
            },
            {
              src: "assets/portfolio/the-natural-nipple-project/the-natural-nipple-01.webp",
              alt: "The Natural Nipple product and packaging portrait composition",
              position: "50% 50%"
            }
          ]
        },
        {
          src: "assets/portfolio/the-natural-nipple-project/the-natural-nipple-08.webp",
          alt: "The Natural Nipple cinematic lifestyle composition",
          position: "50% 50%",
          frameWidth: "1440px"
        }
      ],
      panel: {
        title: "The Natural Nipple",
        clientName: "The Natural Nipple",
        logoSrc: "assets/portfolio/logos.svg",
        logoSymbol: "tnn",
        logoViewBox: "821.967 0 71.299 65.839",
        logoHeight: 65,
        logoAlt: "The Natural Nipple logo",
        logoClass: "project-panel-logo-tnn",
        meta: "Branding / packaging / product visualization",
        year: "2022",
        status: "thenaturalnipple.com",
        description: "A complete brand and product design project developed in Florida, focused on translating a complex, research-driven feeding system into a clear, intuitive, and emotionally reassuring experience.",
        mediaType: "image",
        mediaSrc: "assets/portfolio/the-natural-nipple-project/the-natural-nipple-01.webp",
        highlights: [
          "End-to-end design direction across brand, packaging and visualization",
          "Minimal, human and intentional design that reduces noise",
          "Warm cinematic art direction with premium minimal compositions"
        ],
        ctaHref: "/projects/the-natural-nipple",
        ctaLabel: "See the full project"
      },
      locales: {
        en: {
          footer: "Case\nstudy",
          hero: {
            kicker: "Designing a feeding system that feels natural.",
            titleLines: ["THE NATURAL", "NIPPLE"],
            titleAccent: "",
            watermark: "TNN",
            logoSrc: "assets/portfolio/the-natural-nipple-project/logo/naturalNipple_secondary_color-logo.svg",
            logoAlt: "The Natural Nipple logo"
          },
          overview: {
            kicker: "Overview",
            lead: "A complete brand and product design project developed in Florida, focused on translating a complex, research-driven feeding system into a clear, intuitive, and emotionally reassuring experience.",
            stats: [
              { label: "System", value: "The Natural Nipple is a fully customizable infant feeding system built around natural breastfeeding principles - shape, feel, and flow." },
              { label: "Focus", value: "In 2022, the project focused on transforming a complex concept into a refined and accessible brand experience." },
              { label: "Approach", value: "Minimal, human, and intentional design focused on reducing noise and improving clarity." }
            ],
            details: [
              { label: "Location", value: "Florida" },
              { label: "Year", value: "2022" },
              { label: "Website", value: "thenaturalnipple.com" },
              { label: "My role", value: "End-to-end design direction including branding, packaging, product visualization, and art direction." }
            ]
          },
          framework: {
            kicker: "Key decisions",
            titleLines: ["CLARITY THROUGH SOFTNESS", "AND STRUCTURE"],
            items: [
              {
                title: "Challenge",
                body: "Simplifying a complex, research-driven product while maintaining trust, clarity, and emotional softness."
              },
              {
                title: "Approach",
                body: "Minimal, human, and intentional design focused on reducing noise and improving clarity."
              },
              {
                title: "Packaging",
                body: "Cylindrical packaging system with clear hierarchy, structured information, and strong visual balance."
              }
            ]
          },
          gallery: {
            kicker: "Visual direction",
            intro: "Cinematic lighting, warm tones, natural textures, premium minimal compositions."
          },
          outcomes: {
            kicker: "Outcome",
            titleLines: ["A COHESIVE SYSTEM", "THAT BUILDS TRUST"],
            items: [
              "A cohesive design system that builds trust and simplifies a complex product experience."
            ]
          },
          credits: {
            kicker: "Project details",
            items: [
              { label: "Tools", value: "Adobe Illustrator, Adobe Photoshop, 3D mockup workflows" },
              { label: "Design system", value: "Soft neutral palette, clean typography, minimal layouts, premium feel" },
              { label: "Visual direction", value: "Cinematic lighting, warm tones, natural textures, premium minimal compositions." },
              { label: "Website", value: "thenaturalnipple.com" }
            ]
          },
          explore: {
            link: "Explore my work",
            previous: {
              href: "project-swag.html",
              label: "S.W.A.G."
            },
            next: {
              href: "project-mmhc.html",
              label: "Manhattan Mental Health Counseling"
            }
          }
        }
      }
    },
    {
      routeId: "projectMmhc",
      pinId: "new-york-us",
      path: "/project-mmhc.html",
      aliases: ["/projects/mmhc", "/projects/mmhc/", "/project-mmhc.html"],
      title: "Manhattan Mental Health Counseling | Claudiu Angheloni",
      description: "An enterprise AI operations platform for clinical documentation auditing, combining automated note evaluation, human-in-the-loop review workflows, dashboard systems and AI governance into one operational environment.",
      bodyClass: "project-page project-page-dark project-page-mmhc",
      rail: {
        primary: "PROJECT",
        secondary: "FOUR"
      },
      heroMedia: {
        type: "image",
        src: "assets/portfolio/mmhc/mmhc-01.webp",
        alt: "MMHC platform dashboard showing audit volume, pass rate and practitioner quality trends",
        position: "50% 50%",
        frameWidth: "1440px"
      },
      gallery: [
        {
          src: "assets/portfolio/mmhc/mmhc-04.webp",
          alt: "Single note audit workspace with an 82 of 100 quality score, issue detection and reviewer feedback",
          position: "50% 50%",
          frameWidth: "1440px"
        },
        {
          src: "assets/portfolio/mmhc/mmhc-05.webp",
          alt: "Audit criteria and scoring matrix mapping evaluation rules across clinical notes",
          position: "50% 50%",
          frameWidth: "1440px"
        }
      ],
      narrativeGalleries: [
        [
          {
            src: "assets/portfolio/mmhc/mmhc-02.webp",
            alt: "Review queue with status pills, prioritization and assignment workflows",
            position: "50% 50%",
            frameWidth: "1440px"
          },
          {
            src: "assets/portfolio/mmhc/mmhc-03.webp",
            alt: "Notes queue with filtering and configurable audit criteria across high volumes",
            position: "50% 50%",
            frameWidth: "1440px"
          }
        ],
        [
          {
            src: "assets/portfolio/mmhc/mmhc-06.webp",
            alt: "AI governance dashboard for monitoring model behaviour and audit activity",
            position: "50% 50%",
            frameWidth: "1440px"
          },
          {
            src: "assets/portfolio/mmhc/mmhc-07.webp",
            alt: "AI logs and prompt management workspace tracking model versions and audit history",
            position: "50% 50%",
            frameWidth: "1440px"
          }
        ]
      ],
      panel: {
        title: "Manhattan Mental Health Counseling",
        clientName: "Manhattan Mental Health Counseling",
        logoSrc: "assets/portfolio/logos.svg",
        logoSymbol: "mmhc",
        logoViewBox: "0 0 208.421 65.839",
        logoHeight: 65,
        logoAlt: "Manhattan Mental Health Counseling logo",
        logoClass: "project-panel-logo-mmhc",
        meta: "AI operations platform / UX strategy / design system",
        year: "Selected work",
        status: "AI clinical documentation auditing platform",
        description: "An enterprise AI operations platform that turns clinical documentation auditing into a structured, transparent and scalable system, pairing automated note evaluation with human-in-the-loop oversight.",
        mediaType: "image",
        mediaSrc: "assets/portfolio/mmhc/mmhc-00.webp",
        highlights: [
          "AI-assisted note auditing with human-in-the-loop validation",
          "Operational dashboards, review queues and audit workspaces",
          "AI governance, prompt management and model monitoring"
        ],
        ctaHref: "/project-mmhc.html",
        ctaLabel: "See the full project"
      },
      locales: {
        en: {
          footer: "Case\nstudy",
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
                { name: "BEBEEPROUVETTEE", url: "https://bebeeprouvettee.hoood.com/" },
                { name: "M1KEWARDROBE", url: "https://m1kewardrobe.hoood.com/" },
                { name: "SCARLETT", url: "https://scarlett.hoood.com/" }
              ]
            },
          },
          overview: {
            media: [{
              type: "demo",
              src: "assets/portfolio/mmhc/mobile-demo/index.html#ai-studio",
              title: "HOOOD interactive mobile demo"
            }],
            kicker: "Overview",
            lead: "HOOOD gives creators worldwide one place to run an independent store, manage it with AI and source products from suppliers in China. Creators can quickly launch a store, select and list products, create content, run marketing campaigns and analyze sales. These tools help them earn from their content and grow their business globally.",
            stats: [
              { label: "Positioning", value: "Global distribution system for creators" },
              { label: "GOAL OF DEVELOPMENT", value: "The rules are transparent, contributors share the profits, and the experts are envisioned to participate in governance. By leveraging expert content, fan consensus, and dissemination to explain the premium prices of trendy items." }
            ],
            details: [
              { label: "Scope", value: "Independent storefronts, AI assistants, AI image and video generation, AI product selection and listing, AI-powered operations analytics, smart dashboards, supply chain management, global marketing and promotion, and commission payouts." },
              { label: "Core idea", value: "Empower Every Creator to Earn." }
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
              href: "/global-expansion.html",
              label: "GLOBAL EXPANSION"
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
    if (definition.routeId === "progressAndCases" && document.documentElement.lang === "en") {
      siteContent.routeTemplates.progressAndCases = {
        ...siteContent.routeTemplates.globalExpansion,
        page: siteContent.routeTemplates.globalExpansion.page
          .replace(/<nav class="expansion-page-nav"[^>]*>[\s\S]*?<\/nav>/, `<nav class="expansion-page-nav" aria-label="Page navigation">
                  <a href="/hoood.html" data-route-link="hoood">PSYLOS1</a>
                  <a href="/contact.html" data-route-link="contact">CONTACT</a>
                </nav>`)
          .replace(/(data-i18n="secondStoryKicker"[\s\S]*?<\/article>)[\s\S]*?(<nav class="expansion-page-nav")/, "$1\n\n                $2")
          .replace(/<h2 class="glitch-heading" data-text="PERFORMANCE COMPLIANCE FOUNDATION">[\s\S]*?<\/div>/, `<h2 class="glitch-heading" data-text="A WORKSPACE FOR THE ENTIRE PHOTO SHOOT">
                    <span class="glitch-heading-muted">(IN FOCUS)</span>
                    <span class="glitch-heading-line">A WORKSPACE FOR</span>
                    <span class="glitch-heading-line">THE ENTIRE PHOTO SHOOT</span>
                  </h2>
                  <div class="body-copy">
                    <p>Light Mirror brings photographers, stylists, and clients into one workspace. Before the shoot, the team can link visual references and wardrobe details to each shot. Afterward, photographers can compare edits side by side and send their picks to the client for review. Light Mirror saves the approved version for delivery, so the photographer can keep exploring other edits. (Ongoing improvements)</p>
                  </div>
                  <figure class="studio-preview">
                    <div class="about-audit-preview" style="aspect-ratio: 2514 / 1316; --preview-image: url('assets/portfolio/light-mirror/workspace.png')">
                      <img src="assets/portfolio/light-mirror/workspace.png" alt="Light Mirror workspace showing the shoot schedule, contact sheet and project progress" width="2514" height="1316" loading="lazy" decoding="async">
                    </div>
                    <figcaption class="expansion-page-nav"><a href="assets/portfolio/light-mirror/demo/index.html" target="_blank" rel="noopener noreferrer" aria-label="Open Light Mirror">Open Light Mirror &gt;</a></figcaption>
                  </figure>`)
          .replace("</article>", `  <figure class="studio-preview">
                    <div class="about-audit-preview" style="aspect-ratio: 2504 / 1309; --preview-image: url('assets/portfolio/mmhc/viral-content-studio.png')">
                      <img src="assets/portfolio/mmhc/viral-content-studio.png" alt="PSYLOS1 Content Studio showing saved Instagram posts organized by category" width="2504" height="1309" loading="lazy" decoding="async">
                    </div>
                    <figcaption class="expansion-page-nav"><a href="http://192.168.1.2:8089/" target="_blank" rel="noopener noreferrer" aria-label="Open Viral Content Studio">Open Viral Content Studio &gt;</a></figcaption>
                  </figure>
                </article>`)
          .replace(/<article class="about-story reveal-block">[\s\S]*?<\/article>/, story =>
            `<article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker">MA WORLD</span>
                    <span class="about-story-year">2026-</span>
                  </div>
                  <h1 class="glitch-heading" data-text="MA WORLD PROJECT PLAN">
                    <span class="glitch-heading-muted">(IP)</span>
                    <span class="glitch-heading-line">MA WORLD</span>
                    <span class="glitch-heading-line">PROJECT PLAN</span>
                  </h1>
                  <div class="body-copy">
                    <p>MA WORLD uses generative AI to curate stories and products inspired by East Asian underground subcultures. At its center are two virtual siblings, a brother and sister with distinct personalities, interests and ways of dressing. Their story unfolds on Instagram, where followers can discover products sold through the project's own online store. Once the team confirms that the stories attract an audience and lead to sales, it plans to explore brand partnerships, character merchandise, licensing and interactive entertainment.</p>
                  </div>
                  <figure class="studio-preview">
                    <div class="about-audit-preview" style="aspect-ratio: 2101 / 1182; --preview-image: url('assets/portfolio/ma-world/cover.png')">
                      <img src="assets/portfolio/ma-world/cover.png" alt="MA WORLD project plan cover featuring the two virtual siblings against a lime background" width="2101" height="1182" decoding="async">
                    </div>
                    <figcaption class="expansion-page-nav"><a href="assets/portfolio/ma-world/project-plan.pdf" target="_blank" rel="noopener noreferrer" aria-label="Open MA WORLD">Open MA WORLD &gt;</a></figcaption>
                  </figure>
                </article>` + "\n" + story.replace("<h1 ", "<h2 ").replace("</h1>", "</h2>")
          ),
        bodyClass: `${siteContent.routeTemplates.globalExpansion.bodyClass} progress-and-cases-page`,
        route: definition.routeId,
        path: definition.path,
        aliases: definition.aliases.slice(),
        title: definition.title
      };
      siteContent.translations.en.progressAndCases = {
        ...siteContent.translations.en.globalExpansion,
        mobileAboutTitle: "PROGRESS AND CASES",
        introKicker: "Viral Content Studio",
        secondStoryKicker: "Light Mirror",
        introYear: "2026-",
        waitForIt: "(AI-DRIVEN)",
        introTitleLine1: "CONTENT PRODUCTION",
        introTitleLine2: "MANAGEMENT PLATFORM",
        introBody: "Viral Content Studio helps teams turn saved posts into campaigns that promote their products. Creators can analyze top-performing posts, schedule projects, assign tasks, and quickly find the product assets they need. With AI templates, they can turn product images into campaign visuals and short videos. (Ongoing improvements)"
      };
      return;
    }
    siteContent.caseStudies[definition.routeId] = definition;
    siteContent.routeTemplates[definition.routeId] = createProjectTemplate(definition);
    if (definition.pinId) {
      siteContent.portfolioProjectDetails[definition.pinId] = { ...definition.panel };
    }
    siteContent.translations.en[definition.routeId] = createProjectDictionary(definition.locales.en);
  });
})();

Object.assign(window.SiteContent.routeTemplates.hoood, {
  bodyClass: "project-page project-page-dark psy-project",
  pageStyle: "/psylos1.css",
  shell: window.SiteContent.routeTemplates.projectMmhc.shell,
  page: "<div class=\"page-shell\"><div class=\"project-scroll-shell\"><main class=\"project-layout psy-reference\"><section class=\"project-intro\">\n                <div class=\"project-contact-layout\">\n                  <aside class=\"project-contact-rail\" aria-hidden=\"true\">\n                    <div class=\"project-contact-rail-stack\">\n                      <div class=\"project-contact-rail-word\">PSYLOS1</div>\n                    </div>\n                  </aside>\n\n                  <section class=\"project-contact-content\">\n                    <div class=\"project-contact-intro reveal-block is-visible\">\n                      <div class=\"project-contact-intro-meta\">\n                        <span class=\"project-contact-kicker\">Independent retail / Supply chain / Overseas marketing</span>\n                      </div>\n\n                      <div class=\"project-contact-stage\">\n                        <div class=\"project-contact-stage-head\">\n\n      <h1 class=\"project-contact-heading glitch-heading\" data-text=\"GLOBAL STREETWEAR PLATFORM (AI)\">\n\n        <span class=\"glitch-heading-line project-title-logo-line\">\n          <img class=\"project-title-logo project-title-logo-hoood\" src=\"assets/recognition/psylos1-white.svg\" alt=\"PSYLOS1\" width=\"400\" height=\"400\" loading=\"eager\" decoding=\"async\" style=\"width: var(--project-title-logo-width, clamp(108px, 12vw, 156px)); height: var(--project-title-logo-width, clamp(108px, 12vw, 156px)); object-fit: contain; object-position: left center; display: block;\">\n        </span>\n\n        <span class=\"glitch-heading-line\">GLOBAL</span><span class=\"glitch-heading-line\">STREETWEAR</span>\n              <span class=\"glitch-heading-line glitch-heading-line-inline\">\n                <span>PLATFORM</span>\n                <span class=\"glitch-heading-muted\">(AI)</span>\n              </span>\n\n      </h1>\n\n                          <p class=\"project-contact-watermark\" aria-hidden=\"true\">2024-</p>\n                        </div>\n                      </div>\n                    </div>\n                  </section>\n                </div>\n              </section><div class=\"project-hero-media-section psy-interactive-space\"><div class=\"project-hero-media-band\"><div class=\"project-hero-media project-hero-media-main project-hero-responsive-video\" id=\"store-gallery\" style=\"position:relative\"><iframe src=\"/assets/store-gallery/index.html\" title=\"PSYLOS1 editorial gallery\" style=\"display:block;position:absolute;inset:0;width:100%;height:100%;border:0\"></iframe></div></div></div><section id=\"psylos-overview\" class=\"project-overview reveal-block\">\n                <div class=\"project-content-shell project-content-shell-rail\">\n                  <div class=\"project-copy-column\">\n                    <div class=\"project-section-head\">\n                      <span class=\"project-contact-kicker\">Overview</span>\n                    </div>\n                    <div class=\"project-overview-grid\">\n                      <p class=\"project-overview-lead\">PSYLOS1 helps emerging streetwear brands enter overseas markets. It starts with a signature piece and works with local creators and media to show how people wear it. Shoppers can buy the piece through the PSYLOS1 store, while wholesale partners bring it to local retailers.</p>\n                      <div class=\"project-overview-stats\">\n\n      <div class=\"project-stat\">\n        <span class=\"project-stat-label\">Positioning</span>\n        <span class=\"project-stat-value\">Brand development and overseas retail for emerging streetwear labels.</span>\n      </div>\n\n\n\n      <div class=\"project-stat\">\n        <span class=\"project-stat-label\">Market focus</span>\n        <span class=\"project-stat-value\">North American streetwear is the starting point for international expansion.</span>\n      </div>\n\n                      </div>\n                    </div>\n\n                    <div class=\"project-detail-table\">\n\n\n      <div class=\"project-detail-row\">\n        <span class=\"project-detail-label\">Scope</span>\n        <span class=\"project-detail-value\">Independent retail, overseas content and advertising, brand supply and fulfilment.</span>\n      </div>\n\n      <div class=\"project-detail-row\">\n        <span class=\"project-detail-label\">For shoppers</span>\n        <span class=\"project-detail-value\">Distinctive designs at accessible prices, discovered through styling stories and the communities that share them.</span>\n      </div>\n\n                    </div>\n                  </div>\n                </div>\n              </section><section class=\"psy-module psy-store-heading\"><header class=\"psy-retail-heading\"><h2 class=\"project-section-title glitch-heading\">PSYLOS1 / Storefront</h2></header><psy-store-preview><figure class=\"retail-zone retail-desktop\"><div class=\"retail-screen\"><iframe src=\"https://psylos1.com/en\" loading=\"lazy\" tabindex=\"0\" title=\"PSYLOS1 desktop store\"></iframe></div></figure><figure class=\"retail-zone retail-mobile\"><div class=\"retail-screen\"><iframe src=\"https://psylos1.com/en\" loading=\"lazy\" tabindex=\"-1\" title=\"PSYLOS1 mobile store\"></iframe></div></figure><button type=\"button\" class=\"retail-edge edge-left\" aria-label=\"Show desktop store\"></button><button type=\"button\" class=\"retail-edge edge-right\" aria-label=\"Show mobile store\"></button></psy-store-preview><div class=\"expansion-page-nav retail-external\"><a href=\"https://psylos1.com/en\" target=\"_blank\" rel=\"noopener\">Open PSYLOS1 store ↗</a></div><p class=\"project-overview-lead\">The PSYLOS1 store brings emerging streetwear labels together in one place. Shoppers discover a collection and buy directly from its product page.</p><store-laptop id=\"storefront-demo\" class=\"store-feature\"><div class=\"sf-bar\"><button type=\"button\" data-index=\"0\" aria-pressed=\"true\">Product catalog</button><button type=\"button\" data-index=\"1\" aria-pressed=\"false\">Categories &amp; tags</button><button type=\"button\" class=\"sf-play\" aria-label=\"Pause animation\">Ⅱ</button></div><video class=\"sf-device-film\" muted playsinline loop preload=\"metadata\" aria-label=\"Metal laptop showing the product catalog, categories and style tags\" poster=\"/assets/store-features/laptop-poster.webp\" src=\"/assets/store-features/laptop.mp4\"></video></store-laptop><store-phones class=\"store-feature\"><h3 class=\"sf-mobile-heading\">PSYLOS1 / Mobile</h3><video class=\"sf-device-film\" muted playsinline loop preload=\"metadata\" aria-label=\"Stacked mobile screens showing Most Loved, HOOOD, Snap and Scan, and brand browsing\" poster=\"/assets/store-features/phones-poster.webp\" src=\"/assets/store-features/phones.mp4\"></video><div class=\"sf-bar\"><button type=\"button\" data-index=\"0\" aria-pressed=\"true\">Most Loved</button><button type=\"button\" data-index=\"1\" aria-pressed=\"false\">HOOOD</button><button type=\"button\" data-index=\"2\" aria-pressed=\"false\">Snap &amp; Scan</button><button type=\"button\" data-index=\"3\" aria-pressed=\"false\">Brand directory</button><button type=\"button\" class=\"sf-play\" aria-label=\"Pause animation\">Ⅱ</button></div></store-phones></section><section class=\"psy-module psy-chapter swag-mobile-experience reveal-block\"><div class=\"project-content-shell project-content-shell-rail\"><div class=\"project-copy-column\"><div class=\"project-section-head\"><span class=\"project-contact-kicker\">Overseas marketing</span></div><div class=\"swag-mobile-head\"><h2 class=\"project-section-title glitch-heading\">Overseas content<br>and advertising</h2></div><p class=\"project-overview-lead\">Local creators introduce a piece through styling. Paid campaigns carry the collection to new audiences and lead shoppers back to the store.</p></div></div><dolly-case data-collapsed=\"\" aria-label=\"Dolly Bae overseas marketing\" id=\"dolly-bae-case\"><section class=\"case-pane\" data-open=\"false\" style=\"--cover:url(/assets/overseas-marketing/dolly-side.webp)\"><button aria-controls=\"case-view-0\" aria-expanded=\"false\" class=\"case-select\" type=\"button\"><strong>Instagram</strong><span>Organic social</span></button><div aria-hidden=\"true\" class=\"case-clip\" inert=\"\"><div class=\"case-view\" id=\"case-view-0\"><div class=\"ig-frame\"><article class=\"ig-post\"><iframe allowfullscreen=\"\" class=\"native-frame\" data-src=\"/assets/overseas-marketing/ig-post-2.html\" title=\"Instagram post by psylos1_\"></iframe><div class=\"source-caption\"><div>75,644 likes \u00a0\u00b7\u00a0 55 comments<small>Snapshot \u00b7 13 Dec 2026</small></div><a href=\"https://www.instagram.com/p/De1uPdwzgHT/\" rel=\"noopener noreferrer\" target=\"_blank\">Open post \u2197</a></div></article><article class=\"ig-post\" hidden=\"\"><iframe allowfullscreen=\"\" class=\"native-frame\" data-src=\"/assets/overseas-marketing/ig-post-1.html\" title=\"Instagram post by psylos1_\"></iframe><div class=\"source-caption\"><div>10,598 likes \u00a0\u00b7\u00a0 26 comments<small>Snapshot \u00b7 13 Dec 2026</small></div><a href=\"https://www.instagram.com/p/DexpTM1nD_J/?img_index=1\" rel=\"noopener noreferrer\" target=\"_blank\">Open post \u2197</a></div></article><article class=\"ig-post\" hidden=\"\"><iframe allowfullscreen=\"\" class=\"native-frame\" data-src=\"/assets/overseas-marketing/ig-post-0.html\" title=\"Instagram post by psylos1_\"></iframe><div class=\"source-caption\"><div>20,632 likes \u00a0\u00b7\u00a0 44 comments<small>Snapshot \u00b7 13 Dec 2026</small></div><a href=\"https://www.instagram.com/p/DfzhW9zz1b0/\" rel=\"noopener noreferrer\" target=\"_blank\">Open post \u2197</a></div></article><nav aria-label=\"Instagram posts\"><button aria-label=\"Previous post\" data-step=\"-1\">\u2190</button><output aria-live=\"polite\">1 / 3</output><button aria-label=\"Next post\" data-step=\"1\">\u2192</button></nav></div></div></div></section><section class=\"case-pane\" data-open=\"false\" style=\"--cover:url(/assets/overseas-marketing/dolly-3.webp)\"><button aria-controls=\"case-view-1\" aria-expanded=\"false\" class=\"case-select\" type=\"button\"><strong>Pinterest</strong><span>Paid promotion</span></button><div aria-hidden=\"true\" class=\"case-clip\" inert=\"\"><div class=\"case-view\" id=\"case-view-1\"><div class=\"native-pin\"><iframe allowfullscreen=\"\" class=\"native-frame\" data-src=\"https://assets.pinterest.com/ext/embed.html?id=1114922451540059141\" title=\"Pinterest video Pin by Psylos1\"></iframe><div class=\"source-caption\"><div><strong>247,951 views</strong><span>178 saves \u00a0\u00b7\u00a0 0 comments</span><small>Snapshot \u00b7 13 Dec 2026</small></div><a href=\"https://ca.pinterest.com/pin/1114922451540059141/\" rel=\"noopener noreferrer\" target=\"_blank\">Open Pin \u2197</a></div></div></div></div></section><section class=\"case-pane\" data-open=\"false\" style=\"--cover:url(/assets/overseas-marketing/storefront-cover.webp)\"><button aria-controls=\"case-view-2\" aria-expanded=\"false\" class=\"case-select\" type=\"button\"><strong>PSYLOS1</strong><span>Storefront</span></button><div aria-hidden=\"true\" class=\"case-clip\" inert=\"\"><div class=\"case-view\" id=\"case-view-2\"><div class=\"native-shop\"><iframe allowfullscreen=\"\" class=\"native-frame\" data-src=\"https://psylos1.com/en/products/dolly-bae-pink-satin-fang-heel-lace-up-heels?skuId=37381525465915392\" title=\"PSYLOS1 official product page\"></iframe><div class=\"source-caption\"><div>Dolly Bae \u00a0\u00b7\u00a0 Pink satin fang-heel<small>Snapshot \u00b7 13 Dec 2026</small></div><a href=\"https://psylos1.com/en/products/dolly-bae-pink-satin-fang-heel-lace-up-heels?skuId=37381525465915392\" rel=\"noopener noreferrer\" target=\"_blank\">Open store \u2197</a></div></div></div></div></section></dolly-case></section><section class=\"psy-module psy-chapter swag-mobile-experience reveal-block\"><div class=\"project-content-shell project-content-shell-rail\"><div class=\"project-copy-column\"><div class=\"project-section-head\"><span class=\"project-contact-kicker\">Supply network</span></div><div class=\"swag-mobile-head\"><h2 class=\"project-section-title glitch-heading\">Brand supply<br>and fulfilment</h2></div><p class=\"project-overview-lead\">Brand partners bring their products and supply networks. PSYLOS1 coordinates cross-border logistics so collections can reach customers overseas.</p></div></div><supply-demo id=\"fulfilment-demo\" aria-label=\"Explore the PSYLOS1 supply network\">\n<div class=\"ful-top\"><span>PSYLOS1 / Supply network</span><small>Platform overview</small></div>\n<div class=\"ful-stage\" tabindex=\"0\" aria-label=\"Drag or use arrow keys to explore brand partnerships, shared operations and sales channels\">\n<article class=\"ful-card ful-source\"><header><small>Brand partnerships</small></header><h3>Where brands come in</h3><img class=\"ful-archive\" src=\"/assets/fulfilment/brand-range.webp\" alt=\"Jeans, a studded cap, a jacket and platform shoes from the product archive\" loading=\"lazy\" draggable=\"false\">\n<p>Independent labels bring their products and existing supply networks to PSYLOS1.</p>\n<dl class=\"ful-roles\"><div><dt>Partnership terms</dt><dd>Exclusive rights or semi-managed operations</dd></div><div><dt>Inventory</dt><dd>Brands can retain stock under the agreed terms.</dd></div></dl></article>\n<article class=\"ful-card ful-pick\"><header><small>Cross-border operations</small></header><h3>What PSYLOS1 handles</h3><img class=\"ful-archive\" src=\"/assets/fulfilment/overseas-content.webp\" alt=\"Styling photography and a PSYLOS1 promotional creative\" loading=\"lazy\" draggable=\"false\">\n<p>PSYLOS1 pools services across brands so each label can reach overseas buyers through a shared operation.</p>\n<ul class=\"ful-services\"><li>Logistics</li><li>Payments</li><li>Ad placement</li></ul></article>\n<article class=\"ful-card ful-ship\"><header><small>Overseas distribution</small></header><h3>Two routes to market</h3><img class=\"ful-archive\" src=\"/assets/fulfilment/store-assortment.webp\" alt=\"Product listings from the PSYLOS1 online store\" loading=\"lazy\" draggable=\"false\">\n<dl class=\"ful-roles\"><div><dt>Online retail</dt><dd>The independent store takes orders directly from shoppers.</dd></div><div><dt>Wholesale</dt><dd>Wholesale partners purchase stock and distribute it through local channels.</dd></div></dl></article>\n</div><nav aria-label=\"Supply network topics\"><button type=\"button\" aria-pressed=\"true\">Brand partnerships</button><button type=\"button\" aria-pressed=\"false\">Cross-border operations</button><button type=\"button\" aria-pressed=\"false\">Overseas distribution</button></nav>\n</supply-demo></section><section class=\"psy-closing\" id=\"psylos-outlook\"><div class=\"psy-outlook-copy\"><button class=\"outlook-mark\" type=\"button\" aria-label=\"Animate the PSYLOS1 logo\"><span class=\"mark-art\"><svg aria-hidden=\"true\" viewBox=\"-35 -35 953 892\"><defs><g id=\"outlook-glyph\"><path d=\"M18.5,438.4L0,583.58h106.04l-46.62,238.42h230.94l90.38-483.24h-222.05c-12.95,74.13-74.02,99.64-140.2,99.64Z\"/><path d=\"M471.85,0c-124.17,0-235.48,55.06-310.84,142.1l149.27,137.64c38.17-46.93,96.36-76.91,161.57-76.91,114.97,0,208.17,93.2,208.17,208.17s-93.2,208.17-208.17,208.17c-6.48,0-12.89-.31-19.22-.89v203.27c6.37.29,12.77.45,19.22.45,226.99,0,411-184.01,411-411S698.84,0,471.85,0Z\"/></g></defs><use href=\"#outlook-glyph\" class=\"mark-fill\"/><use href=\"#outlook-glyph\" class=\"mark-dash\"/></svg><svg class=\"mark-word\" aria-hidden=\"true\" viewBox=\"0 0 154 52\"><defs><text id=\"outlook-letters\" x=\"2\" y=\"41\" textLength=\"149\" lengthAdjust=\"spacingAndGlyphs\">PSYLOS1</text></defs><use class=\"mark-fill\" href=\"#outlook-letters\"/><use class=\"mark-dash\" href=\"#outlook-letters\"/></svg></span></button><span class=\"project-contact-kicker\">Market outlook</span><h2>Bringing independent labels to North America</h2><p>PSYLOS1 starts with a signature piece. Local creators show shoppers how to wear it, while the online store and wholesale partners give emerging labels a way to reach buyers overseas.</p></div><outlook-phone role=\"button\" tabindex=\"0\" aria-label=\"Preview the PSYLOS1 store, Instagram and Pinterest\"><div class=\"outlook-screen\">\n<div class=\"outlook-card oc-pin\"><header><b>Pinterest</b></header><img src=\"/assets/overseas-marketing/dolly-3.webp\" alt=\"Pink satin fang-heel campaign Pin\" loading=\"lazy\"><footer>Pink Satin Fang-Heel</footer></div>\n<div class=\"outlook-card oc-ins\"><header><b>Instagram</b><span>psylos1_</span></header><img src=\"/assets/outlook-instagram.webp\" alt=\"PSYLOS1 editorial styling photograph\" loading=\"lazy\"><footer>psylos1_</footer></div>\n<div class=\"outlook-card oc-store\"><img src=\"/assets/outlook-store.webp\" alt=\"PSYLOS1 mobile shop showing the product grid and category navigation\" loading=\"lazy\"></div>\n<div class=\"outlook-lid\"><img src=\"/assets/recognition/psylos1-white.svg\" alt=\"PSYLOS1\"></div>\n</div></outlook-phone></section>\n      <section class=\"project-explore reveal-block\">\n        <div class=\"project-content-shell project-content-shell-rail\">\n          <div class=\"project-copy-column\">\n            <nav class=\"project-explore-nav\" aria-label=\"Project navigation\">\n              <a class=\"project-explore-link project-explore-link-prev\" href=\"/project-mmhc.html\" data-route-link=\"projectMmhc\">HOOOD</a>\n              <a class=\"project-explore-link project-explore-link-next\" href=\"/progress-and-cases.html\" data-route-link=\"progressAndCases\">PROGRESS AND CASES</a>\n            </nav>\n          </div>\n        </div>\n      </section>\n    </main></div></div>"
});

class StorePreview extends HTMLElement {
  connectedCallback() {
    import("/assets/store-features/motion.js");
    import("/assets/overseas-marketing/case.js");
    import("/assets/fulfilment/demo.js");
    import("/assets/outlook.js");
    import("/assets/scroll-focus.js");

    this.dataset.featured = "desktop";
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
        zone.inert = !zone.classList.contains("retail-" + device);
        zone.querySelector("iframe").tabIndex = zone.inert ? -1 : 0;
      }
    };
    select("desktop");
    for (const edge of this.querySelectorAll(".retail-edge")) {
      const feature = () => select(edge.classList.contains("edge-left") ? "desktop" : "mobile");
      edge.onpointerenter = event => { if (event.pointerType === "mouse") feature(); };
      edge.onclick = feature;
    }
  }
  disconnectedCallback() { this.sizing.disconnect(); }
}
customElements.define("psy-store-preview", StorePreview);
