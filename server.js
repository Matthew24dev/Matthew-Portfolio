// Tiny static server for Render, plus a self-pinger.
// No dependencies. Needs Node 18+ (global fetch).
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 10000;
const SELF_URL = process.env.RENDER_EXTERNAL_URL || process.env.SELF_URL || '';
const PING_EVERY = 10 * 60 * 1000; // Render sleeps free services after 15 idle minutes

// Only these paths are public. server.js, package.json, clients/ etc. stay private.
const PUBLIC = /^(index\.html|(assets|css|js)\/.+)$/;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

const reply = (res, code, type, body) => {
  res.writeHead(code, { 'Content-Type': type, 'Cache-Control': 'no-cache' });
  res.end(body);
};

const server = http.createServer((req, res) => {
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    return reply(res, 400, 'text/plain', 'Bad request');
  }

  if (pathname === '/healthz') return reply(res, 200, 'text/plain', 'ok');
  if (pathname === '/') pathname = '/index.html';

  const rel = path.posix.normalize(pathname).replace(/^\/+/, '');
  if (rel.includes('\0') || !PUBLIC.test(rel)) {
    return reply(res, 404, 'text/plain', 'Not found');
  }

  fs.readFile(path.join(__dirname, rel), (err, data) => {
    if (err) return reply(res, 404, 'text/plain', 'Not found');
    reply(res, 200, TYPES[path.extname(rel)] || 'application/octet-stream', data);
  });
});

// Hits our own public URL so the request goes through Render's proxy and counts as inbound traffic.
async function ping(attempt = 1) {
  if (!SELF_URL) return; // running locally, nothing to ping
  try {
    const r = await fetch(SELF_URL + '/healthz', { signal: AbortSignal.timeout(30000) });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    console.log(new Date().toISOString(), 'self-ping ok');
  } catch (e) {
    console.error(new Date().toISOString(), 'self-ping failed:', e.message);
    if (attempt < 3) setTimeout(() => ping(attempt + 1), 30000);
  }
}

server.listen(PORT, '0.0.0.0', () => {
  console.log('listening on ' + PORT);
  setTimeout(ping, 60 * 1000);
  setInterval(ping, PING_EVERY);
});