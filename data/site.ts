import type { Locale } from "../i18n/config.ts";
import { getContent } from "./content/index.ts";
import type { Product, ProductCategory, Project, Solution } from "./content/types.ts";

export { contact } from "./records.ts";
export type { Product, Project, Solution } from "./content/types.ts";

const englishContent = getContent("en");

export const productCategories = englishContent.productCategories.map(({ label }) => label);
export const products = englishContent.products;
export const solutions = englishContent.solutions;
export const projects = englishContent.projects;

export function getProductCategories(locale: Locale): ProductCategory[] {
  return getContent(locale).productCategories;
}

export function getProducts(locale: Locale): Product[] {
  return getContent(locale).products;
}

export function getSolutions(locale: Locale): Solution[] {
  return getContent(locale).solutions;
}

export function getProjects(locale: Locale): Project[] {
  return getContent(locale).projects;
}
