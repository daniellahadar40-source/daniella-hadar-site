"use client";

import { PortableText } from "@portabletext/react";
import PageHeader from "@/components/ui/PageHeader";
import Button from "@/components/ui/Button";
import LocalPhoto from "@/components/ui/LocalPhoto";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { pick, ui } from "@/lib/i18n/ui";
import type { SiteSettings } from "@/lib/types";

export default function AboutContent({ siteSettings }: { siteSettings: SiteSettings }) {
  const { lang } = useLanguage();
  const storyParagraphs = pick(ui.about.storyParagraphs, lang);
  const approachItems = pick(ui.about.approachItems, lang);
  // טקסט אודות לפי שפה בנפרד - אין להציג aboutText (עברית) כשנבחרה
  // אנגלית אם לא מולא aboutTextEn; אז יוצג הטקסט המובנה באנגלית.
  const aboutTextForLang = lang === "en" ? siteSettings.aboutTextEn : siteSettings.aboutText;

  return (
    <div>
      <PageHeader eyebrow={pick(ui.about.eyebrow, lang)} title={pick(ui.about.title, lang)} lede={pick(ui.about.lede, lang)} />

      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20">
        <section aria-labelledby="about-story-title">
          <h2 id="about-story-title" className="text-h2 font-serif font-normal leading-tight text-ink">
            {pick(ui.about.storyTitle, lang)}
          </h2>
          <div className="mt-6 grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <LocalPhoto
              src="/images/daniella-portrait-outdoor.jpg"
              alt={pick(ui.home.heroCaption, lang)}
              className="aspect-[4/5] w-full max-w-[320px] rounded-card shadow-lg shadow-ink/15"
              sizes="(min-width: 1024px) 320px, 70vw"
            />
            <div className="prose prose-neutral max-w-none text-ink/90">
              {aboutTextForLang ? (
                <PortableText value={aboutTextForLang} />
              ) : (
                storyParagraphs.map((text) => <p key={text}>{text}</p>)
              )}
            </div>
          </div>
        </section>

        <section className="mt-16 border-y border-ink/10 py-12 sm:mt-20 sm:py-16" aria-labelledby="approach-title">
          <h2 id="approach-title" className="text-h2 font-serif font-normal text-ink">
            {pick(ui.about.approachTitle, lang)}
          </h2>
          <dl className="mt-8 grid gap-8 md:grid-cols-3 md:gap-0">
            {approachItems.map((item, index) => (
              <div
                key={item.title}
                className={
                  index === 0
                    ? "md:pe-8"
                    : index === approachItems.length - 1
                      ? "border-t border-ink/10 pt-8 md:border-s md:border-t-0 md:ps-8 md:pt-0"
                      : "border-t border-ink/10 pt-8 md:border-s md:border-t-0 md:px-8 md:pt-0"
                }
              >
                <dt className="text-h3 font-serif font-normal text-ink">{item.title}</dt>
                <dd className="mt-2.5 leading-relaxed text-ink/80">{item.body}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-16 rounded-card bg-smoked-blue px-6 py-10 text-center text-cream sm:mt-20 sm:px-10 sm:py-12" aria-labelledby="about-contact-title">
          <h2 id="about-contact-title" className="text-h2 font-serif font-normal">
            {pick(ui.about.contactBandTitle, lang)}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-cream/85">{pick(ui.about.contactBandBody, lang)}</p>
          <div className="mt-6">
            <Button href="/contact" variant="inverse">
              {pick(ui.about.contactCta, lang)}
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
