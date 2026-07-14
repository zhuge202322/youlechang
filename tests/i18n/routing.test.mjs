import assert from "node:assert/strict";
import test from "node:test";

import {
  locales,
  localizePath,
  stripLocalePrefix,
} from "../../i18n/config.ts";

test("supports exactly the configured locales", () => {
  assert.deepEqual(locales, ["en", "fr", "es", "ru"]);
});

test("keeps English paths unprefixed", () => {
  assert.equal(localizePath("/products", "en"), "/products");
});

test("prefixes paths for every translated locale", () => {
  assert.equal(localizePath("/products", "fr"), "/fr/products");
  assert.equal(localizePath("/products", "es"), "/es/products");
  assert.equal(localizePath("/products", "ru"), "/ru/products");
});

test("strips locale prefixes, including localized roots", () => {
  assert.equal(stripLocalePrefix("/en/products"), "/products");
  assert.equal(stripLocalePrefix("/fr/blog/post"), "/blog/post");
  assert.equal(stripLocalePrefix("/es"), "/");
  assert.equal(stripLocalePrefix("/ru/"), "/");
});

test("does not double-prefix an already localized path", () => {
  const localized = localizePath("/products", "fr");

  assert.equal(localizePath(localized, "fr"), "/fr/products");
  assert.equal(localizePath("/fr/products", "es"), "/es/products");
  assert.equal(localizePath("/fr/products", "en"), "/products");
});
