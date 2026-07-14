import { BadgeCheck, Factory, Globe2, PencilRuler } from "lucide-react";
import { getTranslations } from "next-intl/server";

const proofPoints = [
  { icon: BadgeCheck, valueKey: "experienceValue", labelKey: "experienceLabel" },
  { icon: Factory, valueKey: "factoryValue", labelKey: "factoryLabel" },
  { icon: PencilRuler, valueKey: "fitValue", labelKey: "fitLabel" },
  { icon: Globe2, valueKey: "supportValue", labelKey: "supportLabel" },
] as const;

export async function TrustStrip() {
  const t = await getTranslations("trustStrip");

  return <aside className="trust-strip" aria-label={t("ariaLabel")}>
    <div className="container trust-strip-grid">
      {proofPoints.map(({ icon: Icon, valueKey, labelKey }) => <div className="trust-point" key={valueKey}>
        <span className="trust-icon"><Icon/></span>
        <span><b>{t(valueKey)}</b><small>{t(labelKey)}</small></span>
      </div>)}
    </div>
  </aside>;
}
