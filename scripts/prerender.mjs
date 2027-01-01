// Writes each page's HTML into dist, so it shows at once and search engines can read it.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

const { pages, fields, listings, questions } = await import('../.ssr/entry-server.js');
const template = readFileSync('dist/index.html', 'utf8');
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

const SITE = 'https://ensol.ai';
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', ...data }).replace(/</g, '\\u003c')}</script>`;
const structured = {
  '/': jsonLd({
    '@type': 'SoftwareApplication', name: 'Ensol', url: SITE, applicationCategory: 'BusinessApplication', operatingSystem: 'Web',
    description: pages.find((page) => page.path === '/').description,
    offers: {
      '@type': 'Offer', price: '49', priceCurrency: 'USD', description: 'Per month, after a 7-day free trial',
      priceSpecification: { '@type': 'UnitPriceSpecification', price: '49', priceCurrency: 'USD', unitCode: 'MON' },
    },
    publisher: { '@type': 'Organization', name: 'Ensol', legalName: 'GoEB1 L.L.C.', url: SITE, logo: `${SITE}/android-chrome-512x512.png`, email: 'tejas@ensol.ai' },
  }),
  '/faq': jsonLd({
    '@type': 'FAQPage',
    mainEntity: questions.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }),
};

for (const { path, file, title, description, html, hidden } of pages) {
  const url = `${SITE}${path}`;
  const meta = [
    `<meta name="description" content="${escape(description)}" />`,
    path && `<link rel="canonical" href="${url}" />\n<meta property="og:url" content="${url}" />`,
    (hidden || !path) && '<meta name="robots" content="noindex" />',
    structured[path],
    '<meta property="og:site_name" content="Ensol" />',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:image" content="https://ensol.ai/og.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].filter(Boolean).join('\n    ');
  mkdirSync(dirname(`dist/${file}`), { recursive: true });
  writeFileSync(`dist/${file}`, template
    .replace('<title>Ensol</title>', () => `<title>${escape(title)}</title>`)
    .replace('<!--page-meta-->', () => meta)
    .replace('<!--page-->', () => html));
}

// Only the pages with listings change from build to build, so only they say when.
const dated = new Set(['/', ...fields.map(({ path }) => path)]);
const urls = pages.filter(({ path, hidden }) => path && !hidden)
  .map(({ path }) => `  <url><loc>${SITE}${path}</loc>${dated.has(path) ? `<lastmod>${listings.day}</lastmod>` : ''}</url>`);
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

const { speak, judge, award } = listings.counts;
writeFileSync('dist/llms.txt', `# Ensol

> Ensol finds conferences looking for speakers, hackathons to judge, journals to review for, and awards and grants to enter. It matches them to a person's field and helps write the application. It costs $49 a month after a 7-day free trial that needs no card.

On ${listings.day} it listed ${speak} calls for speakers, ${judge} hackathons and ${award} calls for awards, grants and award judges. It is for professionals in any field who want to become known for their work, including people collecting evidence for an EB-1A, O-1 or EB-2 NIW. Ensol is not a law firm and cannot promise that anyone is accepted or gets a visa.

## Open calls by field

${fields.map(({ path, heading, intro }) => `- [${heading}](${SITE}${path}): ${intro}`).join('\n')}

## About Ensol

- [Home](${SITE}/): what it does and what it costs
- [For lawyers, coaches and consultants](${SITE}/for-firms): follow several clients or work on their profiles. $39 a month for each client in groups of 5 ($195 for 5), or clients pay for themselves at $49 a month each and the dashboard is free
- [Questions and answers](${SITE}/faq): how it works and its limits
- [Contact](${SITE}/contact): send the team a message

## Questions and answers

${questions.map(({ q, a }) => `### ${q}\n\n${a}`).join('\n\n')}
`);
rmSync('.ssr', { recursive: true });
console.log(`wrote ${pages.length} pages`);
