/**
 * Throwaway local mock of the .NET auth API — lets you log in and explore
 * the whole template (shell, dashboard, clients, user profile) without a
 * real backend. Not part of the Angular build; run separately with
 * `npm run mock-api`. See README.md for the demo credentials.
 */
const http = require('node:http');
const crypto = require('node:crypto');

const PORT = process.env.MOCK_API_PORT ?? 3000;
const DEV_ORIGIN = process.env.DEV_ORIGIN ?? 'http://localhost:4200';

const DEMO_USER = {
  id: '1',
  email: 'admin@admintemplate.dev',
  displayName: 'Alex Morgan',
  roles: ['admin'],
};
const DEMO_PASSWORD = 'Admin123!';

const validRefreshTokens = new Set();

function withCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', DEV_ORIGIN);
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

function sendJson(res, status, body) {
  const payload = JSON.stringify(body);
  res.writeHead(status, { 'Content-Type': 'application/json', 'Content-Length': Buffer.byteLength(payload) });
  res.end(payload);
}

function buildSession() {
  const refreshToken = crypto.randomUUID();
  validRefreshTokens.add(refreshToken);
  return {
    refreshToken,
    session: {
      accessToken: crypto.randomUUID(),
      expiresAt: Date.now() + 60 * 60 * 1000,
      user: DEMO_USER,
    },
  };
}

function readCookie(req, name) {
  const header = req.headers.cookie ?? '';
  const match = header.split(';').map((part) => part.trim()).find((part) => part.startsWith(`${name}=`));
  return match ? match.slice(name.length + 1) : undefined;
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => (raw += chunk));
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  withCorsHeaders(res);

  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    return res.end();
  }

  if (req.method === 'POST' && req.url === '/api/auth/login') {
    const { email, password } = await readJsonBody(req).catch(() => ({}));

    if (email !== DEMO_USER.email || password !== DEMO_PASSWORD) {
      return sendJson(res, 401, { title: 'Invalid email or password.', status: 401 });
    }

    const { refreshToken, session } = buildSession();
    res.setHeader('Set-Cookie', `refresh_token=${refreshToken}; HttpOnly; Path=/api/auth; Max-Age=604800`);
    return sendJson(res, 200, session);
  }

  if (req.method === 'POST' && req.url === '/api/auth/refresh') {
    const refreshToken = readCookie(req, 'refresh_token');

    if (!refreshToken || !validRefreshTokens.has(refreshToken)) {
      return sendJson(res, 401, { title: 'Session expired.', status: 401 });
    }

    const { session } = buildSession();
    return sendJson(res, 200, session);
  }

  sendJson(res, 404, { title: 'Not found.', status: 404 });
});

server.listen(PORT, () => {
  console.log(`Mock auth API listening on http://localhost:${PORT}`);
  console.log(`Demo credentials — email: ${DEMO_USER.email}  password: ${DEMO_PASSWORD}`);
});
