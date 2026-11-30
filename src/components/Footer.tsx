import Link from "next/link";
import { getSiteSettings } from "@/lib/data";

const siteLinks = [
  { href: "/courses", label: "קורסים דיגיטליים" },
  { href: "/knowledge", label: "מרכז הידע" },
  { href: "/about", label: "אודות" },
  { href: "/testimonials", label: "המלצות" },
  { href: "/contact", label: "יצירת קשר" },
];

const socialIcons: Record<string, { label: string; icon: React.ReactNode }> = {
  facebook: {
    label: "פייסבוק",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.14 8.44 9.94v-7.03H7.9v-2.91h2.54V9.84c0-2.51 1.49-3.9 3.78-3.9 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.91h-2.34V22c4.78-.8 8.44-4.94 8.44-9.94Z" />
      </svg>
    ),
  },
  instagram: {
    label: "אינסטגרם",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M12 2.2c2.7 0 3 .01 4.1.06 1 .05 1.6.2 1.9.35.5.2.9.45 1.3.85.4.4.65.8.85 1.3.15.3.3.9.35 1.9.05 1.1.06 1.4.06 4.1s-.01 3-.06 4.1c-.05 1-.2 1.6-.35 1.9-.2.5-.45.9-.85 1.3-.4.4-.8.65-1.3.85-.3.15-.9.3-1.9.35-1.1.05-1.4.06-4.1.06s-3-.01-4.1-.06c-1-.05-1.6-.2-1.9-.35-.5-.2-.9-.45-1.3-.85-.4-.4-.65-.8-.85-1.3-.15-.3-.3-.9-.35-1.9-.05-1.1-.06-1.4-.06-4.1s.01-3 .06-4.1c.05-1 .2-1.6.35-1.9.2-.5.45-.9.85-1.3.4-.4.8-.65 1.3-.85.3-.15.9-.3 1.9-.35 1.1-.05 1.4-.06 4.1-.06ZM12 0C9.25 0 8.92.01 7.8.07c-1.13.05-1.9.23-2.57.49-.7.27-1.3.64-1.9 1.24-.6.6-.97 1.2-1.24 1.9-.26.67-.44 1.44-.49 2.57C1.54 7.38 1.53 7.71 1.53 10.47v3.06c0 2.76.01 3.09.07 4.21.05 1.13.23 1.9.49 2.57.27.7.64 1.3 1.24 1.9.6.6 1.2.97 1.9 1.24.67.26 1.44.44 2.57.49 1.12.06 1.45.07 4.2.07s3.09-.01 4.21-.07c1.13-.05 1.9-.23 2.57-.49.7-.27 1.3-.64 1.9-1.24.6-.6.97-1.2 1.24-1.9.26-.67.44-1.44.49-2.57.06-1.12.07-1.45.07-4.21v-3.06c0-2.76-.01-3.09-.07-4.21-.05-1.13-.23-1.9-.49-2.57-.27-.7-.64-1.3-1.24-1.9-.6-.6-1.2-.97-1.9-1.24-.67-.26-1.44-.44-2.57-.49C15.09.01 14.76 0 12 0Z" />
        <path d="M12 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32Zm0 10.16a4 4 0 1 1 0-8 4 4 0 0 1 0 8ZM18.4 4.6a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0Z" />
      </svg>
    ),
  },
  tiktok: {
    label: "טיקטוק",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path d="M16.6 2h-3.1v13.6a3.1 3.1 0 1 1-2.2-2.97V9.4a6.2 6.2 0 1 0 5.3 6.13V8.6a7.9 7.9 0 0 0 4.6 1.48V6.9a4.8 4.8 0 0 1-4.6-4.9Z" />
      </svg>
    ),
  },
};

export default async function Footer() {
  const siteSettings = await getSiteSettings();

  return (
    <footer className="bg-ink text-cream/75">
      <div className="mx-auto max-w-6xl px-4 py-12 text-sm sm:px-6">
        <div className="grid gap-8 sm:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-serif text-lg text-cream">{siteSettings.siteName}</p>
            <p className="mt-1 text-cream/75">{siteSettings.tagline}</p>
            {(siteSettings.socialLinks ?? []).filter((link) => socialIcons[link.platform]).length > 0 && (
              <div className="mt-4 flex gap-3">
                {(siteSettings.socialLinks ?? [])
                  .filter((link) => socialIcons[link.platform])
                  .map((link) => (
                    <a
                      key={link.platform}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={socialIcons[link.platform].label}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-cream/75 transition hover:border-cream/40 hover:text-cream"
                    >
                      {socialIcons[link.platform].icon}
                    </a>
                  ))}
              </div>
            )}
          </div>

          <nav aria-label="ניווט באתר" className="flex flex-col gap-1.5">
            <p className="mb-1 text-caption font-semibold tracking-wide text-cream/60">ניווט</p>
            {siteLinks.map((link) => (
              <Link key={link.href} href={link.href} className="hover:text-cream">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-1.5">
            <p className="mb-1 text-caption font-semibold tracking-wide text-cream/60">יצירת קשר</p>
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
              הצהרת נגישות
            </Link>
            <Link href="/privacy-policy" className="hover:text-cream">
              מדיניות פרטיות
            </Link>
          </div>
        </div>
        <p className="mt-8 border-t border-cream/15 pt-6 text-xs text-cream/60">
          התוכן באתר זה הוא הדרכה כללית ואינו מהווה ייעוץ משפטי או רפואי אישי.
        </p>
      </div>
    </footer>
  );
}
