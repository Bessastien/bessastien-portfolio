// Génère dist/.../sitemap.xml : chaque page existe en français, en anglais et en espagnol.
import { readFileSync, writeFileSync } from 'node:fs';

const origin = 'https://portfolio.bessastien.fr';
const langs = ['fr', 'en', 'es'];
const slugs = JSON.parse(readFileSync('src/content/fr.json', 'utf8')).projects.list.map((p) => p.slug);
const pages = ['', 'projects', 'journey', 'contact', 'legal', ...slugs.map((s) => `projects/${s}`)];
const today = new Date().toISOString().slice(0, 10);
const url = (lang, page) => `${origin}/${lang}${page ? '/' + page : ''}/`;

const entries = pages.flatMap((page) =>
  langs.map((lang) => {
    const alternates = langs
      .map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${url(l, page)}"/>`)
      .join('\n');
    return `  <url>\n    <loc>${url(lang, page)}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n  </url>`;
  }),
);

writeFileSync(
  'dist/bessastien-portfolio/browser/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries.join('\n')}\n</urlset>\n`,
);
console.log(`sitemap.xml : ${entries.length} adresses`);
