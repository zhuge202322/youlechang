import type { Metadata } from "next";
import { CalendarRange, LayoutTemplate, Mail, MapPin, Phone, UsersRound } from "lucide-react";
import { Faq } from "@/components/faq";
import { InquiryForm } from "@/components/inquiry-form";
import { TrustStrip } from "@/components/trust-strip";
import { contact } from "@/data/site";

export const metadata: Metadata = { title: "Request a Playground Quote" };

export default function InquiryPage() {
  return <>
    <section className="inquiry-hero container"><div><span className="eyebrow light">Let’s build something joyful</span><h1>Tell us about your playground vision.</h1><p>Share more details and let’s build a safe, memorable wonder land together!</p></div><aside className="inquiry-brief" aria-label="Information that helps us prepare your proposal"><span>For a useful proposal</span><ul><li><LayoutTemplate/><div><b>Space details</b><small>Floor plan, dimensions or available area</small></div></li><li><UsersRound/><div><b>Audience & venue</b><small>Target ages and business format</small></div></li><li><CalendarRange/><div><b>Project direction</b><small>Opening goal, theme and budget range</small></div></li></ul></aside></section>
    <TrustStrip/>
    <section className="inquiry-layout section container">
      <aside><span className="eyebrow">Direct communication</span><h2>Talk to us</h2><p>Questions before you begin? Reach our team directly.</p><a href={`mailto:${contact.email}`}><span><Mail/></span><div><small>Email us</small><b>{contact.email}</b></div></a><a href={`tel:${contact.phone.replace(/\s/g, "")}`}><span><Phone/></span><div><small>Call Alicia Huang</small><b>{contact.phone}</b></div></a><div className="address-card"><MapPin/><div><small>SafeFun headquarters</small><b>{contact.address}</b></div></div><div className="inquiry-next"><span>What happens next</span><ol><li><b>01</b><p>We review your brief and clarify the project priorities.</p></li><li><b>02</b><p>Our team develops the right layout and equipment direction.</p></li><li><b>03</b><p>You receive a tailored proposal for discussion.</p></li></ol></div></aside>
      <InquiryForm/>
    </section>
    <section className="section surface"><div className="container faq-layout"><div><span className="eyebrow">Helpful answers</span><h2>Before we get started</h2><p>Every project is different, but these are the questions we hear most often.</p></div><Faq/></div></section>
  </>;
}
