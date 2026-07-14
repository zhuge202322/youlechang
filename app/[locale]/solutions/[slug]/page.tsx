import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/cta";
import { SolutionCard } from "@/components/solution-card";
import { solutions } from "@/data/site";

type SolutionPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return solutions.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({ params }: SolutionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutions.find((item) => item.slug === slug);

  return {
    title: solution?.name ?? "Playground Solution",
    description: solution?.description,
  };
}

export default async function SolutionPage({ params }: SolutionPageProps) {
  const { slug } = await params;
  const solution = solutions.find((item) => item.slug === slug);

  if (!solution) {
    notFound();
  }

  const relatedSolutions = solutions
    .filter((item) => item.slug !== solution.slug)
    .slice(0, 3);

  return (
    <>
      <section className="product-detail section container">
        <div className="gallery-main">
          <Image
            src={solution.image}
            alt={`${solution.name} customized playground solution`}
            fill
            priority
            quality={94}
            sizes="(max-width: 900px) 100vw, 55vw"
          />
        </div>

        <div className="product-info">
          <span className="eyebrow">{solution.category}</span>
          <h1>{solution.name}</h1>
          <div className="detail-facts">
            <span>
              <small>Solution</small>
              {solution.code}
            </span>
            <span>
              <small>Age range</small>
              3+ Years
            </span>
            <span>
              <small>Scale</small>
              {solution.size}
            </span>
          </div>
          <div className="highlight-box">
            <h2>Solution highlights</h2>
            <p>
              {solution.description} The layout, play events and visual theme can be coordinated
              around your venue and commercial goals.
            </p>
            <div>
              <span>Custom Layout</span>
              <span>Theme Design</span>
              <span>Installation Support</span>
            </div>
          </div>
          <Link className="button detail-quote" href="/inquiry">
            Request a tailored quote
          </Link>
        </div>
      </section>

      <section className="section container specs detail-specs">
        <div>
          <span className="eyebrow">Technical overview</span>
          <h2>Check the details</h2>
          <p>
            Final specifications are confirmed after we review your venue, target audience and
            local requirements.
          </p>
        </div>
        <dl>
          <div>
            <dt>Recommended venue</dt>
            <dd>{solution.venue}</dd>
          </div>
          <div>
            <dt>Age range</dt>
            <dd>3+ Years</dd>
          </div>
          <div>
            <dt>Structure</dt>
            <dd>Solid, Soft / Tough</dd>
          </div>
          <div>
            <dt>Raw Material</dt>
            <dd>Wood/Plastics/Silicone/Fabric/Metal...</dd>
          </div>
          <div>
            <dt>Design service</dt>
            <dd>Custom layout and theme available</dd>
          </div>
          <div>
            <dt>Installation</dt>
            <dd>Drawings and remote guidance included</dd>
          </div>
        </dl>
      </section>

      <section className="section container">
        <div className="section-row">
          <div className="section-heading">
            <span className="eyebrow">Explore other solutions</span>
            <h2>More ways to play</h2>
          </div>
        </div>
        <div className="product-grid">
          {relatedSolutions.map((item) => (
            <SolutionCard key={item.slug} solution={item} />
          ))}
        </div>
      </section>

      <Cta />
    </>
  );
}
