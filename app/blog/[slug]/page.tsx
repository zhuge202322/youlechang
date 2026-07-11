import type { Metadata } from "next";
import { ArrowLeft, CalendarDays, Clock3 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/cta";
import { articles, getArticleBySlug } from "@/data/blog";

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return articles.map(article => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return { title: "Article not found" };
  }

  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.publishedAt,
    },
  };
}

export default async function BlogArticlePage({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const publishedDate = new Intl.DateTimeFormat("en", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(article.publishedAt));

  return <>
    <header className="article-header container">
      <Link className="article-back" href="/blog"><ArrowLeft/>Back to Blog</Link>
      <div className="article-heading">
        <span className="eyebrow">{article.category}</span>
        <h1>{article.title}</h1>
        <p>{article.excerpt}</p>
        <div className="article-meta">
          <span><CalendarDays/><time dateTime={article.publishedAt}>{publishedDate}</time></span>
          <span><Clock3/>{article.readTime}</span>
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
