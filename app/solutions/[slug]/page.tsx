import type { Metadata } from "next";
import { Layers3, Leaf, Sparkles, Wrench } from "lucide-react";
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

const features = [
  {
    icon: Leaf,
    title: "Materials selected with care",
    text: "Durable, easy-clean materials are selected for the traffic and operating needs of each venue.",
  },
  {
    icon: Layers3,
    title: "Layouts built around the space",
    text: "Play zones, circulation and capacity are coordinated to make practical use of the available area.",
  },
  {
    icon: Sparkles,
    title: "Themes with a clear identity",
    text: "Colors, graphics and play activities can be adapted to the story and audience of your project.",
  },
  {
    icon: Wrench,
    title: "Support through installation",
    text: "Drawings, component labeling and practical guidance help the installation process move smoothly.",
  },
];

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

      <section className="section surface">
        <div className="container">
          <div className="section-heading center">
            <span className="eyebrow">From concept to installation</span>
            <h2>See how we manage details to bring pleasure to you</h2>
          </div>
          <div className="benefit-grid">
            {features.map(({ icon: Icon, title, text }) => (
              <article key={title}>
                <Icon aria-hidden="true" />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container specs">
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
            <dd>Wood/Plastics/Silicone/Fabric/metal...</dd>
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
