import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { contact, solutions } from "@/data/site";
import { Logo } from "./logo";

export function Footer() {
  return <footer className="footer">
    <div className="footer-top container">
      <div className="footer-brand"><Logo inverse/><p>With established factory and experienced design team, SafeFun brings your dreamed Wonder Land to you.</p></div>
      <div><h3>Explore</h3><Link href="/products">Products</Link><Link href="/solutions">Solutions</Link><Link href="/projects">Global Projects</Link><Link href="/blog">Blog</Link><Link href="/about">About SafeFun</Link></div>
      <div><h3>Solutions</h3>{solutions.map(solution=><Link key={solution.slug} href={`/solutions/${solution.slug}`}>{solution.name}</Link>)}</div>
      <div><h3>Contact</h3><a href={`mailto:${contact.email}`}><Mail/> {contact.email}</a><a href={`tel:${contact.phone.replace(/\s/g,"")}`}><Phone/> {contact.phone}</a><p className="footer-address"><MapPin/> Wenzhou, Zhejiang, China</p></div>
    </div>
    <div className="footer-bottom container"><span>© {new Date().getFullYear()} SafeFun Amusement Equipment. All rights reserved.</span><Link href="/inquiry">Talk to us <ArrowUpRight/></Link></div>
  </footer>;
}
