import { readFile, stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { dirname, extname, join, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createVietnameseTtsMiddleware } from './vite.vietnameseTtsProxy.js';

const projectRoot = dirname(fileURLToPath(import.meta.url));
const staticRoot = resolve(projectRoot, process.env.STATIC_DIR || 'dist/ho_so_vu_an_02');
const port = Number(process.env.PORT || 8080);
const host = process.env.HOST || '0.0.0.0';
const vietnameseTts = createVietnameseTtsMiddleware();

const contentTypes = {
  '.css': 'text/css; charset=utf-8',
  '.gif': 'image/gif',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.mp3': 'audio/mpeg',
  '.mjs': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.txt': 'text/plain; charset=utf-8',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
};

async function isFile(filePath) {
  try {
    return (await stat(filePath)).isFile();
  } catch {
    return false;
  }
}

async function isDirectory(filePath) {
  try {
    return (await stat(filePath)).isDirectory();
  } catch {
    return false;
  }
}

function safeStaticPath(urlPathname) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(urlPathname);
  } catch {
    return null;
  }

  if (decodedPath.includes('\0')) return null;
  const relativePath = decodedPath.replace(/^\/+/, '').replace(/\\/g, '/');
  const filePath = resolve(staticRoot, relativePath || 'index.html');
  if (filePath !== staticRoot && !filePath.startsWith(staticRoot + sep)) return null;
  return filePath;
}

async function sendFile(req, res, filePath, statusCode = 200) {
  const body = await readFile(filePath);
  const extension = extname(filePath).toLowerCase();
  const cacheControl = extension === '.html' ? 'no-cache' : 'public, max-age=3600';
  res.writeHead(statusCode, {
    'Content-Type': contentTypes[extension] || 'application/octet-stream',
    'Content-Length': body.length,
    'Cache-Control': cacheControl,
    'X-Content-Type-Options': 'nosniff',
  });
  res.end(req.method === 'HEAD' ? undefined : body);
}

async function serveStatic(req, res, requestUrl) {
  let filePath = safeStaticPath(requestUrl.pathname);
  if (filePath) {
    if (await isDirectory(filePath)) filePath = join(filePath, 'index.html');
    if (await isFile(filePath)) return sendFile(req, res, filePath);
  }

  if (!extname(requestUrl.pathname)) {
    const indexPath = join(staticRoot, 'index.html');
    if (await isFile(indexPath)) return sendFile(req, res, indexPath);
  }

  res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(req.method === 'HEAD' ? undefined : 'Không tìm thấy nội dung.');
}

const server = createServer(async (req, res) => {
  try {
    const requestUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

    if (requestUrl.pathname === '/api/vietnamese-tts') {
      if (req.method !== 'GET') {
        res.writeHead(405, { Allow: 'GET' });
        res.end();
        return;
      }
      await vietnameseTts(req, res);
      return;
    }

    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { Allow: 'GET, HEAD' });
      res.end();
      return;
    }

    await serveStatic(req, res, requestUrl);
  } catch (error) {
    console.error('[server]', error);
    if (!res.headersSent) res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Lỗi máy chủ.');
  }
});

server.listen(port, host, () => {
  console.log(`Hồ sơ vụ án 02 đang chạy tại http://${host}:${port}`);
  console.log(`Static root: ${staticRoot}`);
});

function shutdown() {
  server.close(() => process.exit(0));
}
process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);
