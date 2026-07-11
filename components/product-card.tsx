import { ArrowUpRight, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/site";

export function ProductCard({ product }: { product:Product }) {
  return <Link className="product-card" href={`/products/${product.slug}`}>
    <div className="product-image"><Image src={product.image} alt={product.name} fill quality={92} sizes="(max-width: 760px) 100vw, 33vw"/><span className="safety-badge"><ShieldCheck/> Safety Focused</span></div>
    <div className="product-copy"><span className="product-code">{product.code} · {product.category}</span><h3>{product.name}</h3><p>{product.description}</p><div className="card-meta"><span>{product.venue}</span><span className="round-icon"><ArrowUpRight/></span></div></div>
  </Link>;
}
