const { put, list, del } = require('@vercel/blob');

const SUSPENDED_BLOB_MSG =
  'Penyimpanan cloud Vercel Blob sedang dibekukan karena batas kuota gratis tercapai. Hubungkan Upstash Redis gratis di Vercel Dashboard → Storage agar sinkronisasi & webhook DANA aktif kembali.';

function getUpstashConfig() {
  const directPairs = [
    ['UPSTASH_REDIS_REST_URL', 'UPSTASH_REDIS_REST_TOKEN'],
    ['KV_REST_API_URL', 'KV_REST_API_TOKEN']
  ];
  for (const [urlKey, tokenKey] of directPairs) {
    if (process.env[urlKey] && process.env[tokenKey]) {
      return { url: process.env[urlKey].replace(/\/+$/, ''), token: process.env[tokenKey] };
    }
  }

  for (const key of Object.keys(process.env)) {
    if (key.endsWith('_REST_API_URL') || key.endsWith('_REDIS_REST_URL')) {
      const tokenKey = key.replace(/_URL$/, '_TOKEN');
      if (process.env[key] && process.env[tokenKey]) {
        return { url: process.env[key].replace(/\/+$/, ''), token: process.env[tokenKey] };
      }
    }
  }

  return null;
}

function hasStorage() {
  return Boolean(getUpstashConfig() || process.env.BLOB_READ_WRITE_TOKEN);
}

async function upstashCommand(cfg, commandArray) {
  const res = await fetch(cfg.url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(commandArray)
  });

  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.error) {
    throw new Error(body.error || `Upstash Redis error (${res.status})`);
  }
  return body.result;
}

function wrapBlobError(err) {
  if (err && /suspended/i.test(String(err.message || ''))) {
    const wrapped = new Error(SUSPENDED_BLOB_MSG);
    wrapped.statusCode = 503;
    return wrapped;
  }
  return err;
}

function filterExactBlobs(blobs, basePrefix) {
  if (!Array.isArray(blobs)) return [];
  const exactLegacy = `${basePrefix}.json`;
  const suffixedPrefix = `${basePrefix}-`;
  return blobs.filter(
    (b) => b.pathname === exactLegacy || (b.pathname.startsWith(suffixedPrefix) && b.pathname.endsWith('.json'))
  );
}

async function getJson(key) {
  const upstash = getUpstashConfig();
  if (upstash) {
    const raw = await upstashCommand(upstash, ['GET', key]);
    if (raw == null) return { data: null, lastUpdated: null };
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (parsed && parsed.__af === 1) {
      return { data: parsed.value, lastUpdated: parsed.updatedAt || null };
    }
    return { data: parsed, lastUpdated: null };
  }

  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) {
    throw new Error('Cloud storage belum dikonfigurasi (Upstash Redis / Vercel Blob)');
  }

  try {
    const { blobs } = await list({ prefix: key, token });
    const exactBlobs = filterExactBlobs(blobs, key).sort(
      (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
    );
    if (exactBlobs.length === 0) return { data: null, lastUpdated: null };

    const targetBlob = exactBlobs[0];
    const isLegacyUnsuffixed = targetBlob.pathname === `${key}.json`;
    const fetchUrl = isLegacyUnsuffixed ? `${targetBlob.url}?t=${Date.now()}` : targetBlob.url;
    const fetchRes = await fetch(fetchUrl, { cache: 'no-store' });
    if (!fetchRes.ok) return { data: null, lastUpdated: null };
    const data = await fetchRes.json();
    return { data, lastUpdated: targetBlob.uploadedAt };
  } catch (err) {
    throw wrapBlobError(err);
  }
}

async function setJson(key, data) {
  const upstash = getUpstashConfig();
  if (upstash) {
    const envelope = { __af: 1, value: data, updatedAt: new Date().toISOString() };
    await upstashCommand(upstash, ['SET', key, JSON.stringify(envelope)]);
    return { uploadedAt: envelope.updatedAt };
  }

  const token = process.env.BLOB_READ_WRITE_TOKEN;
  if (!token) {
    throw new Error('Cloud storage belum dikonfigurasi (Upstash Redis / Vercel Blob)');
  }

  try {
    const { blobs } = await list({ prefix: key, token });
    const oldBlobs = filterExactBlobs(blobs, key);

    await put(`${key}.json`, JSON.stringify(data), {
      access: 'public',
      addRandomSuffix: true,
      cacheControlMaxAge: 0,
      token
    });

    if (oldBlobs.length > 0) {
      await del(oldBlobs.map((b) => b.url), { token }).catch(() => {});
    }

    return { uploadedAt: new Date().toISOString() };
  } catch (err) {
    throw wrapBlobError(err);
  }
}

module.exports = { getJson, setJson, hasStorage };
