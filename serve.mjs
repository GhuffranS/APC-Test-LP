import { createServer } from "node:http";
import { stat, createReadStream } from "node:fs";
import { join, extname, normalize } from "node:path";

const root = process.cwd();
const port = 3000;

const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon"
};

function resolveFilePath(urlPath) {
  const safePath = normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, "");
  const basePath = safePath === "/" ? "/index.html" : safePath;
  return join(root, basePath);
}

const server = createServer((req, res) => {
  const requestedPath = req.url ?? "/";
  const filePath = resolveFilePath(requestedPath);

  stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.statusCode = 404;
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.end("Not Found");
      return;
    }

    const ext = extname(filePath).toLowerCase();
    res.setHeader("Content-Type", mimeTypes[ext] ?? "application/octet-stream");
    createReadStream(filePath).pipe(res);
  });
});

server.listen(port, () => {
  // eslint-disable-next-line no-console
  console.log(`Serving ${root} at http://localhost:${port}`);
});
