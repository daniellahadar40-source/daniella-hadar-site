import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tracking integration test",
  robots: { index: false, follow: false, nocache: true },
  referrer: "no-referrer",
};

export default function PixelPreviewLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body style={{ fontFamily: "Arial, sans-serif", margin: "2rem", lineHeight: 1.7 }}>
        {children}
      </body>
    </html>
  );
}
