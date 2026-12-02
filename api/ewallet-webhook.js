const crypto = require('crypto');
const { put, list, del } = require('@vercel/blob');
const { parseDanaNotification } = require('./_dana-parser');

function sanitizeUserId(userId) {
  return String(userId || 'default').replace(/[^a-zA-Z0-9_-]/g, '') || 'default';
}

function filterExactBlobs(blobs, basePrefix) {
  if (!Array.isArray(blobs)) return [];
  const exactLegacy = `${basePrefix}.json`;
  const suffixedPrefix = `${basePrefix}-`;
  return blobs.filter(
    (b) => b.pathname === exactLegacy || (b.pathname.startsWith(suffixedPrefix) && b.pathname.endsWith('.json'))
  );
}

async function readLatestBlob(basePrefix, token) {
  const { blobs } = await list({ prefix: basePrefix, token });
  const exactBlobs = filterExactBlobs(blobs, basePrefix).sort(
    (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
  );
  if (exactBlobs.length === 0) return null;

  const targetBlob = exactBlobs[0];
  const isLegacyUnsuffixed = targetBlob.pathname === `${basePrefix}.json`;
  const fetchUrl = isLegacyUnsuffixed ? `${targetBlob.url}?t=${Date.now()}` : targetBlob.url;
  const res = await fetch(fetchUrl, { cache: 'no-store' });
  if (!res.ok) return null;
  return await res.json();
}

async function writeUniqueBlob(basePrefix, data, token) {
  const { blobs } = await list({ prefix: basePrefix, token });
  const oldBlobs = filterExactBlobs(blobs, basePrefix);

  const blob = await put(`${basePrefix}.json`, JSON.stringify(data), {
    access: 'public',
    addRandomSuffix: true,
    cacheControlMaxAge: 0,
    token
  });

  if (oldBlobs.length > 0) {
    await del(oldBlobs.map((b) => b.url), { token }).catch(() => {});
  }

  return blob;
}

function safeTokenMatch(provided, expected) {
  if (!provided || !expected) return false;
  const a = Buffer.from(String(provided));
  const b = Buffer.from(String(expected));
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function parseIncomingPayload(req) {
  let body = req.body;
  if (typeof body === 'string') {
    const trimmed = body.trim();
    if (trimmed.startsWith('{') || trimmed.startsWith('[')) {
      try {
        body = JSON.parse(trimmed);
      } catch (e) {
        body = {};
      }
    } else if (trimmed.includes('=')) {
      body = Object.fromEntries(new URLSearchParams(trimmed));
    } else {
      body = {};
    }
  }
  if (!body || typeof body !== 'object') body = {};
  return { ...(req.query || {}), ...body };
}

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
  if (!blobToken) {
    return res.status(500).json({ error: 'BLOB_READ_WRITE_TOKEN not configured' });
  }

  try {
    const params = parseIncomingPayload(req);
    const safeUserId = sanitizeUserId(params.userId);
    const cfgPrefix = `arthaflow/ewallet_cfg_${safeUserId}`;
    const dataPrefix = `arthaflow/data_${safeUserId}`;

    // 1. GET config status
    if (req.method === 'GET' && params.action === 'config') {
      const cfg = await readLatestBlob(cfgPrefix, blobToken);
      return res.status(200).json({
        configured: Boolean(cfg && cfg.token),
        token: cfg ? cfg.token : null,
        provider: 'dana',
        lastEventAt: cfg ? cfg.lastEventAt || null : null
      });
    }

    // 2. POST setup / generate token
    if (req.method === 'POST' && params.action === 'setup') {
      const regenerate = params.regenerate === true || params.regenerate === 'true';
      const existingCfg = await readLatestBlob(cfgPrefix, blobToken);
      if (existingCfg && existingCfg.token && !regenerate) {
        return res.status(200).json({
          success: true,
          token: existingCfg.token,
          provider: 'dana',
          lastEventAt: existingCfg.lastEventAt || null
        });
      }

      const newToken = crypto.randomBytes(16).toString('hex');
      const nowIso = new Date().toISOString();
      const newCfg = {
        token: newToken,
        provider: 'dana',
        enabled: true,
        createdAt: nowIso,
        lastEventAt: null
      };
      await writeUniqueBlob(cfgPrefix, newCfg, blobToken);

      return res.status(200).json({
        success: true,
        token: newToken,
        provider: 'dana',
        lastEventAt: null
      });
    }

    // 3. Incoming DANA notification (supports POST or GET)
    if (req.method !== 'POST' && req.method !== 'GET') {
      return res.status(405).json({ error: 'Method not allowed' });
    }

    const cfg = await readLatestBlob(cfgPrefix, blobToken);
    if (!cfg || !cfg.token || !safeTokenMatch(params.token, cfg.token)) {
      return res.status(401).json({ error: 'Token webhook tidak valid' });
    }

    const parsed = parseDanaNotification({
      title: params.title,
      text: params.text || params.message || params.notification || '',
      source: params.app || params.source || 'DANA',
      date: params.date
    });

    if (parsed.ignored) {
      return res.status(200).json({
        success: true,
        ignored: true,
        reason: parsed.reason
      });
    }

    const rawData = await readLatestBlob(dataPrefix, blobToken);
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
      return res.status(200).json({
        success: true,
        duplicate: true,
        transaction: duplicate
      });
    }

    const nextTx = [tx, ...existingTx];
    await writeUniqueBlob(
      dataPrefix,
      { transactions: nextTx, updatedAt: Date.now() },
      blobToken
    );

    const updatedCfg = { ...cfg, lastEventAt: new Date().toISOString() };
    await writeUniqueBlob(cfgPrefix, updatedCfg, blobToken);

    return res.status(200).json({
      success: true,
      transaction: tx
    });
  } catch (error) {
    console.error('E-wallet webhook error:', error);
    return res.status(500).json({ error: error.message });
  }
};
