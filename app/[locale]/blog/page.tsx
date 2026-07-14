import type { Metadata } from "next";
import { ArrowRight, Clock3 } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Cta } from "@/components/cta";
import { getArticles } from "@/data/blog";
import { isLocale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { buildLocalizedMetadata } from "@/lib/seo";

type BlogPageProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: BlogPageProps): Promise<Metadata> {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "blog" });
  return buildLocalizedMetadata({
    locale,
    pathname: "/blog",
    title: t("metadata.title"),
    description: t("metadata.description"),
  });
}

export default async function BlogPage({ params }: BlogPageProps) {
  const { locale } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "blog" });
  const articles = getArticles(locale);

  return <>
    <section className="page-hero compact container"><span className="eyebrow">{t("eyebrow")}</span><h1>{t("title")}</h1><p>{t("text")}</p></section>
    <section className="blog-section container">
      <div className="blog-grid">
        {articles.map(article => (
          <Link key={article.slug} className="blog-card" href={`/blog/${article.slug}`} aria-label={t("readArticleAria", { title: article.title })}>
            <article>
              <div className="blog-image">
                <Image src={article.heroImage} alt={article.heroAlt} fill quality={90} sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 900px) 50vw, 33vw"/>
              </div>
              <div className="blog-copy">
                <div><span>{article.category}</span><small><Clock3/>{article.readTime}</small></div>
                <h2>{article.title}</h2>
                <p>{article.excerpt}</p>
                <span className="blog-read-link">{t("readArticle")} <ArrowRight/></span>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
    <Cta/>
  </>;
}
