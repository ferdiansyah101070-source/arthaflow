const { put, list } = require('@vercel/blob');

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

  try {
    if (req.method === 'GET') {
      const { userId, type } = req.query;
      const pathname = type === 'users' ? 'arthaflow/users.json' : `arthaflow/data_${userId || 'default'}.json`;

      const { blobs } = await list({ prefix: pathname, token });
      if (!blobs || blobs.length === 0) {
        return res.status(200).json({ data: null, lastUpdated: null });
      }

      // Ambil blob dengan pathname yang cocok
      const targetBlob = blobs.find(b => b.pathname === pathname) || blobs[0];
      const fetchUrl = (targetBlob.downloadUrl || targetBlob.url) + `?t=${Date.now()}`;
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
      const pathname = type === 'users' ? 'arthaflow/users.json' : `arthaflow/data_${userId || 'default'}.json`;

      const blob = await put(pathname, JSON.stringify(data), {
        access: 'public',
        addRandomSuffix: false,
        token
      });

      return res.status(200).json({
        success: true,
        url: blob.url,
        uploadedAt: blob.uploadedAt
      });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Blob sync error:', error);
    return res.status(500).json({ error: error.message });
  }
};
