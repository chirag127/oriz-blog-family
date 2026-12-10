// Tiny static server for out/ that mimics a Workers static-assets app mounted with
// assets.base_path "/blog/family", html_handling "auto-trailing-slash" and not_found_handling "404-page".
// Used by Playwright and local checks.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer, type ServerResponse } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';

const BASE = '/blog/family';
const root = resolve(process.cwd(), process.argv[2] ?? 'out');
const port = Number(process.env.PORT ?? 4336);

const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.wasm': 'application/wasm',
  '.pf_meta': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pf_fragment': 'application/octet-stream',
  '.pagefind': 'application/octet-stream',
};

function isFile(path: string): boolean {
  return existsSync(path) && statSync(path).isFile();
}

function send(res: ServerResponse, path: string, status = 200): void {
  res.writeHead(status, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' });
  createReadStream(path).pipe(res);
}

if (!existsSync(root)) {
  console.error(`Missing ${root}. Run pnpm build first.`);
  process.exit(1);
}

createServer((req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const pathname = decodeURIComponent(url.pathname);
  if (pathname === '/' || pathname === BASE) {
    res.writeHead(307, { location: `${BASE}/` }).end();
    return;
  }
  if (!pathname.startsWith(`${BASE}/`)) {
    res.writeHead(404, { 'content-type': 'text/plain' }).end('Outside /blog/family/');
    return;
  }
  const inner = pathname.slice(BASE.length);
  const target = normalize(join(root, inner));
  if (!target.startsWith(root)) {
    res.writeHead(400).end('Bad path');
    return;
  }
  if (inner.endsWith('/') && isFile(join(target, 'index.html'))) return send(res, join(target, 'index.html'));
  if (isFile(target)) return send(res, target);
  if (!inner.endsWith('/') && isFile(join(target, 'index.html'))) {
    res.writeHead(307, { location: `${pathname}/${url.search}` }).end();
    return;
  }
  if (isFile(`${target}.html`)) return send(res, `${target}.html`);
  send(res, join(root, '404.html'), 404);
}).listen(port, '127.0.0.1', () => {
  console.log(`Serving ${root} at http://127.0.0.1:${port}${BASE}/`);
});
