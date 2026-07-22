// Samodzielny podgląd wariantu (zero zależności). Serwuje folder, w którym leży ten plik.
// Uruchomienie:  node serwer-lokalny.mjs [port]
import { createServer } from 'node:http';
import { stat, readFile } from 'node:fs/promises';
import { join, normalize, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const KATALOG = dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || process.argv[2] || 4173);
const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.webmanifest': 'application/manifest+json; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.txt': 'text/plain; charset=utf-8', '.ics': 'text/calendar; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.mp4': 'video/mp4' };

createServer(async (req, res) => {
  try {
    const u = decodeURIComponent((req.url || '/').split('?')[0]);
    let p = join(KATALOG, normalize(u).replace(/^([.][.][/\\])+/, ''));
    if (!p.startsWith(KATALOG)) { res.writeHead(403); res.end('403'); return; }
    let info = await stat(p).catch(() => null);
    if (info && info.isDirectory()) { p = join(p, 'index.html'); info = await stat(p).catch(() => null); }
    if (!info) { p = join(KATALOG, '404.html'); const c = await readFile(p).catch(() => null); res.writeHead(c ? 404 : 404, { 'Content-Type': 'text/html; charset=utf-8' }); res.end(c || '404'); return; }
    res.writeHead(200, { 'Content-Type': MIME[extname(p).toLowerCase()] || 'application/octet-stream' });
    res.end(await readFile(p));
  } catch { res.writeHead(500); res.end('500'); }
}).listen(PORT, () => console.log(`\n  Podglad dziala:  http://localhost:${PORT}\n  (zamknij okno, aby zatrzymac)\n`));
