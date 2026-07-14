"use client";

import { ArrowUpRight, LayoutTemplate } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { Solution } from "@/data/site";
import { Link } from "@/i18n/navigation";

type SolutionCardProps = {
  solution: Solution;
};

export function SolutionCard({ solution }: SolutionCardProps) {
  const t = useTranslations("solutionCard");

  return (
    <Link
      className="product-card"
      href={`/solutions/${solution.slug}`}
      aria-label={t("exploreAria", {name: solution.name})}
    >
      <div className="product-image">
        <Image
          src={solution.image}
          alt={t("imageAlt", {name: solution.name})}
          fill
          quality={92}
          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
        />
        <span className="safety-badge">
          <LayoutTemplate aria-hidden="true" /> {t("badge")}
        </span>
      </div>
      <div className="product-copy">
        <span className="product-code">
          {t("codeAndCategory", {code: solution.code, category: solution.category})}
        </span>
        <h3>{solution.name}</h3>
        <p>{solution.description}</p>
        <div className="card-meta">
          <span>{solution.venue}</span>
          <span className="round-icon" aria-hidden="true">
            <ArrowUpRight />
          </span>
        </div>
      </div>
    </Link>
  );
}
