import { ArrowRight, CheckCircle2, DraftingCompass, Factory, Globe2, ShieldCheck, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/cta";
import { ProductCard } from "@/components/product-card";
import { SectionHeading } from "@/components/section-heading";
import { products, projects } from "@/data/site";

const hero = "/images/hero-playground.webp";

export default function Home() {
  return <>
    <section className="hero">
      <Image src={hero} alt="SafeFun commercial indoor playground" fill priority quality={95} sizes="100vw"/>
      <div className="hero-overlay"/><div className="hero-shape shape-one"/><div className="hero-shape shape-two"/>
      <div className="hero-content container"><span className="hero-pill"><Sparkles/> Built for big imaginations</span><h1>World-class play,<br/><em>made safe.</em></h1><p>We design and manufacture creative indoor playground systems that turn commercial spaces into joyful destinations.</p><div className="hero-actions"><Link className="button button-orange" href="/products">Explore Products <ArrowRight/></Link><Link className="button button-glass" href="/inquiry">Start Your Project</Link></div></div>
      <div className="hero-proof container"><span><b>20+</b> Years of Experience</span><span><b>Global</b> Project Support</span><span><b>End-to-end</b> Service</span></div>
    </section>

    <section className="intro section container"><SectionHeading eyebrow="Made in Wenzhou · Built for the world" title="A serious partner for playful places" text="SafeFun combines creative thinking, manufacturing experience and responsive service to help operators launch durable, engaging play spaces." align="center"/><div className="benefit-grid">
      <article><ShieldCheck/><h3>Safety by design</h3><p>Every detail begins with age-appropriate play, robust materials and responsible engineering.</p></article>
      <article><DraftingCompass/><h3>Designed around you</h3><p>Custom themes and layouts turn your available footprint into a distinctive commercial experience.</p></article>
      <article><Factory/><h3>Factory direct</h3><p>Clear communication and hands-on production control from first concept through delivery.</p></article>
      <article><Globe2/><h3>Export ready</h3><p>Practical documentation, packing and logistics support for projects around the world.</p></article>
    </div></section>

    <section className="section surface"><div className="container"><div className="section-row"><SectionHeading eyebrow="Explore the range" title="Made for every kind of adventure" text="Scalable systems for malls, family entertainment centers, resorts, schools and sports venues."/><Link className="text-link" href="/products">View all products <ArrowRight/></Link></div><div className="product-grid">{products.slice(0,3).map(p=><ProductCard key={p.slug} product={p}/>)}</div></div></section>

    <section className="section process container"><div className="process-visual"><Image src={projects[0].image} alt="Completed SafeFun playground project" fill sizes="(max-width: 800px) 100vw, 50vw"/><div className="experience-card"><b>20+</b><span>years turning ideas into play</span></div></div><div><SectionHeading eyebrow="From sketch to opening day" title="One team, every step of the way" text="We listen first, then translate your vision into a buildable, commercially smart playground."/><ol className="steps"><li><span>01</span><div><h3>Discover</h3><p>We learn your space, market, budget and operating goals.</p></div></li><li><span>02</span><div><h3>Design</h3><p>Our team develops a tailored layout, theme and play flow.</p></div></li><li><span>03</span><div><h3>Manufacture</h3><p>Experienced specialists fabricate and inspect each system.</p></div></li><li><span>04</span><div><h3>Deliver</h3><p>We coordinate packing, shipping and installation guidance.</p></div></li></ol></div></section>

    <section className="section projects-home"><div className="container"><div className="section-row"><SectionHeading eyebrow="Global projects" title="Play destinations with local character"/><Link className="text-link light-link" href="/projects">See our projects <ArrowRight/></Link></div><div className="project-strip">{projects.slice(0,3).map(project=><article key={project.city}><Image src={project.image} alt={`${project.city} playground project`} fill sizes="33vw"/><div><span>{project.country}</span><h3>{project.city}</h3><p>{project.type}</p></div></article>)}</div></div></section>

    <section className="section statement container"><CheckCircle2/><blockquote>“Customer experience is at the heart of everything we do—we listen, we care, and we respond with professionalism and warmth.”</blockquote><p>SafeFun Team</p></section>
    <Cta/>
  </>;
}
