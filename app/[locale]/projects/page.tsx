import type { Metadata } from "next";
import { ArrowUpRight, Globe2 } from "lucide-react";
import Image from "next/image";
import { Cta } from "@/components/cta";
import { TrustStrip } from "@/components/trust-strip";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { getProjects } from "@/data/site";
import { isLocale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { buildLocalizedMetadata } from "@/lib/seo";

type ProjectsPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: ProjectsPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "projects" });
  return buildLocalizedMetadata({
    locale,
    pathname: "/projects",
    title: t("metadataTitle"),
    description: t("text"),
  });
}

export default async function ProjectsPage({ params }: ProjectsPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "projects" });
  const projects = getProjects(locale);
  const formatArea = new Intl.NumberFormat(locale).format;

  return <>
    <section className="projects-hero">
      <div className="container">
        <div>
          <span className="eyebrow">{t("eyebrow")}</span>
          <h1>{t("title")}</h1>
          <p>{t("text")}</p>
          <div className="hero-stats"><span><b>{t("experienceValue")}</b>{t("experienceLabel")}</span><span><b>{t("supportValue")}</b>{t("supportLabel")}</span></div>
        </div>
        <div className="globe-card"><Globe2/><span>{t("globeCity")}</span><i/><i/><i/><p>{t("globeLineOne")}<br/>{t("globeLineTwo")}</p></div>
      </div>
    </section>
    <TrustStrip/>
    <section className="section container">
      <div className="projects-grid">{projects.map((project, index) => <article key={project.id} className={index === 0 ? "featured-project" : ""}>
        <div><Image src={project.image} alt={t("imageAlt", { type: project.type, city: project.city })} fill sizes={index === 0 ? "100vw" : "50vw"}/></div>
        <section><span>{project.country}</span><h3>{project.city}</h3><p>{project.type}</p><dl><dt>{t("areaLabel")}</dt><dd>{formatArea(project.areaM2)} m{"\u00B2"}</dd><dt>{t("serviceLabel")}</dt><dd>{t("serviceValue")}</dd></dl><Link href="/inquiry">{t("buildSimilar")} <ArrowUpRight/></Link></section>
      </article>)}</div>
    </section>
    <Cta/>
  </>;
}
