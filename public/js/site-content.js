// Compact recognition links, shared by the desktop and touch-first home layouts.
function renderHomeRecognition(variant) {
  return `<nav class="home-recognition home-recognition-${variant}" aria-label="Selected recognition" data-i18n-aria-label="recognitionLabel">
    <a class="home-recognition-item" href="/hoood.html" data-route-link="hoood">
      <img class="home-recognition-logo" src="assets/recognition/psylos1-white.svg" alt="" width="31" height="29" decoding="async">
      <span class="home-recognition-copy"><span class="home-recognition-name">PSYLOS1</span><span class="home-recognition-meta" lang="en">Brand export</span></span>
    </a>
    <a class="home-recognition-item" href="/project-mmhc.html" data-route-link="projectMmhc">
      <img class="home-recognition-logo" src="assets/recognition/hoood-white.svg" alt="" width="30" height="30" decoding="async">
      <span class="home-recognition-copy"><span class="home-recognition-name">HOOOD</span><span class="home-recognition-meta" lang="en">Affiliate System</span></span>
    </a>
    
    <a class="home-recognition-item" href="/ai-system.html" data-route-link="aiSystem">
      <img class="home-recognition-logo" src="assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/yuanbao-white.svg" alt="" width="32" height="28" decoding="async">
      <span class="home-recognition-copy"><span class="home-recognition-name">PARDX.AI</span><span class="home-recognition-meta" lang="en">AI Growth Engine</span></span>
    </a>
    <a class="home-recognition-item home-recognition-richard" href="https://www.richardhsiao.com/" target="_blank" rel="noopener noreferrer">
      <img class="home-recognition-logo" src="assets/recognition/rh-mark-white.svg" alt="" width="48" height="24" decoding="async">
      <span class="home-recognition-copy"><span class="home-recognition-name">RICHARD HSIAO</span><span class="home-recognition-meta" lang="en">Golf apparel brand</span></span>
    </a>
  </nav>`;
}

function renderOrbitStars() {
  const stars = [
    ["acubens","01","One"],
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

const mobileProjectList = `
            <div class="home-mobile-project-list">
              <a class="home-mobile-project reveal-block" href="/ai-system.html" data-route-link="aiSystem">
                <span class="home-mobile-project-media home-mobile-brand-cover">
                  <img data-lazy-src="assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/pardx-mobile-cover.webp" alt="" width="1120" height="1120" loading="lazy" decoding="async">
                  <img class="home-mobile-project-logo" src="assets/cache-v1/4922cd64e8ed98e5097e/assets/portfolio/ai-system/yuanbao-white.svg" alt="" loading="lazy" decoding="async">
                </span>
                <span class="home-mobile-project-meta">AI Growth Engine</span>
                <strong>GLOBAL AI OPS</strong>
              </a>
              <a class="home-mobile-project reveal-block" href="/project-mmhc.html" data-route-link="projectMmhc">
                <span class="home-mobile-project-media home-mobile-brand-cover">
                  <img data-lazy-src="assets/cache-v1/9589b5387a77aaca0dab/assets/portfolio/mmhc/creator-photos/style-pick-1.jpg" alt="" width="768" height="1024" loading="lazy" decoding="async">
                  <img class="home-mobile-project-logo" src="assets/recognition/hoood-white.svg" alt="" loading="lazy" decoding="async">
                </span>
                <span class="home-mobile-project-meta">Influencer Affiliate System</span>
                <strong>HOOOD</strong>
              </a>
              <a class="home-mobile-project reveal-block" href="/hoood.html" data-route-link="hoood">
                <span class="home-mobile-project-media home-mobile-brand-cover">
                  <img data-lazy-src="assets/cache-v1/d900e53157753413f948/assets/psylos1/mobile-store-cover.webp" alt="" width="1170" height="1170" loading="lazy" decoding="async">
                  <img class="home-mobile-project-logo" src="assets/recognition/psylos1-white.svg" alt="" loading="lazy" decoding="async">
                </span>
                <span class="home-mobile-project-meta">Brand export</span>
                <strong>PSYLOS1</strong>
              </a>
              <a class="home-mobile-project reveal-block" href="/progress-and-cases.html" data-route-link="progressAndCases">
                <span class="home-mobile-project-media"><img data-lazy-src="assets/cache-v1/62a2f2547dc8a7ea4dd2/assets/portfolio/mmhc/viral-content-studio-cover.webp" width="1398" height="1398" alt="" loading="lazy" decoding="async"></span>
                <span class="home-mobile-project-meta">Viral Content Studio / MA WORLD / Light Mirror</span>
                <strong>MORE CASES</strong>
              </a>
            </div>`;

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
          <span class="site-legal-mark"><span class="site-legal-symbol" aria-hidden="true">&copy;</span><span class="site-legal-copy" data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span></span>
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

          <section class="home-mobile-projects" id="portfolio" aria-labelledby="home-mobile-projects-title">
            <div class="home-mobile-section-head home-mobile-projects-head reveal-block">
              <p class="home-mobile-kicker" data-i18n="mobileProjectsKicker">Projects</p>
              <h2 id="home-mobile-projects-title" class="home-mobile-heading" data-i18n="mobileProjectsTitle">Project Showcase</h2>
            </div>
            ${mobileProjectList}
          </section>

          <footer class="home-mobile-footer">
            <div class="home-mobile-footer-contact reveal-block">
              <p class="home-mobile-kicker" data-i18n="mobileFooterKicker">Contact</p>
              <h2 data-i18n="mobileFooterTitle">Let's talk</h2>
              <div class="home-mobile-footer-details">
                <a href="mailto:ysy@psylos1.com">ysy@psylos1.com</a>
              </div>
            </div>
            <img src="assets/t-mark-white.svg" alt="COSMIC TALENTER" width="44" height="44" decoding="async">
            <div class="home-mobile-footer-bottom">
              <p><span class="home-mobile-copyright-symbol">&copy;</span><span data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span> <span class="home-mobile-footer-sep" aria-hidden="true">&bull;</span> <a class="home-mobile-footer-legal" href="/privacy.html" data-i18n="privacyLink">Privacy Policy</a></p>
              <button class="home-mobile-top" type="button" data-home-back-top aria-label="Back to top">
                <span aria-hidden="true"></span>
              </button>
            </div>
          </footer>
        </main>
      `
    },
    contact: {
      route: "contact",
      path: "/contact.html",
      aliases: ["/contact.html"],
      bodyClass: "contact-page",
      pageStyle: "contact.css?v=20261214-b1",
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
          <span class="site-legal-mark"><span class="site-legal-symbol" aria-hidden="true">&copy;</span><span class="site-legal-copy" data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span></span>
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
        <div class="contact-social">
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
                          <input id="contact-field-name" type="text" name="name" autocomplete="name" placeholder="Mike" data-i18n-placeholder="fieldNamePlaceholder" required>
                        </label>

                        <label class="contact-field" for="contact-field-company">
                          <span class="contact-field-label" data-i18n="fieldCompany">Company</span>
                          <input id="contact-field-company" type="text" name="company" autocomplete="organization" placeholder="HOOOD" data-i18n-placeholder="fieldCompanyPlaceholder">
                        </label>

                        <label class="contact-field" for="contact-field-email">
                          <span class="contact-field-label" data-i18n="fieldEmail">Email</span>
                          <input id="contact-field-email" type="email" name="email" autocomplete="email" placeholder="cosmictalenter@gmail.com" data-i18n-placeholder="fieldEmailPlaceholder" required>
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
            <img src="assets/t-mark-white.svg" alt="COSMIC TALENTER" width="44" height="44" decoding="async">
            <div class="home-mobile-footer-bottom">
              <p><span class="home-mobile-copyright-symbol">&copy;</span><span data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span> <span class="home-mobile-footer-sep" aria-hidden="true">&bull;</span> <a class="home-mobile-footer-legal" href="/privacy.html" data-i18n="privacyLink">Privacy Policy</a></p>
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
      pageStyle: "about.css?v=20261214-b3",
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
          <span class="site-legal-mark"><span class="site-legal-symbol" aria-hidden="true">&copy;</span><span class="site-legal-copy" data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span></span>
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
                    <p><span data-i18n="privacyOperatedBy">This website is operated by</span> <strong>COSMIC TALENTER GROUP</strong>.</p>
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
                      <li data-i18n="privacyS4Item1">Vercel (website hosting)</li>
                      <li data-i18n="privacyS4Item2">Resend (contact form email delivery)</li>
                    </ul>
                    <p data-i18n="privacyS4Body1">These providers may process limited information only as necessary to provide their services.</p>
                    <p data-i18n="privacyS4Body2">This website uses Vercel Web Analytics to measure page visits, referrers, device types and countries, and Vercel Speed Insights to measure loading and interaction performance. These tools do not use analytics cookies. Form contents are not sent to analytics, and query strings and URL fragments are removed before measurement.</p>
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
                      <span class="legal-contact-name">COSMIC TALENTER GROUP</span>
                      <span class="legal-contact-row"><span data-i18n="privacyS9EmailLabel">Email:</span> <a class="legal-mail" href="mailto:ysy@psylos1.com">ysy@psylos1.com</a></span>
                    </p>
                  </div>
                </article>
              </section>
            </main>

            <footer class="site-mobile-footer">
              <img src="assets/t-mark-black.svg" alt="COSMIC TALENTER" width="44" height="44" decoding="async">
              <div class="home-mobile-footer-bottom">
                <p><span class="home-mobile-copyright-symbol">&copy;</span><span data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span> <span class="home-mobile-footer-sep" aria-hidden="true">&bull;</span> <a class="home-mobile-footer-legal" href="/privacy.html" data-i18n="privacyLink">Privacy Policy</a></p>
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
    "edmonton-ca": {
      title: "Hulk Systems Inc.",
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
        mobileProjectsTitle: "Project Showcase",
        mobileAboutKicker: "About",
        mobileAboutTitle: "About me",
        mobileContactKicker: "Contact",
        mobileContactTitle: "Let's talk",
        portfolioHeroSubtitle: "Brand systems, product interfaces and cinematic case studies.",
        portfolioProjectsIntro: "Explore our AI operations, creator storefronts, international retail and production tools.",
        mobileFooterKicker: "Contact",
        mobileFooterTitle: "Let's talk",
        mobileFooterSocialTitle: "Social media",
        mobileFooterLine: "2026 COSMIC TALENTER"
      },
      contact: {
        kicker: "Its wonderful to hear from you",
        heroLine1: "TELL US YOUR",
        heroLine2: "THOUGHTS!",
        emailValue: "ysy@psylos1.com",
        locationValue: "Binjiang District, Hangzhou",
        fieldName: "Name",
        fieldNamePlaceholder: "Mike",
        fieldCompany: "Company",
        fieldCompanyPlaceholder: "HOOOD",
        fieldEmail: "Email",
        fieldEmailPlaceholder: "cosmictalenter@gmail.com",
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
        privacyS4Item1: "Vercel (website hosting)",
        privacyS4Item2: "Resend (contact form email delivery)",
        privacyS4Body1: "These providers may process limited information only as necessary to provide their services.",
        privacyS4Body2: "This website uses Vercel Web Analytics to measure page visits, referrers, device types and countries, and Vercel Speed Insights to measure loading and interaction performance. These tools do not use analytics cookies. Form contents are not sent to analytics, and query strings and URL fragments are removed before measurement.",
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
  route: "hoood",
  path: "/hoood.html",
  aliases: ["/hoood.html"],
  title: "PSYLOS1",
  themeColor: "#050608"
};

window.SiteContent.routeTemplates.progressAndCases = {
  pageStyle: "about.css?v=20261214-b3",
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
          <span class="site-legal-mark"><span class="site-legal-symbol" aria-hidden="true">&copy;</span><span class="site-legal-copy" data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span></span>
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
        <p class="corner-text corner-text-right corner-text-deferred" data-i18n="footerPage">MORE CASES</p>
        <div class="about-hero-copy" aria-hidden="true">
          <div class="about-hero-heading">
            <p class="home-mobile-kicker" data-i18n="mobileAboutKicker">Cases</p>
            <h2 class="about-hero-title">
              <span class="about-hero-title-base" data-i18n="mobileAboutTitle">MORE CASES</span>
              <span class="about-hero-title-layer about-hero-title-layer-a" aria-hidden="true" data-i18n="mobileAboutTitle">MORE CASES</span>
              <span class="about-hero-title-layer about-hero-title-layer-b" aria-hidden="true" data-i18n="mobileAboutTitle">MORE CASES</span>
              <span class="about-hero-title-layer about-hero-title-layer-c" aria-hidden="true" data-i18n="mobileAboutTitle">MORE CASES</span>
            </h2>
          </div>
        </div>
      `,
  route: "progressAndCases",
  path: "/progress-and-cases.html",
  aliases: ["/progress-and-cases.html"],
  title: "MORE CASES",
  bodyClass: "about-page about-theme-light progress-and-cases-page",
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
                    <span class="about-story-kicker" data-i18n="introKicker">Viral Content Studio</span>
                    <span class="about-story-year" data-i18n="introYear">2026-</span>
                  </div>
                  <h1 class="glitch-heading" data-text="CONTENT PRODUCTION MANAGEMENT PLATFORM">
                    <span class="glitch-heading-muted" data-i18n="waitForIt">(AI-DRIVEN)</span>
                    <span class="glitch-heading-line" data-i18n="introTitleLine1">CONTENT PRODUCTION</span>
                    <span class="glitch-heading-line" data-i18n="introTitleLine2">MANAGEMENT PLATFORM</span>
                  </h1>
                  <div class="body-copy">
                    <p data-i18n="introBody">Viral Content Studio helps teams turn saved posts into campaigns that promote their products. Creators can analyze top-performing posts, schedule projects, assign tasks, and quickly find the product assets they need. With AI templates, they can turn product images into campaign visuals and short videos. (Ongoing improvements)</p>
                  </div>
                  <figure class="studio-preview">
                    <div class="about-audit-preview" style="aspect-ratio: 2504 / 1309; --preview-image: url('assets/cache-v1/62a2f2547dc8a7ea4dd2/assets/portfolio/mmhc/viral-content-studio.webp'); --preview-mobile: url('assets/cache-v1/62a2f2547dc8a7ea4dd2/assets/portfolio/mmhc/viral-content-studio-mobile.webp')">
                      <img src="assets/cache-v1/62a2f2547dc8a7ea4dd2/assets/portfolio/mmhc/viral-content-studio.webp" srcset="assets/cache-v1/62a2f2547dc8a7ea4dd2/assets/portfolio/mmhc/viral-content-studio-mobile.webp 960w, assets/cache-v1/62a2f2547dc8a7ea4dd2/assets/portfolio/mmhc/viral-content-studio.webp 2504w" sizes="(max-width: 480px) 95vw, (max-width: 991px) 92vw, 75vw" alt="PSYLOS1 Content Studio showing saved Instagram posts organized by category" width="2504" height="1309" loading="lazy" decoding="async">
                    </div>
                    <figcaption class="expansion-page-nav studio-actions">
                      <a href="http://192.168.1.2:8089/" target="_blank" rel="noopener noreferrer" aria-label="Open Viral Content Studio">Open Viral Content Studio &gt;</a>
                      <a href="platform/index.html?lang=en" target="_blank" rel="noopener noreferrer">View Feature Examples &gt;</a>
                    </figcaption>
                  </figure>
                </article>
<article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker">MA WORLD</span>
                    <span class="about-story-year">2026-</span>
                  </div>
                  <h2 class="glitch-heading" data-text="MA WORLD PROJECT PLAN">
                    <span class="glitch-heading-muted">(IP)</span>
                    <span class="glitch-heading-line">MA WORLD</span>
                    <span class="glitch-heading-line">PROJECT PLAN</span>
                  </h2>
                  <div class="body-copy">
                    <p>MA WORLD uses generative AI to curate stories and products inspired by East Asian underground subcultures. At its center are two virtual siblings, a brother and sister with distinct personalities, interests and ways of dressing. Their story unfolds on Instagram, where followers can discover products sold through the project's own online store. Once the team confirms that the stories attract an audience and lead to sales, it plans to explore brand partnerships, character merchandise, licensing and interactive entertainment.</p>
                  </div>
                  <figure class="studio-preview">
                    <div class="about-audit-preview" style="aspect-ratio: 2101 / 1182; --preview-image: url('assets/cache-v1/4a659e4478af3b3f2b5d/assets/portfolio/ma-world/cover.webp'); --preview-mobile: url('assets/cache-v1/4a659e4478af3b3f2b5d/assets/portfolio/ma-world/cover-mobile.webp')">
                      <img src="assets/cache-v1/4a659e4478af3b3f2b5d/assets/portfolio/ma-world/cover.webp" srcset="assets/cache-v1/4a659e4478af3b3f2b5d/assets/portfolio/ma-world/cover-mobile.webp 960w, assets/cache-v1/4a659e4478af3b3f2b5d/assets/portfolio/ma-world/cover.webp 2101w" sizes="(max-width: 480px) 95vw, (max-width: 991px) 92vw, 75vw" alt="MA WORLD project plan cover featuring the two virtual siblings against a lime background" width="2101" height="1182" decoding="async">
                    </div>
                    <figcaption class="expansion-page-nav studio-actions ma-world-actions">
                      <a href="/assets/portfolio/ma-world/" data-native-link aria-label="Open MA WORLD">Open MA WORLD &gt;</a>
                      <a href="https://www.instagram.com/maw0r1d/" target="_blank" rel="noopener noreferrer" aria-label="Open INS · MAw0r1d on Instagram">Open INS · MAw0r1d &gt;</a>
                      <a href="https://www.instagram.com/mawardobe/" target="_blank" rel="noopener noreferrer" aria-label="Open INS · MA Wardrobe on Instagram">Open INS · MA Wardrobe &gt;</a>
                    </figcaption>
                  </figure>
                </article>

                <article class="about-story reveal-block">
                  <div class="about-story-intro">
                    <span class="about-story-kicker" data-i18n="secondStoryKicker">COMPLIANCE</span>
                    <span class="about-story-year">2026-</span>
                  </div>
                  <h2 class="glitch-heading" data-text="A WORKSPACE FOR THE ENTIRE PHOTO SHOOT">
                    <span class="glitch-heading-muted">(IN FOCUS)</span>
                    <span class="glitch-heading-line">A WORKSPACE FOR</span>
                    <span class="glitch-heading-line">THE ENTIRE PHOTO SHOOT</span>
                  </h2>
                  <div class="body-copy">
                    <p>Light Mirror brings photographers, stylists, and clients into one workspace. Before the shoot, the team can link visual references and wardrobe details to each shot. Afterward, photographers can compare edits side by side and send their picks to the client for review. Light Mirror saves the approved version for delivery, so the photographer can keep exploring other edits. (Ongoing improvements)</p>
                  </div>
                  <figure class="studio-preview">
                    <div class="about-audit-preview" style="aspect-ratio: 2514 / 1316; --preview-image: url('assets/cache-v1/37561c75f76997e61fbb/assets/portfolio/light-mirror/workspace.webp'); --preview-mobile: url('assets/cache-v1/37561c75f76997e61fbb/assets/portfolio/light-mirror/workspace-mobile.webp')">
                      <img src="assets/cache-v1/37561c75f76997e61fbb/assets/portfolio/light-mirror/workspace.webp" srcset="assets/cache-v1/37561c75f76997e61fbb/assets/portfolio/light-mirror/workspace-mobile.webp 960w, assets/cache-v1/37561c75f76997e61fbb/assets/portfolio/light-mirror/workspace.webp 2514w" sizes="(max-width: 480px) 95vw, (max-width: 991px) 92vw, 75vw" alt="Light Mirror workspace showing the shoot schedule, contact sheet and project progress" width="2514" height="1316" loading="lazy" decoding="async">
                    </div>
                    <figcaption class="expansion-page-nav studio-actions">
                      <a href="assets/portfolio/light-mirror/demo/" target="_blank" rel="noopener noreferrer" aria-label="Open Light Mirror">Open Light Mirror &gt;</a>
                      <a href="assets/portfolio/light-mirror/promo.mp4" target="_blank" rel="noopener noreferrer">Watch video &gt;</a>
                    </figcaption>
                  </figure>
                </article>

                <nav class="project-explore-nav" aria-label="Page navigation">
                  <a class="project-explore-link project-explore-link-prev" href="/hoood.html" data-route-link="hoood">PSYLOS1</a>
                  <a class="project-explore-link project-explore-link-next" href="/contact.html" data-route-link="contact">CONTACT</a>
                </nav>
              </section>
            </main>
            <footer class="site-mobile-footer">
            <img src="assets/t-mark-white.svg" alt="COSMIC TALENTER" width="44" height="44" decoding="async">
            <div class="home-mobile-footer-bottom">
              <p><span class="home-mobile-copyright-symbol">&copy;</span><span data-i18n="mobileFooterLine">2026 COSMIC TALENTER</span> <span class="home-mobile-footer-sep" aria-hidden="true">&bull;</span> <a class="home-mobile-footer-legal" href="/privacy.html" data-i18n="privacyLink">Privacy Policy</a></p>
              <button class="home-mobile-top" type="button" data-home-back-top aria-label="Back to top">
                <span aria-hidden="true"></span>
              </button>
            </div>
            </footer>
          </div>
        </div>
      `
};

window.SiteContent.translations.en.progressAndCases = {
  footerPage: "MORE CASES",
  waitForIt: "(AI-DRIVEN)",
  mobileAboutTitle: "MORE CASES",
  introKicker: "Viral Content Studio",
  secondStoryKicker: "Light Mirror",
  introYear: "2026-",
  introTitleLine1: "CONTENT PRODUCTION",
  introTitleLine2: "MANAGEMENT PLATFORM",
  introBody: "Viral Content Studio helps teams turn saved posts into campaigns that promote their products. Creators can analyze top-performing posts, schedule projects, assign tasks, and quickly find the product assets they need. With AI templates, they can turn product images into campaign visuals and short videos. (Ongoing improvements)"
};

