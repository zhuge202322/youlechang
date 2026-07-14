"use client";

import { Check, ChevronDown, Languages } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { locales, type Locale } from "@/i18n/config";
import { usePathname, useRouter } from "@/i18n/navigation";

export function LanguageSelector() {
  const activeLocale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const t = useTranslations("languageSelector");
  const [open, setOpen] = useState(false);

  function selectLocale(locale: Locale) {
    const query = searchParams.toString();
    const href = `${pathname}${query ? `?${query}` : ""}${window.location.hash}`;

    router.replace(href, { locale });
    setOpen(false);
  }

  return (
    <div className="language-selector">
      <button
        type="button"
        aria-label={t("selectAria")}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-controls="language-menu"
        onClick={() => setOpen((isOpen) => !isOpen)}
      >
        <Languages aria-hidden="true" />
        <span>{t(`codes.${activeLocale}`)}</span>
        <ChevronDown aria-hidden="true" />
      </button>
      {open ? (
        <div
          id="language-menu"
          className="language-menu"
          role="menu"
          aria-label={t("chooseLanguage")}
        >
          {locales.map((locale) => {
            const isActive = locale === activeLocale;

            return (
              <button
                type="button"
                role="menuitem"
                aria-current={isActive ? "true" : undefined}
                onClick={() => selectLocale(locale)}
                key={locale}
              >
                {isActive ? <Check aria-hidden="true" /> : null}
                {t(`names.${locale}`)}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
