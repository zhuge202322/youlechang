import type { Metadata } from "next";
import { Suspense } from "react";
import { ProductCatalog } from "@/components/product-catalog";
import { products } from "@/data/site";

export const metadata:Metadata={title:"Indoor Playground Products",description:"Explore SafeFun indoor playground, trampoline park, toddler play and ninja course solutions."};

export default function ProductsPage(){return <><section className="page-hero compact container"><span className="eyebrow">Product catalog</span><h1>Play systems for every space</h1><p>Explore commercial-grade indoor play equipment, then talk to our team about a layout tailored to your venue.</p></section><Suspense fallback={<div className="section container">Loading products…</div>}><ProductCatalog products={products}/></Suspense></>}
