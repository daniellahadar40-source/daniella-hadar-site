import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "תודה | דניאלה הדר",
  robots: { index: false, follow: false },
};

export default function SiyumPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-16 text-center" dir="rtl">
      <p className="mb-3 text-sm font-medium text-olive">שלב 3 מתוך 3</p>
      <h1 className="mb-4 text-3xl font-bold text-ink md:text-4xl">הכול מוכן 🫶</h1>
      <p className="mx-auto mb-8 max-w-xl text-lg leading-relaxed text-ink/80">פרטי הגישה לקורס והחשבונית בדרך למייל שלכם. לא הגיעו? בדקו בספאם, ואם עדיין לא — כתבו לי.</p>
      <Link href="/courses" className="inline-block rounded-full bg-terracotta px-8 py-4 text-lg font-bold text-white transition hover:opacity-90">לכל הקורסים</Link>
    </main>
  );
}
