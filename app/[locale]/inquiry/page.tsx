import type { Metadata } from "next";
import { CalendarRange, LayoutTemplate, Mail, MapPin, Phone, UsersRound } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Faq } from "@/components/faq";
import { InquiryForm } from "@/components/inquiry-form";
import { TrustStrip } from "@/components/trust-strip";
import { contact } from "@/data/site";
import { isLocale } from "@/i18n/config";
import { buildLocalizedMetadata } from "@/lib/seo";

type InquiryPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: InquiryPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "inquiry" });
  return buildLocalizedMetadata({
    locale,
    pathname: "/inquiry",
    title: t("metadataTitle"),
    description: t("heroText"),
  });
}

export default async function InquiryPage({ params }: InquiryPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "inquiry" });

  return <>
    <section className="inquiry-hero container">
      <div><span className="eyebrow light">{t("heroEyebrow")}</span><h1>{t("heroTitle")}</h1><p>{t("heroText")}</p></div>
      <aside className="inquiry-brief" aria-label={t("briefAria")}>
        <span>{t("briefEyebrow")}</span>
        <ul>
          <li><LayoutTemplate/><div><b>{t("spaceTitle")}</b><small>{t("spaceText")}</small></div></li>
          <li><UsersRound/><div><b>{t("audienceTitle")}</b><small>{t("audienceText")}</small></div></li>
          <li><CalendarRange/><div><b>{t("directionTitle")}</b><small>{t("directionText")}</small></div></li>
        </ul>
      </aside>
    </section>
    <TrustStrip/>
    <section className="inquiry-layout section container">
      <aside>
        <span className="eyebrow">{t("contactEyebrow")}</span><h2>{t("contactTitle")}</h2><p>{t("contactText")}</p>
        <a href={`mailto:${contact.email}`}><span><Mail/></span><div><small>{t("emailLabel")}</small><b>{contact.email}</b></div></a>
        <a href={`tel:${contact.phone.replace(/\s/g, "")}`}><span><Phone/></span><div><small>{t("phoneLabel", { name: contact.person })}</small><b>{contact.phone}</b></div></a>
        <div className="address-card"><MapPin/><div><small>{t("addressLabel")}</small><b>{contact.address}</b></div></div>
        <div className="inquiry-next"><span>{t("nextEyebrow")}</span><ol>
          <li><b>01</b><p>{t("nextReview")}</p></li>
          <li><b>02</b><p>{t("nextDirection")}</p></li>
          <li><b>03</b><p>{t("nextProposal")}</p></li>
        </ol></div>
      </aside>
      <InquiryForm/>
    </section>
    <section className="section surface"><div className="container faq-layout"><div><span className="eyebrow">{t("faqEyebrow")}</span><h2>{t("faqTitle")}</h2><p>{t("faqText")}</p></div><Faq/></div></section>
  </>;
}
