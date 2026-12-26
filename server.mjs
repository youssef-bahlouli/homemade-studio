// Production server for the built site. Node standard library only.
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./dist/studio/browser/', import.meta.url));
const port = Number(process.env.PORT) || 4300;

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.zip': 'application/zip',
  '.apk': 'application/vnd.android.package-archive',
};

const info = async (path) => {
  const s = await stat(path).catch(() => null);
  return s?.isFile() ? s : null;
};

const server = createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('X-Frame-Options', 'DENY');

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }

  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  } catch {
    res.writeHead(400).end();
    return;
  }

  let file = join(root, pathname);
  if (pathname.includes('\0') || !(file + sep).startsWith(root)) {
    res.writeHead(400).end();
    return;
  }

  let found = await info(file);
  if (!found) {
    // A missing file is a 404; any other address is a page of the app.
    if (extname(pathname)) {
      res.writeHead(404, { 'Content-Type': 'text/plain' }).end('Not found');
      return;
    }
    file = join(root, 'index.html');
    found = await info(file);
    if (!found) {
      res.writeHead(503, { 'Content-Type': 'text/plain' }).end('Run "npm run build" first.');
      return;
    }
  }

  const download = pathname.startsWith('/downloads/');
  const hashed = /-[\w-]{8}\.(js|css|woff2)$/.test(file);
  const headers = {
    'Content-Type': TYPES[extname(file).toLowerCase()] ?? 'application/octet-stream',
    'Cache-Control': hashed ? 'public, max-age=31536000, immutable' : 'no-cache',
    'Last-Modified': found.mtime.toUTCString(),
  };

  if (!hashed && Date.parse(req.headers['if-modified-since']) >= Math.floor(found.mtimeMs / 1000) * 1000) {
    res.writeHead(304, headers).end();
    return;
  }

  let status = 200;
  let range;
  if (download) {
    headers['Content-Disposition'] = 'attachment';
    headers['Accept-Ranges'] = 'bytes';
    // Ranges let a phone resume an interrupted download.
    const match = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range ?? '');
    if (match) {
      const start = Number(match[1]);
      const end = Math.min(match[2] ? Number(match[2]) : Infinity, found.size - 1);
      if (start > end) {
        res.writeHead(416, { 'Content-Range': `bytes */${found.size}` }).end();
        return;
      }
      range = { start, end };
      status = 206;
      headers['Content-Range'] = `bytes ${start}-${end}/${found.size}`;
    }
  } else {
    const accepts = req.headers['accept-encoding'] ?? '';
    for (const [name, ext] of [['br', '.br'], ['gzip', '.gz']]) {
      const packed = accepts.includes(name) && (await info(file + ext));
      if (packed) {
        file += ext;
        found = packed;
        headers['Content-Encoding'] = name;
        break;
      }
    }
    headers['Vary'] = 'Accept-Encoding';
  }

  headers['Content-Length'] = range ? range.end - range.start + 1 : found.size;
  res.writeHead(status, headers);
  if (req.method === 'HEAD') {
    res.end();
    return;
  }
  createReadStream(file, range).on('error', () => res.destroy()).pipe(res);
});

server.listen(port, () => console.log(`Studio is running on http://localhost:${port}`));
