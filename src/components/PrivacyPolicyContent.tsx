"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { pick } from "@/lib/i18n/ui";
import { MarketingPrivacyControls } from "@/components/MarketingPrivacyControls";

const sections = [
  {
    title: { he: "פנייה לדניאלה ופרטי התקשרות", en: "Contacting Daniella" },
    text: {
      he: "אפשר לפנות באמצעות קישורי הטלפון, המייל והוואטסאפ או טופס יצירת הקשר באתר. הטופס מוטמע באמצעות ספק הטפסים Tally. כאשר בוחרים לשלוח פנייה, הפרטים שנמסרו, כגון שם, כתובת אימייל, טלפון ותוכן הודעה, מועברים לספק הטופס ולדניאלה לצורך מענה וטיפול בפנייה. אין חובה למסור פרטים מעבר לנדרש לצורך יצירת קשר. אנא הימנעו משליחת אבחנות, מסמכים רפואיים, פרטי זהות או מידע בריאותי אישי בטופס הציבורי.",
      en: "You may contact Daniella using the telephone, email and WhatsApp links or the website contact form. The form is embedded through Tally. When you choose to submit an enquiry, the information provided, such as name, email address, telephone number and message, is sent to the form provider and Daniella to respond to and handle the enquiry. Please only provide the details necessary for contacting you. Do not submit diagnoses, medical documents, identity information or personal health information through the public form.",
    },
  },
  {
    title: { he: "ספקי שירות ומערכות חיצוניות", en: "Service providers and external systems" },
    text: {
      he: "האתר נעזר בספקי אחסון וניהול תוכן, לרבות Vercel ו-Sanity, ובספק הטפסים Tally. כאשר החיבור לרב-מסר מופעל, שם, אימייל וטלפון מן הטופס עשויים לעבור לרשימת ניהול פניות במערכת זו. פנייה לקבלת מידע אינה כשלעצמה הסכמה למדידה שיווקית של Meta. במעבר לוואטסאפ, לאפליקציית דואר, או לאתר חיצוני, חלים גם תנאי ומדיניות הפרטיות של השירות שאליו עוברים.",
      en: "The website uses hosting and content management providers, including Vercel and Sanity, and the Tally form service. When the Rav-Messer integration is configured, name, email and telephone details from the form may be transferred to its enquiry-management list. Making an enquiry does not by itself grant consent to Meta marketing measurement. When opening WhatsApp, email software or another external service, that service's own terms and privacy policy also apply.",
    },
  },
  {
    title: { he: "רכישת מוצרים וקורסים", en: "Products and course purchases" },
    text: {
      he: "קישורי רכישה עשויים להפנות למערכת Schooler ולספק תשלום חיצוני בהתאם למוצר. פרטי סליקה מוזנים במערכת הרכישה ולא באתר זה. מדידה שיווקית של רכישות דרך מערכות חיצוניות אינה מופעלת על ידי אתר זה; היא תיבחן בנפרד לפני כל חיבור.",
      en: "Purchase links may redirect you to Schooler and an external payment provider depending on the product. Payment details are entered in the purchase system, not on this website. Marketing measurement of external purchases is not enabled by this website and will be reviewed separately before any integration.",
    },
  },
  {
    title: { he: "עוזר הניווט", en: "Navigation assistant" },
    text: {
      he: "העוזר באתר פועל באופן מקומי בדפדפן ומסייע במציאת מידע וקישורים. הטקסט שנכתב בו אינו נשלח לספק AI או נשמר בשרת על ידי רכיב העוזר. הוא אינו מתאים לשליחת מידע רפואי, מזהה או רגיש.",
      en: "The navigation assistant runs locally in the browser and helps locate information and links. Text entered into it is not transmitted to an AI provider or stored on a server by the assistant component. It should not be used to submit medical, identifying or sensitive information.",
    },
  },
  {
    title: { he: "העדפות מקומיות ומדידה שיווקית", en: "Local preferences and marketing measurement" },
    text: {
      he: "הדפדפן עשוי לשמור העדפות כגון שפה, נגישות והחלטת פרטיות באמצעות אחסון מקומי במכשיר. החלטת פרטיות אינה מזהה לקוח ונשמרת ללא שם, אימייל או טלפון. בשלב זה הפיקסל של Meta אינו נטען באתר ואין שליחה יזומה של אירועי מעקב שיווקיים אליו. אין הפעלת מעקב כברירת מחדל. כל חיבור עתידי כפוף לבדיקת התאמתו למדיניות Meta, למניעת העברת מידע רגיש ולהסכמה מפורשת כאשר המדידה מותרת. אפשר לסרב או לבטל הסכמה ללא הגבלת גישה לתוכן.",
      en: "Your browser may store preferences such as language, accessibility and privacy choices in local device storage. A privacy choice does not identify you and is stored without a name, email address or telephone number. At present the Meta Pixel is not loaded by this website and no marketing tracking events are intentionally sent to it. Tracking is off by default. A future integration requires review against Meta's policies, safeguards against sensitive information disclosure and explicit consent where measurement is permitted. You may refuse or withdraw consent without losing access to content.",
    },
  },
  {
    title: { he: "בקשות הנוגעות לפרטיות", en: "Privacy requests" },
    text: {
      he: "ניתן לפנות לדניאלה בשאלות או בבקשות הנוגעות למידע אישי שנמסר במסגרת השימוש באתר, באמצעות פרטי ההתקשרות שבעמוד יצירת הקשר. נבחן את הבקשה בהתאם לדין החל ולמידע שבטיפולנו. מומלץ שלא לכלול מידע רפואי בפנייה הראשונית.",
      en: "For questions or requests about personal information provided through this website, please use Daniella's details on the contact page. The request will be considered in accordance with applicable law and the information under our control. Please avoid including medical information in your initial enquiry.",
    },
  },
];

export default function PrivacyPolicyContent() {
  const { lang } = useLanguage();
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-serif font-normal text-ink">{pick({ he: "מדיניות פרטיות", en: "Privacy policy" }, lang)}</h1>
      <p className="mt-2 text-sm text-ink/70">{pick({ he: "עודכן: 21.12.2026", en: "Updated: 21 December 2026" }, lang)}</p>
      <div className="prose prose-neutral mt-6 max-w-none text-ink/90">
        <p>{pick(
          { he: "מדיניות זו מתארת כיצד מטופל מידע במסגרת השימוש באתר הציבורי של דניאלה הדר. האתר כולל מידע כללי על מיצוי זכויות רפואיות ואינו מיועד לקבלת מסמכים רפואיים או ניהול תיקי מטופלים.", en: "This policy describes how information is handled when using Daniella Hadar's public website. This website provides general information about medical rights and is not intended to receive medical files or manage patient records." },
          lang,
        )}</p>
        {sections.map((section) => (
          <section key={section.title.en} className="mt-7">
            <h2>{pick(section.title, lang)}</h2>
            <p>{pick(section.text, lang)}</p>
          </section>
        ))}
        <p><Link href="/contact" className="font-semibold underline">{pick({ he: "פרטי יצירת קשר", en: "Contact details" }, lang)}</Link></p>
      </div>
      <MarketingPrivacyControls />
    </div>
  );
}
