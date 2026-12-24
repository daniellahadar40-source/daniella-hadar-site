import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "תודה | דניאלה הדר",
  robots: { index: false, follow: false },
};

// TODO (צריך חיבור): לא נמצא בקוד או באתר קישור קיים לדף תשלום האפסייל בקארדקום עבור קורס תו נכה, ולכן לא הומצא קישור. יש להחליף את הערך הבא בקישור התשלום הרשמי לפני פרסום לפרודקשן.
const UPSELL_PAYMENT_URL = "#TODO-cardcom-upsell-link";

export default function TodaPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-16 text-center" dir="rtl">
      <h1 className="mb-4 text-3xl font-bold text-ink md:text-4xl">תודה שקניתם את הקורס 🫶</h1>
      <p className="mx-auto mb-10 max-w-xl text-lg leading-relaxed text-ink/80">פרטי הגישה והחשבונית בדרך למייל שלכם. לא הגיעו? בדקו בספאם, ואם עדיין לא — כתבו לי.</p>
      <section className="rounded-3xl border border-ink/10 bg-white/70 p-6 shadow-sm md:p-8">
        <h2 className="mb-3 text-2xl font-bold text-ink">אבל רגע, שלב 2 מתוך 3:</h2>
        <p className="mb-4 leading-relaxed text-ink/80">גם תו נכה מגיע להרבה אנשים שלא יודעים איך לבקש אותו נכון. בקורס קצר וברור אני מסבירה צעד אחרי צעד איך מגישים, אילו מסמכים לצרף ואיך לא ליפול על טעויות קטנות שעולות בזמן ובעצבים.</p>
        <p className="mb-6 leading-relaxed text-ink/80">זו הזדמנות שפתוחה רק למי שרכשו את קורס קצבת הנכות, ורק בדף הזה: במקום 397 ₪, המחיר שלכם עכשיו הוא 97 ₪ בלבד.</p>
        <a href={UPSELL_PAYMENT_URL} data-todo="cardcom-upsell-link-needed" className="block w-full rounded-full bg-terracotta px-6 py-4 text-lg font-bold text-white transition hover:opacity-90">אני רוצה את הקורס במחיר מיוחד!</a>
        <Link href="/toda/siyum" className="mt-4 block w-full rounded-full border border-ink/20 px-6 py-3 font-medium text-ink transition hover:bg-ink/5">לא תודה, אני לא מעוניין בקורס במחיר מיוחד</Link>
      </section>
    </main>
  );
}
