// Compact recognition links, shared by the desktop and touch-first home layouts.
function renderHomeRecognition(variant) {
  return `<nav class="home-recognition home-recognition-${variant}" aria-label="Selected recognition" data-i18n-aria-label="recognitionLabel">
    <a class="home-recognition-item" href="/hoood.html" data-route-link="hoood">
      <img class="home-recognition-logo" src="assets/recognition/psylos1-white.svg" alt="" width="31" height="29" decoding="async">
      <span class="home-recognition-copy"><span class="home-recognition-name">PSYLOS1</span><span class="home-recognition-meta" lang="en">Brand export</span></span>
    </a>
    <a class="home-recognition-item" href="/project-mmhc.html" data-route-link="projectMmhc">
      <img class="home-recognition-logo" src="assets/recognition/hoood-white.svg" alt="" width="30" height="30" decoding="async">
      <span class="home-recognition-copy"><span class="home-recognition-name">HOOOD</span><span class="home-recognition-meta" lang="en">Influencer Affiliate System</span></span>
    </a>
    
    <a class="home-recognition-item home-recognition-richard" href="https://www.richardhsiao.com/" target="_blank" rel="noopener noreferrer">
      <img class="home-recognition-logo" src="assets/recognition/rh-mark-white.svg" alt="" width="48" height="24" decoding="async">
      <span class="home-recognition-copy"><span class="home-recognition-name">RICHARD HSIAO</span><span class="home-recognition-meta" lang="en">Golf apparel brand</span></span>
    </a>
    <a class="home-recognition-item" href="/ai-system.html" data-route-link="aiSystem">
      <img class="home-recognition-logo" src="assets/portfolio/ai-system/yuanbao-white.svg" alt="" width="32" height="28" decoding="async">
      <span class="home-recognition-copy"><span class="home-recognition-name">PARDX.AI</span><span class="home-recognition-meta" lang="en">AI Growth Engine</span></span>
    </a>
  </nav>`;
}

function renderOrbitStars() {
  const stars = [
    ["acubens","01","One","Skull Drawing"],
    ["asellus-borealis","02","Two","Motion fragment"],
    ["asellus-australis","03","Three","Archive piece"],
    ["altarf","04","Four","Visual sketch"],
    ["tegmine","05","Five","Private system"],
    ["iota","06","Six","Unreleased concept"]
  ];
  return stars.map(([position, number, key]) => {
    return `<li class="personal-star personal-star-${position}">
              <button type="button" class="personal-star-button" aria-label="${number}" data-i18n-aria-label="personalStar${key}Aria">
                <span class="personal-star-core" aria-hidden="true"></span>
                <span class="personal-star-preview" aria-hidden="true">
                  <span class="personal-star-index">${number}</span>
                  
                </span>
              </button>
            </li>`;
  }).join("");
}

window.SiteContent = {
  routeTemplates: {
    home: {
      route: "home",
      path: "/",
      aliases: ["/", "/index.html"],
      bodyClass: "home-page",
      pageStyle: "",
      title: "Claudiu Angheloni | Brand Designer, Product Designer & Creative Director",
      description: "Brand Designer, Product Designer and Creative Director with 16+ years of experience creating visual identities, digital products, websites and design systems for startups, hospitality brands and growing businesses.",
      themeColor: "#050608",
      shell: `
        <div class="hero-copy">
          <h1 class="sr-only" lang="en">COSMIK TALENTER GROUP</h1>
          <div class="title-glitch title-glitch-combined">
            <img class="title-art" src="assets/home-logo-combined.svg" alt="COSMIK TALENTER GROUP" width="79359" height="16247" decoding="async">
            <span class="title-layer title-layer-a" aria-hidden="true"></span>
            <span class="title-layer title-layer-b" aria-hidden="true"></span>
            <span class="title-layer title-layer-c" aria-hidden="true"></span>
          </div>
          <p class="hero-subtitle" lang="en">MAKE IDEALS COME TRUE</p>
        </div>

        ${renderHomeRecognition("desktop")}

        <nav class="personal-constellation" aria-label="Personal projects" data-i18n-aria-label="personalConstellationLabel">
          <div class="personal-constellation-map" aria-hidden="true">
            <svg class="personal-constellation-lines" viewBox="0 0 220 150" focusable="false">
              <path class="personal-constellation-line personal-constellation-line-a" d="M40 86 L86 64 L126 78 L178 42" pathLength="1"></path>
              <path class="personal-constellation-line personal-constellation-line-b" d="M86 64 L112 112 L156 128" pathLength="1"></path>
              <path class="personal-constellation-line personal-constellation-line-c" d="M126 78 L146 104" pathLength="1"></path>
            </svg>
          </div>
          <p class="personal-constellation-kicker" data-i18n="personalConstellationKicker">Group orbit</p>
          <ol class="personal-star-list">${renderOrbitStars()}</ol>
        </nav>

        <p class="corner-text corner-text-left" data-i18n="cornerLeft">Reach
perfection</p>
        <div class="bottom-logo bottom-logo-wordmark">
          <img class="bottom-logo-base" src="assets/cosmik-wordmark-white.svg" alt="COSMIK TALENTER GROUP" width="1243" height="128" decoding="async">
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
        <p class="corner-text corner-text-right corner-text-right-audio">
          <span class="corner-text-label" data-i18n="cornerRight">Welcome!</span>
        </p>
      `,
      page: `
        <main class="home-mobile-page" aria-label="Mobile home">
          <section class="home-mobile-hero-spacer" aria-hidden="true"></section>
          ${renderHomeRecognition("mobile")}

          <section class="home-mobile-services" aria-labelledby="home-mobile-services-title">
            <div class="home-mobile-stat-list" aria-label="Selected proof points">
              <article class="home-mobile-stat reveal-block">
                <span class="home-mobile-stat-label" data-i18n="mobileStatProjectsLabel">Launched projects</span>
                <strong class="home-mobile-stat-value" data-count-to="30" data-count-suffix="+" data-i18n="mobileStatProjectsValue">30+</strong>
                <p data-i18n="mobileStatProjectsBody">Only a small selection is shown here; the practice spans brand, product, hospitality and campaign work.</p>
              </article>
              <article class="home-mobile-stat reveal-block">
                <span class="home-mobile-stat-label" data-i18n="mobileStatTrustLabel">Client satisfaction</span>
                <strong class="home-mobile-stat-value" data-count-to="50" data-count-suffix="+" data-i18n="mobileStatTrustValue">50+</strong>
                <p data-i18n="mobileStatTrustBody">Built through repeat partnerships, embedded teams and durable visual systems.</p>
              </article>
              <article class="home-mobile-stat reveal-block">
                <span class="home-mobile-stat-label" data-i18n="mobileStatYearLabel">Year of establishment</span>
                <strong class="home-mobile-stat-value" data-count-to="2007" data-i18n="mobileStatYearValue">2007</strong>
                <p data-i18n="mobileStatYearBody">The first professional step in a design practice built over time.</p>
              </article>
            </div>
            <div class="home-mobile-section-head reveal-block">
              <p class="home-mobile-kicker" data-i18n="mobileServicesKicker">Services</p>
              <h2 id="home-mobile-services-title" class="home-mobile-heading" data-i18n="mobileServicesTitle">Design that moves brands.</h2>
              <p class="home-mobile-copy" data-i18n="mobileServicesBody">Identity, interaction, campaigns, hospitality and long-term creative direction shaped as one coherent system.</p>
            </div>
            <div class="home-mobile-service-list">
              <article class="home-mobile-service reveal-block">
                <span>/01</span>
                <h3 data-i18n="mobileServiceBrandTitle">Brand identity</h3>
                <p data-i18n="mobileServiceBrandBody">Visual systems, logo direction, guidelines and campaign-ready assets.</p>
              </article>
              <article class="home-mobile-service reveal-block">
                <span>/02</span>
                <h3 data-i18n="mobileServiceProductTitle">UI/UX and product design</h3>
                <p data-i18n="mobileServiceProductBody">Interfaces, app flows and product systems shaped for clarity and use.</p>
              </article>
              <article class="home-mobile-service reveal-block">
                <span>/03</span>
                <h3 data-i18n="mobileServiceHospitalityTitle">Hospitality branding</h3>
                <p data-i18n="mobileServiceHospitalityBody">Atmospheric identities, menus and venue touchpoints that live in the real world.</p>
              </article>
              <article class="home-mobile-service reveal-block">
                <span>/04</span>
                <h3 data-i18n="mobileServiceSystemsTitle">Design systems</h3>
                <p data-i18n="mobileServiceSystemsBody">Reusable visual rules, components and content logic for consistent growth.</p>
              </article>
              <article class="home-mobile-service reveal-block">
                <span>/05</span>
                <h3 data-i18n="mobileServicePresenceTitle">Stronger brand presence</h3>
                <p data-i18n="mobileServicePresenceBody">Clear visual language that creates recognition, confidence and consistency across touchpoints.</p>
              </article>
              <article class="home-mobile-service reveal-block">
                <span>/06</span>
                <h3 data-i18n="mobileServiceEngagementTitle">Better engagement</h3>
                <p data-i18n="mobileServiceEngagementBody">Design that improves clarity, strengthens communication and helps people stay with the experience.</p>
              </article>
              <article class="home-mobile-service reveal-block">
                <span>/07</span>
                <h3 data-i18n="mobileServiceDirectionTitle">Adaptive creative direction</h3>
                <p data-i18n="mobileServiceDirectionBody">A flexible approach that keeps brands relevant while protecting coherence over time.</p>
              </article>
            </div>
            <a class="home-mobile-cta reveal-block" href="contact.html" data-route-link="contact">
              <span class="home-mobile-cta-fill" aria-hidden="true"></span>
              <span class="home-mobile-cta-segment home-mobile-cta-segment-top" aria-hidden="true"></span>
              <span class="home-mobile-cta-segment home-mobile-cta-segment-right" aria-hidden="true"></span>
              <span class="home-mobile-cta-segment home-mobile-cta-segment-bottom" aria-hidden="true"></span>
              <span class="home-mobile-cta-segment home-mobile-cta-segment-left" aria-hidden="true"></span>
              <span class="home-mobile-cta-label" data-i18n="mobileGetStarted">Get started</span>
            </a>
          </section>

          <section class="home-mobile-projects" id="portfolio" aria-labelledby="home-mobile-projects-title">
            <div class="home-mobile-section-head home-mobile-projects-head reveal-block">
              <p class="home-mobile-kicker" data-i18n="mobileProjectsKicker">Projects</p>
              <h2 id="home-mobile-projects-title" class="home-mobile-heading" data-i18n="mobileProjectsTitle">Selected work</h2>
            </div>
            <div class="home-mobile-project-fields reveal-block" aria-hidden="true">
              <span>Brand Identity</span>
              <span>UI/UX</span>
              <span>Hospitality</span>
              <span>Product Systems</span>
              <span>Campaigns</span>
            </div>
            <div class="home-mobile-project-list">
              <a class="home-mobile-project reveal-block" href="project-shg-calgary.html" data-route-link="project-shg-calgary">
                <span class="home-mobile-project-media">
                  <video muted loop playsinline preload="none" data-lazy-play aria-label="Syndicate Hospitality Group preview">
                    <source src="assets/portfolio/shg-project/shg-1-optimized.mp4" type="video/mp4">
                  </video>
                </span>
                <span class="home-mobile-project-info">
                  <span class="home-mobile-project-meta">Hospitality / Brand Ecosystem</span>
                  <span class="home-mobile-project-date">2017 - Present</span>
                </span>
                <strong>Syndicate Hospitality Group</strong>
              </a>
              <a class="home-mobile-project reveal-block" href="project-mmhc.html" data-route-link="project-mmhc">
                <span class="home-mobile-project-media">
                  <img src="assets/portfolio/mmhc/mmhc-00.webp" alt="Manhattan Mental Health Counseling preview" loading="lazy" decoding="async">
                </span>
                <span class="home-mobile-project-info">
                  <span class="home-mobile-project-meta">AI Operations / Enterprise Platform</span>
                  <span class="home-mobile-project-date">Healthcare SaaS</span>
                </span>
                <strong>Manhattan Mental Health Counseling</strong>
              </a>
              <a class="home-mobile-project reveal-block" href="project-swag.html" data-route-link="project-swag">
                <span class="home-mobile-project-media">
                  <video muted loop playsinline preload="none" data-lazy-play aria-label="S.W.A.G. preview">
                    <source src="assets/portfolio/swag-project/video-project-panel-optimized.mp4" type="video/mp4">
                  </video>
                </span>
                <span class="home-mobile-project-info">
                  <span class="home-mobile-project-meta">AI Commerce / Product Design</span>
                  <span class="home-mobile-project-date">2025</span>
                </span>
                <strong>S.W.A.G.</strong>
              </a>
              <a class="home-mobile-project reveal-block" href="project-the-natural-nipple.html" data-route-link="project-the-natural-nipple">
                <span class="home-mobile-project-media">
                  <img src="assets/portfolio/the-natural-nipple-project/the-natural-nipple-hero-02.webp" alt="The Natural Nipple project preview" loading="lazy" decoding="async">
                </span>
                <span class="home-mobile-project-info">
                  <span class="home-mobile-project-meta">Identity / Digital Presence</span>
                  <span class="home-mobile-project-date">Product / Brand</span>
                </span>
                <strong>The Natural Nipple</strong>
              </a>
              <a class="home-mobile-project reveal-block" href="personal-skull-drawing.html" data-route-link="personal-skull-drawing">
                <span class="home-mobile-project-media">
                  <img src="assets/portfolio/skull-drawing/optimized/skull-drawing-7.webp" alt="Skull Drawing personal project preview" loading="lazy" decoding="async">
                </span>
                <span class="home-mobile-project-info">
                  <span class="home-mobile-project-meta">Personal / Graphite Study</span>
                  <span class="home-mobile-project-date">Studio Archive</span>
                </span>
                <strong>Skull Drawing</strong>
              </a>
            </div>
            <a class="home-mobile-cta home-mobile-all-projects reveal-block" href="portfolio.html" data-route-link="portfolio">
              <span class="home-mobile-cta-fill" aria-hidden="true"></span>
              <span class="home-mobile-cta-segment home-mobile-cta-segment-top" aria-hidden="true"></span>
              <span class="home-mobile-cta-segment home-mobile-cta-segment-right" aria-hidden="true"></span>
              <span class="home-mobile-cta-segment home-mobile-cta-segment-bottom" aria-hidden="true"></span>
              <span class="home-mobile-cta-segment home-mobile-cta-segment-left" aria-hidden="true"></span>
              <span class="home-mobile-cta-label" data-i18n="mobileAllProjects">All projects</span>
            </a>
          </section>

          <footer class="home-mobile-footer">
            <div class="home-mobile-footer-contact reveal-block">
              <p class="home-mobile-kicker" data-i18n="mobileFooterKicker">Contact</p>
              <h2 data-i18n="mobileFooterTitle">Let's talk</h2>
              <div class="home-mobile-footer-details">
                <a href="mailto:claudiuangheloni@gmail.com">claudiuangheloni@gmail.com</a>
                <a href="tel:+40732466473">+40 732 466 473</a>
              </div>
              <p class="home-mobile-social-title" data-i18n="mobileFooterSocialTitle">Social media</p>
              <div class="home-mobile-footer-social" aria-label="Social media">
                <a href="https://www.upwork.com/freelancers/~0109e73ade693f3a66?mp_source=share" target="_blank" rel="noopener noreferrer" aria-label="Upwork">
                  <img src="assets/upwork.svg" alt="" aria-hidden="true" loading="lazy" decoding="async">
                </a>
                <a href="https://www.linkedin.com/in/claudiu-angheloni/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <img src="assets/linkedin.svg" alt="" aria-hidden="true" loading="lazy" decoding="async">
                </a>
                <a href="https://www.behance.net/claudiuangheloni" target="_blank" rel="noopener noreferrer" aria-label="Behance">
                  <img src="assets/behance.svg" alt="" aria-hidden="true" loading="lazy" decoding="async">
                </a>
                <a href="https://wa.me/40732466473" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <img src="assets/whatsapp.svg" alt="" aria-hidden="true" loading="lazy" decoding="async">
                </a>
              </div>
            </div>
            <img src="assets/logo.svg" alt="Claudiu Angheloni logo" width="44" height="44" decoding="async">
            <div class="home-mobile-footer-bottom">
              <p><span class="home-mobile-copyright-symbol">&copy;</span><span data-i18n="mobileFooterLine">2026 COSMIK TALENTER</span> <span class="home-mobile-footer-sep" aria-hidden="true">&bull;</span> <a class="home-mobile-footer-legal" href="/privacy.html" data-i18n="privacyLink">Privacy Policy</a></p>
              <button class="home-mobile-top" type="button" data-home-back-top aria-label="Back to top">
                <span aria-hidden="true"></span>
              </button>
            </div>
          </footer>
        </main>
      `
    },
    portfolio: {
      route: "portfolio",
      path: "/portfolio.html",
      aliases: ["/portfolio", "/portfolio/", "/portfolio.html"],
      bodyClass: "home-page portfolio-page",
      pageStyle: "",
      title: "Portfolio | Claudiu Angheloni",
      description: "Selected brand, product, hospitality and interaction design projects by Claudiu Angheloni.",
      themeColor: "#050608",
      shell: `
        <div class="hero-copy portfolio-hero-copy">
          <div class="portfolio-hero-heading">
            <p class="home-mobile-kicker" data-i18n="mobileProjectsKicker">Projects</p>
            <h1 class="portfolio-hero-title">
              <span class="portfolio-hero-title-base" data-i18n="mobileProjectsTitle">Selected work</span>
              <span class="portfolio-hero-title-layer portfolio-hero-title-layer-a" aria-hidden="true" data-i18n="mobileProjectsTitle">Selected work</span>
              <span class="portfolio-hero-title-layer portfolio-hero-title-layer-b" aria-hidden="true" data-i18n="mobileProjectsTitle">Selected work</span>
              <span class="portfolio-hero-title-layer portfolio-hero-title-layer-c" aria-hidden="true" data-i18n="mobileProjectsTitle">Selected work</span>
            </h1>
          </div>
        </div>

        <div class="bottom-logo">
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
      `,
      page: `
        <main class="home-mobile-page portfolio-mobile-page" aria-label="Portfolio">
          <section class="home-mobile-hero-spacer portfolio-mobile-hero-spacer" aria-hidden="true"></section>

          <section class="home-mobile-projects portfolio-mobile-projects" id="portfolio" aria-labelledby="portfolio-mobile-projects-title">
            <div class="home-mobile-section-head home-mobile-projects-head reveal-block">
              <p class="home-mobile-kicker" data-i18n="mobileProjectsKicker">Projects</p>
              <h2 id="portfolio-mobile-projects-title" class="home-mobile-heading" data-i18n="mobileProjectsTitle">Selected work</h2>
              <p class="home-mobile-copy" data-i18n="portfolioProjectsIntro">A focused selection of brand, product and hospitality systems built across strategy, identity and interaction.</p>
            </div>
            <div class="home-mobile-project-fields reveal-block" aria-hidden="true">
              <span>Brand Identity</span>
              <span>UI/UX</span>
              <span>Hospitality</span>
              <span>Product Systems</span>
              <span>Campaigns</span>
            </div>
            <div class="home-mobile-project-list">
              <a class="home-mobile-project reveal-block" href="project-shg-calgary.html" data-route-link="project-shg-calgary">
                <span class="home-mobile-project-media">
                  <video muted loop playsinline preload="none" data-lazy-play aria-label="Syndicate Hospitality Group preview">
                    <source src="assets/portfolio/shg-project/shg-1-optimized.mp4" type="video/mp4">
                  </video>
                </span>
                <span class="home-mobile-project-info">
                  <span class="home-mobile-project-meta">Hospitality / Brand Ecosystem</span>
                  <span class="home-mobile-project-date">2017 - Present</span>
                </span>
                <strong>Syndicate Hospitality Group</strong>
              </a>
              <a class="home-mobile-project reveal-block" href="project-mmhc.html" data-route-link="project-mmhc">
                <span class="home-mobile-project-media">
                  <img src="assets/portfolio/mmhc/mmhc-00.webp" alt="Manhattan Mental Health Counseling preview" loading="lazy" decoding="async">
                </span>
                <span class="home-mobile-project-info">
                  <span class="home-mobile-project-meta">AI Operations / Enterprise Platform</span>
                  <span class="home-mobile-project-date">Healthcare SaaS</span>
                </span>
                <strong>Manhattan Mental Health Counseling</strong>
              </a>
              <a class="home-mobile-project reveal-block" href="project-swag.html" data-route-link="project-swag">
                <span class="home-mobile-project-media">
                  <video muted loop playsinline preload="none" data-lazy-play aria-label="S.W.A.G. preview">
                    <source src="assets/portfolio/swag-project/video-project-panel-optimized.mp4" type="video/mp4">
                  </video>
                </span>
                <span class="home-mobile-project-info">
                  <span class="home-mobile-project-meta">AI Commerce / Product Design</span>
                  <span class="home-mobile-project-date">2025</span>
                </span>
                <strong>S.W.A.G.</strong>
              </a>
              <a class="home-mobile-project reveal-block" href="project-the-natural-nipple.html" data-route-link="project-the-natural-nipple">
                <span class="home-mobile-project-media">
                  <img src="assets/portfolio/the-natural-nipple-project/the-natural-nipple-hero-02.webp" alt="The Natural Nipple project preview" loading="lazy" decoding="async">
                </span>
                <span class="home-mobile-project-info">
                  <span class="home-mobile-project-meta">Identity / Digital Presence</span>
                  <span class="home-mobile-project-date">Product / Brand</span>
                </span>
                <strong>The Natural Nipple</strong>
              </a>
              <a class="home-mobile-project reveal-block" href="personal-skull-drawing.html" data-route-link="personal-skull-drawing">
                <span class="home-mobile-project-media">
                  <img src="assets/portfolio/skull-drawing/optimized/skull-drawing-7.webp" alt="Skull Drawing personal project preview" loading="lazy" decoding="async">
                </span>
                <span class="home-mobile-project-info">
                  <span class="home-mobile-project-meta">Personal / Graphite Study</span>
                  <span class="home-mobile-project-date">Studio Archive</span>
                </span>
                <strong>Skull Drawing</strong>
              </a>
            </div>
          </section>

          <footer class="home-mobile-footer portfolio-mobile-footer">
            <img src="assets/logo.svg" alt="Claudiu Angheloni logo" width="44" height="44" decoding="async">
            <div class="home-mobile-footer-bottom">
              <p><span class="home-mobile-copyright-symbol">&copy;</span><span data-i18n="mobileFooterLine">2026 COSMIK TALENTER</span> <span class="home-mobile-footer-sep" aria-hidden="true">&bull;</span> <a class="home-mobile-footer-legal" href="/privacy.html" data-i18n="privacyLink">Privacy Policy</a></p>
              <button class="home-mobile-top" type="button" data-home-back-top aria-label="Back to top">
                <span aria-hidden="true"></span>
              </button>
            </div>
          </footer>
        </main>
      `
    },
    personalSkullDrawing: {
      route: "personalSkullDrawing",
      path: "/personal-skull-drawing.html",
      aliases: ["/personal/skull-drawing", "/personal/skull-drawing/", "/personal-skull-drawing.html"],
      bodyClass: "project-page project-page-dark personal-project-page personal-skull-page",
      pageStyle: "project.css?v=20260610-skullhero-v1",
      title: "Skull Drawing | Claudiu Angheloni",
      description: "A personal graphite skull drawing archive by Claudiu Angheloni, showing the progression from construction lines to a dark apparel concept.",
      themeColor: "#050608",
      shell: `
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
        <p class="corner-text corner-text-right project-corner-right corner-text-deferred" data-i18n="personalArchiveFooter">Personal
archive</p>
      `,
      page: `
        <div class="page-shell personal-archive-shell">
          <div class="project-scroll-shell">
            <main class="project-layout personal-archive-layout">
              <section class="personal-archive-hero reveal-block is-visible" aria-labelledby="personal-skull-title">
                <aside class="project-contact-rail personal-archive-rail" aria-hidden="true">
                  <div class="project-contact-rail-stack">
                    <div class="project-contact-rail-word" data-i18n="personalSkullRailPrimary">PERSONAL</div>
                    <div class="project-contact-rail-divider"></div>
                    <div class="project-contact-rail-word project-contact-rail-word-secondary" data-i18n="personalSkullRailSecondary">ONE</div>
                  </div>
                </aside>
                <div class="personal-archive-hero-media">
                  <img src="assets/portfolio/skull-drawing/optimized/skull-drawing-7.webp" alt="Finished skull drawing applied as a dark apparel concept" width="1378" height="1722" decoding="async">
                </div>
                <div class="personal-archive-hero-copy">
                  <p class="personal-archive-kicker" data-i18n="personalSkullKicker">Personal archive / graphite study</p>
                  <h1 id="personal-skull-title" class="personal-archive-title" data-i18n="personalSkullTitle">Skull Drawing</h1>
                  <p class="personal-archive-lede" data-i18n="personalSkullLede">A graphite study pushed from construction lines into a wearable dark graphic.</p>
                  <dl class="personal-archive-meta" aria-label="Project details">
                    <div>
                      <dt data-i18n="personalSkullMetaMediumLabel">Medium</dt>
                      <dd data-i18n="personalSkullMetaMediumValue">Graphite / paper / apparel concept</dd>
                    </div>
                    <div>
                      <dt data-i18n="personalSkullMetaRoleLabel">Role</dt>
                      <dd data-i18n="personalSkullMetaRoleValue">Personal study</dd>
                    </div>
                    <div>
                      <dt data-i18n="personalSkullMetaStatusLabel">Status</dt>
                      <dd data-i18n="personalSkullMetaStatusValue">Studio archive</dd>
                    </div>
                  </dl>
                </div>
              </section>

              <section class="personal-archive-note reveal-block" aria-labelledby="personal-skull-note-title">
                <p class="personal-archive-section-kicker" data-i18n="personalSkullNoteKicker">Notebook</p>
                <h2 id="personal-skull-note-title" data-i18n="personalSkullNoteTitle">From pressure to presence.</h2>
                <p data-i18n="personalSkullNoteBody">The piece started as a quiet construction drawing: symmetry lines, eye sockets, bone planes and graphite pressure. The final image keeps the hand-made texture visible instead of polishing the skull into something too clean.</p>
              </section>

              <section class="personal-process reveal-block" aria-labelledby="personal-skull-process-title">
                <div class="personal-process-head">
                  <p class="personal-archive-section-kicker" data-i18n="personalSkullProcessKicker">Process sequence</p>
                  <h2 id="personal-skull-process-title" data-i18n="personalSkullProcessTitle">Construction, shadow, surface.</h2>
                </div>
                <ol class="personal-process-strip">
                  <li>
                    <figure class="project-gallery-card project-glitch-media project-glitch-media-image" style="--project-glitch-image: url('assets/portfolio/skull-drawing/optimized/skull-drawing-00.webp');">
                      <img src="assets/portfolio/skull-drawing/optimized/skull-drawing-00.webp" alt="Initial skull drawing construction lines on paper" width="1378" height="1722" loading="lazy" decoding="async">
                      <span class="project-glitch-layer project-glitch-layer-a" aria-hidden="true"></span>
                      <span class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></span>
                      <span class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></span>
                      <span class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></span>
                      <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
                      <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
                      <figcaption><span>00</span><span data-i18n="personalSkullStep00">First construction lines</span></figcaption>
                    </figure>
                  </li>
                  <li>
                    <figure class="project-gallery-card project-glitch-media project-glitch-media-image" style="--project-glitch-image: url('assets/portfolio/skull-drawing/optimized/skull-drawing-1.webp');">
                      <img src="assets/portfolio/skull-drawing/optimized/skull-drawing-1.webp" alt="Early skull drawing structure and first facial planes" width="1378" height="1722" loading="lazy" decoding="async">
                      <span class="project-glitch-layer project-glitch-layer-a" aria-hidden="true"></span>
                      <span class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></span>
                      <span class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></span>
                      <span class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></span>
                      <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
                      <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
                      <figcaption><span>01</span><span data-i18n="personalSkullStep01">Planes and symmetry</span></figcaption>
                    </figure>
                  </li>
                  <li>
                    <figure class="project-gallery-card project-glitch-media project-glitch-media-image" style="--project-glitch-image: url('assets/portfolio/skull-drawing/optimized/skull-drawing-2.webp');">
                      <img src="assets/portfolio/skull-drawing/optimized/skull-drawing-2.webp" alt="Skull drawing with deeper eye socket and nose structure" width="1378" height="1722" loading="lazy" decoding="async">
                      <span class="project-glitch-layer project-glitch-layer-a" aria-hidden="true"></span>
                      <span class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></span>
                      <span class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></span>
                      <span class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></span>
                      <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
                      <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
                      <figcaption><span>02</span><span data-i18n="personalSkullStep02">Eye socket pressure</span></figcaption>
                    </figure>
                  </li>
                  <li>
                    <figure class="project-gallery-card project-glitch-media project-glitch-media-image" style="--project-glitch-image: url('assets/portfolio/skull-drawing/optimized/skull-drawing-3.webp');">
                      <img src="assets/portfolio/skull-drawing/optimized/skull-drawing-3.webp" alt="Skull drawing with graphite shading around the eyes and nose" width="1070" height="1386" loading="lazy" decoding="async">
                      <span class="project-glitch-layer project-glitch-layer-a" aria-hidden="true"></span>
                      <span class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></span>
                      <span class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></span>
                      <span class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></span>
                      <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
                      <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
                      <figcaption><span>03</span><span data-i18n="personalSkullStep03">Shadow and expression</span></figcaption>
                    </figure>
                  </li>
                  <li>
                    <figure class="project-gallery-card project-glitch-media project-glitch-media-image" style="--project-glitch-image: url('assets/portfolio/skull-drawing/optimized/skull-drawing-4.webp');">
                      <img src="assets/portfolio/skull-drawing/optimized/skull-drawing-4.webp" alt="Skull drawing with expanding structure and darkening values" width="1378" height="1722" loading="lazy" decoding="async">
                      <span class="project-glitch-layer project-glitch-layer-a" aria-hidden="true"></span>
                      <span class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></span>
                      <span class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></span>
                      <span class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></span>
                      <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
                      <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
                      <figcaption><span>04</span><span data-i18n="personalSkullStep04">Bone planes locked in</span></figcaption>
                    </figure>
                  </li>
                  <li>
                    <figure class="project-gallery-card project-glitch-media project-glitch-media-image" style="--project-glitch-image: url('assets/portfolio/skull-drawing/optimized/skull-drawing-5.webp');">
                      <img src="assets/portfolio/skull-drawing/optimized/skull-drawing-5.webp" alt="Skull drawing with sharper teeth and fuller graphite detail" width="1378" height="1722" loading="lazy" decoding="async">
                      <span class="project-glitch-layer project-glitch-layer-a" aria-hidden="true"></span>
                      <span class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></span>
                      <span class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></span>
                      <span class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></span>
                      <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
                      <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
                      <figcaption><span>05</span><span data-i18n="personalSkullStep05">Teeth and fracture marks</span></figcaption>
                    </figure>
                  </li>
                  <li>
                    <figure class="project-gallery-card project-glitch-media project-glitch-media-image" style="--project-glitch-image: url('assets/portfolio/skull-drawing/optimized/skull-drawing-6.webp');">
                      <img src="assets/portfolio/skull-drawing/optimized/skull-drawing-6.webp" alt="Near-final skull drawing with completed graphite detail" width="1378" height="1722" loading="lazy" decoding="async">
                      <span class="project-glitch-layer project-glitch-layer-a" aria-hidden="true"></span>
                      <span class="project-glitch-layer project-glitch-layer-b" aria-hidden="true"></span>
                      <span class="project-glitch-fracture project-glitch-fracture-a" aria-hidden="true"></span>
                      <span class="project-glitch-fracture project-glitch-fracture-b" aria-hidden="true"></span>
                      <span class="project-glitch-chip project-glitch-chip-tl" aria-hidden="true"></span>
                      <span class="project-glitch-chip project-glitch-chip-br" aria-hidden="true"></span>
                      <figcaption><span>06</span><span data-i18n="personalSkullStep06">Final graphite pass</span></figcaption>
                    </figure>
                  </li>
                </ol>
              </section>

              <section class="personal-archive-final reveal-block" aria-labelledby="personal-skull-final-title">
                <div class="personal-archive-final-copy">
                  <p class="personal-archive-section-kicker" data-i18n="personalSkullFinalKicker">Payoff</p>
                  <h2 id="personal-skull-final-title" data-i18n="personalSkullFinalTitle">A drawing with product gravity.</h2>
                  <p data-i18n="personalSkullFinalBody">The final composition reads less like a flat sketch and more like an object: something that could live on fabric, in a poster crop, or as a darker personal mark.</p>
                </div>
              </section>

              <section class="project-explore personal-archive-explore reveal-block">
                <div class="project-content-shell">
                  <nav class="project-explore-nav" aria-label="Personal archive navigation">
                    <a class="project-explore-link project-explore-link-prev" href="portfolio.html" data-route-link="portfolio">
                      <span class="project-explore-link-label" data-i18n="personalSkullBack">Back to orbit</span>
                    </a>
                    <a class="project-explore-link project-explore-link-next" href="contact.html" data-route-link="contact">
                      <span class="project-explore-link-label" data-i18n="personalSkullContact">Start a conversation</span>
                    </a>
                  </nav>
                </div>
              </section>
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
    },
    about: {
      route: "about",
      path: "/about.html",
      aliases: ["/about.html"],
      bodyClass: "about-page about-theme-light",
      pageStyle: "about.css?v=20260610-skullhero-v1",
      title: "About Me | Claudiu Angheloni",
      description: "Learn more about Claudiu Angheloni, his creative journey, freelance years, agency work and hospitality design experience.",
      themeColor: "#050608",
      shell: `
        <p class="corner-text corner-text-left corner-text-deferred" data-i18n="cornerLeft">Reach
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
        <div class="about-scroll-indicator" aria-hidden="true">
          <span class="about-scroll-indicator-label">Scroll</span>
          <span class="about-scroll-indicator-track"></span>
          <span class="about-scroll-indicator-thumb"></span>
          <span class="about-scroll-indicator-progress">00</span>
        </div>
        <p class="corner-text corner-text-right corner-text-deferred" data-i18n="footerPage">About
me</p>
        <div class="about-hero-copy" aria-hidden="true">
          <div class="about-hero-heading">
            <p class="home-mobile-kicker" data-i18n="mobileAboutKicker">About</p>
            <h2 class="about-hero-title">
              <span class="about-hero-title-base" data-i18n="mobileAboutTitle">About me</span>
              <span class="about-hero-title-layer about-hero-title-layer-a" aria-hidden="true" data-i18n="mobileAboutTitle">About me</span>
              <span class="about-hero-title-layer about-hero-title-layer-b" aria-hidden="true" data-i18n="mobileAboutTitle">About me</span>
              <span class="about-hero-title-layer about-hero-title-layer-c" aria-hidden="true" data-i18n="mobileAboutTitle">About me</span>
            </h2>
          </div>
        </div>
      `,
      page: `
        <div class="page-shell">
          <div class="about-scroll-shell">
            <div class="about-mobile-planet-hero" aria-hidden="true"></div>
            <main class="about-layout">
              <aside class="about-rail" aria-hidden="true">
                <div class="about-rail-word">ABOUT</div>
                <div class="about-rail-bar"></div>
                <div class="about-rail-word about-rail-word-mirror">ME</div>
              </aside>

              <section class="about-content">
                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="kickerStart">The beginning</span>
                    <span class="about-story-year">2007</span>
                  </div>
                  <h1 class="glitch-heading" data-text="IT ALL STARTED WITH A DREAM">
                    <span class="glitch-heading-muted" data-i18n="waitForIt">(ORIGIN)</span>
                    <span class="glitch-heading-line" data-i18n="startLine1">IT ALL STARTED</span>
                    <span class="glitch-heading-line" data-i18n="startLine2">WITH A DREAM</span>
                  </h1>
                  <div class="body-copy">
                    <p data-i18n="startBody1">What began as a childhood passion slowly turned into something far more enduring. The joy of drawing, shaping, and imagining became the foundation of a creative path that never really left me.</p>
                    <p data-i18n="startBody2">By 2007, that early instinct had started to take form professionally. What once lived in sketches and visual experiments began evolving into a lifelong commitment to design, growth, and artistic discipline.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="kickerFreelancing">Freelancing</span>
                    <span class="about-story-year">-2012</span>
                  </div>
                  <h2 class="glitch-heading" data-text="YEARS OF FREELANCING">
                    <span class="glitch-heading-muted" data-i18n="amazing">(BECOMING)</span>
                    <span class="glitch-heading-line" data-i18n="freelanceLine1">YEARS OF</span>
                    <span class="glitch-heading-line" data-i18n="freelanceLine2">FREELANCING</span>
                  </h2>
                  <div class="body-copy">
                    <p data-i18n="freelanceBody1">For nearly five years, freelancing became both my classroom and my proving ground. It was a period shaped by discovery, adaptability, and the constant challenge of turning ideas into work that felt meaningful and distinct.</p>
                    <p data-i18n="freelanceBody2">Those years taught me how to move across industries, respond to different voices, and build with both intuition and discipline. They gave me range, but more importantly, they gave me direction.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="kickerMirani">Mirani Design</span>
                    <span class="about-story-year">2012-</span>
                  </div>
                  <h2 class="glitch-heading" data-text="THE FIRST REAL TEAM">
                    <span class="glitch-heading-muted" data-i18n="awesome">(TOGETHER)</span>
                    <span class="glitch-heading-line" data-i18n="teamLine1">THE FIRST</span>
                    <span class="glitch-heading-line" data-i18n="teamLine2">REAL TEAM</span>
                  </h2>
                  <div class="body-copy">
                    <p data-i18n="teamBody1">In 2012, I joined Mirani Design, a small and talented team built around friendship, creativity, and momentum. It was my first real step into a collaborative studio environment, where ideas moved faster and the work carried a different kind of energy.</p>
                    <p data-i18n="teamBody2">For a year, I contributed as a Graphic Designer across a diverse range of projects, gaining a deeper understanding of teamwork, rhythm, and shared creative ambition.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="kickerTalonX">TalonX - Creative Agency</span>
                    <span class="about-story-year">2013-</span>
                  </div>
                  <h2 class="glitch-heading glitch-heading-journey" data-text="WHEN THE JOURNEY EXPANDED">
                    <span class="glitch-heading-muted" data-i18n="fantastic">(SCALE)</span>
                    <span class="glitch-heading-line" data-i18n="journeyLine1">WHEN THE</span>
                    <span class="glitch-heading-line" data-i18n="journeyLine2">JOURNEY EXPANDED</span>
                  </h2>
                  <div class="body-copy">
                    <p data-i18n="journeyBody1">In 2013, I joined TalonX in Calgary, Alberta - the beginning of a defining chapter in my professional life. What started as a small creative agency became, over time, a place where my role, perspective, and standards evolved in lasting ways.</p>
                    <p data-i18n="journeyBody2">Across the years, the work grew in scale and depth. So did my involvement - from design execution to stronger influence over visual direction, consistency, branding, UI/UX, and the overall quality of what we built.</p>
                    <p data-i18n="journeyBody3">That chapter shaped more than my portfolio. It shaped the way I think: with structure, adaptability, and a long view of design.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="kickerShg">Syndicate Hospitality Group (SHG)</span>
                    <span class="about-story-year about-story-year-present" data-i18n="presentDay">PRESENT</span>
                  </div>
                  <h2 class="glitch-heading" data-text="THE HUNGER BECAME VISUAL">
                    <span class="glitch-heading-muted" data-i18n="culinary">(HOSPITALITY)</span>
                    <span class="glitch-heading-line" data-i18n="presentLine1">THE HUNGER</span>
                    <span class="glitch-heading-line" data-i18n="presentLine2">BECAME VISUAL</span>
                  </h2>
                  <div class="body-copy">
                    <p data-i18n="presentBody1">Alongside my time at TalonX, my collaboration with Syndicate Hospitality Group opened a new creative direction - one rooted in atmosphere, experience, and the emotional power of place.</p>
                    <p data-i18n="presentBody2">From Shelter Cocktail Bar to Orchard, Fortuna's Row, and other hospitality concepts, I helped shape visual identities, menus, campaigns, and brand systems that were meant to be felt as much as seen.</p>
                    <p data-i18n="presentBody3">This work brought design closer to the real world - to environments, people, and moments. It deepened my sensitivity to cohesion, tone, and the way branding can live far beyond the screen.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="kickerSwag">S.W.A.G. Stuff We All Get</span>
                    <span class="about-story-year">2025+</span>
                  </div>
                  <h2 class="glitch-heading glitch-heading-swag" data-text="WHERE DESIGN BECAME A SYSTEM">
                    <span class="glitch-heading-muted" data-i18n="future">(FUTURE)</span>
                    <span class="glitch-heading-line" data-i18n="swagLine1">WHERE DESIGN</span>
                    <span class="glitch-heading-line" data-i18n="swagLine2">BECAME A SYSTEM</span>
                  </h2>
                  <div class="body-copy">
                    <p data-i18n="swagBody1">More recently, that evolution has extended into S.W.A.G. - a product shaped at the intersection of brand, experience, marketplace thinking, and AI.</p>
                    <p data-i18n="swagBody2">Through S.W.A.G., my role moved beyond visual execution into something broader: helping shape a living product system, where identity, interaction, storytelling, trust, and user flow all had to work together as one.</p>
                    <p data-i18n="swagBody3">It became a different kind of challenge - not just designing what people see, but helping define how the product behaves, feels, and grows over time. That shift continues to influence the way I think about design today.</p>
                  </div>
                </article>

                <section class="about-profile">
                  <article class="about-story about-profile-story reveal-block" aria-labelledby="about-profile-heading">
                    <div class="about-story-intro about-profile-story-intro">
                      <span class="about-story-kicker" data-i18n="whyMeLabel">WHY ME</span>
                      <span class="about-story-year about-chapter-word" aria-hidden="true" data-i18n="helloWord">HELLO!</span>
                    </div>
                    <h2 class="glitch-heading about-profile-heading" id="about-profile-heading" data-text="IT IS WONDERFUL MEETING YOU">
                      <span class="glitch-heading-line" data-i18n="whyIntroLine1">IT IS WONDERFUL</span>
                      <span class="glitch-heading-line" data-i18n="whyIntroLine2">MEETING YOU</span>
                    </h2>
                    <div class="body-copy about-profile-copy">
                      <p data-i18n="whyIntroBody1">With more than fifteen years of practice behind me, design has become more than a profession. It is the way I shape clarity, atmosphere, and direction across brands, digital experiences, and visual systems.</p>
                      <p data-i18n="whyIntroBody2">Over time, my work has moved between identity, hospitality, UI/UX, campaigns, and product thinking - always with the same intention: to build work that feels considered, coherent, and built to last.</p>
                    </div>
                  </article>

                      <section class="about-profile-services reveal-block" aria-labelledby="about-services-heading">
                        <div class="about-story-intro about-section-intro">
                          <span class="about-story-kicker" data-i18n="servicesKicker">SUPPORT</span>
                          <span class="about-story-year about-chapter-word about-chapter-word-services" aria-hidden="true" data-i18n="servicesWord">SERVICES</span>
                        </div>
                        <h2 class="glitch-heading about-profile-services-heading" id="about-services-heading" data-text="HOW MY WORK SUPPORTS YOUR BUSINESS">
                          <span class="glitch-heading-line" data-i18n="servicesHeadingLine1">HOW MY WORK</span>
                          <span class="glitch-heading-line" data-i18n="servicesHeadingLine2">SUPPORTS YOUR BUSINESS</span>
                        </h2>
                        <div class="about-profile-services-grid">
                          <article class="about-profile-service">
                            <h3 class="about-profile-service-title" data-i18n="servicePresenceTitle">STRONGER BRAND PRESENCE</h3>
                            <p class="about-profile-service-body" data-i18n="servicePresenceBody">Clear visual systems create recognition, confidence, and consistency. From identity to execution, the work is shaped to feel intentional and memorable across every touchpoint.</p>
                          </article>
                          <article class="about-profile-service">
                            <h3 class="about-profile-service-title" data-i18n="serviceEngagementTitle">BETTER ENGAGEMENT</h3>
                            <p class="about-profile-service-body" data-i18n="serviceEngagementBody">Thoughtful design helps people stay with what they are seeing. It improves clarity, strengthens communication, and creates stronger interaction across digital and brand experiences.</p>
                          </article>
                          <article class="about-profile-service">
                            <h3 class="about-profile-service-title" data-i18n="serviceDirectionTitle">ADAPTIVE CREATIVE DIRECTION</h3>
                            <p class="about-profile-service-body" data-i18n="serviceDirectionBody">Design never stands still. My approach evolves with context, audience, and medium - helping brands stay relevant while keeping their visual language coherent over time.</p>
                          </article>
                        </div>
                      </section>

                      <section class="about-practice reveal-block" aria-labelledby="about-practice-heading">
                        <div class="about-story-intro about-section-intro">
                          <span class="about-story-kicker" data-i18n="practiceKicker">PRACTICE</span>
                          <span class="about-story-year about-chapter-word about-practice-word" aria-hidden="true" data-i18n="skillsWord">SKILLS</span>
                        </div>
                        <h2 class="glitch-heading about-practice-heading" id="about-practice-heading" data-text="TOOLS AND DISCIPLINES">
                          <span class="glitch-heading-line" data-i18n="practiceHeadingLine1">TOOLS</span>
                          <span class="glitch-heading-line" data-i18n="practiceHeadingLine2">AND DISCIPLINES</span>
                        </h2>

                        <div class="about-practice-grid">
                          <article class="about-practice-column">
                            <h3 class="about-practice-column-title" data-i18n="toolsColumnTitle">TOOLS</h3>
                            <ul class="about-practice-list">
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 88%; --skill-delay: 120ms;">
                                <span class="about-practice-name" data-i18n="toolItem1">Figma</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 82%; --skill-delay: 190ms;">
                                <span class="about-practice-name" data-i18n="toolItem2">Adobe Photoshop</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 78%; --skill-delay: 260ms;">
                                <span class="about-practice-name" data-i18n="toolItem3">Adobe Illustrator</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 70%; --skill-delay: 330ms;">
                                <span class="about-practice-name" data-i18n="toolItem4">Adobe InDesign</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelStrong" data-sync-text data-text="STRONG">STRONG</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 60%; --skill-delay: 400ms;">
                                <span class="about-practice-name" data-i18n="toolItem5">Adobe After Effects</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelEvolving" data-sync-text data-text="EVOLVING">EVOLVING</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 56%; --skill-delay: 470ms;">
                                <span class="about-practice-name" data-i18n="toolItem6">Framer</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelEvolving" data-sync-text data-text="EVOLVING">EVOLVING</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 66%; --skill-delay: 540ms;">
                                <span class="about-practice-name" data-i18n="toolItem7">Adobe XD</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelStrong" data-sync-text data-text="STRONG">STRONG</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 58%; --skill-delay: 610ms;">
                                <span class="about-practice-name" data-i18n="toolItem8">AI Workflows</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelEvolving" data-sync-text data-text="EVOLVING">EVOLVING</span>
                                </span>
                              </li>
                            </ul>
                          </article>

                          <article class="about-practice-column">
                            <h3 class="about-practice-column-title" data-i18n="disciplinesColumnTitle">DISCIPLINES</h3>
                            <ul class="about-practice-list">
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 90%; --skill-delay: 150ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem1">Brand Identity</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 74%; --skill-delay: 220ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem2">UI/UX Design</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 60%; --skill-delay: 290ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem3">Product Thinking</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelAdvanced" data-sync-text data-text="ADVANCED">ADVANCED</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 70%; --skill-delay: 360ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem4">Design Systems</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelStrong" data-sync-text data-text="STRONG">STRONG</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 84%; --skill-delay: 430ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem5">Hospitality Branding</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 76%; --skill-delay: 500ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem6">Visual Storytelling</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelStrong" data-sync-text data-text="STRONG">STRONG</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 62%; --skill-delay: 570ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem7">Investor Narratives</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelEvolving" data-sync-text data-text="EVOLVING">EVOLVING</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 68%; --skill-delay: 640ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem8">Campaign Direction</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelStrong" data-sync-text data-text="STRONG">STRONG</span>
                                </span>
                              </li>
                            </ul>
                          </article>
                        </div>
                      </section>
                </section>
              </section>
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
    },
    contact: {
      route: "contact",
      path: "/contact.html",
      aliases: ["/contact.html"],
      bodyClass: "contact-page",
      pageStyle: "contact.css?v=20260610-skullhero-v1",
      title: "Contact | Claudiu Angheloni",
      description: "Get in touch with Claudiu Angheloni for branding, design systems, hospitality concepts and creative collaboration.",
      themeColor: "#050608",
      shell: `
        <p class="corner-text corner-text-left contact-corner-left corner-text-deferred" data-i18n="cornerLeft">Reach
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
        <div class="contact-scroll-indicator" aria-hidden="true">
          <span class="contact-scroll-indicator-label">Scroll</span>
          <span class="contact-scroll-indicator-track"></span>
          <span class="contact-scroll-indicator-thumb"></span>
          <span class="contact-scroll-indicator-progress">00</span>
        </div>
        <div class="contact-social" aria-label="Social media">
          <a class="contact-social-link" href="https://www.upwork.com/freelancers/~0109e73ade693f3a66?mp_source=share" target="_blank" rel="noopener noreferrer">
            <span class="contact-social-link-line" aria-hidden="true"></span>
            <span class="contact-social-link-label" data-i18n="socialUpwork">Upwork</span>
          </a>
          <a class="contact-social-link" href="https://www.linkedin.com/in/claudiu-angheloni/" target="_blank" rel="noopener noreferrer">
            <span class="contact-social-link-line" aria-hidden="true"></span>
            <span class="contact-social-link-label" data-i18n="socialLinkedin">LinkedIn</span>
          </a>
          <a class="contact-social-link" href="https://www.behance.net/claudiuangheloni" target="_blank" rel="noopener noreferrer">
            <span class="contact-social-link-line" aria-hidden="true"></span>
            <span class="contact-social-link-label" data-i18n="socialBehance">Behance</span>
          </a>
          <span class="contact-social-link contact-social-link-accent">
            <span class="contact-social-link-label" data-i18n="socialCta">Let's talk!</span>
          </span>
        </div>
        <div class="contact-hero-copy" aria-hidden="true">
          <div class="contact-hero-heading">
            <p class="home-mobile-kicker" data-i18n="mobileContactKicker">Contact</p>
            <h2 class="contact-hero-title">
              <span class="contact-hero-title-base" data-i18n="mobileContactTitle">Let's talk</span>
              <span class="contact-hero-title-layer contact-hero-title-layer-a" aria-hidden="true" data-i18n="mobileContactTitle">Let's talk</span>
              <span class="contact-hero-title-layer contact-hero-title-layer-b" aria-hidden="true" data-i18n="mobileContactTitle">Let's talk</span>
              <span class="contact-hero-title-layer contact-hero-title-layer-c" aria-hidden="true" data-i18n="mobileContactTitle">Let's talk</span>
            </h2>
          </div>
        </div>
      `,
      page: `
        <div class="page-shell">
          <div class="contact-mobile-planet-hero" aria-hidden="true"></div>
          <main class="contact-layout">
            <aside class="contact-rail" aria-hidden="true">
              <div class="contact-rail-stack">
                <div class="contact-rail-word">LET'S</div>
                <div class="contact-rail-divider"></div>
                <div class="contact-rail-word contact-rail-word-secondary">TALK</div>
              </div>

              <div class="contact-rail-details">
                <a href="mailto:ysy@psylos1.com" data-i18n="emailValue">ysy@psylos1.com</a>
                
                <p data-i18n="locationValue">Binjiang District, Hangzhou</p>
              </div>

              <div class="contact-mobile-actions" aria-label="Social media">
                <a href="https://www.upwork.com/freelancers/~0109e73ade693f3a66?mp_source=share" target="_blank" rel="noopener noreferrer" aria-label="Upwork">
                  <img src="assets/upwork.svg" alt="" aria-hidden="true" loading="lazy" decoding="async">
                </a>
                <a href="https://www.linkedin.com/in/claudiu-angheloni/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <img src="assets/linkedin.svg" alt="" aria-hidden="true" loading="lazy" decoding="async">
                </a>
                <a href="https://www.behance.net/claudiuangheloni" target="_blank" rel="noopener noreferrer" aria-label="Behance">
                  <img src="assets/behance.svg" alt="" aria-hidden="true" loading="lazy" decoding="async">
                </a>
                <a href="https://wa.me/40732466473" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <img src="assets/whatsapp.svg" alt="" aria-hidden="true" loading="lazy" decoding="async">
                </a>
              </div>
            </aside>

            <section class="contact-content">
              <div class="contact-intro reveal-block is-visible">
                <div class="contact-intro-meta">
                  <span class="contact-kicker" data-i18n="kicker">Its wonderful to hear from you</span>
                </div>

                <div class="contact-stage">
                  <div class="contact-stage-head">
                    <h1 class="contact-heading glitch-heading" data-text="TELL US YOUR THOUGHTS!">
                      <span class="glitch-heading-line" data-i18n="heroLine1">TELL US YOUR</span>
                      <span class="glitch-heading-line" data-i18n="heroLine2">THOUGHTS!</span>
                    </h1>
                    <p class="contact-watermark" aria-hidden="true">HELLO!</p>
                  </div>

                  <div class="contact-hero">
                    <div class="contact-form-wrap reveal-block">
                      <form class="contact-form" data-mail-form>
                        <label class="contact-field" for="contact-field-name">
                          <span class="contact-field-label" data-i18n="fieldName">Name</span>
                          <input id="contact-field-name" type="text" name="name" autocomplete="name" placeholder="John Snow" data-i18n-placeholder="fieldNamePlaceholder" required>
                        </label>

                        <label class="contact-field" for="contact-field-company">
                          <span class="contact-field-label" data-i18n="fieldCompany">Company</span>
                          <input id="contact-field-company" type="text" name="company" autocomplete="organization" placeholder="Winterfell Studio" data-i18n-placeholder="fieldCompanyPlaceholder">
                        </label>

                        <label class="contact-field" for="contact-field-email">
                          <span class="contact-field-label" data-i18n="fieldEmail">Email</span>
                          <input id="contact-field-email" type="email" name="email" autocomplete="email" placeholder="johnsnow@winterfell.north" data-i18n-placeholder="fieldEmailPlaceholder" required>
                        </label>

                        <label class="contact-field" for="contact-field-phone">
                          <span class="contact-field-label" data-i18n="fieldPhone">Phone</span>
                          <input id="contact-field-phone" type="text" name="phone" autocomplete="tel" placeholder="000 000 000 000" data-i18n-placeholder="fieldPhonePlaceholder">
                        </label>

                        <label class="contact-field contact-field-message" for="contact-field-message">
                          <span class="contact-field-label" data-i18n="fieldMessage">Message</span>
                          <textarea id="contact-field-message" name="message" rows="5" placeholder="Hi there,&#10;&#10;We would love to talk about your next project." data-i18n-placeholder="fieldMessagePlaceholder" required></textarea>
                        </label>

                        <input class="contact-trap" type="text" name="website" autocomplete="off" tabindex="-1" aria-hidden="true" hidden>

                        <div class="contact-form-footer">
                          <div class="contact-form-copy">
                            <p class="contact-form-note" data-i18n="formNote">Tell me a little about the project, timeline and what kind of help you need.</p>
                            <p class="contact-form-status" data-form-status role="status" aria-live="polite"></p>
                          </div>
                          <button class="contact-submit" type="submit">
                            <span class="contact-submit-fill" aria-hidden="true"></span>
                            <span class="contact-submit-segment contact-submit-segment-top" aria-hidden="true"></span>
                            <span class="contact-submit-segment contact-submit-segment-right" aria-hidden="true"></span>
                            <span class="contact-submit-segment contact-submit-segment-bottom" aria-hidden="true"></span>
                            <span class="contact-submit-segment contact-submit-segment-left" aria-hidden="true"></span>
                            <span class="contact-submit-label" data-i18n="send">Send</span>
                          </button>
                        </div>
                      </form>
                    </div>
                  </div>
                </div>
              </div>
            </section>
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
      `
    },
    privacy: {
      route: "privacy",
      path: "/privacy.html",
      aliases: ["/privacy.html", "/privacy"],
      bodyClass: "about-page about-theme-light privacy-page",
      pageStyle: "about.css?v=20260610-skullhero-v1",
      title: "Privacy Policy | Claudiu Angheloni",
      description: "How Claudiu Angheloni collects and uses personal information on this website and through the contact form.",
      themeColor: "#050608",
      shell: `
        <p class="corner-text corner-text-left corner-text-deferred" data-i18n="cornerLeft">Reach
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
        <div class="about-scroll-indicator" aria-hidden="true">
          <span class="about-scroll-indicator-label">Scroll</span>
          <span class="about-scroll-indicator-track"></span>
          <span class="about-scroll-indicator-thumb"></span>
          <span class="about-scroll-indicator-progress">00</span>
        </div>
        <p class="corner-text corner-text-right corner-text-deferred" data-i18n="cornerPrivacy">Privacy
Policy</p>
        <div class="about-hero-copy" aria-hidden="true">
          <div class="about-hero-heading">
            <p class="home-mobile-kicker" data-i18n="cornerPrivacy">Privacy</p>
            <h2 class="about-hero-title">
              <span class="about-hero-title-base" data-i18n="privacyTitle">Privacy Policy</span>
              <span class="about-hero-title-layer about-hero-title-layer-a" aria-hidden="true" data-i18n="privacyTitle">Privacy Policy</span>
              <span class="about-hero-title-layer about-hero-title-layer-b" aria-hidden="true" data-i18n="privacyTitle">Privacy Policy</span>
              <span class="about-hero-title-layer about-hero-title-layer-c" aria-hidden="true" data-i18n="privacyTitle">Privacy Policy</span>
            </h2>
          </div>
        </div>
      `,
      page: `
        <div class="page-shell">
          <div class="about-scroll-shell">
            <div class="about-mobile-planet-hero" aria-hidden="true"></div>
            <main class="about-layout">
              <aside class="about-rail" aria-hidden="true">
                <div class="about-rail-word">PRIVACY</div>
                <div class="about-rail-bar"></div>
                <div class="about-rail-word about-rail-word-mirror">POLICY</div>
              </aside>

              <section class="about-content">
                <div class="legal-preamble reveal-block">
                  <p class="legal-updated" data-i18n="privacyUpdated">Last updated: December 14, 2026</p>
                  <div class="body-copy">
                    <p><span data-i18n="privacyOperatedBy">This website is operated by</span> <strong>COSMIK TALENTER GROUP</strong>.</p>
                    <p data-i18n="privacyIntro">This Privacy Policy explains how personal information is collected and used when you visit this website or contact me through the contact form.</p>
                  </div>
                </div>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS1Kicker">Collection</span>
                    <span class="about-story-year">01</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS1Title">Information Collected</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS1Lead">When you use the contact form, I may collect the following information:</p>
                    <ul class="legal-list">
                      <li data-i18n="privacyS1Item1">Your name</li>
                      <li data-i18n="privacyS1Item2">Your email address</li>
                      <li data-i18n="privacyS1Item3">Your message</li>
                      <li data-i18n="privacyS1Item4">Any other information you choose to include</li>
                    </ul>
                    <p data-i18n="privacyS1Body">The website may also collect limited technical information such as IP address, browser type, device information, and basic server logs for security and website functionality.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS2Kicker">Usage</span>
                    <span class="about-story-year">02</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS2Title">How Your Information Is Used</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS2Lead">The information you provide is used only to:</p>
                    <ul class="legal-list">
                      <li data-i18n="privacyS2Item1">Respond to your message</li>
                      <li data-i18n="privacyS2Item2">Discuss potential projects or collaborations</li>
                      <li data-i18n="privacyS2Item3">Provide information about my services</li>
                      <li data-i18n="privacyS2Item4">Maintain basic website security and functionality</li>
                    </ul>
                    <p data-i18n="privacyS2Body">I do not sell, rent, or share your personal information with third parties for marketing purposes.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS3Kicker">Lawfulness</span>
                    <span class="about-story-year">03</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS3Title">Legal Basis</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS3Body1">Information submitted through the contact form is processed in order to respond to your inquiry and, where relevant, to take steps prior to entering into a potential business relationship or contract.</p>
                    <p data-i18n="privacyS3Body2">Technical information may be processed for the legitimate interest of maintaining the security, performance, and reliability of this website.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS4Kicker">Providers</span>
                    <span class="about-story-year">04</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS4Title">Third-Party Services</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS4Lead">This website may use trusted third-party services to operate and maintain functionality, including:</p>
                    <ul class="legal-list">
                      <li data-i18n="privacyS4Item1">Cloudflare Pages (website hosting)</li>
                      <li data-i18n="privacyS4Item2">Resend (contact form email delivery)</li>
                    </ul>
                    <p data-i18n="privacyS4Body1">These providers may process limited information only as necessary to provide their services.</p>
                    <p data-i18n="privacyS4Body2">Cloudflare processes requests to deliver the website and help protect it from malicious traffic.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS5Kicker">Retention</span>
                    <span class="about-story-year">05</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS5Title">Data Retention</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS5Body1">Messages submitted through the contact form are retained only for as long as reasonably necessary to respond to inquiries, manage potential collaborations, and maintain business records.</p>
                    <p data-i18n="privacyS5Body2">Information that is no longer required will be deleted within a reasonable period.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS6Kicker">Your control</span>
                    <span class="about-story-year">06</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS6Title">Your Rights</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS6Lead">If you are located in the European Union, you have rights under the General Data Protection Regulation (GDPR), including the right to:</p>
                    <ul class="legal-list">
                      <li data-i18n="privacyS6Item1">Access your personal data</li>
                      <li data-i18n="privacyS6Item2">Correct inaccurate information</li>
                      <li data-i18n="privacyS6Item3">Request deletion of your personal data</li>
                      <li data-i18n="privacyS6Item4">Restrict or object to processing</li>
                      <li data-i18n="privacyS6Item5">Request a copy of your personal data</li>
                    </ul>
                    <p data-i18n="privacyS6Body1">To exercise any of these rights, please contact:</p>
                    <p class="legal-contact-line"><a class="legal-mail" href="mailto:ysy@psylos1.com">ysy@psylos1.com</a></p>
                    <p data-i18n="privacyS6Body2">You also have the right to lodge a complaint with your local data protection authority.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS7Kicker">Tracking</span>
                    <span class="about-story-year">07</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS7Title">Cookies</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS7Body1">This website may use essential cookies or similar technologies required for basic functionality and security.</p>
                    <p data-i18n="privacyS7Body2">Contact form requests accepted by the email provider are recorded as an event in server logs, without the message, name, email address or phone number. This is separate from website visit statistics.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS8Kicker">Updates</span>
                    <span class="about-story-year">08</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS8Title">Changes to This Policy</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS8Body1">This Privacy Policy may be updated from time to time.</p>
                    <p data-i18n="privacyS8Body2">The latest version will always be available on this page.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="privacyS9Kicker">Reach me</span>
                    <span class="about-story-year">09</span>
                  </div>
                  <h2 class="glitch-heading"><span class="glitch-heading-line" data-i18n="privacyS9Title">Contact</span></h2>
                  <div class="body-copy">
                    <p data-i18n="privacyS9Body1">If you have any questions regarding this Privacy Policy or the way your information is handled, you can contact me at:</p>
                    <p class="legal-contact-block">
                      <span class="legal-contact-name">COSMIK TALENTER GROUP</span>
                      <span class="legal-contact-row"><span data-i18n="privacyS9EmailLabel">Email:</span> <a class="legal-mail" href="mailto:ysy@psylos1.com">ysy@psylos1.com</a></span>
                    </p>
                  </div>
                </article>
              </section>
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
    }
  },
  portfolioPins: [],
  portfolioProjectDetails: {
    "queensland-au": {
      title: "Pacific Brand Direction",
      meta: "Concept design / visual language",
      year: "Selected work",
      status: "Case study coming soon",
      description: "A brand direction study focused on atmosphere, typography and motion-ready visual assets built to feel cinematic, refined and exportable across channels.",
      mediaType: "placeholder",
      highlights: [
        "Mood-driven concept development",
        "Editorial layout and campaign styling",
        "Flexible assets for digital and print"
      ],
      ctaHref: "#",
      ctaLabel: "Project coming soon"
    },
    "maryland-us": {
      title: "East Coast Identity System",
      meta: "Branding / rollout / collateral",
      year: "Selected work",
      status: "Case study coming soon",
      description: "A structured identity package created to support launch, growth and consistency across client-facing materials, marketing surfaces and presentation decks.",
      mediaType: "placeholder",
      highlights: [
        "Core identity toolkit and brand usage logic",
        "Campaign collateral for multiple touchpoints",
        "Presentation-ready system components"
      ],
      ctaHref: "#",
      ctaLabel: "Project coming soon"
    },
    "edmonton-ca": {
      title: "Hulk Systems Inc.",
      logoSrc: "assets/portfolio/logos.svg",
      logoSymbol: "hlk",
      logoViewBox: "279.201 0 156.874 65.839",
      logoHeight: 65,
      logoAlt: "Hulk Systems Inc. logo",
      logoClass: "project-panel-logo-hulk",
      meta: "Brand ecosystem / product tools / UI systems",
      year: "Selected work",
      status: "Case study coming soon",
      description: "Hulk Systems is an evolved composite waterproofing brand offering advanced, customized barrier systems for concrete, ICF, SIP and wood-based construction applications. The ecosystem includes technical support, job estimation tools, a dealer and installer network, and Kodiak Coatings for specialized construction protection solutions.",
      mediaType: "placeholder",
      highlights: [
        "Advanced waterproofing product ecosystem",
        "Dealer, installer and estimation support tools",
        "Kodiak Coatings extension for specialized coatings"
      ],
      ctaHref: "#",
      ctaLabel: "Project coming soon"
    },
    "florida-us": {
      title: "Sunbelt Experience Branding",
      meta: "Hospitality / seasonal creative",
      year: "Selected work",
      status: "Case study coming soon",
      description: "A warm, polished visual language developed for experience-led brands needing energetic but premium communication across guest journeys and marketing assets.",
      mediaType: "placeholder",
      highlights: [
        "Guest-facing visual storytelling",
        "Seasonal refresh concepts",
        "Marketing assets aligned to venue tone"
      ],
      ctaHref: "#",
      ctaLabel: "Project coming soon"
    },
    "london-uk": {
      title: "Editorial Motion Identity",
      meta: "Typography / layout / digital presence",
      year: "Selected work",
      status: "Case study coming soon",
      description: "An editorial-first identity direction combining condensed type, dramatic spacing and cinematic rhythm to create a premium and modern digital presence.",
      mediaType: "placeholder",
      highlights: [
        "Expressive typographic hierarchy",
        "Motion-aware composition system",
        "Refined digital brand presentation"
      ],
      ctaHref: "#",
      ctaLabel: "Project coming soon"
    },
    "new-york-us": {
      title: "Manhattan Mental Health Counseling",
      logoSrc: "assets/portfolio/logos.svg",
      logoSymbol: "mmhc",
      logoViewBox: "0 0 208.421 65.839",
      logoHeight: 65,
      logoAlt: "Manhattan Mental Health Counseling logo",
      logoClass: "project-panel-logo-mmhc",
      meta: "UI/UX application design",
      year: "Selected work",
      status: "Case study coming soon",
      description: "Manhattan Mental Health Counseling is a mental health counseling application designed to support a calm, professional and structured user experience. The project focused on a clean application interface, a consistent UI system and dashboard-style components that make information easy to read, manage and act on.",
      mediaType: "placeholder",
      highlights: [
        "Calm professional application experience",
        "Consistent UI system and dashboard components",
        "Information architecture built for readability and action"
      ],
      ctaHref: "#",
      ctaLabel: "Project coming soon"
    }
  },
  translations: {
    en: {
      common: {
        menu: "Menu",
        menuOpen: "Open menu",
        menuClose: "Close menu",
        home: "Home",
        about: "About me",
        portfolio: "Portfolio",
        contact: "Contact",
        languageSwitcher: "Language switcher",
        primaryMenu: "Primary menu",
        cornerLeft: "Reach\nperfection",
        privacyLink: "Privacy Policy"
      },
      home: {
        recognitionLabel: "Featured brands",
        recognitionFeatured: "Featured Portfolio",
        cornerRight: "Welcome!",
        globeHint: "DRAG TO ROTATE",
        personalConstellationLabel: "Group orbit",
        personalConstellationKicker: "Group orbit",
        personalStarOneAria: "01",
        personalStarOneTitle: "Skull Drawing",
        personalStarTwoAria: "02",
        personalStarTwoTitle: "Motion fragment",
        personalStarThreeAria: "03",
        personalStarThreeTitle: "Archive piece",
        personalStarFourAria: "04",
        personalStarFourTitle: "Visual sketch",
        personalStarFiveAria: "05",
        personalStarFiveTitle: "Private system",
        personalStarSixAria: "06",
        personalStarSixTitle: "Unreleased concept",
        portfolioEscHintLine1: "Drag to rotate.",
        portfolioEscHintLine2: "See where our users are located.",
        portfolioEscHintLine3: "Press ESC to return home.",
        mobileStatProjectsLabel: "Launched projects",
        mobileStatProjectsValue: "30+",
        mobileStatProjectsBody: "Only a small selection is shown here; the practice spans brand, product, hospitality and campaign work.",
        mobileStatTrustLabel: "Client satisfaction",
        mobileStatTrustValue: "50+",
        mobileStatTrustBody: "Built through repeat partnerships, embedded teams and durable visual systems.",
        mobileStatYearLabel: "Year of establishment",
        mobileStatYearValue: "2007",
        mobileStatYearBody: "The first professional step in a design practice built over time.",
        mobileServicesKicker: "Services",
        mobileServicesTitle: "Design that moves brands.",
        mobileServicesBody: "Identity, interaction, campaigns, hospitality and long-term creative direction shaped as one coherent system.",
        mobileServiceBrandTitle: "Brand identity",
        mobileServiceBrandBody: "Visual systems, logo direction, guidelines and campaign-ready assets.",
        mobileServiceProductTitle: "UI/UX and product design",
        mobileServiceProductBody: "Interfaces, app flows and product systems shaped for clarity and use.",
        mobileServiceHospitalityTitle: "Hospitality branding",
        mobileServiceHospitalityBody: "Atmospheric identities, menus and venue touchpoints that live in the real world.",
        mobileServiceSystemsTitle: "Design systems",
        mobileServiceSystemsBody: "Reusable visual rules, components and content logic for consistent growth.",
        mobileServicePresenceTitle: "Stronger brand presence",
        mobileServicePresenceBody: "Clear visual language that creates recognition, confidence and consistency across touchpoints.",
        mobileServiceEngagementTitle: "Better engagement",
        mobileServiceEngagementBody: "Design that improves clarity, strengthens communication and helps people stay with the experience.",
        mobileServiceDirectionTitle: "Adaptive creative direction",
        mobileServiceDirectionBody: "A flexible approach that keeps brands relevant while protecting coherence over time.",
        mobileGetStarted: "Get started",
        mobileProjectsKicker: "Projects",
        mobileProjectsTitle: "Selected work",
        mobileAboutKicker: "About",
        mobileAboutTitle: "About me",
        mobileContactKicker: "Contact",
        mobileContactTitle: "Let's talk",
        portfolioHeroSubtitle: "Brand systems, product interfaces and cinematic case studies.",
        portfolioProjectsIntro: "A focused selection of brand, product and hospitality systems built across strategy, identity and interaction.",
        mobileProjectShgBody: "Hospitality brand systems, venue identities and atmosphere-led touchpoints.",
        mobileProjectSwagBody: "AI-powered live commerce shaped through brand, product and investor storytelling.",
        mobileProjectNippleBody: "A product identity and digital presence built around trust, softness and clarity.",
        mobileProjectPortfolioBody: "A cinematic portfolio framework combining routing, motion, media and interaction.",
        mobileAllProjects: "All projects",
        mobileFooterKicker: "Contact",
        mobileFooterTitle: "Let's talk",
        mobileFooterSocialTitle: "Social media",
        mobileFooterLine: "2026 COSMIK TALENTER"
      },
      personalSkullDrawing: {
        personalArchiveFooter: "Personal\narchive",
        personalSkullRailPrimary: "PERSONAL",
        personalSkullRailSecondary: "ONE",
        personalSkullKicker: "Personal archive / graphite study",
        personalSkullTitle: "Skull Drawing",
        personalSkullLede: "A graphite study pushed from construction lines into a wearable dark graphic.",
        personalSkullMetaMediumLabel: "Medium",
        personalSkullMetaMediumValue: "Graphite / paper / apparel concept",
        personalSkullMetaRoleLabel: "Role",
        personalSkullMetaRoleValue: "Personal study",
        personalSkullMetaStatusLabel: "Status",
        personalSkullMetaStatusValue: "Studio archive",
        personalSkullNoteKicker: "Notebook",
        personalSkullNoteTitle: "From pressure to presence.",
        personalSkullNoteBody: "The piece started as a quiet construction drawing: symmetry lines, eye sockets, bone planes and graphite pressure. The final image keeps the hand-made texture visible instead of polishing the skull into something too clean.",
        personalSkullProcessKicker: "Process sequence",
        personalSkullProcessTitle: "Construction, shadow, surface.",
        personalSkullStep00: "First construction lines",
        personalSkullStep01: "Planes and symmetry",
        personalSkullStep02: "Eye socket pressure",
        personalSkullStep03: "Shadow and expression",
        personalSkullStep04: "Bone planes locked in",
        personalSkullStep05: "Teeth and fracture marks",
        personalSkullStep06: "Final graphite pass",
        personalSkullFinalKicker: "Payoff",
        personalSkullFinalTitle: "A drawing with product gravity.",
        personalSkullFinalBody: "The final composition reads less like a flat sketch and more like an object: something that could live on fabric, in a poster crop, or as a darker personal mark.",
        personalSkullBack: "Back to orbit",
        personalSkullContact: "Start a conversation"
      },
      about: {
        footerPage: "About\nme",
        presentDay: "PRESENT",
        kickerStart: "The beginning",
        startLine1: "IT ALL STARTED",
        startLine2: "WITH A DREAM",
        waitForIt: "(ORIGIN)",
        startBody1: "What began as a childhood passion slowly turned into something far more enduring. The joy of drawing, shaping, and imagining became the foundation of a creative path that never really left me.",
        startBody2: "By 2007, that early instinct had started to take form professionally. What once lived in sketches and visual experiments began evolving into a lifelong commitment to design, growth, and artistic discipline.",
        kickerFreelancing: "Freelancing",
        amazing: "(BECOMING)",
        freelanceLine1: "YEARS OF",
        freelanceLine2: "FREELANCING",
        freelanceBody1: "For nearly five years, freelancing became both my classroom and my proving ground. It was a period shaped by discovery, adaptability, and the constant challenge of turning ideas into work that felt meaningful and distinct.",
        freelanceBody2: "Those years taught me how to move across industries, respond to different voices, and build with both intuition and discipline. They gave me range, but more importantly, they gave me direction.",
        kickerMirani: "Mirani Design",
        awesome: "(TOGETHER)",
        teamLine1: "THE FIRST",
        teamLine2: "REAL TEAM",
        teamBody1: "In 2012, I joined Mirani Design, a small and talented team built around friendship, creativity, and momentum. It was my first real step into a collaborative studio environment, where ideas moved faster and the work carried a different kind of energy.",
        teamBody2: "For a year, I contributed as a Graphic Designer across a diverse range of projects, gaining a deeper understanding of teamwork, rhythm, and shared creative ambition.",
        kickerTalonX: "TalonX - Creative Agency",
        fantastic: "(SCALE)",
        journeyLine1: "WHEN THE",
        journeyLine2: "JOURNEY EXPANDED",
        journeyBody1: "In 2013, I joined TalonX in Calgary, Alberta - the beginning of a defining chapter in my professional life. What started as a small creative agency became, over time, a place where my role, perspective, and standards evolved in lasting ways.",
        journeyBody2: "Across the years, the work grew in scale and depth. So did my involvement - from design execution to stronger influence over visual direction, consistency, branding, UI/UX, and the overall quality of what we built.",
        journeyBody3: "That chapter shaped more than my portfolio. It shaped the way I think: with structure, adaptability, and a long view of design.",
        kickerShg: "Syndicate Hospitality Group (SHG)",
        culinary: "(HOSPITALITY)",
        presentLine1: "THE HUNGER",
        presentLine2: "BECAME VISUAL",
        presentBody1: "Alongside my time at TalonX, my collaboration with Syndicate Hospitality Group opened a new creative direction - one rooted in atmosphere, experience, and the emotional power of place.",
        presentBody2: "From Shelter Cocktail Bar to Orchard, Fortuna's Row, and other hospitality concepts, I helped shape visual identities, menus, campaigns, and brand systems that were meant to be felt as much as seen.",
        presentBody3: "This work brought design closer to the real world - to environments, people, and moments. It deepened my sensitivity to cohesion, tone, and the way branding can live far beyond the screen.",
        kickerSwag: "S.W.A.G. Stuff We All Get",
        future: "(FUTURE)",
        swagLine1: "WHERE DESIGN",
        swagLine2: "BECAME A SYSTEM",
        swagBody1: "More recently, that evolution has extended into S.W.A.G. Stuff We All Get - a product shaped at the intersection of brand, experience, marketplace thinking, and AI.",
        swagBody2: "Through S.W.A.G., my role moved beyond visual execution into something broader: helping shape a living product system, where identity, interaction, storytelling, trust, and user flow all had to work together as one.",
        swagBody3: "It became a different kind of challenge - not just designing what people see, but helping define how the product behaves, feels, and grows over time. That shift continues to influence the way I think about design today.",
        whyMeLabel: "WHY ME",
        whyIntroLine1: "IT IS WONDERFUL",
        whyIntroLine2: "MEETING YOU",
        helloWord: "HELLO!",
        whyIntroBody1: "With more than fifteen years of practice behind me, design has become more than a profession. It is the way I shape clarity, atmosphere, and direction across brands, digital experiences, and visual systems.",
        whyIntroBody2: "Over time, my work has moved between identity, hospitality, UI/UX, campaigns, and product thinking - always with the same intention: to build work that feels considered, coherent, and built to last.",
        servicesKicker: "SUPPORT",
        servicesHeadingLine1: "HOW MY WORK",
        servicesHeadingLine2: "SUPPORTS YOUR BUSINESS",
        servicesWord: "SERVICES",
        servicePresenceTitle: "STRONGER BRAND PRESENCE",
        servicePresenceBody: "Clear visual systems create recognition, confidence, and consistency. From identity to execution, the work is shaped to feel intentional and memorable across every touchpoint.",
        serviceEngagementTitle: "BETTER ENGAGEMENT",
        serviceEngagementBody: "Thoughtful design helps people stay with what they are seeing. It improves clarity, strengthens communication, and creates stronger interaction across digital and brand experiences.",
        serviceDirectionTitle: "ADAPTIVE CREATIVE DIRECTION",
        serviceDirectionBody: "Design never stands still. My approach evolves with context, audience, and medium - helping brands stay relevant while keeping their visual language coherent over time.",
        practiceKicker: "PRACTICE",
        skillsWord: "SKILLS",
        practiceHeadingLine1: "TOOLS",
        practiceHeadingLine2: "AND DISCIPLINES",
        toolsColumnTitle: "TOOLS",
        disciplinesColumnTitle: "DISCIPLINES",
        toolItem1: "Figma",
        toolItem2: "Adobe Photoshop",
        toolItem3: "Adobe Illustrator",
        toolItem4: "Adobe InDesign",
        toolItem5: "Adobe After Effects",
        toolItem6: "Framer",
        toolItem7: "Adobe XD",
        toolItem8: "AI Workflows",
        disciplineItem1: "Brand Identity",
        disciplineItem2: "UI/UX Design",
        disciplineItem3: "Product Thinking",
        disciplineItem4: "Design Systems",
        disciplineItem5: "Hospitality Branding",
        disciplineItem6: "Visual Storytelling",
        disciplineItem7: "Investor Narratives",
        disciplineItem8: "Campaign Direction",
        levelCore: "CORE",
        levelStrong: "STRONG",
        levelAdvanced: "ADVANCED",
        levelEvolving: "EVOLVING"
      },
      contact: {
        kicker: "Its wonderful to hear from you",
        heroLine1: "TELL US YOUR",
        heroLine2: "THOUGHTS!",
        emailValue: "ysy@psylos1.com",
        locationValue: "Binjiang District, Hangzhou",
        fieldName: "Name",
        fieldNamePlaceholder: "John Snow",
        fieldCompany: "Company",
        fieldCompanyPlaceholder: "Winterfell Studio",
        fieldEmail: "Email",
        fieldEmailPlaceholder: "johnsnow@winterfell.north",
        fieldPhone: "Phone",
        fieldPhonePlaceholder: "000 000 000 000",
        fieldMessage: "Message",
        fieldMessagePlaceholder: "Hi there,\n\nWe would love to talk about your next project.",
        formNote: "Tell me a little about the project, timeline and what kind of help you need.",
        formSending: "Sending...",
        formSuccess: "Thank you for contacting me. Your message was sent successfully.",
        formError: "Message could not be sent. Please try again or email me directly.",
        formConfigError: "Direct sending is not configured yet. Please email me directly for now.",
        formSent: "Sent",
        send: "Send",
        socialFacebook: "Facebook",
        socialUpwork: "Upwork",
        socialLinkedin: "LinkedIn",
        socialBehance: "Behance",
        socialCta: "Let's talk!"
      },
      privacy: {
        cornerPrivacy: "Privacy\nPolicy",
        privacyKicker: "Legal",
        privacyTitle: "Privacy Policy",
        privacyUpdated: "Last updated: December 14, 2026",
        privacyOperatedBy: "This website is operated by",
        privacyIntro: "This Privacy Policy explains how personal information is collected and used when you visit this website or contact me through the contact form.",
        privacyS1Kicker: "Collection",
        privacyS2Kicker: "Usage",
        privacyS3Kicker: "Lawfulness",
        privacyS4Kicker: "Providers",
        privacyS5Kicker: "Retention",
        privacyS6Kicker: "Your control",
        privacyS7Kicker: "Tracking",
        privacyS8Kicker: "Updates",
        privacyS9Kicker: "Reach me",
        privacyS1Title: "Information Collected",
        privacyS1Lead: "When you use the contact form, I may collect the following information:",
        privacyS1Item1: "Your name",
        privacyS1Item2: "Your email address",
        privacyS1Item3: "Your message",
        privacyS1Item4: "Any other information you choose to include",
        privacyS1Body: "The website may also collect limited technical information such as IP address, browser type, device information, and basic server logs for security and website functionality.",
        privacyS2Title: "How Your Information Is Used",
        privacyS2Lead: "The information you provide is used only to:",
        privacyS2Item1: "Respond to your message",
        privacyS2Item2: "Discuss potential projects or collaborations",
        privacyS2Item3: "Provide information about my services",
        privacyS2Item4: "Maintain basic website security and functionality",
        privacyS2Body: "I do not sell, rent, or share your personal information with third parties for marketing purposes.",
        privacyS3Title: "Legal Basis",
        privacyS3Body1: "Information submitted through the contact form is processed in order to respond to your inquiry and, where relevant, to take steps prior to entering into a potential business relationship or contract.",
        privacyS3Body2: "Technical information may be processed for the legitimate interest of maintaining the security, performance, and reliability of this website.",
        privacyS4Title: "Third-Party Services",
        privacyS4Lead: "This website may use trusted third-party services to operate and maintain functionality, including:",
        privacyS4Item1: "Cloudflare Pages (website hosting)",
        privacyS4Item2: "Resend (contact form email delivery)",
        privacyS4Body1: "These providers may process limited information only as necessary to provide their services.",
        privacyS4Body2: "Cloudflare processes requests to deliver the website and help protect it from malicious traffic.",
        privacyS5Title: "Data Retention",
        privacyS5Body1: "Messages submitted through the contact form are retained only for as long as reasonably necessary to respond to inquiries, manage potential collaborations, and maintain business records.",
        privacyS5Body2: "Information that is no longer required will be deleted within a reasonable period.",
        privacyS6Title: "Your Rights",
        privacyS6Lead: "If you are located in the European Union, you have rights under the General Data Protection Regulation (GDPR), including the right to:",
        privacyS6Item1: "Access your personal data",
        privacyS6Item2: "Correct inaccurate information",
        privacyS6Item3: "Request deletion of your personal data",
        privacyS6Item4: "Restrict or object to processing",
        privacyS6Item5: "Request a copy of your personal data",
        privacyS6Body1: "To exercise any of these rights, please contact:",
        privacyS6Body2: "You also have the right to lodge a complaint with your local data protection authority.",
        privacyS7Title: "Cookies",
        privacyS7Body1: "This website may use essential cookies or similar technologies required for basic functionality and security.",
        privacyS7Body2: "Contact form requests accepted by the email provider are recorded as an event in server logs, without the message, name, email address or phone number. This is separate from website visit statistics.",
        privacyS8Title: "Changes to This Policy",
        privacyS8Body1: "This Privacy Policy may be updated from time to time.",
        privacyS8Body2: "The latest version will always be available on this page.",
        privacyS9Title: "Contact",
        privacyS9Body1: "If you have any questions regarding this Privacy Policy or the way your information is handled, you can contact me at:",
        privacyS9EmailLabel: "Email:"
      }
    }
  }
};

window.SiteContent.routeTemplates.hoood = {
  ...window.SiteContent.routeTemplates.about,
  route: "hoood",
  path: "/hoood.html",
  aliases: ["/hoood.html"],
  title: "HOOOD",
  page: `
        <div class="page-shell">
          <div class="about-scroll-shell">
            <div class="about-mobile-planet-hero" aria-hidden="true"></div>
            <main class="about-layout">
              <aside class="about-rail" aria-hidden="true">
                <div class="about-rail-word">HOOOD</div>
                <div class="about-rail-bar"></div>
              </aside>

              <section class="about-content">
                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker">ORIENTATION</span>
                    <span class="about-story-year">2026</span>
                  </div>
                  <h1 class="glitch-heading" data-text="WHAT DO WE DO?">
                    <span class="glitch-heading-muted" data-i18n="waitForIt">(ORIGIN)</span>
                    <span class="glitch-heading-line">WHAT DO</span>
                    <span class="glitch-heading-line">WE DO?</span>
                  </h1>
                  <div class="body-copy">
                    <p>HOOOD helps overseas influencers open their own trendy clothing stores. It uses AI to assist in operations and handles orders through the Chinese supply chain.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker">BUSINESS VISION</span>
                    <span class="about-story-year">2026-</span>
                  </div>
                  <h2 class="glitch-heading" data-text="OUR DEVELOPMENT GOALS">
                    <span class="glitch-heading-muted" data-i18n="amazing">(BECOMING)</span>
                    <span class="glitch-heading-line">OUR DEVELOPMENT</span>
                    <span class="glitch-heading-line">GOALS</span>
                  </h2>
                  <div class="body-copy">
                    <p>The rules are transparent, contributors share the profits, and the vision is for experts to participate in governance - it is hoped that experts can clearly understand how their contributions can be rewarded while creating sales.</p>
                    <p>By leveraging expert content, fan consensus, and dissemination to explain the premium of trendy products - who defines trends and who holds the pricing power.</p>
                    <p>The long-term goal is to establish a global retail network covering 50,000 expert stores.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="kickerMirani">Mirani Design</span>
                    <span class="about-story-year">2012-</span>
                  </div>
                  <h2 class="glitch-heading" data-text="THE FIRST REAL TEAM">
                    <span class="glitch-heading-muted" data-i18n="awesome">(TOGETHER)</span>
                    <span class="glitch-heading-line" data-i18n="teamLine1">THE FIRST</span>
                    <span class="glitch-heading-line" data-i18n="teamLine2">REAL TEAM</span>
                  </h2>
                  <div class="body-copy">
                    <p data-i18n="teamBody1">In 2012, I joined Mirani Design, a small and talented team built around friendship, creativity, and momentum. It was my first real step into a collaborative studio environment, where ideas moved faster and the work carried a different kind of energy.</p>
                    <p data-i18n="teamBody2">For a year, I contributed as a Graphic Designer across a diverse range of projects, gaining a deeper understanding of teamwork, rhythm, and shared creative ambition.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="kickerTalonX">TalonX - Creative Agency</span>
                    <span class="about-story-year">2013-</span>
                  </div>
                  <h2 class="glitch-heading glitch-heading-journey" data-text="WHEN THE JOURNEY EXPANDED">
                    <span class="glitch-heading-muted" data-i18n="fantastic">(SCALE)</span>
                    <span class="glitch-heading-line" data-i18n="journeyLine1">WHEN THE</span>
                    <span class="glitch-heading-line" data-i18n="journeyLine2">JOURNEY EXPANDED</span>
                  </h2>
                  <div class="body-copy">
                    <p data-i18n="journeyBody1">In 2013, I joined TalonX in Calgary, Alberta - the beginning of a defining chapter in my professional life. What started as a small creative agency became, over time, a place where my role, perspective, and standards evolved in lasting ways.</p>
                    <p data-i18n="journeyBody2">Across the years, the work grew in scale and depth. So did my involvement - from design execution to stronger influence over visual direction, consistency, branding, UI/UX, and the overall quality of what we built.</p>
                    <p data-i18n="journeyBody3">That chapter shaped more than my portfolio. It shaped the way I think: with structure, adaptability, and a long view of design.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="kickerShg">Syndicate Hospitality Group (SHG)</span>
                    <span class="about-story-year about-story-year-present" data-i18n="presentDay">PRESENT</span>
                  </div>
                  <h2 class="glitch-heading" data-text="THE HUNGER BECAME VISUAL">
                    <span class="glitch-heading-muted" data-i18n="culinary">(HOSPITALITY)</span>
                    <span class="glitch-heading-line" data-i18n="presentLine1">THE HUNGER</span>
                    <span class="glitch-heading-line" data-i18n="presentLine2">BECAME VISUAL</span>
                  </h2>
                  <div class="body-copy">
                    <p data-i18n="presentBody1">Alongside my time at TalonX, my collaboration with Syndicate Hospitality Group opened a new creative direction - one rooted in atmosphere, experience, and the emotional power of place.</p>
                    <p data-i18n="presentBody2">From Shelter Cocktail Bar to Orchard, Fortuna's Row, and other hospitality concepts, I helped shape visual identities, menus, campaigns, and brand systems that were meant to be felt as much as seen.</p>
                    <p data-i18n="presentBody3">This work brought design closer to the real world - to environments, people, and moments. It deepened my sensitivity to cohesion, tone, and the way branding can live far beyond the screen.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="kickerSwag">S.W.A.G. Stuff We All Get</span>
                    <span class="about-story-year">2025+</span>
                  </div>
                  <h2 class="glitch-heading glitch-heading-swag" data-text="WHERE DESIGN BECAME A SYSTEM">
                    <span class="glitch-heading-muted" data-i18n="future">(FUTURE)</span>
                    <span class="glitch-heading-line" data-i18n="swagLine1">WHERE DESIGN</span>
                    <span class="glitch-heading-line" data-i18n="swagLine2">BECAME A SYSTEM</span>
                  </h2>
                  <div class="body-copy">
                    <p data-i18n="swagBody1">More recently, that evolution has extended into S.W.A.G. - a product shaped at the intersection of brand, experience, marketplace thinking, and AI.</p>
                    <p data-i18n="swagBody2">Through S.W.A.G., my role moved beyond visual execution into something broader: helping shape a living product system, where identity, interaction, storytelling, trust, and user flow all had to work together as one.</p>
                    <p data-i18n="swagBody3">It became a different kind of challenge - not just designing what people see, but helping define how the product behaves, feels, and grows over time. That shift continues to influence the way I think about design today.</p>
                  </div>
                </article>

                <section class="about-profile">
                  <article class="about-story about-profile-story reveal-block" aria-labelledby="about-profile-heading">
                    <div class="about-story-intro about-profile-story-intro">
                      <span class="about-story-kicker" data-i18n="whyMeLabel">WHY ME</span>
                      <span class="about-story-year about-chapter-word" aria-hidden="true" data-i18n="helloWord">HELLO!</span>
                    </div>
                    <h2 class="glitch-heading about-profile-heading" id="about-profile-heading" data-text="IT IS WONDERFUL MEETING YOU">
                      <span class="glitch-heading-line" data-i18n="whyIntroLine1">IT IS WONDERFUL</span>
                      <span class="glitch-heading-line" data-i18n="whyIntroLine2">MEETING YOU</span>
                    </h2>
                    <div class="body-copy about-profile-copy">
                      <p data-i18n="whyIntroBody1">With more than fifteen years of practice behind me, design has become more than a profession. It is the way I shape clarity, atmosphere, and direction across brands, digital experiences, and visual systems.</p>
                      <p data-i18n="whyIntroBody2">Over time, my work has moved between identity, hospitality, UI/UX, campaigns, and product thinking - always with the same intention: to build work that feels considered, coherent, and built to last.</p>
                    </div>
                  </article>

                      <section class="about-profile-services reveal-block" aria-labelledby="about-services-heading">
                        <div class="about-story-intro about-section-intro">
                          <span class="about-story-kicker" data-i18n="servicesKicker">SUPPORT</span>
                          <span class="about-story-year about-chapter-word about-chapter-word-services" aria-hidden="true" data-i18n="servicesWord">SERVICES</span>
                        </div>
                        <h2 class="glitch-heading about-profile-services-heading" id="about-services-heading" data-text="HOW MY WORK SUPPORTS YOUR BUSINESS">
                          <span class="glitch-heading-line" data-i18n="servicesHeadingLine1">HOW MY WORK</span>
                          <span class="glitch-heading-line" data-i18n="servicesHeadingLine2">SUPPORTS YOUR BUSINESS</span>
                        </h2>
                        <div class="about-profile-services-grid">
                          <article class="about-profile-service">
                            <h3 class="about-profile-service-title" data-i18n="servicePresenceTitle">STRONGER BRAND PRESENCE</h3>
                            <p class="about-profile-service-body" data-i18n="servicePresenceBody">Clear visual systems create recognition, confidence, and consistency. From identity to execution, the work is shaped to feel intentional and memorable across every touchpoint.</p>
                          </article>
                          <article class="about-profile-service">
                            <h3 class="about-profile-service-title" data-i18n="serviceEngagementTitle">BETTER ENGAGEMENT</h3>
                            <p class="about-profile-service-body" data-i18n="serviceEngagementBody">Thoughtful design helps people stay with what they are seeing. It improves clarity, strengthens communication, and creates stronger interaction across digital and brand experiences.</p>
                          </article>
                          <article class="about-profile-service">
                            <h3 class="about-profile-service-title" data-i18n="serviceDirectionTitle">ADAPTIVE CREATIVE DIRECTION</h3>
                            <p class="about-profile-service-body" data-i18n="serviceDirectionBody">Design never stands still. My approach evolves with context, audience, and medium - helping brands stay relevant while keeping their visual language coherent over time.</p>
                          </article>
                        </div>
                      </section>

                      <section class="about-practice reveal-block" aria-labelledby="about-practice-heading">
                        <div class="about-story-intro about-section-intro">
                          <span class="about-story-kicker" data-i18n="practiceKicker">PRACTICE</span>
                          <span class="about-story-year about-chapter-word about-practice-word" aria-hidden="true" data-i18n="skillsWord">SKILLS</span>
                        </div>
                        <h2 class="glitch-heading about-practice-heading" id="about-practice-heading" data-text="TOOLS AND DISCIPLINES">
                          <span class="glitch-heading-line" data-i18n="practiceHeadingLine1">TOOLS</span>
                          <span class="glitch-heading-line" data-i18n="practiceHeadingLine2">AND DISCIPLINES</span>
                        </h2>

                        <div class="about-practice-grid">
                          <article class="about-practice-column">
                            <h3 class="about-practice-column-title" data-i18n="toolsColumnTitle">TOOLS</h3>
                            <ul class="about-practice-list">
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 88%; --skill-delay: 120ms;">
                                <span class="about-practice-name" data-i18n="toolItem1">Figma</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 82%; --skill-delay: 190ms;">
                                <span class="about-practice-name" data-i18n="toolItem2">Adobe Photoshop</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 78%; --skill-delay: 260ms;">
                                <span class="about-practice-name" data-i18n="toolItem3">Adobe Illustrator</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 70%; --skill-delay: 330ms;">
                                <span class="about-practice-name" data-i18n="toolItem4">Adobe InDesign</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelStrong" data-sync-text data-text="STRONG">STRONG</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 60%; --skill-delay: 400ms;">
                                <span class="about-practice-name" data-i18n="toolItem5">Adobe After Effects</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelEvolving" data-sync-text data-text="EVOLVING">EVOLVING</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 56%; --skill-delay: 470ms;">
                                <span class="about-practice-name" data-i18n="toolItem6">Framer</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelEvolving" data-sync-text data-text="EVOLVING">EVOLVING</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 66%; --skill-delay: 540ms;">
                                <span class="about-practice-name" data-i18n="toolItem7">Adobe XD</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelStrong" data-sync-text data-text="STRONG">STRONG</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 58%; --skill-delay: 610ms;">
                                <span class="about-practice-name" data-i18n="toolItem8">AI Workflows</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelEvolving" data-sync-text data-text="EVOLVING">EVOLVING</span>
                                </span>
                              </li>
                            </ul>
                          </article>

                          <article class="about-practice-column">
                            <h3 class="about-practice-column-title" data-i18n="disciplinesColumnTitle">DISCIPLINES</h3>
                            <ul class="about-practice-list">
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 90%; --skill-delay: 150ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem1">Brand Identity</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 74%; --skill-delay: 220ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem2">UI/UX Design</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 60%; --skill-delay: 290ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem3">Product Thinking</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelAdvanced" data-sync-text data-text="ADVANCED">ADVANCED</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 70%; --skill-delay: 360ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem4">Design Systems</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelStrong" data-sync-text data-text="STRONG">STRONG</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 84%; --skill-delay: 430ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem5">Hospitality Branding</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 76%; --skill-delay: 500ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem6">Visual Storytelling</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelStrong" data-sync-text data-text="STRONG">STRONG</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 62%; --skill-delay: 570ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem7">Investor Narratives</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelEvolving" data-sync-text data-text="EVOLVING">EVOLVING</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 68%; --skill-delay: 640ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem8">Campaign Direction</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelStrong" data-sync-text data-text="STRONG">STRONG</span>
                                </span>
                              </li>
                            </ul>
                          </article>
                        </div>
                      </section>
                </section>
              </section>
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

for (const language of Object.values(window.SiteContent.translations)) {
  language.hoood = { ...language.about };
}

window.SiteContent.translations.en.hoood.mobileAboutTitle = "HOOOD";

window.SiteContent.routeTemplates.globalExpansion = {
  ...window.SiteContent.routeTemplates.about,
  route: "globalExpansion",
  path: "/global-expansion.html",
  aliases: ["/global-expansion.html"],
  title: "GLOBAL EXPANSION",
  page: `
        <div class="page-shell">
          <div class="about-scroll-shell">
            <div class="about-mobile-planet-hero" aria-hidden="true"></div>
            <main class="about-layout">
              <aside class="about-rail" aria-hidden="true">
                <div class="about-rail-word" data-i18n="mobileAboutTitle">END-TO-END</div>
                <div class="about-rail-bar"></div>
              </aside>

              <section class="about-content">
                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="introKicker">LANGUAGE</span>
                    <span class="about-story-year" data-i18n="introYear">2026</span>
                  </div>
                  <h1 class="glitch-heading" data-text="WHAT DO WE DO?">
                    <span class="glitch-heading-muted" data-i18n="waitForIt">(ORIGIN)</span>
                    <span class="glitch-heading-line" data-i18n="introTitleLine1">WHAT DO</span>
                    <span class="glitch-heading-line" data-i18n="introTitleLine2">WE DO?</span>
                  </h1>
                  <div class="body-copy">
                    <p data-i18n="introBody">HOOOD helps overseas influencers open their own trendy clothing stores. It uses AI to assist in operations and handles orders through the Chinese supply chain.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="secondStoryKicker">COMPLIANCE</span>
                    <span class="about-story-year">2026-</span>
                  </div>
                  <h2 class="glitch-heading" data-text="PERFORMANCE COMPLIANCE FOUNDATION">
                    <span class="glitch-heading-muted" data-i18n="amazing">(BECOMING)</span>
                    <span class="glitch-heading-line">PERFORMANCE</span>
                    <span class="glitch-heading-line">COMPLIANCE FOUNDATION</span>
                  </h2>
                  <div class="body-copy">
                    <p>Full chain of operations including fund inflows and outflows, tax filing and customs clearance, and contract fulfillment.</p>
                    <p>Research conclusion: Temu's full-hosting service has been made compliant by the platform, while independent website merchants generally cannot bear the compliance costs - what others cannot achieve, we have accomplished as an infrastructure.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="kickerMirani">RECEIPT</span>
                    <span class="about-story-year">2012-</span>
                  </div>
                  <h2 class="glitch-heading" data-text="THE FIRST REAL TEAM">
                    <span class="glitch-heading-muted" data-i18n="awesome">(TOGETHER)</span>
                    <span class="glitch-heading-line" data-i18n="teamLine1">THE FIRST</span>
                    <span class="glitch-heading-line" data-i18n="teamLine2">REAL TEAM</span>
                  </h2>
                  <div class="body-copy">
                    <p data-i18n="teamBody1">In 2012, I joined Mirani Design, a small and talented team built around friendship, creativity, and momentum. It was my first real step into a collaborative studio environment, where ideas moved faster and the work carried a different kind of energy.</p>
                    <p data-i18n="teamBody2">For a year, I contributed as a Graphic Designer across a diverse range of projects, gaining a deeper understanding of teamwork, rhythm, and shared creative ambition.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="kickerTalonX">MATERIAL FLOW</span>
                    <span class="about-story-year">2013-</span>
                  </div>
                  <h2 class="glitch-heading glitch-heading-journey" data-text="WHEN THE JOURNEY EXPANDED">
                    <span class="glitch-heading-muted" data-i18n="fantastic">(SCALE)</span>
                    <span class="glitch-heading-line" data-i18n="journeyLine1">WHEN THE</span>
                    <span class="glitch-heading-line" data-i18n="journeyLine2">JOURNEY EXPANDED</span>
                  </h2>
                  <div class="body-copy">
                    <p data-i18n="journeyBody1">In 2013, I joined TalonX in Calgary, Alberta - the beginning of a defining chapter in my professional life. What started as a small creative agency became, over time, a place where my role, perspective, and standards evolved in lasting ways.</p>
                    <p data-i18n="journeyBody2">Across the years, the work grew in scale and depth. So did my involvement - from design execution to stronger influence over visual direction, consistency, branding, UI/UX, and the overall quality of what we built.</p>
                    <p data-i18n="journeyBody3">That chapter shaped more than my portfolio. It shaped the way I think: with structure, adaptability, and a long view of design.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="kickerShg">AFTER SALE</span>
                    <span class="about-story-year about-story-year-present" data-i18n="presentDay">PRESENT</span>
                  </div>
                  <h2 class="glitch-heading" data-text="THE HUNGER BECAME VISUAL">
                    <span class="glitch-heading-muted" data-i18n="culinary">(HOSPITALITY)</span>
                    <span class="glitch-heading-line" data-i18n="presentLine1">THE HUNGER</span>
                    <span class="glitch-heading-line" data-i18n="presentLine2">BECAME VISUAL</span>
                  </h2>
                  <div class="body-copy">
                    <p data-i18n="presentBody1">Alongside my time at TalonX, my collaboration with Syndicate Hospitality Group opened a new creative direction - one rooted in atmosphere, experience, and the emotional power of place.</p>
                    <p data-i18n="presentBody2">From Shelter Cocktail Bar to Orchard, Fortuna's Row, and other hospitality concepts, I helped shape visual identities, menus, campaigns, and brand systems that were meant to be felt as much as seen.</p>
                    <p data-i18n="presentBody3">This work brought design closer to the real world - to environments, people, and moments. It deepened my sensitivity to cohesion, tone, and the way branding can live far beyond the screen.</p>
                  </div>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="kickerSwag">AI CUSTOMER SERVICE</span>
                    <span class="about-story-year">2025+</span>
                  </div>
                  <h2 class="glitch-heading glitch-heading-swag" data-text="WHERE DESIGN BECAME A SYSTEM">
                    <span class="glitch-heading-muted" data-i18n="future">(FUTURE)</span>
                    <span class="glitch-heading-line" data-i18n="swagLine1">WHERE DESIGN</span>
                    <span class="glitch-heading-line" data-i18n="swagLine2">BECAME A SYSTEM</span>
                  </h2>
                  <div class="body-copy">
                    <p data-i18n="swagBody1">More recently, that evolution has extended into S.W.A.G. - a product shaped at the intersection of brand, experience, marketplace thinking, and AI.</p>
                    <p data-i18n="swagBody2">Through S.W.A.G., my role moved beyond visual execution into something broader: helping shape a living product system, where identity, interaction, storytelling, trust, and user flow all had to work together as one.</p>
                    <p data-i18n="swagBody3">It became a different kind of challenge - not just designing what people see, but helping define how the product behaves, feels, and grows over time. That shift continues to influence the way I think about design today.</p>
                  </div>
                </article>

                <section class="about-profile">
                  <article class="about-story about-profile-story reveal-block" aria-labelledby="about-profile-heading">
                    <div class="about-story-intro about-profile-story-intro">
                      <span class="about-story-kicker" data-i18n="whyMeLabel">WHY ME</span>
                      <span class="about-story-year about-chapter-word" aria-hidden="true" data-i18n="helloWord">HELLO!</span>
                    </div>
                    <h2 class="glitch-heading about-profile-heading" id="about-profile-heading" data-text="IT IS WONDERFUL MEETING YOU">
                      <span class="glitch-heading-line" data-i18n="whyIntroLine1">IT IS WONDERFUL</span>
                      <span class="glitch-heading-line" data-i18n="whyIntroLine2">MEETING YOU</span>
                    </h2>
                    <div class="body-copy about-profile-copy">
                      <p data-i18n="whyIntroBody1">With more than fifteen years of practice behind me, design has become more than a profession. It is the way I shape clarity, atmosphere, and direction across brands, digital experiences, and visual systems.</p>
                      <p data-i18n="whyIntroBody2">Over time, my work has moved between identity, hospitality, UI/UX, campaigns, and product thinking - always with the same intention: to build work that feels considered, coherent, and built to last.</p>
                    </div>
                  </article>

                      <section class="about-profile-services reveal-block" aria-labelledby="about-services-heading">
                        <div class="about-story-intro about-section-intro">
                          <span class="about-story-kicker" data-i18n="servicesKicker">SUPPORT</span>
                          <span class="about-story-year about-chapter-word about-chapter-word-services" aria-hidden="true" data-i18n="servicesWord">SERVICES</span>
                        </div>
                        <h2 class="glitch-heading about-profile-services-heading" id="about-services-heading" data-text="HOW MY WORK SUPPORTS YOUR BUSINESS">
                          <span class="glitch-heading-line" data-i18n="servicesHeadingLine1">HOW MY WORK</span>
                          <span class="glitch-heading-line" data-i18n="servicesHeadingLine2">SUPPORTS YOUR BUSINESS</span>
                        </h2>
                        <div class="about-profile-services-grid">
                          <article class="about-profile-service">
                            <h3 class="about-profile-service-title" data-i18n="servicePresenceTitle">STRONGER BRAND PRESENCE</h3>
                            <p class="about-profile-service-body" data-i18n="servicePresenceBody">Clear visual systems create recognition, confidence, and consistency. From identity to execution, the work is shaped to feel intentional and memorable across every touchpoint.</p>
                          </article>
                          <article class="about-profile-service">
                            <h3 class="about-profile-service-title" data-i18n="serviceEngagementTitle">BETTER ENGAGEMENT</h3>
                            <p class="about-profile-service-body" data-i18n="serviceEngagementBody">Thoughtful design helps people stay with what they are seeing. It improves clarity, strengthens communication, and creates stronger interaction across digital and brand experiences.</p>
                          </article>
                          <article class="about-profile-service">
                            <h3 class="about-profile-service-title" data-i18n="serviceDirectionTitle">ADAPTIVE CREATIVE DIRECTION</h3>
                            <p class="about-profile-service-body" data-i18n="serviceDirectionBody">Design never stands still. My approach evolves with context, audience, and medium - helping brands stay relevant while keeping their visual language coherent over time.</p>
                          </article>
                        </div>
                      </section>

                      <section class="about-practice reveal-block" aria-labelledby="about-practice-heading">
                        <div class="about-story-intro about-section-intro">
                          <span class="about-story-kicker" data-i18n="practiceKicker">PRACTICE</span>
                          <span class="about-story-year about-chapter-word about-practice-word" aria-hidden="true" data-i18n="skillsWord">SKILLS</span>
                        </div>
                        <h2 class="glitch-heading about-practice-heading" id="about-practice-heading" data-text="TOOLS AND DISCIPLINES">
                          <span class="glitch-heading-line" data-i18n="practiceHeadingLine1">TOOLS</span>
                          <span class="glitch-heading-line" data-i18n="practiceHeadingLine2">AND DISCIPLINES</span>
                        </h2>

                        <div class="about-practice-grid">
                          <article class="about-practice-column">
                            <h3 class="about-practice-column-title" data-i18n="toolsColumnTitle">TOOLS</h3>
                            <ul class="about-practice-list">
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 88%; --skill-delay: 120ms;">
                                <span class="about-practice-name" data-i18n="toolItem1">Figma</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 82%; --skill-delay: 190ms;">
                                <span class="about-practice-name" data-i18n="toolItem2">Adobe Photoshop</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 78%; --skill-delay: 260ms;">
                                <span class="about-practice-name" data-i18n="toolItem3">Adobe Illustrator</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 70%; --skill-delay: 330ms;">
                                <span class="about-practice-name" data-i18n="toolItem4">Adobe InDesign</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelStrong" data-sync-text data-text="STRONG">STRONG</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 60%; --skill-delay: 400ms;">
                                <span class="about-practice-name" data-i18n="toolItem5">Adobe After Effects</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelEvolving" data-sync-text data-text="EVOLVING">EVOLVING</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 56%; --skill-delay: 470ms;">
                                <span class="about-practice-name" data-i18n="toolItem6">Framer</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelEvolving" data-sync-text data-text="EVOLVING">EVOLVING</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 66%; --skill-delay: 540ms;">
                                <span class="about-practice-name" data-i18n="toolItem7">Adobe XD</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelStrong" data-sync-text data-text="STRONG">STRONG</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 58%; --skill-delay: 610ms;">
                                <span class="about-practice-name" data-i18n="toolItem8">AI Workflows</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelEvolving" data-sync-text data-text="EVOLVING">EVOLVING</span>
                                </span>
                              </li>
                            </ul>
                          </article>

                          <article class="about-practice-column">
                            <h3 class="about-practice-column-title" data-i18n="disciplinesColumnTitle">DISCIPLINES</h3>
                            <ul class="about-practice-list">
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 90%; --skill-delay: 150ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem1">Brand Identity</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 74%; --skill-delay: 220ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem2">UI/UX Design</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 60%; --skill-delay: 290ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem3">Product Thinking</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelAdvanced" data-sync-text data-text="ADVANCED">ADVANCED</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 70%; --skill-delay: 360ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem4">Design Systems</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelStrong" data-sync-text data-text="STRONG">STRONG</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 84%; --skill-delay: 430ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem5">Hospitality Branding</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelCore" data-sync-text data-text="CORE">CORE</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 76%; --skill-delay: 500ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem6">Visual Storytelling</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelStrong" data-sync-text data-text="STRONG">STRONG</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 62%; --skill-delay: 570ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem7">Investor Narratives</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelEvolving" data-sync-text data-text="EVOLVING">EVOLVING</span>
                                </span>
                              </li>
                              <li class="about-practice-item" tabindex="0" style="--skill-stop: 68%; --skill-delay: 640ms;">
                                <span class="about-practice-name" data-i18n="disciplineItem8">Campaign Direction</span>
                                <span class="about-practice-graphic" aria-hidden="true">
                                  <span class="about-practice-track"><span class="about-practice-track-fill"></span></span>
                                  <span class="about-practice-marker"></span>
                                  <span class="about-practice-level" data-i18n="levelStrong" data-sync-text data-text="STRONG">STRONG</span>
                                </span>
                              </li>
                            </ul>
                          </article>
                        </div>
                      </section>
                </section>
                <nav class="expansion-page-nav" aria-label="Page navigation">
                  <a href="/ai-system.html" data-route-link="aiSystem">AI SYSTEM</a>
                  <a href="/project-mmhc.html" data-route-link="projectMmhc">HOOOD</a>
                </nav>
              </section>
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

for (const language of Object.values(window.SiteContent.translations)) {
  language.globalExpansion = { ...language.hoood };
}

Object.assign(window.SiteContent.translations.en.globalExpansion, {
  mobileAboutTitle: "END-TO-END",
  introKicker: "LANGUAGE",
  secondStoryKicker: "COMPLIANCE",
  introYear: "2026",
  introTitleLine1: "WHAT DO",
  introTitleLine2: "WE DO?",
  introBody: "HOOOD helps overseas influencers open their own trendy clothing stores. It uses AI to assist in operations and handles orders through the Chinese supply chain.",
  kickerMirani: "RECEIPT",
  kickerTalonX: "MATERIAL FLOW",
  kickerShg: "AFTER SALE",
  kickerSwag: "AI CUSTOMER SERVICE",
});

// Only the English About route includes the audit workspace between the first two stories.
const aboutTemplate = window.SiteContent.routeTemplates.about;
aboutTemplate.localizedPages = {
  en: aboutTemplate.page.replace(/(<p data-i18n="startBody2">[^<]*<\/p>\s*<\/div>\s*<\/article>)/, `$1

                <figure class="about-audit-preview reveal-block">
                  <img src="assets/portfolio/mmhc/mmhc-04.webp" alt="Single note audit workspace with an 82 of 100 quality score, issue detection and reviewer feedback" width="1500" height="1125" loading="lazy" decoding="async">
                </figure>`)
};
