"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export function Logo({ inverse = false }: { inverse?: boolean }) {
  const t = useTranslations("root");

  return (
    <Link className={`logo ${inverse ? "logo-inverse" : ""}`} href="/" aria-label={t("brandHomeAria")}>
      <Image className="logo-image" src="/safefun-logo.png" alt={t("logoAlt")} width={1265} height={1265} priority />
      <span className="logo-word">Safe<span>Fun</span></span>
    </Link>
  );
}
