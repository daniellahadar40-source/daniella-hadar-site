"use client";

import Link from "next/link";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { pick } from "@/lib/i18n/ui";
import { MarketingPrivacyControls } from "@/components/MarketingPrivacyControls";

const sections = [
  { title: { he: "1. פנייה לדניאלה ופרטי התקשרות", en: "1. Contacting Daniella" }, text: { he: "ניתן לפנות לדניאלה באמצעות פרטי ההתקשרות המופיעים באתר. הטופס מוטמע באמצעות ספק הטפסים. אין לשלוח מידע רפואי רגיש בטופס לפני שיחה ראשונית וקבלת הנחיה מתאימה.", en: "You may contact Daniella using the details on this website. The form is embedded through a forms provider. Do not send sensitive medical information through the form before an initial conversation and appropriate guidance." } },
  { title: { he: "2. ספקי שירות ומערכות חיצוניות", en: "2. Service providers" }, text: { he: "האתר נעזר בספקי אחסון וניהול תוכן, לרבות Vercel ו-Sanity, וכן בשירותי טפסים, דיוור וניהול פניות כגון Tally ורב־מסר. ספקים אלה עשויים לעבד מידע טכני או מידע שנמסר בטפסים לפי תפקידם. יש לוודא מול כל ספק את מטרות העיבוד, תקופות השמירה והרשאות הגישה לפני פרסום סופי של מדיניות זו.", en: "The website uses hosting and content providers, including Vercel and Sanity, as well as form, mailing and enquiry services such as Tally and RavMesser. They may process technical data or information submitted in forms according to their role. Processing purposes, retention periods and access permissions must be verified with each provider before this policy is finally published." } },
  { title: { he: "3. מידע טכני ואבטחה", en: "3. Technical data and security" }, text: { he: "שרתי האתר והספקים עשויים לרשום מידע טכני הכרחי כגון כתובת IP, סוג דפדפן, זמן פנייה ונתיב דף, לצורכי תפעול, אבטחה ואיתור תקלות. אין להשתמש בלוגים אלה כדי לזהות מצב רפואי או לבנות פרופיל שיווקי.", en: "Website servers and providers may log necessary technical data such as IP address, browser type, request time and page path for operation, security and troubleshooting. Such logs must not be used to identify a medical condition or build a marketing profile." } },
  { title: { he: "4. שמירת מידע ומחיקה", en: "4. Retention and deletion" }, text: { he: "מידע מפניות יישמר רק כל עוד הוא נחוץ לטיפול בפנייה, לניהול הקשר עם הפונה, לעמידה בחובות חוקיות או להגנה על זכויות. יש להגדיר תקופות שמירה מדויקות לכל מערכת, לבצע מחיקה תקופתית ולוודא שהמחיקה חלה גם על גיבויים וספקים, בכפוף לחובות שמירה חוקיות.", en: "Enquiry information will be kept only while needed to handle the enquiry, manage the relationship, meet legal duties or protect rights. Exact retention periods must be set for each system, with periodic deletion covering backups and providers, subject to legal retention duties." } },
  { title: { he: "5. זכויות ובקשות פרטיות", en: "5. Rights and privacy requests" }, text: { he: "ניתן לפנות לדניאלה כדי לבקש לעיין במידע אישי, לתקנו או למחקו, בהתאם לדין החל. ייתכן שיידרש אימות זהות סביר לפני טיפול בבקשה, כדי למנוע מסירת מידע לאדם לא מורשה.", en: "You may contact Daniella to request access to, correction of or deletion of personal information, subject to applicable law. Reasonable identity verification may be required before handling a request." } },
  { title: { he: "6. עוגיות, הסכמה ו-Meta Pixel — Preview בלבד בשלב זה", en: "6. Cookies, consent and Meta Pixel — Preview only at this stage" }, text: { he: "נוסח זה הוא טיוטה לאישור בעלים וייעוץ משפטי לפני הפעלה בייצור. בייצור Meta Pixel אינו נטען כיום ואין מדידה שיווקית פעילה. בגרסת Preview בלבד, המיועדת לבדיקת הבעלים, מוצג באנר הסכמה: לפני הסכמה או אחרי סירוב לא נטען SDK של Meta ולא נשלח אירוע. רק אחרי הסכמה מפורשת נטען Meta Pixel (מזהה 774455867193130) ונשלח אירוע PageView בלבד, בלי פרמטרים מותאמים, בלי Purchase, Lead או ViewContent, בלי מידע רפואי או פרטי טפסים, עם autoConfig=false וללא automatic advanced matching. מעבר לדף פנימי אחר אחרי הסכמה עשוי לשלוח PageView נוסף לאותו דף, גם הוא בלי פרמטרים מותאמים. Meta עשויה לקבל מידע טכני כגון כתובת IP, מזהי דפדפן/עוגיות וכתובת הדף. אפשר לשנות או לבטל הסכמה בכל עת דרך 'העדפות פרטיות'; ביטול עוצר שליחות נוספות מהאתר ככל שניתן טכנית, אך אינו מוחק מידע שכבר נשלח ל-Meta. לא ייבנו קהלים מותאמים אישית מרוכשים או מתעניינים על בסיס הטמעה זו.", en: "This wording is a draft for owner and legal approval before production activation. In production, Meta Pixel is not currently loaded and no marketing measurement is active. In the Preview version only, intended for owner review, a consent banner is shown: before consent or after refusal, no Meta SDK loads and no event is sent. Only after explicit consent does Meta Pixel (ID 774455867193130) load and send a PageView event only, with no custom parameters, no Purchase, Lead or ViewContent, no medical or form information, with autoConfig=false and no automatic advanced matching. Navigating to another internal page after consent may send a further PageView for that page, also without custom parameters. Meta may receive technical data such as IP address, browser/cookie identifiers and page URL. Consent can be changed or withdrawn at any time via Privacy preferences; withdrawal stops further sends from this website as far as technically possible, but does not delete data already sent to Meta. No custom audiences of purchasers or enquirers will be built from this implementation." } },
  { title: { he: "7. עדכוני מדיניות", en: "7. Policy updates" }, text: { he: "לפני הפעלת כל כלי מדידה או פרסום בייצור, מדיניות זו תעודכן ותאושר מחדש כך שתתאר במדויק את הכלי, המטרה, המידע הנשלח, תקופת השמירה ואופן ביטול ההסכמה. אם יתגלה פער בין מדיניות זו לבין פעולת האתר בפועל, יש לעצור את הכלי הרלוונטי עד לתיקון.", en: "Before any measurement or advertising tool is activated in production, this policy will be updated and re-approved to describe exactly the tool, purpose, data sent, retention and how to withdraw consent. If a gap is found between this policy and actual website behaviour, the relevant tool should be stopped until corrected." } },
];

export function PrivacyPolicyContent() {
  const { lang } = useLanguage();
  return (
    <main className="mx-auto w-full max-w-3xl px-5 py-14 sm:px-8">
      <p className="text-sm font-semibold">{pick({ he: "טיוטה לאישור בעלים וייעוץ משפטי לפני ייצור", en: "Draft for owner and legal approval before production" }, lang)}</p>
      <h1 className="mt-3 text-4xl font-bold">{pick({ he: "מדיניות פרטיות", en: "Privacy policy" }, lang)}</h1>
      <p className="mt-5 leading-8">{pick({ he: "מדיניות זו מתארת את האתר הציבורי כיום ואת הטמעת Meta Pixel המוצעת בגרסת Preview בלבד. בייצור הפיקסל אינו נטען עד לאישור נפרד ומפורש.", en: "This policy describes the current public website and the proposed Meta Pixel implementation in Preview only. In production the pixel does not load until separate explicit approval." }, lang)}</p>
      {sections.map((section) => (
        <section key={section.title.en} className="mt-10">
          <h2 className="text-2xl font-bold">{pick(section.title, lang)}</h2>
          <p className="mt-3 leading-8">{pick(section.text, lang)}</p>
        </section>
      ))}
      <MarketingPrivacyControls />
      <p className="mt-10"><Link className="underline" href={lang === "en" ? "/en" : "/"}>{pick({ he: "חזרה לדף הבית", en: "Back to home" }, lang)}</Link></p>
    </main>
  );
}

export default PrivacyPolicyContent;
