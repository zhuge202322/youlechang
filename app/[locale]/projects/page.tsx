import type { Metadata } from "next";
import { ArrowUpRight, Globe2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/cta";
import { TrustStrip } from "@/components/trust-strip";
import { projects } from "@/data/site";

export const metadata: Metadata = { title: "Global Playground Projects" };

export default function ProjectsPage() {
  return <>
    <section className="projects-hero">
      <div className="container">
        <div>
          <span className="eyebrow">Successful Cases</span>
          <h1>What we made has been bringing pleasure to people worldwide.</h1>
          <p>Our playground equipment serves well in malls, resorts, school, parks and so on venues.</p>
          <div className="hero-stats"><span><b>20+</b>Years of experience</span><span><b>Worldwide</b>Project support</span></div>
        </div>
        <div className="globe-card"><Globe2/><span>Wenzhou</span><i/><i/><i/><p>Designed here.<br/>Enjoyed everywhere.</p></div>
      </div>
    </section>
    <TrustStrip/>
    <section className="section container">
      <div className="projects-grid">{projects.map((project, index) => <article key={project.city} className={index === 0 ? "featured-project" : ""}>
        <div><Image src={project.image} alt={`${project.city} ${project.type}`} fill sizes={index === 0 ? "100vw" : "50vw"}/></div>
        <section><span>{project.country}</span><h3>{project.city}</h3><p>{project.type}</p><dl><dt>Area</dt><dd>{project.areaM2} m²</dd><dt>Service</dt><dd>Design & Supply</dd></dl><Link href="/inquiry">Build something similar <ArrowUpRight/></Link></section>
      </article>)}</div>
    </section>
    <Cta/>
  </>;
}
