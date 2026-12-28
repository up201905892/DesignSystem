// Serves the static site under /<repository-name>/, like GitHub Pages does.
// Usage: node preview-pages.mjs            (serves under the base path)
// The server is also used by test-pages.mjs, which imports startServer.
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, sep } from 'node:path';
import process from 'node:process';
import { fileURLToPath, URL } from 'node:url';
import { PORT, readRepository, siteDir } from './pages-config.mjs';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.map': 'application/json',
};

/**
 * @param {string} base  path prefix the site is served under, e.g. "/DesignSystem/"
 * @param {{ root?: string, port?: number }} options  `root` is the folder to serve
 */
export function startServer(base, { root = siteDir, port = PORT } = {}) {
  const server = createServer((request, response) => {
    const { pathname, search } = new URL(request.url ?? '/', 'http://localhost');
    let path = decodeURIComponent(pathname);
    if (path === base.slice(0, -1)) {
      response.writeHead(301, { Location: base }).end();
      return;
    }
    if (!path.startsWith(base)) {
      response.writeHead(404).end('Not found');
      return;
    }
    path = normalize(path.slice(base.length));
    let file = join(root, path);
    if (!file.startsWith(root + sep) && file !== root) {
      response.writeHead(403).end();
      return;
    }
    if (existsSync(file) && statSync(file).isDirectory()) {
      // Like GitHub Pages: a folder without the trailing slash redirects to the slash form.
      if (!pathname.endsWith('/')) {
        response.writeHead(301, { Location: `${pathname}/${search}` }).end();
        return;
      }
      file = join(file, 'index.html');
    }
    if (!existsSync(file)) {
      response.writeHead(404).end('Not found');
      return;
    }
    response.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(response);
  });
  return new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, '127.0.0.1', () => resolve(server));
  });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!existsSync(join(siteDir, 'index.html'))) {
    process.stderr.write('No site found. Run "pnpm build:pages" first.\n');
    process.exit(1);
  }
  const base = `/${readRepository().name}/`;
  await startServer(base);
  process.stdout.write(`Serving ${siteDir} at http://localhost:${PORT}${base}\n`);
}
