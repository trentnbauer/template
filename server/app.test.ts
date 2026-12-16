import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { test } from 'node:test';
import { dicts, LANGS } from '../lib/i18n.ts';
import { acceptLangs, handle } from './app.ts';

test('answers /healthz, the home page and 404', async (t) => {
  const server = createServer(handle).listen(0);
  t.after(() => server.close());
  await new Promise((r) => server.once('listening', r));
  const base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
  assert.equal(await (await fetch(`${base}/healthz`)).text(), 'ok');
  assert.equal((await fetch(`${base}/`)).status, 200);
  assert.equal((await fetch(`${base}/nope`)).status, 404);
});

test('answers in the language the browser asks for, else English', async (t) => {
  const d = dicts();
  LANGS.zz = 'Test'; d.zz = { 'Running version {version}.': 'Version {version} läuft.', 'Not found': 'Nicht gefunden' };
  const server = createServer(handle).listen(0);
  t.after(() => { server.close(); delete LANGS.zz; delete d.zz; });
  await new Promise((r) => server.once('listening', r));
  const base = `http://127.0.0.1:${(server.address() as { port: number }).port}`;
  const get = (path: string, al?: string) => fetch(base + path, { headers: al ? { 'accept-language': al } : {} });
  const page = await (await get('/', 'zz-ZZ,en;q=0.8')).text();
  assert.match(page, /lang="zz"/);
  assert.match(page, /Version dev läuft\./);
  assert.equal(await (await get('/nope', 'zz')).text(), 'Nicht gefunden');
  assert.equal(await (await get('/nope', 'fr-FR, xx')).text(), 'Not found');
  assert.equal(await (await get('/healthz', 'zz')).text(), 'ok'); // machine answers stay as they are
});

test('reads Accept-Language best first', () => {
  assert.deepEqual(acceptLangs('de-DE,de;q=0.9, en;q=0.8'), ['de-DE', 'de', 'en']);
  assert.deepEqual(acceptLangs(''), []);
});
