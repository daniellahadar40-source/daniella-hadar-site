"use client";

import Script from "next/script";

declare global {
  interface Window {
    Tally?: { loadEmbeds: () => void };
  }
}

export default function ContactFormEmbed() {
  return (
    <>
      <iframe
        data-tally-src="https://tally.so/embed/aOYX0W?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
        loading="lazy"
        width="100%"
        height="400"
        title="טופס יצירת קשר"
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
