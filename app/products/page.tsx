import type { Metadata } from "next";
import { Suspense } from "react";
import { Cta } from "@/components/cta";
import { ProductCatalog } from "@/components/product-catalog";
import { TrustStrip } from "@/components/trust-strip";
import { products } from "@/data/site";

export const metadata: Metadata = {
  title: "Amusement Equipment Products",
  description: "Explore SafeFun soft play, inflatable, sports, indoor, water and outdoor playground solutions.",
};

export default function ProductsPage() {
  return <>
    <section className="page-hero compact container">
      <span className="eyebrow">Product catalog</span>
      <h1>Play systems for every wonder park</h1>
      <p>Explore commercial-grade amusement equipment, then talk to our team about a solution tailored to your venue.</p>
    </section>
    <TrustStrip/>
    <Suspense fallback={<div className="section container">Loading products…</div>}>
      <ProductCatalog products={products}/>
    </Suspense>
    <Cta/>
  </>;
}
