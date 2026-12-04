import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/data";
import { createPageMetadata } from "@/lib/metadata";
import { getNewsletterMode } from "@/lib/newsletter";
import ContactContent from "@/components/contact/ContactContent";

export const metadata: Metadata = createPageMetadata({
  title: "יצירת קשר",
  description: "פרטי יצירת קשר עם דניאלה הדר, עובדת סוציאלית קלינית למיצוי זכויות רפואיות.",
  path: "/contact",
});

export default async function ContactPage() {
  const siteSettings = await getSiteSettings();
  const newsletterMode = getNewsletterMode();
  return <ContactContent siteSettings={siteSettings} newsletterMode={newsletterMode} />;
}
