"use client";

import Link from "next/link";
import SocialLinks from "@/components/SocialLinks";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { pick, ui } from "@/lib/i18n/ui";
import { translateSiteName, translateTagline } from "@/lib/i18n/content-en";
import type { SiteSettings } from "@/lib/types";

export default function FooterContent({ siteSettings }: { siteSettings: SiteSettings }) {
  const { lang } = useLanguage();

  const siteLinks = [
    { href: "/courses", label: pick(ui.nav.coursesFull, lang) },
    { href: "/knowledge", label: pick(ui.nav.knowledgeFull, lang) },
    { href: "/about", label: pick(ui.nav.about, lang) },
    { href: "/testimonials", label: pick(ui.nav.testimonials, lang) },
    { href: "/contact", label: pick(ui.nav.contact, lang) },
  ];

  return (
    <footer className="bg-ink text-cream/75">
      <div className="mx-auto max-w-6xl px-4 py-12 text-sm sm:px-6">
        <div className="grid gap-8 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-serif text-lg text-cream">{translateSiteName(siteSettings.siteName, lang, siteSettings.siteNameEn)}</p>
            <p className="mt-1 text-cream/75">{translateTagline(siteSettings.tagline, lang, siteSettings.taglineEn)}</p>
            <SocialLinks links={siteSettings.socialLinks} size={28} className="mt-4" />
          </div>

          <nav aria-label={pick(ui.nav.siteNav, lang)} className="flex flex-col gap-1.5">
            <p className="mb-1 text-caption font-semibold tracking-wide text-cream/60">{pick(ui.footer.navHeading, lang)}</p>
            {siteLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-cream">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-1.5">
            <p className="mb-1 text-caption font-semibold tracking-wide text-cream/60">{pick(ui.footer.contactHeading, lang)}</p>
            {siteSettings.phone && (
              <a href={`tel:${siteSettings.phone}`} className="hover:text-cream" dir="ltr">
                {siteSettings.phone}
              </a>
            )}
            {siteSettings.email && (
              <a href={`mailto:${siteSettings.email}`} className="hover:text-cream" dir="ltr">
                {siteSettings.email}
              </a>
            )}
            <Link href="/accessibility-statement" className="mt-2 hover:text-cream">
              {pick(ui.footer.accessibility, lang)}
            </Link>
            <Link href="/privacy-policy" className="hover:text-cream">
              {pick(ui.footer.privacy, lang)}
            </Link>
            <Link href="/privacy-policy#marketing-preferences" className="hover:text-cream">
              {pick({ he: "העדפות פרטיות", en: "Privacy preferences" }, lang)}
            </Link>
          </div>
        </div>
        <p className="mt-8 border-t border-cream/15 pt-6 text-xs text-cream/60">{pick(ui.footer.legalLine, lang)}</p>
      </div>
    </footer>
  );
}
