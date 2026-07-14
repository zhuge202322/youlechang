import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { contact, getSolutions } from "@/data/site";
import { defaultLocale, isLocale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { Logo } from "./logo";

export async function Footer() {
  const requestedLocale = await getLocale();
  const locale = isLocale(requestedLocale) ? requestedLocale : defaultLocale;
  const t = await getTranslations("footer");
  const solutions = getSolutions(locale);

  return <footer className="footer">
    <div className="footer-top container">
      <div className="footer-brand"><Logo inverse/><p>{t("description")}</p></div>
      <div><h3>{t("exploreHeading")}</h3><Link href="/products">{t("productsLink")}</Link><Link href="/solutions">{t("solutionsLink")}</Link><Link href="/projects">{t("projectsLink")}</Link><Link href="/blog">{t("blogLink")}</Link><Link href="/about">{t("aboutLink")}</Link></div>
      <div><h3>{t("solutionsHeading")}</h3>{solutions.map(solution=><Link key={solution.slug} href={`/solutions/${solution.slug}`}>{solution.name}</Link>)}</div>
      <div><h3>{t("contactHeading")}</h3><a href={`mailto:${contact.email}`}><Mail/> {contact.email}</a><a href={`tel:${contact.phone.replace(/\s/g,"")}`}><Phone/> {contact.phone}</a><p className="footer-address"><MapPin/> {t("addressShort")}</p></div>
    </div>
    <div className="footer-bottom container"><span>{t("copyright", {year: new Date().getFullYear()})}</span><Link href="/inquiry">{t("talkToUs")} <ArrowUpRight/></Link></div>
  </footer>;
}
