import type { Metadata } from "next";
import type { Locale } from "../i18n/config.ts";
import { localizePath, locales } from "../i18n/config.ts";

export const siteUrl = new URL("https://www.safefun.com.cn");

const openGraphLocales: Record<Locale, string> = {
  en: "en_US",
  fr: "fr_FR",
  es: "es_ES",
  ru: "ru_RU",
};

export function openGraphLocaleFor(locale: Locale): string {
  return openGraphLocales[locale];
}

export function buildLocalizedMetadata({
  locale,
  pathname,
  title,
  description,
  articlePublishedTime,
}: {
  locale: Locale;
  pathname: string;
  title: string;
  description?: string;
  articlePublishedTime?: string;
}): Metadata {
  const localeMetadata = {
    locale: openGraphLocaleFor(locale),
    alternateLocale: locales
      .filter((supportedLocale) => supportedLocale !== locale)
      .map(openGraphLocaleFor),
  };
  const openGraph = articlePublishedTime
    ? {
        ...localeMetadata,
        type: "article" as const,
        publishedTime: articlePublishedTime,
        title,
        description,
      }
    : {
        ...localeMetadata,
        type: "website" as const,
        title,
        description,
      };

  return {
    title,
    description,
    alternates: buildAlternates(pathname, locale),
    openGraph,
  };
}

export function buildAlternates(pathname: string, locale: Locale) {
  const languages = Object.fromEntries(
    locales.map((supportedLocale) => [
      supportedLocale,
      localizePath(pathname, supportedLocale),
    ]),
  ) as Record<Locale, string>;
  const englishPath = localizePath(pathname, "en");

  return {
    canonical: localizePath(pathname, locale),
    languages: {
      ...languages,
      "x-default": englishPath,
    },
  };
}

export function absoluteUrl(pathname: string): string {
  return new URL(pathname, siteUrl).toString();
}
