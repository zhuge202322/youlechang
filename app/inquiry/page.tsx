import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { InquiryForm } from "@/components/inquiry-form";
import { Faq } from "@/components/faq";
import { contact } from "@/data/site";

export const metadata:Metadata={title:"Request a Playground Quote"};
export default function InquiryPage(){return <><section className="inquiry-hero container"><div><span className="eyebrow light">Let’s build something joyful</span><h1>Tell us about your playground vision.</h1><p>Share a few details and Alicia will help you turn your space into a safe, memorable play destination.</p></div></section><section className="inquiry-layout section container"><aside><span className="eyebrow">Direct communication</span><h2>Talk to a real project specialist</h2><p>Questions before you begin? Reach our team directly.</p><a href={`mailto:${contact.email}`}><span><Mail/></span><div><small>Email us</small><b>{contact.email}</b></div></a><a href={`tel:${contact.phone.replace(/\s/g,"")}`}><span><Phone/></span><div><small>Call Alicia Huang</small><b>{contact.phone}</b></div></a><div className="address-card"><MapPin/><div><small>SafeFun headquarters</small><b>{contact.address}</b></div></div></aside><InquiryForm/></section><section className="section surface"><div className="container faq-layout"><div><span className="eyebrow">Helpful answers</span><h2>Before we get started</h2><p>Every project is different, but these are the questions we hear most often.</p></div><Faq/></div></section></>}
