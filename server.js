/**
 * ARTHAFLOW - ZERO-DEPENDENCY LOCAL SERVER
 * Menjalankan server static menggunakan built-in Node.js module (http, fs, path).
 */

const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const BASE_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const localSyncData = {};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];

  // API Sync Route for Local Development
  if (reqPath === '/api/sync') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      res.writeHead(200);
      return res.end();
    }

    const urlObj = new URL(req.url, `http://${req.headers.host}`);
    if (req.method === 'GET') {
      const userId = urlObj.searchParams.get('userId') || 'default';
      const type = urlObj.searchParams.get('type');
      const key = type === 'users' ? 'users' : `data_${userId}`;
      const entry = localSyncData[key] || null;
      res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store, no-cache' });
      return res.end(JSON.stringify({ data: entry ? entry.data : null, lastUpdated: entry ? entry.lastUpdated : null }));
    }

    if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        try {
          const parsed = JSON.parse(body);
          const key = parsed.type === 'users' ? 'users' : `data_${parsed.userId || 'default'}`;
          const now = new Date().toISOString();
          localSyncData[key] = { data: parsed.data, lastUpdated: now };
          res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store, no-cache' });
          return res.end(JSON.stringify({ success: true, uploadedAt: now }));
        } catch (e) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: 'Invalid JSON' }));
        }
      });
      return;
    }
  }

  if (reqPath === '/' || reqPath === '') {
    reqPath = '/index.html';
  }

  const safeSuffix = path.normalize(reqPath).replace(/^(\.\.[\/\\])+/, '');
  const filePath = path.join(BASE_DIR, safeSuffix);

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=UTF-8' });
      res.end('404 Not Found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    res.writeHead(200, {
      'Content-Type': contentType,
      'Cache-Control': 'no-cache'
    });

    const stream = fs.createReadStream(filePath);
    stream.pipe(res);
  });
});

const os = require('os');

function getLocalIp() {
  const ifaces = os.networkInterfaces();
  for (const name of Object.keys(ifaces)) {
    for (const net of ifaces[name]) {
      if (net.family === 'IPv4' && !net.internal) {
        return net.address;
      }
    }
  }
  return 'localhost';
}

server.listen(PORT, '0.0.0.0', () => {
  const localIp = getLocalIp();
  console.log(`====================================================`);
  console.log(`🚀 ArthaFlow Web Server Aktif!`);
  console.log(`💻 Buka di Komputer:   http://localhost:${PORT}`);
  console.log(`📱 Buka di HP Android: http://${localIp}:${PORT}`);
  console.log(`====================================================`);
});
