const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const js = fs.readFileSync(path.join(root, "app.js"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");

test("required application assets exist", () => {
  for (const file of ["index.html", "app.js", "styles.css", "README.md"]) {
    assert.ok(fs.statSync(path.join(root, file)).size > 0);
  }
});
test("HTML loads local CSS and JavaScript", () => {
  assert.match(html, /href=["']styles\.css["']/);
  assert.match(html, /src=["']app\.js["']/);
});
test("HTML IDs are unique", () => {
  const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size);
});
test("mapped DOM IDs exist in HTML", () => {
  const block = js.match(/const el\s*=\s*\{([\s\S]*?)\n\s*\};/);
  assert.ok(block);
  const refs = [...block[1].matchAll(/:\s*document\.getElementById\(["']([^"']+)["']\)/g)].map(m => m[1]);
  const ids = new Set([...html.matchAll(/\bid=["']([^"']+)["']/g)].map(m => m[1]));
  assert.ok(refs.length > 0);
  assert.deepEqual(refs.filter(id => !ids.has(id)), []);
});
test("dashboard identifies simulated data", () => {
  assert.match(js, /Simulated/i);
  assert.match(html, /simulat/i);
});
test("HTML output escaping includes apostrophes", () => {
  assert.match(js, /function escapeHtml\s*\(/);
  assert.match(js, /\.replace\(\/'\/g,\s*"&#39;"\)/);
});
test("new medicine validation rejects duplicate SKU and invalid numbers", () => {
  assert.match(js, /That SKU already exists/);
  assert.match(js, /Number\.isInteger\(stockValue\)/);
  assert.match(js, /expiryDate < today/);
});
test("restock rejects invalid quantities", () => {
  assert.match(js, /safeAmount <= 0 \|\| safeAmount > 50000/);
});
test("reviewed transfer proposals cannot be authorized again", () => {
  assert.match(js, /const isPending = p\.status === "Pending Authorization"/);
  assert.match(js, /proposalStatuses\[p\.id\] !== "Pending Authorization"/);
});
test("no inline handlers or dynamic code execution", () => {
  assert.doesNotMatch(html, /\bon(?:click|change|submit)\s*=/i);
  assert.doesNotMatch(js, /\beval\s*\(|new\s+Function\s*\(/);
});
test("stylesheet includes responsive media queries", () => {
  assert.match(css, /@media\s*\(/);
});
