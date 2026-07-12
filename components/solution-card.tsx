import { ArrowUpRight, LayoutTemplate } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { Solution } from "@/data/site";

type SolutionCardProps = {
  solution: Solution;
};

export function SolutionCard({ solution }: SolutionCardProps) {
  return (
    <Link
      className="product-card"
      href={`/solutions/${solution.slug}`}
      aria-label={`Explore ${solution.name}`}
    >
      <div className="product-image">
        <Image
          src={solution.image}
          alt={`${solution.name} playground solution`}
          fill
          quality={92}
          sizes="(max-width: 600px) 100vw, (max-width: 900px) 50vw, 33vw"
        />
        <span className="safety-badge">
          <LayoutTemplate aria-hidden="true" /> Tailored Solution
        </span>
      </div>
      <div className="product-copy">
        <span className="product-code">
          {solution.code} / {solution.category}
        </span>
        <h3>{solution.name}</h3>
        <p>{solution.description}</p>
        <div className="card-meta">
          <span>{solution.venue}</span>
          <span className="round-icon" aria-hidden="true">
            <ArrowUpRight />
          </span>
        </div>
      </div>
    </Link>
  );
}
