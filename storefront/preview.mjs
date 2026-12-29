import http from "node:http";
import { readFile, mkdir, appendFile } from "node:fs/promises";
import { extname } from "node:path";
import { render, routes, sitemap } from "./theme.mjs";
const types = {
  ".css": "text/css",
  ".js": "text/javascript",
  ".woff2": "font/woff2",
  ".webp": "image/webp",
};
const privateDir = new URL("../data/private/", import.meta.url);
const port = Number(process.env.SIGNATURE_PORT || 4173);
const requests = new Set();
http
  .createServer(async (req, res) => {
    function send(body, status = 200, type = "text/html") {
      res.writeHead(status, {
        "Content-Type": type,
        "X-Robots-Tag": "noindex, nofollow",
        "Cache-Control":
          status === 200 && types[extname(path)]
            ? "public,max-age=600"
            : "no-store",
      });
      res.end(body);
    }
    const url = new URL(req.url, "http://localhost"),
      path = url.pathname;
    try {
      if (req.method === "POST") {
        if (
          path !== "/api/inbox" ||
          req.headers["content-type"] !== "application/json" ||
          req.headers.origin !== "http://" + req.headers.host
        )
          return send("", 403);
        let raw = "";
        req.setEncoding("utf8");
        for await (const chunk of req) {
          raw += chunk;
          if (raw.length > 12000) return send("", 413);
        }
        const data = JSON.parse(raw);
        if (
          !/^\S+@\S+\.\S+$/.test(data.email) ||
          data.website ||
          !["newsletter", "concierge"].includes(data.subject) ||
          (data.subject === "concierge" &&
            (!data.name?.trim() ||
              !data.message?.trim() ||
              !data.topic ||
              !data.consent))
        )
          return send("", 400);
        const key = data.email.toLowerCase();
        if (data.subject === "newsletter" && requests.has(key))
          return send("", 409);
        await mkdir(privateDir, { recursive: true });
        await appendFile(
          new URL(
            port === 4173 ? "inbox.jsonl" : "preview-test.jsonl",
            privateDir,
          ),
          JSON.stringify({ received: new Date(), data }) + "\n",
          { mode: 0o600 },
        );
        if (data.subject === "newsletter") requests.add(key);
        return send('{"success":true}', 200, "application/json");
      }
      if (path === "/career") {
        res.writeHead(301, { location: "/careers" });
        return res.end();
      }
      if (path === "/robots.txt")
        return send("User-agent: *\nDisallow: /", 200, "text/plain");
      if (path === "/sitemap.xml") return send(sitemap, 200, "application/xml");
      if (path === "/favicon.ico") return send("", 204);
      const type = types[extname(path)];
      if (type && /^\/[\w./-]+$/.test(path) && !path.includes("..")) {
        const local =
          ["/theme.css", "/ui.js"].includes(path) || path.startsWith("/media/");
        return send(
          await readFile(
            new URL((local ? "." : "../public") + path, import.meta.url),
          ),
          200,
          type,
        );
      }
      send(render(url), routes.includes(path) ? 200 : 404);
    } catch (e) {
      console.error(e.message);
      send(
        '<h1>Unable to load this page</h1><a href="/">Return home</a>',
        e.code === "ENOENT" ? 404 : 500,
      );
    }
  })
  .listen(port, "127.0.0.1", () => console.log("http://127.0.0.1:" + port));
