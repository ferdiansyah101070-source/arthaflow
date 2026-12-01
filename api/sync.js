const { put, list, del } = require('@vercel/blob');

module.exports = async function handler(req, res) {
  // CORS & Cache Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) {
    return res.status(500).json({ error: 'BLOB_READ_WRITE_TOKEN not configured' });
  }

  const getBasePrefix = (userId, type) => {
    if (type === 'users') return 'arthaflow/users';
    const safeUserId = String(userId || 'default').replace(/[^a-zA-Z0-9_-]/g, '') || 'default';
    return `arthaflow/data_${safeUserId}`;
  };

  const filterExactBlobs = (blobs, basePrefix) => {
    if (!Array.isArray(blobs)) return [];
    const exactLegacy = `${basePrefix}.json`;
    const suffixedPrefix = `${basePrefix}-`;
    return blobs.filter(
      (b) => b.pathname === exactLegacy || (b.pathname.startsWith(suffixedPrefix) && b.pathname.endsWith('.json'))
    );
  };

  try {
    if (req.method === 'GET') {
      const { userId, type } = req.query;
      const basePrefix = getBasePrefix(userId, type);

      const { blobs } = await list({ prefix: basePrefix, token });
      const exactBlobs = filterExactBlobs(blobs, basePrefix).sort(
        (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
      );

      if (exactBlobs.length === 0) {
        return res.status(200).json({ data: null, lastUpdated: null });
      }

      const targetBlob = exactBlobs[0];
      const isLegacyUnsuffixed = targetBlob.pathname === `${basePrefix}.json`;
      const fetchUrl = isLegacyUnsuffixed ? `${targetBlob.url}?t=${Date.now()}` : targetBlob.url;
      const fetchRes = await fetch(fetchUrl, { cache: 'no-store' });
      if (!fetchRes.ok) {
        return res.status(200).json({ data: null, lastUpdated: null });
      }
      const data = await fetchRes.json();
      return res.status(200).json({ data, lastUpdated: targetBlob.uploadedAt });
    }

    if (req.method === 'POST') {
      let body = req.body;
      if (typeof body === 'string') {
        try {
          body = JSON.parse(body);
        } catch (e) {
          return res.status(400).json({ error: 'Invalid JSON body' });
        }
      }

      const { userId, type, data } = body || {};
      const basePrefix = getBasePrefix(userId, type);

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

      return res.status(200).json({
        success: true,
        url: blob.url,
        uploadedAt: new Date().toISOString()
      });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Blob sync error:', error);
    return res.status(500).json({ error: error.message });
  }
};
