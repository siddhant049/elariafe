// Local preview of the production build that behaves like Vercel:
// serve the exact file, else <path>/index.html (prerendered page), else spa.html.
// Usage: npm run build && npm run preview   ->  http://localhost:4173
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../dist");
const port = Number(process.env.PORT) || 4173;
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css",
  ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".svg": "image/svg+xml",
  ".mp4": "video/mp4", ".webp": "image/webp", ".xml": "application/xml", ".txt": "text/plain",
};

const resolveFile = (urlPath) => {
  const candidates = [
    path.join(dist, urlPath),
    path.join(dist, urlPath, "index.html"),
    path.join(dist, "spa.html"),
  ];
  return candidates.find(
    (file) => file.startsWith(dist) && fs.existsSync(file) && fs.statSync(file).isFile()
  );
};

http
  .createServer((req, res) => {
    const urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
    const file = resolveFile(urlPath);
    if (!file) {
      res.writeHead(404).end("Not found - run `npm run build` first");
      return;
    }
    res.writeHead(200, { "content-type": types[path.extname(file)] || "application/octet-stream" });
    fs.createReadStream(file).pipe(res);
  })
  .listen(port, "0.0.0.0", () => console.log(`Preview: http://localhost:${port}`));
