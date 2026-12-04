"use client";

import Script from "next/script";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { pick } from "@/lib/i18n/ui";

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

export default function ContactFormEmbed() {
  const { lang } = useLanguage();
  return (
    <>
      <iframe
        data-tally-src="https://tally.so/embed/aOYX0W?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
        loading="lazy"
        width="100%"
        height="400"
        title={pick({ he: "טופס יצירת קשר", en: "Contact form" }, lang)}
        className="rounded-card"
      />
      <Script
        src="https://tally.so/widgets/embed.js"
        strategy="afterInteractive"
        onLoad={() => {
          window.Tally?.loadEmbeds();
        }}
      />
    </>
  );
}
