(function () {
  const metadata = {
    home: {
      en: ['Brand & Product Designer | Claudiu Angheloni', 'Brand identity, UI/UX and product design by Claudiu Angheloni. Explore hospitality branding, digital products and design systems, and discuss your project.']
    },
    about: {
      en: ['About the Brand & Product Designer | Claudiu Angheloni', 'Meet Claudiu Angheloni and explore his experience in brand identity, hospitality design, UI/UX, creative direction and digital product design since 2007.']
    },
    portfolio: {
      en: ['Branding & UI/UX Design Portfolio | Claudiu Angheloni', 'Explore branding and product design case studies: SHG hospitality, S.W.A.G., healthcare software, The Natural Nipple and personal illustration work.']
    },
    contact: {
      en: ['Contact for Branding & Product Design | Claudiu Angheloni', 'Discuss your brand identity, website or digital product with Claudiu Angheloni. Share your project, timeline and the design support you need.']
    },
    projectShgCalgary: {
      en: ['SHG Hospitality Branding & Design | Claudiu Angheloni', 'Hospitality branding for Syndicate Hospitality Group in Calgary: visual identities, restaurant menus, campaigns and guest experiences across multiple venues.']
    },
    projectSwag: {
      en: ['S.W.A.G. Product & UX Design | Claudiu Angheloni', 'Product and UX design for S.W.A.G., an AI-powered live commerce marketplace: creator tools, live auctions, gamification, design systems and voice interaction.']
    },
    projectMmhc: {
      en: ['MMHC Healthcare Product & UX Design | Claudiu Angheloni', 'Healthcare SaaS product design for MMHC: AI-assisted clinical audit workflows, reviewer dashboards, human-in-the-loop tools and an enterprise design system.']
    },
    projectTheNaturalNipple: {
      en: ['The Natural Nipple Brand Identity | Claudiu Angheloni', 'Brand identity and visual storytelling for The Natural Nipple, a maternal health and infant feeding brand. Explore the design system and brand applications.']
    },
    projectPortfolioSystem: {
      en: ['Interactive Portfolio Website Design | Claudiu Angheloni', 'A portfolio website design case study combining visual identity, a 3D globe, motion, responsive layouts and a consistent system for presenting creative work.']
    },
    personalSkullDrawing: {
      en: ['Skull Drawing — Illustration Process | Claudiu Angheloni', 'Explore a personal skull illustration by Claudiu Angheloni, from sketchbook studies and drawing process to the finished artwork.']
    },
    privacy: {
      en: ['Privacy Policy | Claudiu Angheloni', 'How this website handles contact information, privacy-friendly website analytics and performance measurements.']
    }
  };
  metadata.progressAndCases = {
    en: ['PROGRESS AND CASES', metadata.about.en[1]]
  };
  metadata.hoood = {
    en: ['HOOOD', metadata.about.en[1]]
  };
  metadata.globalExpansion = {
    en: ['GLOBAL EXPANSION', metadata.hoood.en[1]]
  };
  metadata.hoood.en = ['PSYLOS1', 'Emerging streetwear brands, from local supply to overseas customers.'];
  function pathFor(path) { return (path || '/').replace(/^\/index\.html$/, '/'); }
  function localizeLinks() {
    const paths = Object.values(window.SiteContent.routeTemplates).map(t => t.path);
    document.querySelectorAll('a[href]').forEach(link => {
      const raw = link.getAttribute('href');
      if (!raw || raw.startsWith('#')) return;
      const url = new URL(raw, document.baseURI);
      if (url.origin !== location.origin) return;
      const clean = pathFor(url.pathname);
      if (paths.includes(clean)) link.setAttribute('href', clean + url.search + url.hash);
    });
  }
  // Keep legacy route consumers aligned with the central search metadata.
  Object.values(window.SiteContent.routeTemplates).forEach(template => {
    const values = metadata[template.route]?.en;
    if (values) [template.title, template.description] = values;
  });
  window.SiteLocales = { metadata, pathFor, localizeLinks };
})();
