import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../out",
);
const port = Number(process.env.PORT ?? 3017);
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
if (basePath && !/^\/[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(basePath)) {
  throw new Error("Ongeldige NEXT_PUBLIC_BASE_PATH; gebruik hetzelfde pad als bij de build.");
}
const mime = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8",
  ".json": "application/json",
  ".woff2": "font/woff2",
};

try {
  await stat(path.join(root, "index.html"));
} catch {
  console.error("Geen productiebuild gevonden. Voer eerst npm run build uit.");
  process.exit(1);
}

const server = http.createServer(async (request, response) => {
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" });
    response.end();
    return;
  }
  let file;
  try {
    const url = new URL(request.url, "http://127.0.0.1");
    const pathname = decodeURIComponent(url.pathname);
    if (basePath && pathname === basePath) {
      response.writeHead(308, { Location: basePath + "/" + url.search });
      response.end();
      return;
    }
    if (basePath && !pathname.startsWith(basePath + "/")) {
      response.writeHead(404);
      response.end("Dit adres valt buiten de app.");
      return;
    }
    file = path.resolve(root, "." + (pathname.slice(basePath.length) || "/"));
    if (file !== root && !file.startsWith(root + path.sep))
      throw new Error("Invalid path");
  } catch {
    response.writeHead(400);
    response.end("Ongeldig adres.");
    return;
  }
  let status = 200;
  try {
    if ((await stat(file)).isDirectory()) file = path.join(file, "index.html");
    await stat(file);
  } catch {
    file = path.join(root, "404.html");
    status = 404;
  }
  try {
    const data = await readFile(file);
    response.writeHead(status, {
      "Content-Type": mime[path.extname(file)] ?? "application/octet-stream",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
    });
    response.end(request.method === "HEAD" ? undefined : data);
  } catch {
    response.writeHead(500);
    response.end("Deze pagina kon niet worden geladen.");
  }
});

server.listen(port, "127.0.0.1", () =>
  console.log(`Royal Skills Academy: http://127.0.0.1:${port}${basePath}/`),
);
server.on("error", (error) => {
  console.error(error.message);
  process.exitCode = 1;
});
for (const signal of ["SIGINT", "SIGTERM"])
  process.on(signal, () => server.close(() => process.exit(0)));
