"use client";

import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import ContactActions from "@/components/ContactActions";
import ContactFormEmbed from "@/components/ContactFormEmbed";
import NewsletterSignup from "@/components/NewsletterSignup";
import LocalPhoto from "@/components/ui/LocalPhoto";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { pick, ui } from "@/lib/i18n/ui";
import type { NewsletterMode } from "@/lib/newsletter";
import type { SiteSettings } from "@/lib/types";

export default function ContactContent({
  siteSettings,
  newsletterMode,
}: {
  siteSettings: SiteSettings;
  newsletterMode: NewsletterMode;
}) {
  const { lang } = useLanguage();

  return (
    <div>
      <PageHeader eyebrow={pick(ui.contact.eyebrow, lang)} title={pick(ui.contact.title, lang)} lede={pick(ui.contact.lede, lang)} />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
        <LocalPhoto
          src="/images/daniella-portrait-candid.jpg"
          alt={lang === "en" ? "Daniella Hadar" : "דניאלה הדר"}
          className="mx-auto mb-8 aspect-square w-44 rounded-full shadow-lg shadow-ink/15 sm:w-56"
          sizes="224px"
        />
        <ContactActions
          phone={siteSettings.phone}
          email={siteSettings.email}
          showValues
          centered
          className="[&>a]:w-full [&>a]:justify-start sm:[&>a]:w-auto"
        />

        <p className="mx-auto mt-8 max-w-xl text-center text-ink/80">{pick(ui.contact.hoursBody, lang)}</p>

        <section className="mt-12 border-t border-ink/10 pt-10" aria-labelledby="contact-form-title">
          <div className="mx-auto max-w-xl">
            <h2 id="contact-form-title" className="text-h3 font-serif font-normal text-ink">
              {pick(ui.contact.formTitle, lang)}
            </h2>
            <p className="mt-2 text-ink/80">{pick(ui.contact.formBody, lang)}</p>
            <p className="mt-3 rounded-card bg-champagne/30 p-3 text-sm text-ink/85">
              {pick({ he: "אנא השאירו רק פרטי קשר הדרושים למענה. אין לשלוח בטופס מידע רפואי אישי, אבחנות, מסמכים או פרטי זהות.", en: "Please only provide contact details needed for a response. Do not submit personal medical information, diagnoses, documents or identity details." }, lang)}{" "}
              <Link href="/privacy-policy" className="font-semibold underline">{pick({ he: "מדיניות הפרטיות", en: "Privacy policy" }, lang)}</Link>.
            </p>
            <div className="mt-5">
              <ContactFormEmbed />
            </div>
          </div>
        </section>

        <NewsletterSignup mode={newsletterMode} />
      </div>
    </div>
  );
}
