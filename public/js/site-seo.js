(function () {
  const origin = 'https://cosmictalenter.com';
  const image = origin + '/assets/og-image.jpg';
  const person = {
    '@type': 'Person', '@id': origin + '/#person', name: 'Claudiu Angheloni',
    url: origin + '/', jobTitle: 'Brand Designer, Product Designer and Creative Director',
    sameAs: ['https://www.linkedin.com/in/claudiu-angheloni/', 'https://www.behance.net/claudiuangheloni'],
    knowsAbout: ['Brand Design', 'Product Design', 'UI/UX Design', 'Visual Identity', 'Design Systems', 'Web Design', 'Creative Direction']
  };

  function getMetadata(template, lang = 'en') {
    const locales = window.SiteLocales;
    const url = origin + (locales ? locales.pathFor(template.path) : template.path);
    const isProject = template.bodyClass?.split(/\s+/).includes('project-page');
    const localized = window.SiteLocales && window.SiteLocales.metadata[template.route]?.[lang];
    const title = localized ? localized[0] : template.title;
    const description = localized ? localized[1] : template.description;
    const author = { ...person };
    if (template.route === 'contact') delete author.sameAs;
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [author, {
        '@type': template.route === 'contact' ? 'ContactPage' : 'WebPage',
        '@id': url + '#webpage', url, name: title, description, inLanguage: lang,
        about: { '@id': person['@id'] },
        ...(isProject ? { mainEntity: { '@id': url + '#work' } } : {})
      }]
    };
    if (isProject) {
      schema['@graph'].push({
        '@type': 'CreativeWork', '@id': url + '#work', url,
        name: title.replace(/\s*\|\s*Claudiu Angheloni$/, ''), description,
        creator: { '@id': person['@id'] }, inLanguage: lang
      });
    }
    return { title, url, schema, tags: {
      description, 'og:title': title, 'og:description': description, 'og:url': url,
      'og:type': isProject ? 'article' : 'website', 'og:locale': 'en_US', 'og:image': image,
      'twitter:title': title, 'twitter:description': description, 'twitter:image': image
    } };
  }

  function apply(template, lang = document.documentElement.lang || 'en') {
    const metadata = getMetadata(template, lang);
    document.title = metadata.title;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link'); canonical.rel = 'canonical'; document.head.appendChild(canonical);
    }
    canonical.href = metadata.url;
    if (window.SiteLocales) {
      ['en', 'x-default'].forEach(code => {
        let link = document.querySelector(`link[rel="alternate"][hreflang="${code}"]`);
        if (!link) { link = document.createElement('link'); link.rel = 'alternate'; link.hreflang = code; document.head.appendChild(link); }
        link.href = metadata.url;
      });
    }
    for (const [name, value] of Object.entries(metadata.tags)) {
      const attr = name.startsWith('og:') ? 'property' : 'name';
      let node = document.querySelector(`meta[${attr}="${name}"]`);
      if (!node) { node = document.createElement('meta'); node.setAttribute(attr, name); document.head.appendChild(node); }
      node.setAttribute('content', value);
    }
    let structured = document.getElementById('site-structured-data');
    if (!structured) {
      document.querySelectorAll('script[type="application/ld+json"]').forEach(node => node.remove());
      structured = document.createElement('script'); structured.id = 'site-structured-data';
      structured.type = 'application/ld+json'; document.head.appendChild(structured);
    }
    structured.textContent = JSON.stringify(metadata.schema);
  }
  window.SiteSeo = { getMetadata, apply };
})();
