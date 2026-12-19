// SEO: deja el contenido en el HTML y agrega datos estructurados, sitemap y robots.
import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { render, profile, faqs, mainServices, extraServices } from '../dist-ssr/entry-server.js';

// Netlify define URL con la dirección del sitio; en otro hosting usa SITE_URL.
const site = (process.env.SITE_URL || process.env.URL || '').replace(/\/$/, '');

const ld = [
  {
    '@context': 'https://schema.org', '@type': 'Person', name: profile.name, jobTitle: profile.role,
    email: profile.email, telephone: profile.phone, sameAs: [profile.linkedin, profile.github],
    address: { '@type': 'PostalAddress', addressLocality: 'Soledad', addressRegion: 'Atlántico', addressCountry: 'CO' },
    ...(site && { url: site }),
    makesOffer: [...mainServices, ...extraServices].map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.short } })),
  },
  {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  },
];

let head = `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`;
if (site) head += `\n    <link rel="canonical" href="${site}/" />\n    <meta property="og:url" content="${site}/" />`;

let html = readFileSync('dist/index.html', 'utf8')
  .replace('<!--seo-->', () => head)
  .replace('<div id="root"></div>', () => `<div id="root">${render()}</div>`);
if (site) html = html.replaceAll('content="/og.jpg"', `content="${site}/og.jpg"`);
writeFileSync('dist/index.html', html);

writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n${site ? `Sitemap: ${site}/sitemap.xml\n` : ''}`);
if (site) {
  writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${site}/</loc></url></urlset>\n`);
}
rmSync('dist-ssr', { recursive: true, force: true });
console.log(`SEO listo${site ? ` para ${site}` : ' (sin dirección: define SITE_URL para canonical y sitemap)'}`);
