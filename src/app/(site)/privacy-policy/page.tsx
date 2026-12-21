import type { Metadata } from "next";
import { createPageMetadata } from "@/lib/metadata";
import PrivacyPolicyContent from "@/components/PrivacyPolicyContent";

export const metadata: Metadata = createPageMetadata({
  title: "מדיניות פרטיות",
  description: "מדיניות הפרטיות של אתר דניאלה הדר.",
  path: "/privacy-policy",
  index: false,
});

export default function PrivacyPolicyPage() {
  return <PrivacyPolicyContent />;
}
