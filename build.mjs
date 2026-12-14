import { readdir, readFile, writeFile } from 'node:fs/promises';

// Pages provides CF_PAGES_URL for each build. Set SITE_URL to use your production domain.
const origin = new URL(process.env.SITE_URL || process.env.CF_PAGES_URL).origin;
const pages = (await readdir('public')).filter(name => name.endsWith('.html') && name !== '404.html');
for (const name of [...pages, 'robots.txt', 'js/site-seo.js']) {
  const path = `public/${name}`;
  const source = await readFile(path, 'utf8');
  await writeFile(path, source.replaceAll('https://claudiuangheloni.com', origin));
}
const urls = pages.map(name => `${origin}/${name === 'index.html' ? '' : name.slice(0, -5)}`);
await writeFile('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(url => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`);
