"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { productCategories, type Product } from "@/data/site";
import { ProductCard } from "./product-card";

export function ProductCatalog({products}:{products:Product[]}){
 const params=useSearchParams();
 const requestedCategory=params.get("category");
 const initial=requestedCategory&&productCategories.some(category=>category===requestedCategory)?requestedCategory:"All";
 const [category,setCategory]=useState(initial),[query,setQuery]=useState("");
 const categories=["All",...productCategories];
 const filtered=useMemo(()=>products.filter(p=>(category==="All"||p.category===category)&&(`${p.name} ${p.code} ${p.category} ${p.venue} ${p.description}`.toLowerCase().includes(query.toLowerCase()))),[category,query,products]);
 return <section className="catalog section container"><div className="filter-bar"><label className="search-box"><Search/><span className="sr-only">Search products</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search product name or code"/>{query&&<button aria-label="Clear search" onClick={()=>setQuery("")}><X/></button>}</label><div className="filter-title"><SlidersHorizontal/> Filter by category</div><div className="filter-chips">{categories.map(c=><button key={c} className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div></div><div className="results-line"><b>{filtered.length}</b> systems found</div>{filtered.length?<div className="product-grid catalog-grid">{filtered.map(p=><ProductCard key={p.slug} product={p}/>)}</div>:<div className="empty-state"><h2>No products found</h2><p>Try another keyword or category.</p></div>}</section>
}
