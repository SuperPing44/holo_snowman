// Local server for the event PC: serves the built app (dist/) on a fixed
// localhost port and hosts the app's API routes (calibration, autosave, images
// in later tickets). http://localhost is a secure context, which the Window
// Management API needs. Run with `npm run serve` after `npm run build`.
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

export const PORT = Number(process.env.PORT) || 8137;

const distDir = fileURLToPath(new URL('../dist/', import.meta.url));

type Handler = (req: IncomingMessage, res: ServerResponse) => void | Promise<void>;

/** API routes, keyed by "METHOD /path". Later tickets add entries here. */
const routes: Record<string, Handler> = {
  'GET /api/health': (_req, res) => sendJson(res, 200, { ok: true }),
};

const contentTypes: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.ico': 'image/x-icon',
};

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  res.writeHead(status, { 'content-type': contentTypes['.json'], 'cache-control': 'no-store' });
  res.end(JSON.stringify(body));
}

async function serveStatic(pathname: string, res: ServerResponse): Promise<void> {
  const file = normalize(join(distDir, pathname === '/' ? 'index.html' : pathname));
  if (!file.startsWith(distDir.endsWith(sep) ? distDir : distDir + sep)) {
    res.writeHead(403).end();
    return;
  }
  try {
    const body = await readFile(file);
    res.writeHead(200, {
      'content-type': contentTypes[extname(file)] ?? 'application/octet-stream',
      'cache-control': 'no-store',
    });
    res.end(body);
  } catch {
    res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('not found');
  }
}

const server = createServer(async (req, res) => {
  const { pathname } = new URL(req.url ?? '/', 'http://localhost');
  const route = routes[`${req.method} ${pathname}`];
  try {
    if (route) await route(req, res);
    else if (req.method === 'GET' || req.method === 'HEAD') await serveStatic(decodeURIComponent(pathname), res);
    else res.writeHead(405).end();
  } catch (err) {
    console.error(err);
    if (!res.headersSent) res.writeHead(500);
    res.end();
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Holo Snowman: http://localhost:${PORT}/`);
});
