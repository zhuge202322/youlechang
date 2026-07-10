"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./logo";

const links = [
  ["/", "Home"], ["/products", "Products"], ["/projects", "Projects"], ["/about", "About Us"],
];

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="nav-wrap">
      <Logo />
      <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
        {links.map(([href, label]) => <Link key={href} href={href} onClick={()=>setOpen(false)} className={path === href || (href !== "/" && path.startsWith(href)) ? "active" : ""}>{label}</Link>)}
        <Link className="button nav-mobile-cta" href="/inquiry" onClick={()=>setOpen(false)}>Start a Project</Link>
      </nav>
      <div className="nav-actions">
        <Link className="button nav-cta" href="/inquiry">Get a Quote</Link>
        <button className="menu-button" onClick={()=>setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
      </div>
    </div>
  </header>;
}
