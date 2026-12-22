// Local preview. Not needed on hPanel.
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
const root = join(import.meta.dirname, '..'), port = process.env.PORT || 4321
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' }
createServer(async (req, res) => {
  let p = join(root, normalize(decodeURIComponent(req.url.split('?')[0])))
  try { if ((await stat(p)).isDirectory()) p = join(p, 'index.html'); const b = await readFile(p); res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream', 'cache-control': 'no-store' }); res.end(b) }
  catch { res.writeHead(404, { 'content-type': types['.html'] }); res.end(await readFile(join(root, '404.html'))) }
}).listen(port, '127.0.0.1', () => console.log('http://localhost:' + port))
