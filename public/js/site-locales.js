(function () {
  const metadata = {
    home: {
      en: ['Brand & Product Designer | Claudiu Angheloni', 'Brand identity, UI/UX and product design by Claudiu Angheloni. Explore hospitality branding, digital products and design systems, and discuss your project.']
    },
    contact: {
      en: ['Contact for Branding & Product Design | Claudiu Angheloni', 'Discuss your brand identity, website or digital product with Claudiu Angheloni. Share your project, timeline and the design support you need.']
    },
    privacy: {
      en: ['Privacy Policy | Claudiu Angheloni', 'How this website handles contact information, privacy-friendly website analytics and performance measurements.']
    }
  };
  metadata.progressAndCases = { en: ['MORE CASES', 'Explore MA WORLD, Viral Content Studio and Light Mirror.'] };
  metadata.projectMmhc = { en: ['HOOOD', 'HOOOD helps creators launch their own stores, produce content with AI and source products through the Chinese supply chain.'] };
  metadata.hoood = { en: ['PSYLOS1', 'Emerging streetwear brands, from local supply to overseas customers.'] };
  // The local preview also supports the original .html bookmarks. Pages serves clean URLs.
  const useCleanUrls = location.protocol === 'https:' && !['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  function pathFor(path) {
    const root = (path || '/').replace(/^\/index\.html$/, '/');
    return useCleanUrls ? root.replace(/\.html$/, '') : root;
  }
  function localizeLinks() {
    const paths = Object.values(window.SiteContent.routeTemplates).map(t => pathFor(t.path));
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
