import type { MetadataRoute } from "next";
import {
  articleRecords,
  productRecords,
  solutionRecords,
} from "@/data/records";
import { locales, localizePath, type Locale } from "@/i18n/config";
import { absoluteUrl, buildAlternates } from "@/lib/seo";

const staticPaths = [
  "/",
  "/about",
  "/products",
  "/solutions",
  "/projects",
  "/blog",
  "/inquiry",
];

const contentPaths = [
  ...productRecords.map(({ slug }) => `/products/${slug}`),
  ...solutionRecords.map(({ slug }) => `/solutions/${slug}`),
  ...articleRecords.map(({ slug }) => `/blog/${slug}`),
];

function sitemapEntry(pathname: string, locale: Locale): MetadataRoute.Sitemap[number] {
  const alternates = buildAlternates(pathname, locale);
  const languages = Object.fromEntries(
    Object.entries(alternates.languages).map(([language, path]) => [
      language,
      absoluteUrl(path),
    ]),
  );

  return {
    url: absoluteUrl(localizePath(pathname, locale)),
    lastModified: new Date(),
    changeFrequency: pathname.startsWith("/blog/") ? "monthly" : "weekly",
    priority: pathname === "/" ? 1 : pathname.includes("/") ? 0.8 : 0.7,
    alternates: { languages },
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [...staticPaths, ...contentPaths].flatMap((pathname) =>
    locales.map((locale) => sitemapEntry(pathname, locale)),
  );
}
