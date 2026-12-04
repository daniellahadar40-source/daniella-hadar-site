import type { Metadata } from "next";
import { getSiteSettings } from "@/lib/data";
import { createPageMetadata } from "@/lib/metadata";
import AboutContent from "@/components/about/AboutContent";

export const metadata: Metadata = createPageMetadata({
  title: "אודות",
  description: "הסיפור המקצועי של דניאלה הדר, עובדת סוציאלית קלינית למיצוי זכויות רפואיות.",
  path: "/about",
});

export default async function AboutPage() {
  const siteSettings = await getSiteSettings();
  return <AboutContent siteSettings={siteSettings} />;
}
