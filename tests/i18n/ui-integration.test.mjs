import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

const root = process.cwd();

async function source(relativePath) {
  return readFile(path.join(root, relativePath), "utf8");
}

async function tsxFiles(directory) {
  const entries = await readdir(path.join(root, directory), { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const relative = path.join(directory, entry.name);
    return entry.isDirectory() ? tsxFiles(relative) : relative.endsWith(".tsx") ? [relative] : [];
  }));
  return files.flat();
}

test("language selector exposes and navigates all configured locales", async () => {
  const selector = await source("components/language-selector.tsx");

  assert.doesNotMatch(selector, /More languages coming soon/);
  assert.match(selector, /locales\.map/);
  assert.match(selector, /useLocale/);
  assert.match(selector, /usePathname/);
  assert.match(selector, /useRouter/);
  assert.match(selector, /router\.replace/);
  assert.doesNotMatch(selector, /role="menu"/);
  assert.doesNotMatch(selector, /role="menuitem"/);
  assert.match(selector, /role="group"/);
});

test("language menu separates default, hover, and active states", async () => {
  const css = await source("app/globals.css");

  assert.match(css, /\.language-menu button\{[^}]*background:transparent/);
  assert.match(css, /\.language-menu button:hover,\.language-menu button:focus-visible\{[^}]*background:var\(--blue-soft\)/);
  assert.match(css, /\.language-menu button\[aria-current="true"\]\{[^}]*background:#e3f3fa/);
});

test("client provider receives only client translation namespaces", async () => {
  const layout = await source("app/[locale]/layout.tsx");

  assert.match(layout, /clientMessages/);
  assert.match(layout, /messages=\{clientMessages\}/);
  assert.doesNotMatch(layout, /messages=\{messages\}/);
});

test("all application links use locale-aware navigation", async () => {
  const files = [
    ...(await tsxFiles("app/[locale]")),
    ...(await tsxFiles("components")),
  ];

  const offenders = [];
  for (const file of files) {
    if ((await source(file)).includes('from "next/link"')) offenders.push(file);
  }

  assert.deepEqual(offenders, [], `next/link bypasses locale routing in: ${offenders.join(", ")}`);
});
