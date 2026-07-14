import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Cta } from "@/components/cta";
import { SolutionCard } from "@/components/solution-card";
import { getSolutions } from "@/data/site";
import { isLocale } from "@/i18n/config";
import { buildLocalizedMetadata } from "@/lib/seo";

type SolutionsPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: SolutionsPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "solutions" });
  return buildLocalizedMetadata({
    locale,
    pathname: "/solutions",
    title: t("metadata.title"),
    description: t("metadata.description"),
  });
}

export default async function SolutionsPage({ params }: SolutionsPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "solutions" });
  const solutions = getSolutions(locale);

  return (
    <>
      <section className="page-hero compact container solutions-hero">
        <span className="eyebrow">{t("eyebrow")}</span>
        <h1>{t("title")}</h1>
        <p>{t("text")}</p>
      </section>

      <section className="section container solutions-list">
        <div className="product-grid">
          {solutions.map((solution) => (
            <SolutionCard key={solution.slug} solution={solution} />
          ))}
        </div>
      </section>

      <Cta />
    </>
  );
}
