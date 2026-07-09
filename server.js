'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;
const serverStart = Date.now();

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.md': 'text/markdown; charset=utf-8'
};

const healthTips = [
  { id: 1, category: 'Nutrition', title: 'Balanced meals', body: 'Add vegetables, lean protein, and whole grains.' },
  { id: 2, category: 'Fitness', title: 'Daily movement', body: 'Move regularly and avoid long periods of sitting.' },
  { id: 3, category: 'Sleep', title: 'Sleep routine', body: 'Keep a regular sleep schedule.' },
  { id: 4, category: 'Mental Health', title: 'Mindful break', body: 'Use short breathing breaks during stressful work.' }
];

function securityHeaders(contentType = 'application/json; charset=utf-8') {
  return {
    'Content-Type': contentType,
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'no-referrer',
    'Permissions-Policy': 'geolocation=(), microphone=(), camera=()',
    'Cache-Control': 'no-store',
    'Content-Security-Policy': "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; form-action 'self'"
  };
}

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, securityHeaders());
  res.end(JSON.stringify(payload, null, 2));
}

function serveStatic(req, res, pathname) {
  let filePath = pathname === '/' ? path.join(ROOT, 'index.html') : path.join(ROOT, decodeURIComponent(pathname));
  const normalizedPath = path.normalize(filePath);

  if (!normalizedPath.startsWith(ROOT)) {
    sendJson(res, 403, { ok: false, message: 'Forbidden path.' });
    return;
  }

  fs.stat(normalizedPath, (statError, stats) => {
    if (statError || !stats.isFile()) {
      sendJson(res, 404, { ok: false, message: 'Resource not found.' });
      return;
    }

    const ext = path.extname(normalizedPath).toLowerCase();
    res.writeHead(200, securityHeaders(mimeTypes[ext] || 'application/octet-stream'));
    fs.createReadStream(normalizedPath).pipe(res);
  });
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 1e6) {
        reject(new Error('Request body is too large.'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!body) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(body));
      } catch (error) {
        reject(new Error('Invalid JSON body.'));
      }
    });
  });
}

function buildVolumeRecords(count) {
  const safeCount = Math.min(Math.max(count, 1), 50000);
  return Array.from({ length: safeCount }, (_, index) => ({
    id: index + 1,
    steps: 3000 + (index % 12000),
    waterLitres: Number((1.5 + (index % 30) / 10).toFixed(1)),
    sleepHours: Number((5 + (index % 6) * 0.5).toFixed(1)),
    createdAt: new Date(Date.now() - index * 3600000).toISOString()
  }));
}

async function handleApi(req, res, url) {
  if (url.pathname === '/api/status' && req.method === 'GET') {
    sendJson(res, 200, {
      ok: true,
      service: 'VitalLife Demo API',
      uptimeSeconds: Math.round((Date.now() - serverStart) / 1000),
      timestamp: new Date().toISOString(),
      memory: process.memoryUsage()
    });
    return;
  }

  if (url.pathname === '/api/health-tips' && req.method === 'GET') {
    const query = (url.searchParams.get('q') || '').toLowerCase();
    const results = healthTips.filter((tip) => `${tip.category} ${tip.title} ${tip.body}`.toLowerCase().includes(query));
    sendJson(res, 200, { ok: true, count: results.length, results });
    return;
  }

  if (url.pathname === '/api/slow' && req.method === 'GET') {
    const requestedMs = Number(url.searchParams.get('ms')) || 500;
    const delay = Math.min(Math.max(requestedMs, 0), 5000);
    setTimeout(() => {
      sendJson(res, 200, { ok: true, message: `Slow response completed after ${delay} ms.`, delayMs: delay });
    }, delay);
    return;
  }

  if (url.pathname === '/api/error' && req.method === 'GET') {
    sendJson(res, 500, { ok: false, message: 'Intentional API error for recovery testing.' });
    return;
  }

  if (url.pathname === '/api/volume' && req.method === 'GET') {
    const records = Number(url.searchParams.get('records')) || 1000;
    const data = buildVolumeRecords(records);
    sendJson(res, 200, { ok: true, requestedRecords: records, returnedRecords: data.length, data });
    return;
  }

  if (url.pathname === '/api/login' && req.method === 'POST') {
    try {
      const body = await parseBody(req);
      const email = String(body.email || '').trim();
      const password = String(body.password || '');
      if (email === 'demo@vitallife.test' && password === 'Healthy123!') {
        sendJson(res, 200, { ok: true, token: 'demo-token-do-not-use-in-real-apps', user: { email, name: 'Demo Tester' } });
      } else {
        sendJson(res, 401, { ok: false, message: 'Invalid credentials.' });
      }
    } catch (error) {
      sendJson(res, 400, { ok: false, message: error.message });
    }
    return;
  }

  sendJson(res, 404, { ok: false, message: 'API endpoint not found.' });
}

const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);

  if (url.pathname.startsWith('/api/')) {
    handleApi(req, res, url).catch((error) => {
      sendJson(res, 500, { ok: false, message: error.message });
    });
    return;
  }

  serveStatic(req, res, url.pathname);
});

server.listen(PORT, () => {
  console.log(`VitalLife Testing Website running at http://localhost:${PORT}`);
});
