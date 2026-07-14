"use client";

import { ChevronDown } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

const faqKeys = ["timeline", "customization", "delivery"] as const;

export function Faq() {
  const t = useTranslations("faq");
  const [open, setOpen] = useState(0);

  return <div className="faq">{faqKeys.map((key, index) => <article key={key}><button onClick={()=>setOpen(open===index?-1:index)} aria-expanded={open===index}>{t(`${key}.question`)}<ChevronDown/></button>{open===index&&<p>{t(`${key}.answer`)}</p>}</article>)}</div>;
}
