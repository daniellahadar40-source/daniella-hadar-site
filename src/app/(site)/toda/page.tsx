import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "תודה | דניאלה הדר",
  robots: { index: false, follow: false },
};

export default function TodaPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-16 text-center" dir="rtl">
      <h1 className="mb-6 text-3xl font-bold text-ink md:text-4xl">תודה שקניתם את הקורס 🫶</h1>
      <p className="mx-auto mb-10 max-w-xl text-lg leading-loose text-ink/80">
        פרטי הגישה והחשבונית בדרך למייל שלכם.
        <br />
        לא הגיעו? בדקו בספאם.
        <br />
        אם עדיין לא — כתבו לי.
      </p>
      <Link
        href="/"
        className="inline-block rounded-full border border-ink/20 px-6 py-3 font-medium text-ink transition hover:bg-ink/5"
      >
        חזרה לדף הבית
      </Link>
    </main>
  );
}
