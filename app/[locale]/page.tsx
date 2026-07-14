import { ArrowRight, Building2, Clock3, Factory, Headphones, Hotel, PackageCheck, Palette, School, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { HeroCarousel } from "@/components/hero-carousel";
import { SectionHeading } from "@/components/section-heading";
import { SolutionCard } from "@/components/solution-card";
import { getProjects, getSolutions } from "@/data/site";
import { isLocale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";

type HomePageProps = {
  params: Promise<{ locale: string }>;
};

export default async function Home({ params }: HomePageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "home" });
  const solutions = getSolutions(locale);
  const projects = getProjects(locale);
  const venues = [
    { icon: Building2, title: t("venues.family.title"), text: t("venues.family.text") },
    { icon: ShoppingBag, title: t("venues.retail.title"), text: t("venues.retail.text") },
    { icon: Hotel, title: t("venues.resorts.title"), text: t("venues.resorts.text") },
    { icon: School, title: t("venues.schools.title"), text: t("venues.schools.text") },
  ];
  const promisePoints = [
    { icon: Headphones, title: t("promise.service.title"), text: t("promise.service.text") },
    { icon: Factory, title: t("promise.pricing.title"), text: t("promise.pricing.text") },
    { icon: PackageCheck, title: t("promise.quality.title"), text: t("promise.quality.text") },
    { icon: Palette, title: t("promise.design.title"), text: t("promise.design.text") },
    { icon: Clock3, title: t("promise.logistics.title"), text: t("promise.logistics.text") },
  ];
  const processSteps = [
    { title: t("process.discover.title"), text: t("process.discover.text") },
    { title: t("process.design.title"), text: t("process.design.text") },
    { title: t("process.manufacture.title"), text: t("process.manufacture.text") },
    { title: t("process.deliver.title"), text: t("process.deliver.text") },
  ];

  return <>
    <HeroCarousel/>

    <section className="intro section container">
      <SectionHeading eyebrow={t("promise.eyebrow")} title={t("promise.title")} text={t("promise.description")} align="center"/>
      <div className="benefit-grid promise-grid">
        {promisePoints.map(({icon: Icon, title, text}) => <article key={title}><Icon/><h3>{title}</h3><p>{text}</p></article>)}
      </div>
    </section>

    <section className="section surface">
      <div className="container">
        <div className="section-row"><SectionHeading eyebrow={t("solutions.eyebrow")} title={t("solutions.title")} text={t("solutions.text")}/><Link className="text-link" href="/solutions">{t("solutions.viewAll")} <ArrowRight/></Link></div>
        <div className="product-grid">{solutions.map(solution => <SolutionCard key={solution.slug} solution={solution}/>)}</div>
        <div className="venue-band"><div className="venue-band-intro"><span>{t("venueBand.eyebrow")}</span><h3>{t("venueBand.title")}</h3></div><div className="venue-band-grid">{venues.map(({icon:Icon,title,text}) => <article key={title}><Icon/><div><b>{title}</b><p>{text}</p></div></article>)}</div></div>
      </div>
    </section>

    <section className="section process container">
      <div className="process-visual"><Image src={projects[0].image} alt={t("process.imageAlt")} fill sizes="(max-width: 800px) 100vw, 50vw"/></div>
      <div><SectionHeading eyebrow={t("process.eyebrow")} title={t("process.title")} text={t("process.text")}/><ol className="steps">{processSteps.map(({title, text}, index) => <li key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}</ol></div>
    </section>
  </>;
}
