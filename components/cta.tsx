import { ArrowRight } from "lucide-react";
import Link from "next/link";

export function Cta() {
  return <section className="cta container"><div><span className="eyebrow light">Your idea, engineered</span><h2>Ready to create a place children never want to leave?</h2><p>Share your space, audience and vision. Our team will prepare a tailored concept and quotation.</p></div><Link className="button button-white" href="/inquiry">Plan My Playground <ArrowRight/></Link></section>;
}
