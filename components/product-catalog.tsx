"use client";

import { Search, SlidersHorizontal, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import type { Product } from "@/data/site";
import type { ProductCategory } from "@/data/content/types";
import { ProductCard } from "./product-card";

const allCategoryId = "all";

type ProductCatalogProps = {
  products: Product[];
  categories: ProductCategory[];
};

export function ProductCatalog({products, categories}: ProductCatalogProps) {
  const t = useTranslations("productCatalog");
  const locale = useLocale();
  const params = useSearchParams();
  const requestedCategory = params.get("category");
  const initialCategoryId = requestedCategory && categories.some(({id}) => id === requestedCategory)
    ? requestedCategory
    : allCategoryId;
  const [categoryId, setCategoryId] = useState(initialCategoryId);
  const [query, setQuery] = useState("");
  const categoriesWithAll = [{id: allCategoryId, label: t("allCategories")}, ...categories];
  const normalizedQuery = query.trim().toLocaleLowerCase(locale);
  const filtered = useMemo(() => products.filter((product) => {
    const matchesCategory = categoryId === allCategoryId || product.categoryId === categoryId;
    const searchableFields = [
      product.name,
      product.code,
      product.category,
      product.venue,
      product.description,
      product.age,
      product.size,
    ];
    const matchesSearch = searchableFields.some((field) => field.toLocaleLowerCase(locale).includes(normalizedQuery));

    return matchesCategory && matchesSearch;
  }), [categoryId, locale, normalizedQuery, products]);

  return <section className="catalog section container"><div className="filter-bar"><label className="search-box"><Search aria-hidden="true"/><span className="sr-only">{t("searchLabel")}</span><input aria-label={t("searchLabel")} value={query} onChange={event=>setQuery(event.target.value)} placeholder={t("searchPlaceholder")}/>{query&&<button type="button" aria-label={t("clearSearchAria")} onClick={()=>setQuery("")}><X aria-hidden="true"/></button>}</label><div className="filter-title"><SlidersHorizontal aria-hidden="true"/> {t("filterByCategory")}</div><div className="filter-chips">{categoriesWithAll.map(category=><button type="button" key={category.id} className={categoryId===category.id?"active":""} onClick={()=>setCategoryId(category.id)}>{category.label}</button>)}</div></div><div className="results-line">{t("results", {count: filtered.length})}</div>{filtered.length?<div className="product-grid catalog-grid">{filtered.map(product=><ProductCard key={product.slug} product={product}/>)}</div>:<div className="empty-state"><h2>{t("noResultsTitle")}</h2><p>{t("noResultsText")}</p></div>}</section>;
}
