import type { Metadata } from "next";
import { CheckCircle2, HeartHandshake, Lightbulb, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Cta } from "@/components/cta";
import { isLocale } from "@/i18n/config";
import { buildLocalizedMetadata } from "@/lib/seo";

const factory = "/images/factory-exterior.webp";
const cnc = "/images/factory-cnc.webp";

type AboutPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "about" });
  return buildLocalizedMetadata({
    locale,
    pathname: "/about",
    title: t("metadataTitle"),
    description: t("hero.text"),
  });
}

export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "about" });

  return <>
    <section className="about-hero container">
      <div><span className="eyebrow">{t("hero.eyebrow")}</span><h1>{t("hero.title")}</h1><p>{t("hero.text")}</p></div>
      <div className="about-image"><Image src={factory} alt={t("hero.imageAlt")} fill priority sizes="50vw"/><span><b>{t("hero.statValue")}</b> {t("hero.statLabel")}</span></div>
    </section>
    <section className="section story container">
      <div><span className="eyebrow">{t("story.eyebrow")}</span><h2>{t("story.title")}</h2></div>
      <div><p className="lead">{t("story.lead")}</p><p>{t("story.text")}</p></div>
    </section>
    <section className="section surface">
      <div className="container"><div className="section-heading center"><span className="eyebrow">{t("values.eyebrow")}</span><h2>{t("values.title")}</h2></div><div className="values-grid"><article><Lightbulb/><h3>{t("values.curious.title")}</h3><p>{t("values.curious.text")}</p></article><article><ShieldCheck/><h3>{t("values.responsible.title")}</h3><p>{t("values.responsible.text")}</p></article><article><HeartHandshake/><h3>{t("values.service.title")}</h3><p>{t("values.service.text")}</p></article></div></div>
    </section>
    <section className="section factory-feature container">
      <div><Image src={cnc} alt={t("factory.imageAlt")} fill sizes="50vw"/></div>
      <div><span className="eyebrow">{t("factory.eyebrow")}</span><h2>{t("factory.title")}</h2><p>{t("factory.text")}</p><ul><li><CheckCircle2/>{t("factory.coordination")}</li><li><CheckCircle2/>{t("factory.customization")}</li><li><CheckCircle2/>{t("factory.export")}</li></ul></div>
    </section>
    <Cta/>
  </>;
}
