import type { Locale } from "../i18n/config.ts";
import { getContent } from "./content/index.ts";
import type { BlogArticle } from "./content/types.ts";

export type { BlogArticle, BlogSection } from "./content/types.ts";

export const articles = getContent("en").articles;

export function getArticles(locale: Locale): BlogArticle[] {
  return getContent(locale).articles;
}

export function getArticleBySlug(
  slug: string,
  locale: Locale = "en",
): BlogArticle | undefined {
  return getArticles(locale).find((article) => article.slug === slug);
}
