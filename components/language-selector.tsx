"use client";

import { Check, ChevronDown, Languages } from "lucide-react";
import { useState } from "react";

export function LanguageSelector() {
  const [open, setOpen] = useState(false);

  return <div className="language-selector">
    <button type="button" aria-label="Select language" aria-expanded={open} onClick={() => setOpen(!open)}>
      <Languages/><span>EN</span><ChevronDown/>
    </button>
    {open && <div className="language-menu" role="menu">
      <button type="button" role="menuitem" onClick={() => setOpen(false)}><Check/> English</button>
      <span>More languages coming soon</span>
    </div>}
  </div>;
}
