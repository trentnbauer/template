import type { IncomingMessage, ServerResponse } from 'node:http';

// The starting point of the app: replace the page with your own. /healthz must stay: Docker's health check and CI use it.
export const version = process.env.APP_VERSION || 'dev';

export function handle(req: IncomingMessage, res: ServerResponse): void {
  const path = (req.url ?? '/').split('?')[0];
  if (path === '/healthz') {
    res.writeHead(200, { 'content-type': 'text/plain' }).end('ok');
    return;
  }
  if (path === '/' && (req.method === 'GET' || req.method === 'HEAD')) {
    res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(`<!doctype html><title>App</title><p>Running version ${version}.</p>`);
    return;
  }
  res.writeHead(404, { 'content-type': 'text/plain' }).end('Not found');
}
