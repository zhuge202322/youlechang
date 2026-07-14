import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { isLocale, locales } from "@/i18n/config";
import { buildAlternates, openGraphLocaleFor, siteUrl } from "@/lib/seo";
import "../globals.css";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

type LocaleLayoutProps = Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>;

export async function generateMetadata({ params }: LocaleLayoutProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "root" });
  const title = t("metadata.defaultTitle");
  const description = t("metadata.description");

  return {
    metadataBase: siteUrl,
    title: {
      default: title,
      template: t("metadata.titleTemplate", { title: "%s" }),
    },
    description,
    alternates: buildAlternates("/", locale),
    openGraph: {
      type: "website",
      title,
      description,
      locale: openGraphLocaleFor(locale),
      alternateLocale: locales
        .filter((supportedLocale) => supportedLocale !== locale)
        .map(openGraphLocaleFor),
    },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const [messages, t] = await Promise.all([
    getMessages({ locale }),
    getTranslations({ locale, namespace: "root" }),
  ]);
  const clientMessages = {
    root: messages.root,
    header: messages.header,
    languageSelector: messages.languageSelector,
    heroCarousel: messages.heroCarousel,
    faq: messages.faq,
    inquiryForm: messages.inquiryForm,
    productCatalog: messages.productCatalog,
    productCard: messages.productCard,
    productGallery: messages.productGallery,
    solutionCard: messages.solutionCard,
  };

  return (
    <html lang={locale}>
      <body>
        <NextIntlClientProvider messages={clientMessages}>
          <a className="skip-link" href="#main-content">{t("skipToContent")}</a>
          <Header />
          <main id="main-content">{children}</main>
          <Footer />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
