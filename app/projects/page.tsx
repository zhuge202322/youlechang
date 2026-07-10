import type { Metadata } from "next";
import { ArrowUpRight, Globe2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Cta } from "@/components/cta";
import { projects } from "@/data/site";

export const metadata:Metadata={title:"Global Playground Projects"};
export default function ProjectsPage(){return <><section className="projects-hero"><div className="container"><div><span className="eyebrow">International experience</span><h1>Play ideas without borders.</h1><p>From shopping malls to resorts and family entertainment centers, we adapt every project to its audience, venue and commercial ambition.</p><div className="hero-stats"><span><b>20+</b>Years of experience</span><span><b>Worldwide</b>Project support</span></div></div><div className="globe-card"><Globe2/><span>Wenzhou</span><i/><i/><i/><p>Designed here.<br/>Enjoyed everywhere.</p></div></div></section><section className="section container"><div className="section-heading center"><span className="eyebrow">Selected work</span><h2>Built around local stories</h2><p>Every venue deserves a playground that feels unmistakably its own.</p></div><div className="projects-grid">{projects.map((p,i)=><article key={p.city} className={i===0?"featured-project":""}><div><Image src={p.image} alt={`${p.city} ${p.type}`} fill sizes={i===0?"100vw":"50vw"}/></div><section><span>{p.country}</span><h3>{p.city}</h3><p>{p.type}</p><dl><dt>Area</dt><dd>{p.area}</dd><dt>Service</dt><dd>Design & Supply</dd></dl><Link href="/inquiry">Build something similar <ArrowUpRight/></Link></section></article>)}</div></section><Cta/></>}
