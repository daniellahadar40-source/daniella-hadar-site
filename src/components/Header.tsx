"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";
import SocialLinks from "@/components/SocialLinks";
import LanguageToggle from "@/components/LanguageToggle";
import { MenuIcon, CloseIcon, LeafIcon } from "@/components/ui/icons";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { pick, ui } from "@/lib/i18n/ui";
import type { SocialLink } from "@/lib/types";

export default function Header({ socialLinks }: { socialLinks?: SocialLink[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileNavRef = useRef<HTMLElement>(null);
  const { lang } = useLanguage();

  const navLinks = [
    { href: "/", label: pick(ui.nav.home, lang) },
    { href: "/courses", label: pick(ui.nav.courses, lang) },
    { href: "/knowledge", label: pick(ui.nav.knowledge, lang) },
    { href: "/about", label: pick(ui.nav.about, lang) },
    { href: "/contact", label: pick(ui.nav.contact, lang) },
  ];

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (open) {
      mobileNavRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    }
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  const closeMenuAndRestoreFocus = () => {
    setOpen(false);
    requestAnimationFrame(() => menuButtonRef.current?.focus());
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/95 backdrop-blur">
      <nav
        aria-label={pick(ui.nav.ariaLabel, lang)}
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-5 px-4 py-4 sm:px-6"
      >
        <Link href="/" className="flex shrink-0 items-center gap-1.5 leading-tight text-start" onClick={() => setOpen(false)}>
          <LeafIcon width={17} height={18} className="shrink-0 text-sage" />
          <span className="flex flex-col">
            <span className="font-serif text-[22px] text-ink">
              {lang === "en" ? "Daniella Hadar" : "דניאלה הדר"}
            </span>
            <span className="text-xs text-smoked-blue">{pick(ui.siteTagline, lang)}</span>
          </span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`pb-2 text-[15px] font-medium transition ${
                  active
                    ? "border-b-2 border-smoked-blue text-ink"
                    : "border-b-2 border-transparent text-ink hover:text-smoked-blue"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <LanguageToggle className="hidden sm:inline-flex" />
          <Button href="/contact" className="hidden shrink-0 px-5 py-2 text-sm sm:inline-flex">
            {pick(ui.header.contactCta, lang)}
          </Button>
          <SocialLinks links={socialLinks} size={24} className="hidden sm:flex" />
          <button
            ref={menuButtonRef}
            type="button"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-full border border-ink/20 p-2 text-ink transition hover:bg-ink/5 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? pick(ui.nav.menuClose, lang) : pick(ui.nav.menuOpen, lang)}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <CloseIcon width={22} height={22} /> : <MenuIcon width={22} height={22} />}
          </button>
        </div>
      </nav>

      <nav
        ref={mobileNavRef}
        id="mobile-nav"
        aria-label={pick(ui.nav.ariaLabelMobile, lang)}
        className={`${open ? "flex" : "hidden"} flex-col gap-1 border-t border-ink/10 bg-cream px-4 py-4 text-base text-ink lg:hidden`}
        onKeyDown={(event) => {
          if (event.key === "Escape") closeMenuAndRestoreFocus();
        }}
      >
        {navLinks.map((link) => {
          const active = isActive(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={active ? "page" : undefined}
              className={`min-h-11 rounded-full px-3 py-2.5 transition hover:bg-sage/15 hover:text-smoked-blue ${
                active ? "bg-sage/15 font-semibold text-smoked-blue" : ""
              }`}
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          );
        })}
        <div className="mt-2 flex items-center gap-3 sm:hidden">
          <LanguageToggle />
        </div>
        <Button href="/contact" className="mt-2 inline-block text-center sm:hidden" onClick={() => setOpen(false)}>
          {pick(ui.header.contactCta, lang)}
        </Button>
      </nav>
    </header>
  );
}
