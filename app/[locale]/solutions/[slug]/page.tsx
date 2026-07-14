import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Cta } from "@/components/cta";
import { SolutionCard } from "@/components/solution-card";
import { getSolutions } from "@/data/site";
import { isLocale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { buildLocalizedMetadata } from "@/lib/seo";

type SolutionPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return getSolutions("en").map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: SolutionPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "solutionDetail" });
  const solutions = getSolutions(locale);
  const solution = solutions.find((item) => item.slug === slug);

  return buildLocalizedMetadata({
    locale,
    pathname: `/solutions/${slug}`,
    title: solution?.name ?? t("metadataFallbackTitle"),
    description: solution?.description,
  });
}

export default async function SolutionPage({ params }: SolutionPageProps) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const [t, common] = await Promise.all([
    getTranslations({ locale, namespace: "solutionDetail" }),
    getTranslations({ locale, namespace: "common" }),
  ]);
  const solutions = getSolutions(locale);
  const solution = solutions.find((item) => item.slug === slug);

  if (!solution) {
    notFound();
  }

  const relatedSolutions = solutions
    .filter((item) => item.slug !== solution.slug)
    .slice(0, 3);

  return (
    <>
      <section className="product-detail section container">
        <div className="gallery-main">
          <Image
            src={solution.image}
            alt={t("imageAlt", { name: solution.name })}
            fill
            priority
            quality={94}
            sizes="(max-width: 900px) 100vw, 55vw"
          />
        </div>

        <div className="product-info">
          <span className="eyebrow">{solution.category}</span>
          <h1>{solution.name}</h1>
          <div className="detail-facts">
            <span>
              <small>{t("facts.solutionCode")}</small>
              {solution.code}
            </span>
            <span>
              <small>{t("facts.ageRange")}</small>
              {solution.age}
            </span>
            <span>
              <small>{t("facts.scale")}</small>
              {solution.size}
            </span>
          </div>
          <div className="highlight-box">
            <h2>{t("highlightsTitle")}</h2>
            <p>{t("highlightsDescription", { description: solution.description })}</p>
            <div>
              <span>{t("customLayout")}</span>
              <span>{t("themeDesign")}</span>
              <span>{t("installationSupport")}</span>
            </div>
          </div>
          <Link className="button detail-quote" href="/inquiry">
            {common("requestTailoredQuote")}
          </Link>
        </div>
      </section>

      <section className="section container specs detail-specs">
        <div>
          <span className="eyebrow">{common("technicalOverview")}</span>
          <h2>{common("checkDetails")}</h2>
          <p>{t("specificationsText")}</p>
        </div>
        <dl>
          <div>
            <dt>{common("specifications.recommendedVenue")}</dt>
            <dd>{solution.venue}</dd>
          </div>
          <div>
            <dt>{common("specifications.ageRange")}</dt>
            <dd>{solution.age}</dd>
          </div>
          <div>
            <dt>{common("specifications.structure")}</dt>
            <dd>{common("specifications.structureValue")}</dd>
          </div>
          <div>
            <dt>{common("specifications.rawMaterials")}</dt>
            <dd>{common("specifications.rawMaterialsValue")}</dd>
          </div>
          <div>
            <dt>{common("specifications.designService")}</dt>
            <dd>{common("specifications.designServiceValue")}</dd>
          </div>
          <div>
            <dt>{common("specifications.installation")}</dt>
            <dd>{common("specifications.installationValue")}</dd>
          </div>
        </dl>
      </section>

      <section className="section container">
        <div className="section-row">
          <div className="section-heading">
            <span className="eyebrow">{t("relatedEyebrow")}</span>
            <h2>{common("moreWaysToPlay")}</h2>
          </div>
        </div>
        <div className="product-grid">
          {relatedSolutions.map((item) => (
            <SolutionCard key={item.slug} solution={item} />
          ))}
        </div>
      </section>

      <Cta />
    </>
  );
}
