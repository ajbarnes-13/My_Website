// Serves dist/ the way Vercel will: clean URLs, redirects, 404.html and the
// security headers, all read from vercel.json so there is one source of truth.
// Usage: node scripts/serve.js [port]
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import handler from 'serve-handler';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const vercel = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
const port = Number(process.argv[2] ?? process.env.PORT ?? 4173);

// vercel.json uses path-to-regexp sources ("/(.*)"); serve-handler headers use globs.
const toGlob = (source) => source.replace(/^\//, '').replace('(.*)', '**/*');

const config = {
  public: path.join(root, 'dist'),
  cleanUrls: vercel.cleanUrls,
  trailingSlash: vercel.trailingSlash,
  redirects: vercel.redirects.map(({ source, destination, permanent }) => ({
    source,
    destination,
    type: permanent ? 301 : 302,
  })),
  headers: vercel.headers.map(({ source, headers }) => ({ source: toGlob(source), headers })),
};

http
  .createServer((req, res) => handler(req, res, config))
  .listen(port, () => console.log(`Serving dist/ at http://localhost:${port}`));
