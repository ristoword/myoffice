// Server statico minimale (nessuna dipendenza) per pubblicare MyOffice su Railway o simili.
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;
const PORT = process.env.PORT || 3000;
const FILES = {
  '/': 'index.html', '/index.html': 'index.html', '/i18n.js': 'i18n.js', '/sw.js': 'sw.js',
  '/manifest.webmanifest': 'manifest.webmanifest'
};
const ICONS = new Set(['icon-192.png', 'icon-512.png', 'maskable-512.png', 'apple-touch-icon.png', 'favicon.png']);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8', '.png': 'image/png'
};
const CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; " +
  "img-src 'self' data: blob:; frame-src 'self' data: blob: about:; manifest-src 'self'; worker-src 'self'; object-src 'none'";

http.createServer((req, res) => {
  const url = req.url.split('?')[0];
  if (url === '/health') { res.writeHead(200); return res.end('ok'); }
  let name = FILES[url];
  if (!name && url.startsWith('/icons/') && ICONS.has(url.slice(7))) name = 'icons/' + url.slice(7);
  if (!name) { res.writeHead(404, { 'Content-Type': 'text/plain' }); return res.end('Not found'); }
  fs.readFile(path.join(ROOT, name), (err, data) => {
    if (err) { res.writeHead(500); return res.end('Error'); }
    res.writeHead(200, {
      'Content-Type': TYPES[path.extname(name)],
      'Cache-Control': name.startsWith('icons/') ? 'public, max-age=86400' : 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'Content-Security-Policy': CSP
    });
    res.end(data);
  });
}).listen(PORT, () => console.log('MyOffice in ascolto sulla porta ' + PORT));
