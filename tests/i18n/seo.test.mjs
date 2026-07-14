import assert from "node:assert/strict";
import test from "node:test";

import {
  buildAlternates,
  openGraphLocaleFor,
  siteUrl,
} from "../../lib/seo.ts";

test("SEO alternates use unprefixed English and prefixed translations", () => {
  const path = "/products/modular-trampoline-play-zone";
  const alternates = buildAlternates(path, "fr");

  assert.equal(alternates.canonical, `/fr${path}`);
  assert.deepEqual(alternates.languages, {
    en: path,
    fr: `/fr${path}`,
    es: `/es${path}`,
    ru: `/ru${path}`,
    "x-default": path,
  });
  assert.equal(Object.values(alternates.languages).some((value) => value.startsWith("/en/")), false);
});

test("root alternates never emit a trailing or duplicate English prefix", () => {
  assert.deepEqual(buildAlternates("/", "en"), {
    canonical: "/",
    languages: { en: "/", fr: "/fr", es: "/es", ru: "/ru", "x-default": "/" },
  });
});

test("site and Open Graph locales are stable", () => {
  assert.equal(siteUrl.origin, "https://www.safefun.com.cn");
  assert.equal(openGraphLocaleFor("en"), "en_US");
  assert.equal(openGraphLocaleFor("fr"), "fr_FR");
  assert.equal(openGraphLocaleFor("es"), "es_ES");
  assert.equal(openGraphLocaleFor("ru"), "ru_RU");
});
