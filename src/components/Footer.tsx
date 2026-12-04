import { getSiteSettings } from "@/lib/data";
import FooterContent from "@/components/FooterContent";

export default async function Footer() {
  const siteSettings = await getSiteSettings();
  return <FooterContent siteSettings={siteSettings} />;
}
