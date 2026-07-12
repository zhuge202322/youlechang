import type { Metadata } from "next";
import { Layers3, Leaf, Sparkles, Wrench } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Cta } from "@/components/cta";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { products } from "@/data/site";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  return {
    title: product?.name ?? "Product",
    description: product?.description,
  };
}

const features = [
  {
    icon: Leaf,
    title: "Thoughtful materials",
    text: "Durable, easy-clean materials are selected for busy commercial play environments.",
  },
  {
    icon: Layers3,
    title: "Built for daily play",
    text: "Practical structures and protective elements support frequent, active use.",
  },
  {
    icon: Sparkles,
    title: "Flexible combinations",
    text: "Sizes, colors and functions can be coordinated with your venue and audience.",
  },
  {
    icon: Wrench,
    title: "Installation support",
    text: "Clear drawings, component labeling and practical guidance simplify assembly.",
  },
];

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const sameCategory = products.filter(
    (item) => item.slug !== product.slug && item.category === product.category,
  );
  const otherProducts = products.filter(
    (item) => item.slug !== product.slug && item.category !== product.category,
  );
  const relatedProducts = [...sameCategory, ...otherProducts].slice(0, 3);

  return (
    <>
      <section className="product-detail section container">
        <ProductGallery images={[product.image]} name={product.name} />
        <div className="product-info">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="detail-facts">
            <span>
              <small>SKU</small>
              {product.code}
            </span>
            <span>
              <small>Age range</small>
              3+ Years
            </span>
            <span>
              <small>Scale</small>
              {product.size}
            </span>
          </div>
          <div className="highlight-box">
            <h2>Product highlights</h2>
            <p>
              {product.description} The final size, color and combination can be adjusted to fit
              your project.
            </p>
            <div>
              <span>Custom Size</span>
              <span>Flexible Style</span>
              <span>Export Ready</span>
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
            <span className="eyebrow">The SafeFun standard</span>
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
            Final specifications are confirmed after we review your venue and local
            requirements.
          </p>
        </div>
        <dl>
          <div>
            <dt>Recommended venue</dt>
            <dd>{product.venue}</dd>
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
            <span className="eyebrow">You may also like</span>
            <h2>More ways to play</h2>
          </div>
        </div>
        <div className="product-grid">
          {relatedProducts.map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
      <Cta />
    </>
  );
}
