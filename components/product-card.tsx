"use client";

import { ArrowUpRight, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Product } from "@/data/site";

export function ProductCard({ product }: { product: Product }) {
  const t = useTranslations("productCard");

  return <Link className="product-card" href={`/products/${product.slug}`} aria-label={t("openAria", {name: product.name})}>
    <div className="product-image"><Image src={product.image} alt={t("imageAlt", {name: product.name})} fill quality={92} sizes="(max-width: 760px) 100vw, 33vw"/><span className="safety-badge"><ShieldCheck/> {t("badge")}</span></div>
    <div className="product-copy"><span className="product-code">{t("codeAndCategory", {code: product.code, category: product.category})}</span><h3>{product.name}</h3><p>{product.description}</p><div className="card-meta"><span>{product.venue}</span><span className="round-icon"><ArrowUpRight/></span></div></div>
  </Link>;
}
