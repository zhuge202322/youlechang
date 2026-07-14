export type ProductRecord = {
  slug: string;
  code: string;
  image: string;
  categoryId: string;
  featured?: boolean;
};

export type ProductContent = {
  name: string;
  category: string;
  age: string;
  venue: string;
  size: string;
  description: string;
};

export type Product = ProductRecord & ProductContent;

export type Solution = Product;

export type ProjectRecord = {
  id: string;
  areaM2: number;
  image: string;
};

export type ProjectContent = {
  city: string;
  country: string;
  type: string;
};

export type Project = ProjectRecord &
  ProjectContent;

export type ProductCategory = {
  id: string;
  label: string;
};

export type BlogSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ArticleRecord = {
  slug: string;
  publishedAt: string;
  heroImage: string;
};

export type ArticleContent = {
  title: string;
  category: string;
  readTime: string;
  excerpt: string;
  heroAlt: string;
  intro: string;
  sections: BlogSection[];
};

export type BlogArticle = ArticleRecord & ArticleContent;

export type LocalizedContent<
  CategoryId extends string,
  ProductSlug extends string,
  SolutionSlug extends string,
  ProjectId extends string,
  ArticleSlug extends string,
> = {
  productCategories: Record<CategoryId, string>;
  products: Record<ProductSlug, ProductContent>;
  solutions: Record<SolutionSlug, ProductContent>;
  projects: Record<ProjectId, ProjectContent>;
  articles: Record<ArticleSlug, ArticleContent>;
};

export type ResolvedContent = {
  productCategories: ProductCategory[];
  products: Product[];
  solutions: Solution[];
  projects: Project[];
  articles: BlogArticle[];
};
