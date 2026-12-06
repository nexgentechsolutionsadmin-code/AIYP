const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = __dirname;

function loadDotEnv(envPath) {
  if (!fs.existsSync(envPath)) return {};
  const result = {};
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line || line.startsWith('#')) continue;
    const eqIndex = line.indexOf('=');
    if (eqIndex <= 0) continue;
    const key = line.slice(0, eqIndex).trim();
    let value = line.slice(eqIndex + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    result[key] = value;
  }
  return result;
}

const fileEnv = loadDotEnv(path.join(ROOT, '.env'));
const PORT = Number(process.env.PORT || fileEnv.PORT || 8000);
const SUPABASE_URL = process.env.SUPABASE_URL || fileEnv.SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || fileEnv.SUPABASE_ANON_KEY || '';

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

function isBlockedPath(pathname) {
  const lower = pathname.toLowerCase();
  return (
    lower === '/.env' ||
    lower.startsWith('/.env.') ||
    lower.startsWith('/.git') ||
    lower === '/supabase' ||
    lower.startsWith('/supabase/') ||
    lower === '/api' ||
    lower.startsWith('/api/') ||
    lower === '/dev-server.js' ||
    lower === '/vercel.json' ||
    lower === '/package.json'
  );
}

const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  let pathname = decodeURIComponent(reqUrl.pathname);

  if (isBlockedPath(pathname)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  if (pathname === '/env.js') {
    const payload = JSON.stringify({
      SUPABASE_URL,
      SUPABASE_ANON_KEY
    });
    res.writeHead(200, {
      'Content-Type': 'application/javascript; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    res.end(`window.__ENV__ = ${payload};\n`);
    return;
  }

  if (pathname === '/') pathname = '/index.html';

  let filePath = path.resolve(ROOT, '.' + pathname);
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  // Support extensionless routes like /register or /card
  if (!fs.existsSync(filePath) && !path.extname(filePath)) {
    const htmlCandidate = `${filePath}.html`;
    if (fs.existsSync(htmlCandidate)) filePath = htmlCandidate;
  }

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not found');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, {
      'Content-Type': MIME_TYPES[ext] || 'application/octet-stream'
    });
    fs.createReadStream(filePath).pipe(res);
  });
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use. Stop your previous server (Ctrl+C) and run "npm start" again.`);
    process.exit(1);
  }
  throw err;
});

server.listen(PORT, () => {
  console.log(`AIYP server running at http://localhost:${PORT}`);
});
