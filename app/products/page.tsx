import type { Metadata } from "next";
import { Suspense } from "react";
import { Cta } from "@/components/cta";
import { ProductCatalog } from "@/components/product-catalog";
import { products } from "@/data/site";

export const metadata: Metadata = {
  title: "Amusement Equipment Products",
  description: "Explore SafeFun soft play, inflatable, sports, indoor, water and outdoor playground solutions.",
};

export default function ProductsPage() {
  return <>
    <section className="page-hero compact container catalog-hero">
      <span className="eyebrow">Product catalog</span>
      <h1>Products of different sizes, styles, shapes, materials, functions are optional</h1>
      <p>We are committed to providing playgroud equipment that fosters the comprehensive development of children&apos;s abilities and intellect.</p>
    </section>
    <Suspense fallback={<div className="section container">Loading products…</div>}>
      <ProductCatalog products={products}/>
    </Suspense>
    <Cta/>
  </>;
}
