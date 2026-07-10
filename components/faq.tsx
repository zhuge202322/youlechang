"use client";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
const faqs=[{q:"How long does a custom project take?",a:"Timing depends on size, complexity and shipping destination. Once we understand your space and scope, we will provide a practical project schedule."},{q:"Can you customize the theme and layout?",a:"Yes. Our team can adapt colors, play events, graphics and overall layout to your venue, audience and brand direction."},{q:"Do you support international delivery?",a:"Yes. We prepare export packing and documentation, coordinate shipping requirements and provide installation drawings and guidance."}];
export function Faq(){const [open,setOpen]=useState(0);return <div className="faq">{faqs.map((f,i)=><article key={f.q}><button onClick={()=>setOpen(open===i?-1:i)} aria-expanded={open===i}>{f.q}<ChevronDown/></button>{open===i&&<p>{f.a}</p>}</article>)}</div>}
