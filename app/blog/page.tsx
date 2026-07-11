import type { Metadata } from "next";
import { ArrowRight, Clock3 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/cta";
import { TrustStrip } from "@/components/trust-strip";
import { articles } from "@/data/blog";

export const metadata: Metadata = {
  title: "Playground Insights",
  description: "Practical ideas for planning, designing and operating memorable wonder parks.",
};

export default function BlogPage() {
  return <>
    <section className="page-hero compact container"><span className="eyebrow">SafeFun blog</span><h1>Ideas for better wonder parks</h1><p>Planning guidance, design inspiration and practical operating insights from our amusement equipment team.</p></section>
    <TrustStrip/>
    <section className="blog-section container">
      <div className="blog-grid">
        {articles.map(article => (
          <Link key={article.slug} className="blog-card" href={`/blog/${article.slug}`} aria-label={`Read ${article.title}`}>
            <article>
              <div className="blog-image">
                <Image src={article.heroImage} alt={article.heroAlt} fill quality={90} sizes="(max-width: 600px) calc(100vw - 32px), (max-width: 900px) 50vw, 33vw"/>
              </div>
              <div className="blog-copy">
                <div><span>{article.category}</span><small><Clock3/>{article.readTime}</small></div>
                <h2>{article.title}</h2>
                <p>{article.excerpt}</p>
                <span className="blog-read-link">Read article <ArrowRight/></span>
              </div>
            </article>
          </Link>
        ))}
      </div>
    </section>
    <Cta/>
  </>;
}
