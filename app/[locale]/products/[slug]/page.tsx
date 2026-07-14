import type { Metadata } from "next";
import { Layers3, Leaf, Sparkles, Wrench } from "lucide-react";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Cta } from "@/components/cta";
import { ProductCard } from "@/components/product-card";
import { ProductGallery } from "@/components/product-gallery";
import { getProducts } from "@/data/site";
import { isLocale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { buildLocalizedMetadata } from "@/lib/seo";

type ProductPageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export function generateStaticParams() {
  return getProducts("en").map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) {
    notFound();
  }

  const t = await getTranslations({ locale, namespace: "productDetail" });
  const products = getProducts(locale);
  const product = products.find((item) => item.slug === slug);

  return buildLocalizedMetadata({
    locale,
    pathname: `/products/${slug}`,
    title: product?.name ?? t("metadataFallbackTitle"),
    description: product?.description,
  });
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { locale, slug } = await params;

  if (!isLocale(locale)) {
    notFound();
  }

  setRequestLocale(locale);
  const [t, common] = await Promise.all([
    getTranslations({ locale, namespace: "productDetail" }),
    getTranslations({ locale, namespace: "common" }),
  ]);
  const products = getProducts(locale);
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    notFound();
  }

  const sameCategory = products.filter(
    (item) => item.slug !== product.slug && item.categoryId === product.categoryId,
  );
  const otherProducts = products.filter(
    (item) => item.slug !== product.slug && item.categoryId !== product.categoryId,
  );
  const relatedProducts = [...sameCategory, ...otherProducts].slice(0, 3);
  const features = [
    { icon: Leaf, key: "materials" },
    { icon: Layers3, key: "dailyPlay" },
    { icon: Sparkles, key: "combinations" },
    { icon: Wrench, key: "installation" },
  ] as const;

  return (
    <>
      <section className="product-detail section container">
        <ProductGallery images={[product.image]} name={product.name} />
        <div className="product-info">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.name}</h1>
          <div className="detail-facts">
            <span>
            <small>{t("facts.sku")}</small>
            {product.code}
            </span>
            <span>
              <small>{t("facts.ageRange")}</small>
              {product.age}
            </span>
            <span>
              <small>{t("facts.scale")}</small>
              {product.size}
            </span>
          </div>
          <div className="highlight-box">
            <h2>{t("highlightsTitle")}</h2>
            <p>{t("highlightsDescription", { description: product.description })}</p>
            <div>
              <span>{t("customSize")}</span>
              <span>{t("flexibleStyle")}</span>
              <span>{t("exportReady")}</span>
            </div>
          </div>
          <Link className="button detail-quote" href="/inquiry">
            {common("requestTailoredQuote")}
          </Link>
        </div>
      </section>

      <section className="section surface">
        <div className="container">
          <div className="section-heading center">
            <span className="eyebrow">{t("standardEyebrow")}</span>
            <h2>{t("standardTitle")}</h2>
          </div>
          <div className="benefit-grid">
            {features.map(({ icon: Icon, key }) => (
              <article key={key}>
                <Icon aria-hidden="true" />
                <h3>{t(`features.${key}.title`)}</h3>
                <p>{t(`features.${key}.text`)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section container specs">
        <div>
          <span className="eyebrow">{common("technicalOverview")}</span>
          <h2>{common("checkDetails")}</h2>
          <p>{t("specificationsText")}</p>
        </div>
        <dl>
          <div>
            <dt>{common("specifications.recommendedVenue")}</dt>
            <dd>{product.venue}</dd>
          </div>
          <div>
            <dt>{common("specifications.ageRange")}</dt>
            <dd>{product.age}</dd>
          </div>
          <div>
            <dt>{common("specifications.structure")}</dt>
            <dd>{common("specifications.structureValue")}</dd>
          </div>
          <div>
            <dt>{common("specifications.rawMaterials")}</dt>
            <dd>{common("specifications.rawMaterialsValue")}</dd>
          </div>
          <div>
            <dt>{common("specifications.designService")}</dt>
            <dd>{common("specifications.designServiceValue")}</dd>
          </div>
          <div>
            <dt>{common("specifications.installation")}</dt>
            <dd>{common("specifications.installationValue")}</dd>
          </div>
        </dl>
      </section>

      <section className="section container">
        <div className="section-row">
          <div className="section-heading">
            <span className="eyebrow">{t("relatedEyebrow")}</span>
            <h2>{common("moreWaysToPlay")}</h2>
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
