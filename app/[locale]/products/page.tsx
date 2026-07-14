import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";
import { Cta } from "@/components/cta";
import { ProductCatalog } from "@/components/product-catalog";
import { getProductCategories, getProducts } from "@/data/site";
import { isLocale } from "@/i18n/config";
import { buildLocalizedMetadata } from "@/lib/seo";

type ProductsPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: ProductsPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "products" });
  return buildLocalizedMetadata({
    locale,
    pathname: "/products",
    title: t("metadata.title"),
    description: t("metadata.description"),
  });
}

export default async function ProductsPage({ params }: ProductsPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "products" });
  const products = getProducts(locale);
  const categories = getProductCategories(locale);

  return <>
    <section className="page-hero compact container catalog-hero">
      <span className="eyebrow">{t("eyebrow")}</span>
      <h1>{t("title")}</h1>
      <p>{t("text")}</p>
    </section>
    <Suspense fallback={<div className="section container">{t("loading")}</div>}>
      <ProductCatalog products={products} categories={categories}/>
    </Suspense>
    <Cta/>
  </>;
}
