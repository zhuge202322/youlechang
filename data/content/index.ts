import type { Locale } from "../../i18n/config.ts";
import {
  articleRecords,
  productCategoryRecords,
  productRecords,
  projectRecords,
  solutionRecords,
} from "../records.ts";
import { englishContent } from "./en.ts";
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
    productCategories: productCategoryRecords.map(
      ({ id }) => content.productCategories[id],
    ),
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
      area: `${record.areaM2} m²`,
    })),
    articles: articleRecords.map((record) => ({
      ...record,
      ...content.articles[record.slug],
    })),
  };
}

const contentByLocale: Partial<Record<Locale, ResolvedContent>> = {
  en: resolveContent(englishContent),
};

export function getContent(locale: Locale): ResolvedContent {
  const content = contentByLocale[locale];

  if (!content) {
    throw new Error(`Content is not available for locale "${locale}".`);
  }

  return content;
}

export type {
  BlogArticle,
  BlogSection,
  Product,
  Project,
  Solution,
} from "./types.ts";
