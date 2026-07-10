import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Leaf, Layers3, Sparkles, Wrench } from "lucide-react";
import { Cta } from "@/components/cta";
import { ProductGallery } from "@/components/product-gallery";
import { ProductCard } from "@/components/product-card";
import { products } from "@/data/site";

export function generateStaticParams(){return products.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const p=products.find(x=>x.slug===slug);return {title:p?.name||"Product"}}

export default async function ProductPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const product=products.find(p=>p.slug===slug); if(!product)notFound();
 const gallery=[product.image,...products.filter(p=>p.slug!==slug).slice(0,3).map(p=>p.image)];
 const features=[{icon:Leaf,title:"Thoughtful materials",text:"Durable, easy-clean finishes selected for busy commercial environments."},{icon:Layers3,title:"Built for daily play",text:"Layered protection and robust components support demanding venue operations."},{icon:Sparkles,title:"Distinctive themes",text:"Colors, graphics and play events can be tailored to your concept."},{icon:Wrench,title:"Installation support",text:"Clear drawings, component labeling and practical guidance simplify assembly."}];
 return <><section className="product-detail section container"><ProductGallery images={gallery} name={product.name}/><div className="product-info"><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><div className="detail-facts"><span><small>SKU</small>{product.code}</span><span><small>Age range</small>{product.age}</span><span><small>Scale</small>{product.size}</span></div><div className="highlight-box"><h2>Product highlights</h2><p>{product.description} Built around your venue and commercial goals, this system balances exciting play value with practical operation and maintenance.</p><div><span>Custom Layout</span><span>Easy Maintenance</span><span>Export Ready</span></div></div><a className="button detail-quote" href="/inquiry">Request a tailored quote</a></div></section>
 <section className="section surface"><div className="container"><div className="section-heading center"><span className="eyebrow">The SafeFun standard</span><h2>Designed for joy. Engineered for real life.</h2></div><div className="benefit-grid">{features.map(({icon:Icon,title,text})=><article key={title}><Icon/><h3>{title}</h3><p>{text}</p></article>)}</div></div></section>
 <section className="section container specs"><div><span className="eyebrow">Technical overview</span><h2>Plan with confidence</h2><p>Final specifications are confirmed after we review your venue and local requirements.</p></div><dl><div><dt>Recommended venue</dt><dd>{product.venue}</dd></div><div><dt>Age range</dt><dd>{product.age}</dd></div><div><dt>Structure</dt><dd>Galvanized steel with protective padding</dd></div><div><dt>Finish</dt><dd>Commercial easy-clean soft materials</dd></div><div><dt>Design service</dt><dd>Custom layout and theme available</dd></div><div><dt>Installation</dt><dd>Drawings and remote guidance included</dd></div></dl></section>
 <section className="section container"><div className="section-row"><div className="section-heading"><span className="eyebrow">You may also like</span><h2>More ways to play</h2></div></div><div className="product-grid">{products.filter(p=>p.slug!==slug).slice(0,3).map(p=><ProductCard key={p.slug} product={p}/>)}</div></section><Cta/></>;
}
