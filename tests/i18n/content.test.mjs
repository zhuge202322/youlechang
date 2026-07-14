import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

import { getContent } from "../../data/content/index.ts";
import {
  getProducts,
  getProjects,
  getSolutions,
} from "../../data/site.ts";
import {
  getArticleBySlug,
  getArticles,
} from "../../data/blog.ts";

const messagesUrl = new URL("../../messages/en.json", import.meta.url);

function assertNonEmptyString(value, path) {
  assert.equal(typeof value, "string", `${path} must be a string`);
  assert.notEqual(value.trim(), "", `${path} must not be empty`);
}

function assertUnique(values, label) {
  assert.equal(new Set(values).size, values.length, `${label} must be unique`);
}

function visitMessageLeaves(value, path = "messages") {
  assert.equal(
    typeof value,
    "object",
    `${path} must be an object with message leaves`,
  );
  assert.notEqual(value, null, `${path} must not be null`);
  assert.ok(!Array.isArray(value), `${path} must not be an array`);

  const entries = Object.entries(value);
  assert.ok(entries.length > 0, `${path} must not be empty`);

  for (const [key, child] of entries) {
    const childPath = `${path}.${key}`;

    if (typeof child === "string") {
      assertNonEmptyString(child, childPath);
      assert.doesNotMatch(child, /More languages coming soon/i, childPath);
      assert.doesNotMatch(
        child,
        /(?:\uFFFD|Â|Ã|â€|â€™|â€œ|â€¦|锟|虏|鈥)/,
        `${childPath} contains mojibake`,
      );
      continue;
    }

    visitMessageLeaves(child, childPath);
  }
}

test("English content exposes complete, unique localized records", () => {
  const content = getContent("en");

  assert.equal(content.products.length, 26);
  assert.equal(content.solutions.length, 6);
  assert.equal(content.projects.length, 4);
  assert.equal(content.articles.length, 3);

  assertUnique(content.products.map(({ slug }) => slug), "product slugs");
  assertUnique(content.products.map(({ code }) => code), "product codes");
  assertUnique(content.solutions.map(({ slug }) => slug), "solution slugs");
  assertUnique(content.solutions.map(({ code }) => code), "solution codes");
  assertUnique(content.projects.map(({ id }) => id), "project ids");
  assertUnique(content.articles.map(({ slug }) => slug), "article slugs");

  assert.deepEqual(
    content.productCategories.map(({ id }) => id),
    ["jumping", "climbing", "crawling", "swinging", "falling", "ball-pool", "balance"],
  );
  content.productCategories.forEach(({ label }, index) =>
    assertNonEmptyString(label, `productCategories[${index}].label`),
  );

  for (const [collectionName, records] of [
    ["products", content.products],
    ["solutions", content.solutions],
  ]) {
    for (const [index, record] of records.entries()) {
      for (const field of [
        "name",
        "category",
        "age",
        "venue",
        "size",
        "description",
      ]) {
        assertNonEmptyString(record[field], `${collectionName}[${index}].${field}`);
      }
    }
  }

  for (const [index, project] of content.projects.entries()) {
    for (const field of ["city", "country", "type"]) {
      assertNonEmptyString(project[field], `projects[${index}].${field}`);
    }
    assertNonEmptyString(project.id, `projects[${index}].id`);
    assert.equal(typeof project.areaM2, "number", `projects[${index}].areaM2`);
    assert.ok(project.areaM2 > 0, `projects[${index}].areaM2 must be positive`);
    assert.equal("area" in project, false, `projects[${index}] must not preformat area`);
    assertNonEmptyString(project.image, `projects[${index}].image`);
  }

  for (const [index, article] of content.articles.entries()) {
    for (const field of [
      "title",
      "category",
      "readTime",
      "excerpt",
      "heroAlt",
      "intro",
    ]) {
      assertNonEmptyString(article[field], `articles[${index}].${field}`);
    }

    assert.match(article.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.match(article.publishedAt, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(article.heroImage, /^\/images\/.+\.webp$/);
    assert.ok(article.sections.length > 0, `articles[${index}] needs sections`);

    for (const [sectionIndex, section] of article.sections.entries()) {
      assertNonEmptyString(
        section.heading,
        `articles[${index}].sections[${sectionIndex}].heading`,
      );
      assert.ok(
        section.paragraphs.length > 0,
        `articles[${index}].sections[${sectionIndex}] needs paragraphs`,
      );
      section.paragraphs.forEach((paragraph, paragraphIndex) =>
        assertNonEmptyString(
          paragraph,
          `articles[${index}].sections[${sectionIndex}].paragraphs[${paragraphIndex}]`,
        ),
      );
    }
  }
});

test("locale-aware accessors preserve English and reject unpopulated locales", () => {
  const content = getContent("en");

  assert.deepEqual(getProducts("en"), content.products);
  assert.deepEqual(getSolutions("en"), content.solutions);
  assert.deepEqual(getProjects("en"), content.projects);
  assert.deepEqual(getArticles("en"), content.articles);
  assert.deepEqual(
    getArticleBySlug(content.articles[0].slug, "en"),
    content.articles[0],
  );
  assert.equal(getArticleBySlug("missing-article", "en"), undefined);

  assert.throws(() => getContent("fr"), /content is not available/i);
  assert.throws(() => getProducts("es"), /content is not available/i);
  assert.throws(() => getArticles("ru"), /content is not available/i);
});

test("English messages cover every current page and shared component", async () => {
  const messages = JSON.parse(await readFile(messagesUrl, "utf8"));
  const expectedNamespaces = [
    "root",
    "common",
    "header",
    "languageSelector",
    "footer",
    "heroCarousel",
    "home",
    "about",
    "products",
    "productCatalog",
    "productCard",
    "productGallery",
    "productDetail",
    "solutions",
    "solutionCard",
    "solutionDetail",
    "projects",
    "blog",
    "article",
    "inquiry",
    "inquiryForm",
    "faq",
    "cta",
    "trustStrip",
  ];

  assert.deepEqual(Object.keys(messages).sort(), expectedNamespaces.sort());
  visitMessageLeaves(messages);
});
