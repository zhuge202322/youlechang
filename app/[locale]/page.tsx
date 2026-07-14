import { ArrowRight, Building2, Clock3, Factory, Headphones, Hotel, PackageCheck, Palette, School, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { HeroCarousel } from "@/components/hero-carousel";
import { SectionHeading } from "@/components/section-heading";
import { SolutionCard } from "@/components/solution-card";
import { projects, solutions } from "@/data/site";

const venues = [
  { icon: Building2, title: "Family Entertainment", text: "Balanced play mixes for repeat family visits." },
  { icon: ShoppingBag, title: "Malls & Retail", text: "Compact attractions that support longer dwell time." },
  { icon: Hotel, title: "Resorts & Parks", text: "Destination play shaped around your guest experience." },
  { icon: School, title: "Schools & Clubs", text: "Active, age-aware spaces for learning through movement." },
];

export default function Home() {
  return <>
    <HeroCarousel/>

    <section className="intro section container">
      <SectionHeading eyebrow="What we can promise" title="Reliable Partner for Wonder Parks" text="With established factory and experienced design team, SafeFun cares what you want. What we can promise:" align="center"/>
      <div className="benefit-grid promise-grid">
        <article><Headphones/><h3>Responsive Service</h3><p>Timely response to pre-sale and after-sale problems is our main advantage. We listen carefully and share cordial suggestions.</p></article>
        <article><Factory/><h3>Cost-effective Solution</h3><p>Source factory price without extra fee for intermediate parties.</p></article>
        <article><PackageCheck/><h3>Endurable Quality</h3><p>Thick sturdy raw materials and strict factory inspections for every order. Attractive warranty is available.</p></article>
        <article><Palette/><h3>Flexible Design</h3><p>Styles, sizes and functions are customized freely to meet your expectation. Your comments and feedback will be highly valued.</p></article>
        <article><Clock3/><h3>Comprehensive Logistics</h3><p>Door to door delivery is available. If you prefer your own agent, we can go with your choice.</p></article>
      </div>
    </section>

    <section className="section surface">
      <div className="container">
        <div className="section-row"><SectionHeading eyebrow="Theme Parks" title="Overall playground solutions can be customized to meet needs of different venues" text="Tailored solutions combine playground sets for indoor and outdoor scenarios."/><Link className="text-link" href="/solutions">View all solutions <ArrowRight/></Link></div>
        <div className="product-grid">{solutions.map(solution => <SolutionCard key={solution.slug} solution={solution}/>)}</div>
        <div className="venue-band"><div className="venue-band-intro"><span>Built for business</span><h3>Solutions shaped around how your venue operates.</h3></div><div className="venue-band-grid">{venues.map(({icon:Icon,title,text}) => <article key={title}><Icon/><div><b>{title}</b><p>{text}</p></div></article>)}</div></div>
      </div>
    </section>

    <section className="section process container">
      <div className="process-visual"><Image src={projects[0].image} alt="Completed SafeFun playground project" fill sizes="(max-width: 800px) 100vw, 50vw"/></div>
      <div><SectionHeading eyebrow="From idea to entity" title="One-Stop Service Available" text="We listen before we do. Converging your wants to what you need is our priority."/><ol className="steps"><li><span>01</span><div><h3>Discover</h3><p>We learn your space, market, budget and operating goals.</p></div></li><li><span>02</span><div><h3>Design</h3><p>Our team develops a tailored layout, theme and play flow.</p></div></li><li><span>03</span><div><h3>Manufacture</h3><p>Experienced specialists fabricate and inspect each system.</p></div></li><li><span>04</span><div><h3>Deliver</h3><p>We coordinate packing, shipping and installation guidance.</p></div></li></ol></div>
    </section>
  </>;
}
