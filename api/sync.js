const { getJson, setJson, hasStorage } = require('./_storage');

module.exports = async function handler(req, res) {
  // CORS & Cache Headers
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (!hasStorage()) {
    return res.status(500).json({ error: 'Cloud storage belum dikonfigurasi (Upstash Redis / Vercel Blob)' });
  }

  const getBasePrefix = (userId, type) => {
    if (type === 'users') return 'arthaflow/users';
    const safeUserId = String(userId || 'default').replace(/[^a-zA-Z0-9_-]/g, '') || 'default';
    return `arthaflow/data_${safeUserId}`;
  };

  try {
    if (req.method === 'GET') {
      const { userId, type } = req.query;
      const basePrefix = getBasePrefix(userId, type);
      const { data, lastUpdated } = await getJson(basePrefix);
      return res.status(200).json({ data, lastUpdated });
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
      const saved = await setJson(basePrefix, data);

      return res.status(200).json({
        success: true,
        uploadedAt: saved.uploadedAt
      });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('Storage sync error:', error);
    return res.status(error.statusCode || 500).json({ error: error.message });
  }
};
