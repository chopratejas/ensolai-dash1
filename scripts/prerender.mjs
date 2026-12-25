// Writes each page's HTML into dist, so it shows at once and search engines can read it.
import { readFileSync, rmSync, writeFileSync } from 'node:fs';

const { pages } = await import('../.ssr/entry-server.js');
const template = readFileSync('dist/index.html', 'utf8');
const escape = (text) => text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

for (const { path, file, title, description, html } of pages) {
  const url = `https://ensol.ai${path}`;
  const meta = [
    `<meta name="description" content="${escape(description)}" />`,
    path ? `<link rel="canonical" href="${url}" />\n<meta property="og:url" content="${url}" />` : '<meta name="robots" content="noindex" />',
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:image" content="https://ensol.ai/og.png" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
  ].join('\n    ');
  writeFileSync(`dist/${file}`, template
    .replace('<title>Ensol</title>', () => `<title>${escape(title)}</title>`)
    .replace('<!--page-meta-->', () => meta)
    .replace('<!--page-->', () => html));
}
rmSync('.ssr', { recursive: true });
console.log(`wrote ${pages.length} pages`);
