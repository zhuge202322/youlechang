"use client";

import { Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Suspense, useState } from "react";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "./logo";
import { LanguageSelector } from "./language-selector";

const links = [
  ["/", "home"],
  ["/products", "products"],
  ["/solutions", "solutions"],
  ["/projects", "projects"],
  ["/blog", "blog"],
  ["/about", "about"],
] as const;

export function Header() {
  const t = useTranslations("header");
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return <header className="site-header">
    <div className="nav-wrap">
      <Logo />
      <div className="header-right">
        <nav className={`main-nav ${open ? "is-open" : ""}`} aria-label={t("navigationAria")}>
          {links.map(([href, label]) => <Link key={href} href={href} onClick={()=>setOpen(false)} className={path === href || (href !== "/" && path.startsWith(href)) ? "active" : ""}>{t(label)}</Link>)}
          <Link className="button nav-mobile-cta" href="/inquiry" onClick={()=>setOpen(false)}>{t("startProject")}</Link>
        </nav>
        <div className="nav-actions">
          <Suspense fallback={<div className="language-selector" aria-hidden="true"><button type="button" tabIndex={-1} disabled/></div>}>
            <LanguageSelector/>
          </Suspense>
          <Link className="button nav-cta" href="/inquiry">{t("getQuote")}</Link>
          <button className="menu-button" onClick={()=>setOpen(!open)} aria-label={t("toggleMenuAria")} aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
        </div>
      </div>
    </div>
  </header>;
}
