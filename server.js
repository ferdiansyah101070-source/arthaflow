/**
 * ARTHAFLOW - ZERO-DEPENDENCY LOCAL SERVER
 * Menjalankan server static menggunakan built-in Node.js module (http, fs, path).
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { parseDanaNotification } = require('./api/_dana-parser');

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
const localEwalletConfigs = {};

function safeTokenMatch(provided, expected) {
  if (!provided || !expected) return false;
  const a = Buffer.from(String(provided));
  const b = Buffer.from(String(expected));
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];

  // E-Wallet DANA Webhook Route for Local Development
  if (reqPath === '/api/ewallet-webhook') {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
      res.writeHead(200);
      return res.end();
    }

    const urlObj = new URL(req.url, `http://${req.headers.host}`);
    const queryParams = Object.fromEntries(urlObj.searchParams.entries());

    const handleWebhookRequest = (bodyParams) => {
      const params = { ...queryParams, ...(bodyParams || {}) };
      const safeUserId = String(params.userId || 'default').replace(/[^a-zA-Z0-9_-]/g, '') || 'default';
      const sendJson = (statusCode, payload) => {
        res.writeHead(statusCode, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store, no-cache' });
        return res.end(JSON.stringify(payload));
      };

      if (req.method === 'GET' && params.action === 'config') {
        const cfg = localEwalletConfigs[safeUserId] || null;
        return sendJson(200, {
          configured: Boolean(cfg && cfg.token),
          token: cfg ? cfg.token : null,
          provider: 'dana',
          lastEventAt: cfg ? cfg.lastEventAt || null : null
        });
      }

      if (req.method === 'POST' && params.action === 'setup') {
        const regenerate = params.regenerate === true || params.regenerate === 'true';
        const existingCfg = localEwalletConfigs[safeUserId];
        if (existingCfg && existingCfg.token && !regenerate) {
          return sendJson(200, {
            success: true,
            token: existingCfg.token,
            provider: 'dana',
            lastEventAt: existingCfg.lastEventAt || null
          });
        }
        const newToken = crypto.randomBytes(16).toString('hex');
        const newCfg = {
          token: newToken,
          provider: 'dana',
          enabled: true,
          createdAt: new Date().toISOString(),
          lastEventAt: null
        };
        localEwalletConfigs[safeUserId] = newCfg;
        return sendJson(200, {
          success: true,
          token: newToken,
          provider: 'dana',
          lastEventAt: null
        });
      }

      if (req.method !== 'POST' && req.method !== 'GET') {
        return sendJson(405, { error: 'Method not allowed' });
      }

      const cfg = localEwalletConfigs[safeUserId];
      if (!cfg || !cfg.token || !safeTokenMatch(params.token, cfg.token)) {
        return sendJson(401, { error: 'Token webhook tidak valid' });
      }

      const parsed = parseDanaNotification({
        title: params.title,
        text: params.text || params.message || params.notification || '',
        source: params.app || params.source || 'DANA',
        date: params.date
      });

      if (parsed.ignored) {
        return sendJson(200, { success: true, ignored: true, reason: parsed.reason });
      }

      const dataKey = `data_${safeUserId}`;
      const existingEntry = localSyncData[dataKey];
      const rawData = existingEntry ? existingEntry.data : null;
      const existingTx = Array.isArray(rawData)
        ? rawData
        : rawData && Array.isArray(rawData.transactions)
          ? rawData.transactions
          : [];

      const tx = parsed.transaction;
      const duplicate = existingTx.find(
        (item) =>
          item &&
          item.amount === tx.amount &&
          item.type === tx.type &&
          item.date === tx.date &&
          item.notes === tx.notes &&
          Math.abs(Date.now() - (Number(item.createdAtMs) || 0)) < 90000
      );

      if (duplicate) {
        return sendJson(200, { success: true, duplicate: true, transaction: duplicate });
      }

      const nowIso = new Date().toISOString();
      const nextTx = [tx, ...existingTx];
      localSyncData[dataKey] = {
        data: { transactions: nextTx, updatedAt: Date.now() },
        lastUpdated: nowIso
      };
      cfg.lastEventAt = nowIso;

      return sendJson(200, { success: true, transaction: tx });
    };

    if (req.method === 'POST') {
      let body = '';
      req.on('data', chunk => { body += chunk; });
      req.on('end', () => {
        let parsedBody = {};
        const trimmed = body.trim();
        if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
          try {
            parsedBody = JSON.parse(trimmed);
          } catch (e) {
            parsedBody = {};
          }
        } else if (trimmed.includes('=')) {
          parsedBody = Object.fromEntries(new URLSearchParams(trimmed));
        }
        return handleWebhookRequest(parsedBody);
      });
      return;
    }

    return handleWebhookRequest({});
  }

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
