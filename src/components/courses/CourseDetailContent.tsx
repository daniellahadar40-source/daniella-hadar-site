"use client";

import { PortableText } from "@portabletext/react";
import CmsImage from "@/components/CmsImage";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import AbstractArt from "@/components/ui/AbstractArt";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { pick, ui } from "@/lib/i18n/ui";
import { translateCourse } from "@/lib/i18n/content";
import type { Course } from "@/lib/types";

export default function CourseDetailContent({ course: courseRaw }: { course: Course }) {
  const { lang } = useLanguage();
  const course = translateCourse(courseRaw, lang);
  const canPurchase = course.status === "published";

  // תיקון 5 (Preview): דף הקורס "קצבה בלי בירוקרטיה" מנוסח בקוד לכולם,
  // בלי לשנות את תוכן ה־CMS החי. שאר הקורסים ממשיכים כרגיל מה־CMS.
  if (courseRaw.slug === "ksavah-bli-byurokratya") {
    const purchaseHref = course.purchaseUrl || "#";
    const faqs = [
      ["למי הקורס מתאים?", "לכל מי שרוצה להבין את הדרך לקצבה בשפה פשוטה וברורה — עבור עצמכם או עבור אדם קרוב. לא צריך ידע מוקדם."],
      ["כמה זמן הקורס?", "כשעה אחת, בקצב שלכם. הגישה לקורס היא ללא הגבלת זמן, ואפשר לחזור אליו מתי שצריך."],
      ["איך מקבלים גישה וחשבונית?", "אחרי התשלום המאובטח, פרטי הגישה והחשבונית נשלחים למייל שלכם."],
      ["האם הקורס מבטיח אישור קצבה?", "הקורס נותן ידע, סדר וכלים מעשיים. התוצאות משתנות מאדם לאדם, ואין הבטחה לאישור קצבה — כל מקרה נבחן לגופו."],
    ];
    return (
      <div className="mx-auto max-w-3xl px-4 py-14 md:px-6 md:py-20" dir="rtl">
        <SectionLabel>קורס דיגיטלי</SectionLabel>
        <h1 className="mb-5 font-serif text-4xl font-bold text-ink md:text-5xl">{course.title}</h1>
        <p className="mb-4 text-xl leading-relaxed text-ink/85">בירוקרטיה יכולה להיות מובנת לכולם, לא רק למומחים. בקורס קצר וברור נעשה סדר בדרך לקצבה: מה בודקים, אילו מסמכים מכינים, ואיך מתקדמים צעד אחר צעד — בשפה פשוטה ונעימה, בלי להסתבך.</p>
        <p className="mb-8 leading-relaxed text-ink/75">אני דניאלה הדר, עובדת סוציאלית קלינית, עם למעלה מעשור בתוך המערכת הציבורית. אני מלווה אנשים במיצוי זכויות ומתרגמת את שפת המערכת לשפה של בני אדם — כדי שתדעו בדיוק מה לעשות, ובאיזה סדר.</p>
        <div className="mb-12 rounded-3xl bg-olive/10 p-6 text-center md:p-8">
          <Button href={purchaseHref} external className="w-full text-xl md:w-auto md:px-12">להצטרף לקורס — 147 ₪</Button>
          <p className="mt-4 font-medium text-ink/75">שעה אחת · גישה ללא הגבלת זמן · תשלום מאובטח בקארדקום</p>
        </div>
        {course.imageUrl && (<div className="relative mb-12 aspect-[16/9] overflow-hidden rounded-3xl bg-sand"><CmsImage src={course.imageUrl} alt={course.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" /></div>)}
        <h2 className="mb-4 font-serif text-3xl font-bold text-ink">מה מקבלים בקורס?</h2>
        <ul className="mb-12 list-disc space-y-3 pr-6 text-lg leading-relaxed text-ink/85">
          <li>מפת דרכים ברורה: מהבודקים הראשונים ועד להגשת הבקשה.</li>
          <li>אילו מסמכים להכין, ואיך לארגן אותם כך שיהיה קל להתמצא.</li>
          <li>טעויות נפוצות שכדאי להימנע מהן, וטיפים מעשיים מהשטח.</li>
          <li>ביטחון וסדר בראש: לדעת מה הצעד הבא שלכם בכל שלב.</li>
        </ul>
        <section className="mb-12 rounded-3xl border border-ink/10 bg-white/70 p-6 md:p-8">
          <h2 className="mb-4 font-serif text-2xl font-bold text-ink">לפני שמצטרפים — בקצרה</h2>
          <ul className="list-disc space-y-2 pr-6 leading-relaxed text-ink/85">
            <li>המחיר: <strong>147 ₪ כולל מע״מ</strong>.</li>
            <li>משך הקורס כשעה, והגישה אליו ללא הגבלת זמן.</li>
            <li>התשלום מאובטח בקארדקום. החשבונית ופרטי הגישה נשלחים למייל.</li>
            <li>הקורס נותן ידע, סדר וכלים. התוצאות משתנות, ואין הבטחה לאישור קצבה.</li>
          </ul>
          <div className="mt-6 text-center"><Button href={purchaseHref} external className="w-full text-xl md:w-auto md:px-12">להצטרף לקורס — 147 ₪</Button></div>
        </section>
        <h2 className="mb-4 font-serif text-3xl font-bold text-ink">שאלות נפוצות</h2>
        <div className="space-y-3">
          {faqs.map(([q, a]) => (<details key={q} className="rounded-2xl border border-ink/10 bg-white/60 p-5"><summary className="cursor-pointer text-lg font-bold text-ink">{q}</summary><p className="mt-3 leading-relaxed text-ink/80">{a}</p></details>))}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-14 md:px-6 md:py-20">
      {course.status === "draft" && (<p className="mb-6 inline-block rounded-full bg-terracotta/10 px-4 py-1 text-sm font-medium text-terracotta">{pick(ui.courses.draftNotice, lang)}</p>)}
      <SectionLabel>{course.category}</SectionLabel>
      <h1 className="mb-6 font-serif text-4xl font-bold text-ink md:text-5xl">{course.title}</h1>
      <div className="relative mb-10 aspect-[16/9] overflow-hidden rounded-3xl bg-sand">
        {course.imageUrl ? (<CmsImage src={course.imageUrl} alt={course.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" />) : (<AbstractArt variant={0} />)}
      </div>
      <div className="mb-8 flex flex-wrap items-center gap-4">
        {course.price != null && (<span className="font-serif text-3xl font-bold text-terracotta">{course.price} ₪</span>)}
        {course.duration && (<span className="text-ink/70">{course.duration}</span>)}
      </div>
      <p className="mb-10 text-xl leading-relaxed text-ink/85">{course.shortDescription}</p>
      {course.fullDescription && course.fullDescription.length > 0 && (<div className="prose prose-lg mb-12 max-w-none text-ink/85 prose-headings:font-serif prose-headings:text-ink"><PortableText value={course.fullDescription} /></div>)}
      <div className="rounded-3xl bg-olive/10 p-8 text-center">
        {canPurchase && course.purchaseUrl ? (<><p className="mb-5 font-serif text-2xl font-bold text-ink">{pick(ui.courses.ready, lang)}</p><Button href={course.purchaseUrl} external>{pick(ui.courses.purchase, lang)}{course.price != null ? ` — ${course.price} ₪` : ""}</Button></>) : (<p className="font-serif text-2xl font-bold text-ink">{pick(ui.courses.soon, lang)}</p>)}
      </div>
    </div>
  );
}
