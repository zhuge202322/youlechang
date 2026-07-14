export const locales = ["en", "fr", "es", "ru"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export function isLocale(value: string | undefined): value is Locale {
  return locales.some((locale) => locale === value);
}

function splitPathSuffix(path: string) {
  const suffixIndex = path.search(/[?#]/);

  if (suffixIndex === -1) {
    return { pathname: path, suffix: "" };
  }

  return {
    pathname: path.slice(0, suffixIndex),
    suffix: path.slice(suffixIndex),
  };
}

export function stripLocalePrefix(path: string): string {
  const { pathname: rawPathname, suffix } = splitPathSuffix(path);
  const pathname = rawPathname.startsWith("/") ? rawPathname : `/${rawPathname}`;
  const prefix = pathname.split("/")[1];

  if (!isLocale(prefix)) {
    return `${pathname || "/"}${suffix}`;
  }

  const unprefixedPathname = pathname.slice(prefix.length + 1);
  const normalizedPathname =
    unprefixedPathname === "" || unprefixedPathname === "/"
      ? "/"
      : unprefixedPathname;

  return `${normalizedPathname}${suffix}`;
}

export function localizePath(path: string, locale: Locale): string {
  const unprefixedPath = stripLocalePrefix(path);
  const { pathname, suffix } = splitPathSuffix(unprefixedPath);

  if (locale === defaultLocale) {
    return unprefixedPath;
  }

  const localizedPathname = pathname === "/" ? `/${locale}` : `/${locale}${pathname}`;

  return `${localizedPathname}${suffix}`;
}
