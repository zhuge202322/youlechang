import type { Metadata } from "next";
import { CheckCircle2, HeartHandshake, Lightbulb, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { Cta } from "@/components/cta";
import { TrustStrip } from "@/components/trust-strip";

export const metadata: Metadata = { title: "About SafeFun" };
const factory = "/images/factory-exterior.webp";
const cnc = "/images/factory-cnc.webp";

export default function AboutPage() {
  return <>
    <section className="about-hero container">
      <div><span className="eyebrow">About SafeFun</span><h1>We take play seriously.</h1><p>SafeFun is a dedicated amusement equipment manufacturer based in Wenzhou, combining creativity with safety to bring joy and learning to children worldwide.</p></div>
      <div className="about-image"><Image src={factory} alt="SafeFun manufacturing capability" fill priority sizes="50vw"/><span><b>20+</b> years of industry experience</span></div>
    </section>
    <TrustStrip/>
    <section className="section story container">
      <div><span className="eyebrow">Our story</span><h2>Experience that listens</h2></div>
      <div><p className="lead">For over two decades, our team has learned what operators need and what keeps children coming back: inventive play, dependable quality and a partner who responds.</p><p>Our designs have been adopted by clients worldwide, valued for their innovation, durability and engaging play experiences. From concept to delivery, we build lasting partnerships through reliable service and genuine passion for what we create.</p></div>
    </section>
    <section className="section surface">
      <div className="container"><div className="section-heading center"><span className="eyebrow">What guides us</span><h2>The way we work</h2></div><div className="values-grid"><article><Lightbulb/><h3>Creative curiosity</h3><p>Fresh ideas grounded in how children explore, move and learn.</p></article><article><ShieldCheck/><h3>Responsible quality</h3><p>Practical engineering and careful production for long-term use.</p></article><article><HeartHandshake/><h3>Warm service</h3><p>We listen, care and communicate with clarity from start to finish.</p></article></div></div>
    </section>
    <section className="section factory-feature container">
      <div><Image src={cnc} alt="Precision playground component manufacturing" fill sizes="50vw"/></div>
      <div><span className="eyebrow">Manufacturing mindset</span><h2>Behind every joyful detail is serious craftsmanship.</h2><p>Good play equipment must perform day after day. Our team combines skilled fabrication, careful assembly and practical inspection to create systems ready for demanding commercial environments.</p><ul><li><CheckCircle2/>Factory-direct project coordination</li><li><CheckCircle2/>Custom colors, themes and layouts</li><li><CheckCircle2/>Clear export packing and documentation</li></ul></div>
    </section>
    <Cta/>
  </>;
}
