import type { Metadata } from "next";
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Cta } from "@/components/cta";
import { getArticles, getArticleBySlug } from "@/data/blog";
import { isLocale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { buildLocalizedMetadata } from "@/lib/seo";

type BlogArticlePageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return getArticles("en").map(article => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: BlogArticlePageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "article" });
  const article = getArticleBySlug(slug, locale);

  if (!article) {
    return { title: t("metadataNotFoundTitle") };
  }

  return buildLocalizedMetadata({
    locale,
    pathname: `/blog/${slug}`,
    title: article.title,
    description: article.excerpt,
    articlePublishedTime: article.publishedAt,
  });
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "article" });
  const article = getArticleBySlug(slug, locale);

  if (!article) {
    notFound();
  }

  const publishedDate = new Intl.DateTimeFormat(locale, {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(article.publishedAt));

  return <>
    <header className="article-header container">
      <Link className="article-back" href="/blog"><ArrowLeft/>{t("backToBlog")}</Link>
      <div className="article-heading">
        <span className="eyebrow">{article.category}</span>
        <h1>{article.title}</h1>
        <p>{article.excerpt}</p>
        <div className="article-meta">
          <span><CalendarDays/><time dateTime={article.publishedAt}>{t("publishedDate", { date: publishedDate })}</time></span>
          <span><Clock3/>{t("readTime", { readTime: article.readTime })}</span>
        </div>
      </div>
    </header>

    <div className="article-hero container">
      <Image
        src={article.heroImage}
        alt={article.heroAlt}
        fill
        priority
        quality={92}
        sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 1248px) calc(100vw - 48px), 1200px"
      />
    </div>

    <article className="article-body container">
      <p className="article-lead">{article.intro}</p>
      {article.sections.map(section => (
        <section key={section.heading}>
          <h2>{section.heading}</h2>
          {section.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
          {section.bullets && <ul>{section.bullets.map(item => <li key={item}>{item}</li>)}</ul>}
        </section>
      ))}
    </article>

    <Cta/>
  </>;
}
