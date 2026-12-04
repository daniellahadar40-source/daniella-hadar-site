"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { pick, ui } from "@/lib/i18n/ui";

export default function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, toggleLang } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLang}
      aria-label={pick(ui.languageToggleAria, lang)}
      className={`inline-flex min-h-9 items-center justify-center rounded-full border border-ink/20 px-3.5 py-1.5 text-sm font-semibold text-ink transition hover:bg-ink/5 ${className}`}
    >
      {pick(ui.languageToggle, lang)}
    </button>
  );
}
