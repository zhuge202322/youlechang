import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";

export async function Cta() {
  const t = await getTranslations("cta");

  return <section className="cta container"><div className="cta-copy"><span className="eyebrow light">{t("eyebrow")}</span><h2>{t("title")}</h2><p>{t("description")}</p><div className="cta-points"><span><CheckCircle2/>{t("consultation")}</span><span><CheckCircle2/>{t("concept")}</span><span><CheckCircle2/>{t("export")}</span></div></div><Link className="button button-white" href="/inquiry">{t("button")} <ArrowRight/></Link></section>;
}
