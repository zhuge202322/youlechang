import type { Metadata } from "next";
import { Cta } from "@/components/cta";
import { SolutionCard } from "@/components/solution-card";
import { solutions } from "@/data/site";

export const metadata: Metadata = {
  title: "Customized Playground Solutions",
  description:
    "Explore tailored SafeFun playground solutions for indoor and outdoor venues.",
};

export default function SolutionsPage() {
  return (
    <>
      <section className="page-hero compact container solutions-hero">
        <span className="eyebrow">THEME PARKS</span>
        <h1>
          Overall playground solutions can be customized to meet needs of different venues
        </h1>
        <p>
          Tailored solutions combine playground sets for indoor and outdoor scenarios.
        </p>
      </section>

      <section className="section container solutions-list">
        <div className="product-grid">
          {solutions.map((solution) => (
            <SolutionCard key={solution.slug} solution={solution} />
          ))}
        </div>
      </section>

      <Cta />
    </>
  );
}
