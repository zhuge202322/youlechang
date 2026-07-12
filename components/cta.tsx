import { ArrowRight, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export function Cta() {
  return <section className="cta container"><div className="cta-copy"><span className="eyebrow light">You get what you want</span><h2>Ready to create a Wonder Land?</h2><p>Share your space, vision and players&rsquo; kind. We&rsquo;ll get back to you with full design and quotation asap.</p><div className="cta-points"><span><CheckCircle2/>Early project consultation</span><span><CheckCircle2/>Custom concept direction</span><span><CheckCircle2/>Export coordination</span></div></div><Link className="button button-white" href="/inquiry">Plan My Playground <ArrowRight/></Link></section>;
}
