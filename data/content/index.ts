import type { Locale } from "../../i18n/config.ts";
import {
  articleRecords,
  productCategoryRecords,
  productRecords,
  projectRecords,
  solutionRecords,
} from "../records.ts";
import { englishContent } from "./en.ts";
import { spanishContent } from "./es.ts";
import { frenchContent } from "./fr.ts";
import { russianContent } from "./ru.ts";
import type { LocalizedContent, ResolvedContent } from "./types.ts";

type ContentSource = LocalizedContent<
  (typeof productCategoryRecords)[number]["id"],
  (typeof productRecords)[number]["slug"],
  (typeof solutionRecords)[number]["slug"],
  (typeof projectRecords)[number]["id"],
  (typeof articleRecords)[number]["slug"]
>;

function resolveContent(content: ContentSource): ResolvedContent {
  return {
    productCategories: productCategoryRecords.map(({ id }) => ({
      id,
      label: content.productCategories[id],
    })),
    products: productRecords.map((record) => ({
      ...record,
      ...content.products[record.slug],
    })),
    solutions: solutionRecords.map((record) => ({
      ...record,
      ...content.solutions[record.slug],
    })),
    projects: projectRecords.map((record) => ({
      ...record,
      ...content.projects[record.id],
    })),
    articles: articleRecords.map((record) => ({
      ...record,
      ...content.articles[record.slug],
    })),
  };
}

const contentByLocale: Record<Locale, ResolvedContent> = {
  en: resolveContent(englishContent),
  fr: resolveContent(frenchContent),
  es: resolveContent(spanishContent),
  ru: resolveContent(russianContent),
};

export function getContent(locale: Locale): ResolvedContent {
  return contentByLocale[locale];
}

export type {
  BlogArticle,
  BlogSection,
  Product,
  Project,
  Solution,
} from "./types.ts";
