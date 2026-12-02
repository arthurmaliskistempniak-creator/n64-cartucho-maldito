// N64: Cartucho Maldito — servidor Node puro (zero dependências). Por :3
// Render: Build Command = Echo | Start Command = node server.js
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
// Só estes arquivos são públicos (projeto plano, sem pastas)
const FILES = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/shim.js': ['shim.js', 'application/javascript; charset=utf-8'],
  '/favicon.svg': ['favicon.svg', 'image/svg+xml'],
  '/favicon.ico': ['favicon.svg', 'image/svg+xml'],
};

const server = http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];
  if (url === '/healthz') { res.writeHead(200, { 'Content-Type': 'text/plain' }); return res.end('ok'); }
  const hit = FILES[url];
  if (!hit || (req.method !== 'GET' && req.method !== 'HEAD')) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('404 — esse cartucho não existe.');
  }
  fs.readFile(path.join(__dirname, hit[0]), (err, buf) => {
    if (err) { res.writeHead(500, { 'Content-Type': 'text/plain' }); return res.end('500'); }
    res.writeHead(200, {
      'Content-Type': hit[1], 'Content-Length': buf.length,
      'Cache-Control': 'no-cache', 'X-Content-Type-Options': 'nosniff',
    });
    res.end(req.method === 'HEAD' ? undefined : buf);
  });
});

server.listen(PORT, '0.0.0.0', () => console.log('[N64: Cartucho Maldito] rodando na porta ' + PORT));
