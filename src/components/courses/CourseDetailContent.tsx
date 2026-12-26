"use client";

import { PortableText } from "@portabletext/react";
import CmsImage from "@/components/CmsImage";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import AbstractArt from "@/components/ui/AbstractArt";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { translateCourse } from "@/lib/i18n/content-en";
import type { Course } from "@/lib/types";

export default function CourseDetailContent({ course: courseRaw }: { course: Course }) {
  const { lang } = useLanguage();
  const course = translateCourse(courseRaw, lang);
  const canPurchase = course.status !== "coming-soon" && Boolean(course.purchaseUrl);

  // תיקון 5 (Preview): דף הקורס הזה מנוסח בקוד לכולם, בלי לשנות תוכן CMS חי.
  if (courseRaw.slug === "ksavah-bli-byurokratya") {
    const purchaseHref = course.purchaseUrl || "#";
    const strong = "font-bold text-ink";
    const accent = "font-bold text-terracotta";
    return (
      <div className="mx-auto max-w-2xl px-5 py-16 md:px-6 md:py-24" dir="rtl">
        <SectionLabel>קורס דיגיטלי</SectionLabel>
        <h1 className="mb-10 font-serif text-5xl font-bold leading-tight text-ink md:text-6xl">{course.title}</h1>

        <div className="mb-14 text-xl leading-[1.85] text-ink/85 md:text-2xl md:leading-[1.8]">
          <h2 className="mb-7 font-serif text-3xl font-bold leading-tight text-ink md:text-4xl">
            מכירים את התחושה הזאת?
          </h2>
          <div className="space-y-2">
            <p>עוד טופס.</p>
            <p>עוד מסמך שחסר.</p>
            <p>עוד מכתב שלא ברור מה הוא בעצם אומר.</p>
          </div>
          <div className="mt-9 space-y-2">
            <p>אתם יודעים שמשהו מגיע לכם.</p>
            <p>
              אבל לא יודעים <strong className={strong}>מאיפה מתחילים</strong>,
            </p>
            <p>מה שולחים,</p>
            <p>ובאיזה סדר.</p>
          </div>
          <div className="mt-9 space-y-2">
            <p>והתסכול?</p>
            <p>הוא לא מהמחלה.</p>
            <p>הוא מהבלבול.</p>
          </div>
          <p className="mt-9">
            <strong className={strong}>בדיוק בשביל זה הקורס הזה נולד.</strong>
          </p>
        </div>
        <div className="space-y-6 text-xl leading-[1.85] text-ink/85 md:text-2xl md:leading-[1.8]">
          <p><strong className={accent}>בירוקרטיה יכולה להיות מובנת לכולם</strong>, לא רק למומחים.</p>
          <p>בקורס קצר וברור <strong className={strong}>נעשה סדר בדרך לקצבה</strong>:</p>
          <ul className="space-y-3 pr-1 text-lg leading-[1.85] md:text-xl">
            <li><span className="ml-2 text-olive">●</span>מה בודקים,</li>
            <li><span className="ml-2 text-olive">●</span>אילו מסמכים מכינים,</li>
            <li><span className="ml-2 text-olive">●</span>ואיך מתקדמים <strong className={strong}>צעד אחר צעד</strong> —</li>
          </ul>
          <p>בשפה פשוטה ונעימה, בלי להסתבך.</p>
        </div>

        <div className="mt-12 space-y-5 text-lg leading-[1.95] text-ink/80">
          <p>אני <strong className={strong}>דניאלה הדר</strong>, עובדת סוציאלית קלינית,</p>
          <p>עם <strong className={strong}>למעלה מעשור</strong> בתוך המערכת הציבורית.</p>
          <p>אני מלווה אנשים במיצוי זכויות ומתרגמת את שפת המערכת לשפה של בני אדם —</p>
          <p><strong className={accent}>כדי שתדעו בדיוק מה לעשות, ובאיזה סדר.</strong></p>
        </div>

        <div className="my-16 rounded-[2rem] border border-olive/20 bg-olive/10 p-8 text-center shadow-sm md:p-10">
          <Button href={purchaseHref} target="_blank" rel="noopener noreferrer" className="w-full text-2xl md:w-auto md:px-14">להצטרף לקורס — 147 ₪</Button>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3 text-base text-ink/80 md:text-lg">
            <span className="rounded-full bg-white/75 px-4 py-2"><strong className={strong}>שעה אחת</strong></span>
            <span className="rounded-full bg-white/75 px-4 py-2"><strong className={strong}>גישה ללא הגבלת זמן</strong></span>
            <span className="rounded-full bg-white/75 px-4 py-2"><strong className={strong}>תשלום מאובטח</strong>{" "}בקארדקום</span>
          </div>
        </div>

        <div className="mb-20 overflow-hidden rounded-[2rem] bg-sand"><CmsImage image={course.coverImage} alt={course.title} className="aspect-[16/9] w-full" imgClassName="h-full w-full object-cover" fallback={<AbstractArt variant="course" />} /></div>

        <h2 className="mb-3 font-serif text-4xl font-bold leading-tight text-ink md:text-[2.75rem]">מה מקבלים בקורס?</h2>
        <div className="mb-10 h-1.5 w-16 rounded-full bg-terracotta/70" />
        <ul className="mb-20 space-y-5 text-lg leading-[1.9] text-ink/85">
          <li className="rounded-3xl border border-ink/10 bg-white/70 p-6 md:p-7"><strong className={accent}>מפת דרכים ברורה:</strong><br />מהבדיקות הראשונות ועד להגשת הבקשה.</li>
          <li className="rounded-3xl border border-ink/10 bg-white/70 p-6 md:p-7"><strong className={accent}>אילו מסמכים להכין</strong>,<br />ואיך לארגן אותם כך שיהיה קל להתמצא.</li>
          <li className="rounded-3xl border border-ink/10 bg-white/70 p-6 md:p-7"><strong className={accent}>טעויות נפוצות</strong> שכדאי להימנע מהן,<br />וטיפים מעשיים מהשטח.</li>
          <li className="rounded-3xl border border-ink/10 bg-white/70 p-6 md:p-7"><strong className={accent}>ביטחון וסדר בראש:</strong><br />לדעת מה הצעד הבא שלכם בכל שלב.</li>
        </ul>

        <section className="mb-20 rounded-[2rem] border border-olive/20 bg-olive/10 p-8 md:p-10">
          <h2 className="mb-3 font-serif text-3xl font-bold leading-tight text-ink md:text-4xl">לפני שמצטרפים — בקצרה</h2>
          <div className="mb-8 h-1.5 w-16 rounded-full bg-terracotta/70" />
          <ul className="space-y-6 text-lg leading-[1.9] text-ink/85">
            <li>המחיר: <strong className={accent}>147 ₪</strong> <strong className={strong}>כולל מע״מ</strong>.</li>
            <li>משך הקורס <strong className={strong}>כשעה</strong>,<br />והגישה אליו <strong className={strong}>ללא הגבלת זמן</strong>.</li>
            <li><strong className={strong}>התשלום מאובטח</strong> בקארדקום.<br />החשבונית ופרטי הגישה <strong className={strong}>נשלחים למייל</strong>.</li>
            <li>הקורס נותן <strong className={strong}>ידע, סדר וכלים</strong>.<br />התוצאות משתנות, ו<strong className={strong}>אין הבטחה לאישור קצבה</strong>.</li>
          </ul>
          <div className="mt-10 text-center"><Button href={purchaseHref} target="_blank" rel="noopener noreferrer" className="w-full text-2xl md:w-auto md:px-14">להצטרף לקורס — 147 ₪</Button></div>
        </section>

        <h2 className="mb-3 font-serif text-4xl font-bold leading-tight text-ink md:text-[2.75rem]">שאלות נפוצות</h2>
        <div className="mb-10 h-1.5 w-16 rounded-full bg-terracotta/70" />
        <div className="space-y-5">
          <details className="rounded-3xl border border-ink/10 bg-white/70 p-6 md:p-7">
            <summary className="cursor-pointer text-xl font-bold leading-relaxed text-ink">למי הקורס מתאים?</summary>
            <div className="mt-5 space-y-4 text-lg leading-[1.9] text-ink/80">
              <p>לכל מי שרוצה להבין את הדרך לקצבה <strong className={strong}>בשפה פשוטה וברורה</strong> —</p>
              <p>עבור עצמכם או עבור אדם קרוב.</p>
              <p><strong className={accent}>לא צריך ידע מוקדם.</strong></p>
            </div>
          </details>
          <details className="rounded-3xl border border-ink/10 bg-white/70 p-6 md:p-7">
            <summary className="cursor-pointer text-xl font-bold leading-relaxed text-ink">כמה זמן הקורס?</summary>
            <div className="mt-5 space-y-4 text-lg leading-[1.9] text-ink/80">
              <p><strong className={strong}>כשעה אחת</strong>, בקצב שלכם.</p>
              <p>הגישה לקורס היא <strong className={strong}>ללא הגבלת זמן</strong>,</p>
              <p>ואפשר לחזור אליו מתי שצריך.</p>
            </div>
          </details>
          <details className="rounded-3xl border border-ink/10 bg-white/70 p-6 md:p-7">
            <summary className="cursor-pointer text-xl font-bold leading-relaxed text-ink">איך מקבלים גישה וחשבונית?</summary>
            <div className="mt-5 space-y-4 text-lg leading-[1.9] text-ink/80">
              <p>אחרי <strong className={strong}>התשלום המאובטח</strong>,</p>
              <p>פרטי הגישה והחשבונית <strong className={strong}>נשלחים למייל</strong> שלכם.</p>
            </div>
          </details>
          <details className="rounded-3xl border border-ink/10 bg-white/70 p-6 md:p-7">
            <summary className="cursor-pointer text-xl font-bold leading-relaxed text-ink">האם הקורס מבטיח אישור קצבה?</summary>
            <div className="mt-5 space-y-4 text-lg leading-[1.9] text-ink/80">
              <p>הקורס נותן <strong className={strong}>ידע, סדר וכלים מעשיים</strong>.</p>
              <p>התוצאות משתנות מאדם לאדם,</p>
              <p>ו<strong className={strong}>אין הבטחה לאישור קצבה</strong> — כל מקרה נבחן לגופו.</p>
            </div>
          </details>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 md:px-6 md:py-20">
      <SectionLabel>{lang === "en" ? "Digital course" : "קורס דיגיטלי"}</SectionLabel>
      <h1 className="mb-6 font-serif text-4xl font-bold text-ink md:text-5xl">{course.title}</h1>
      <div className="mb-10 overflow-hidden rounded-3xl bg-sand"><CmsImage image={course.coverImage} alt={course.title} className="aspect-[16/9] w-full" imgClassName="h-full w-full object-cover" fallback={<AbstractArt variant="course" />} /></div>
      {course.price != null && <p className="mb-8 font-serif text-3xl font-bold text-terracotta">{course.price} ₪</p>}
      {course.shortDescription && <p className="mb-10 text-xl leading-relaxed text-ink/85">{course.shortDescription}</p>}
      {course.fullDescription && course.fullDescription.length > 0 && <div className="prose prose-lg mb-12 max-w-none text-ink/85 prose-headings:font-serif prose-headings:text-ink"><PortableText value={course.fullDescription} /></div>}
      <div className="rounded-3xl bg-olive/10 p-8 text-center">
        {canPurchase && course.purchaseUrl ? <Button href={course.purchaseUrl} target="_blank" rel="noopener noreferrer">{lang === "en" ? "Purchase the course" : "לרכישת הקורס"}{course.price != null ? ` — ${course.price} ₪` : ""}</Button> : <p className="font-serif text-2xl font-bold text-ink">{lang === "en" ? "Coming soon" : "בקרוב"}</p>}
      </div>
    </div>
  );
}
