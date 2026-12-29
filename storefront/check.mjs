import { routes, render } from "./theme.mjs";
import { existsSync } from "node:fs";
import assert from "node:assert/strict";
const base = "http://127.0.0.1:4173";
assert.equal(routes.length, 45);
for (const path of routes) {
  const html = render(new URL(path, base));
  assert.equal(html.match(/<h1>/g)?.length, 1, path);
  if (path === "/") assert.equal(html.match(/<section /g).length, 8);
  for (const [, v] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const dest = new URL(v, base);
    if (dest.origin !== base) continue;
    const u = dest.pathname;
    assert(
      routes.includes(u) ||
        existsSync("public" + u) ||
        existsSync("storefront" + u),
      path + " -> " + u,
    );
  }
}
console.log(routes.length + " routes verified");
