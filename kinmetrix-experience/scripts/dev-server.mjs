import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const host = '127.0.0.1';
const port = Number(process.env.PORT || 4173);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../dist');

const types = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.glb': 'model/gltf-binary'
};

function safePath(urlPath) {
  const decoded = decodeURIComponent(urlPath.split('?')[0]);
  const rel = decoded.endsWith('/') ? `${decoded}index.html` : decoded;
  const normalized = path.normalize(rel).replace(/^(\.\.(\/|\\|$))+/, '');
  const abs = path.join(root, normalized);
  if (!abs.startsWith(root)) return null;
  return abs;
}

const server = http.createServer((req, res) => {
  const file = safePath(req.url || '/');
  if (!file) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  function sendFile(target) {
    const ext = path.extname(target).toLowerCase();
    fs.readFile(target, (readErr, data) => {
      if (readErr) {
        res.writeHead(readErr.code === 'ENOENT' ? 404 : 500);
        res.end(readErr.code === 'ENOENT' ? 'Not found' : 'Error');
        return;
      }
      res.writeHead(200, {'Content-Type': types[ext] || 'application/octet-stream'});
      res.end(data);
    });
  }

  fs.stat(file, (err, stat) => {
    if (!err && stat.isDirectory()) {
      sendFile(path.join(file, 'index.html'));
      return;
    }
    if (err || !stat.isFile()) {
      sendFile(path.join(root, 'index.html'));
      return;
    }
    sendFile(file);
  });
});

server.listen(port, host, () => {
  console.log(`Kinmetrix experience at http://${host}:${port}/`);
});