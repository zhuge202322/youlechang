# SafeFun Multilingual Site Design

## Goal

Turn the existing English SafeFun website into a complete English, French, Spanish, and Russian site. Every user-visible page, content record, accessibility label, form state, and SEO field must be localized, with a reliable language switcher that keeps visitors on the equivalent page.

## Confirmed URL Model

- English remains the default and keeps every current URL, such as `/products` and `/products/modular-trampoline-play-zone`.
- French uses `/fr`, Spanish uses `/es`, and Russian uses `/ru`.
- Product, solution, and article slugs remain stable across languages so equivalent pages have predictable alternate URLs.
- `/en/...` redirects to the canonical unprefixed English URL.
- Unprefixed URLs always mean English. The site does not automatically redirect based on browser language.

## Architecture

Use `next-intl` with an `app/[locale]` route tree, `localePrefix: "as-needed"`, and a Next.js 16 root `proxy.ts`. The proxy internally resolves unprefixed English routes while exposing the current English URLs, and it excludes Next.js assets, public files, images, and future API endpoints.

Centralize locale definitions, validation, pathname generation, and navigation helpers under `i18n/`. Server pages set the request locale so all four language variants remain statically generated. Invalid locale segments and unknown content slugs return 404 responses.

All internal links use locale-aware navigation helpers. The language selector replaces only the current locale, preserves the current product, solution, or article slug, and retains query parameters and hash fragments. Language names appear in their native forms: English, Français, Español, and Русский.

## Translation Data Boundaries

Keep stable identifiers separate from translated copy. Product and solution slugs, SKU codes, image paths, contact details, dates, and numeric values remain locale-neutral. Product names, category labels, venue labels, descriptions, project names, countries, and all editorial content become locale-specific.

Use typed locale content modules for the 26 products, 6 solutions, 4 projects, and 3 full blog articles. Use `next-intl` messages for page copy, shared components, navigation, forms, validation states, metadata labels, accessibility strings, and complete message templates such as result counts. This avoids sentence fragments that break French, Spanish, or Russian grammar.

The English source is polished where it currently contains obvious errors or inconsistent terminology. French, Spanish, and Russian translations use professional B2B language for playground buyers and operators, not literal word-for-word output. `SafeFun`, the legal company name, SKU codes, Alicia Huang, email, and telephone details remain unchanged. Image alt text and ARIA labels are translated.

## Page Coverage

Localization covers the home, About, Products, Product Detail, Solutions, Solution Detail, Projects, Blog, all three Blog Article pages, and Inquiry pages. It also covers the Header, Footer, Logo links, hero carousel, CTA, trust strip, product catalog search and filters, cards, gallery controls, FAQ, inquiry form, success state, loading text, empty states, and mobile navigation.

Product search runs against the active language. Category query values remain stable identifiers while visible category labels are translated. Dates, read times, result counts, and measurement text use locale-aware formatting. The inquiry form keeps stable submitted values while displaying localized choices and labels.

## SEO

Every page generates localized titles and descriptions. Dynamic product, solution, and article metadata comes from the active locale content. Canonical URLs use unprefixed English and prefixed French, Spanish, and Russian paths.

Each equivalent page emits reciprocal `hreflang` alternates for `en`, `fr`, `es`, `ru`, and `x-default`. The HTML `lang` attribute, Open Graph locale, article dates, sitemap entries, and accessible document labels match the active locale. A sitemap lists all supported locale and slug combinations without emitting `/en` canonicals.

## Error Handling

Unsupported locale segments and unknown slugs return the normal 404 path. Translation catalogs are statically typed and checked for key parity so a missing translation fails tests rather than silently falling back to English. Route helpers reject unsupported locales. The selector closes after navigation and remains keyboard accessible.

## Testing And Acceptance

Add focused automated tests before implementation for locale validation, canonical path generation, translation-key parity, and complete localized content coverage. Tests verify all 26 products, 6 solutions, 4 projects, and 3 articles exist in every locale.

The production build must generate every expected locale-page combination and pass ESLint and TypeScript checks. Live verification on port 4007 checks English plus `/fr`, `/es`, and `/ru`, language switching on static and dynamic pages, localized metadata, query preservation, missing-route behavior, and absence of English UI leakage. Desktop and mobile visual checks confirm that longer French, Spanish, and Russian strings do not overflow the header, cards, buttons, form, or footer.

## Non-Goals

- No localized slugs in this version.
- No automatic browser-language redirect.
- No translation CMS or external translation API.
- No inquiry backend or unrelated visual redesign.
