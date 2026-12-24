import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "תודה | דניאלה הדר",
  robots: { index: false, follow: false },
};

// TODO (צריך חיבור): לא נמצא בקוד או באתר קישור קיים לדף תשלום האפסייל בקארדקום עבור קורס תו נכה, ולכן לא הומצא קישור. יש להחליף את הערך הבא בקישור התשלום הרשמי לפני פרסום לפרודקשן.
const  UPSELL_PAYMENT_URL="https://secure.cardcom.solutions/EA/EA5/2xuKZHKtEag4c2skyAowg/PaymentSP";

export default function TodaPage() {
  return (
    <main className="mx-auto w-full max-w-2xl px-5 py-16 text-center" dir="rtl">
      <p className="mb-4 text-sm font-medium tracking-wide text-brand">שלב 2 מתוך 3</p>
      <h1 className="mb-6 text-3xl font-bold text-ink md:text-4xl">תודה שקניתם את הקורס 🫶</h1>
      <p className="mx-auto mb-12 max-w-xl text-lg leading-loose text-ink/80">
        פרטי הגישה והחשבונית בדרך למייל שלכם.
        <br />
        לא הגיעו? בדקו בספאם.
        <br />
        אם עדיין לא — כתבו לי.
      </p>
      <section className="rounded-3xl border border-ink/10 bg-white/70 p-6 shadow-sm md:p-10">
        <div className="space-y-6 text-lg leading-loose text-ink/85">
          <h2 className="text-3xl font-bold text-ink">אבל רגע...</h2>
          <p>יש לי עוד משהו קטן שיכול לחסוך לכם הרבה כאב ראש.</p>
          <p className="text-2xl font-bold text-terracotta">תו נכה.</p>
          <p>הרבה אנשים זכאים לו, אבל נופלים בדרך בגלל מסמך חסר, ניסוח לא נכון או הגשה לא מסודרת.</p>
          <p>בקורס תו נכה אני מראה לכם, צעד אחרי צעד, איך מגישים נכון מההתחלה.</p>
          <div className="space-y-2">
            <p>בלי בירוקרטיה מבלבלת.</p>
            <p>בלי לשלם הון לגורמים חיצוניים.</p>
            <p>ובלי לנחש מה צריך לצרף.</p>
          </div>
          <p className="font-bold text-ink">והנה החלק הכי טוב:</p>
          <p>
            ההצעה הזאת פתוחה <strong className="text-xl font-bold text-ink">רק לרוכשי קורס קצבת הנכות</strong>, ורק בדף הזה.
          </p>
          <div className="space-y-3 py-2">
            <p className="text-xl font-bold text-ink/70 line-through decoration-terracotta decoration-2">במקום 397 ₪</p>
            <p className="text-xl text-ink">
              המחיר שלכם עכשיו: <strong className="text-3xl font-bold text-terracotta">97 ₪ בלבד</strong>
            </p>
          </div>
        </div>
        <a href={UPSELL_PAYMENT_URL} data-todo="cardcom-upsell-link-needed" className="mt-8 block w-full rounded-full bg-terracotta px-6 py-4 text-lg font-bold text-white transition hover:opacity-90">אני רוצה את הקורס במחיר מיוחד!</a>
        <Link href="/toda/siyum" className="mt-4 block w-full rounded-full border border-ink/20 px-6 py-3 font-medium text-ink transition hover:bg-ink/5">לא תודה, אני לא מעוניין בקורס במחיר מיוחד</Link>
      </section>
    </main>
  );
}
