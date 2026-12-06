// Pre-renders every route to static HTML after `vite build`.
// Output: dist/index.html, dist/<path>.html (served via cleanUrls), dist/404.html, dist/sitemap.xml
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const distDir = path.join(root, 'dist');
const serverEntry = path.join(root, 'build', 'server', 'entry-server.js');

const { render, pagePaths, notFoundPath, site } = await import(pathToFileURL(serverEntry).href);
const template = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');

if (!template.includes('<!--app-head-->') || !template.includes('<!--app-html-->')) {
  throw new Error('dist/index.html is missing the <!--app-head--> / <!--app-html--> placeholders.');
}

// Preload the regular-weight Latin font so text renders in Lato without a swap.
const assets = await fs.readdir(path.join(distDir, 'assets'));
const bodyFont = assets.find((file) => /^lato-latin-400-normal-.*\.woff2$/.test(file));
if (!bodyFont) throw new Error('Could not find the Lato 400 latin woff2 file to preload.');
const fontPreload = `<link rel="preload" href="/assets/${bodyFont}" as="font" type="font/woff2" crossorigin />`;

async function writePage(pathname, outFile) {
  const { html, head } = await render(pathname);
  const page = template
    .replace(/<title>.*?<\/title>\s*/s, '')
    .replace('<!--app-head-->', `${head}\n    ${fontPreload}`)
    .replace('<!--app-html-->', html);
  const target = path.join(distDir, outFile);
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, page);
  console.log(`  ${pathname.padEnd(40)} -> dist/${outFile}`);
}

console.log('Pre-rendering:');
for (const pathname of pagePaths) {
  await writePage(pathname, pathname === '/' ? 'index.html' : `${pathname.slice(1)}.html`);
}
await writePage(notFoundPath, '404.html');

const lastmod = new Date().toISOString().slice(0, 10);
const urls = pagePaths
  .map((p) => {
    const loc = p === '/' ? `${site.url}/` : `${site.url}${p}`;
    return `  <url><loc>${loc}</loc><lastmod>${lastmod}</lastmod></url>`;
  })
  .join('\n');
await fs.writeFile(
  path.join(distDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
);
console.log('  sitemap.xml written');

await fs.rm(path.join(root, 'build'), { recursive: true, force: true });
