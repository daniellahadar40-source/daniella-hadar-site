import { getArticles, getCourses, getFaqs, getServices, getSiteSettings } from "@/lib/data";
import { SITE_URL } from "@/lib/metadata";
import { getNewsletterMode } from "@/lib/newsletter";
import JsonLd from "@/components/JsonLd";
import CmsImage from "@/components/CmsImage";
import LocalPhoto from "@/components/ui/LocalPhoto";
import Button from "@/components/ui/Button";
import ContactActions from "@/components/ContactActions";
import Section from "@/components/ui/Section";
import SectionLabel from "@/components/ui/SectionLabel";
import Card from "@/components/ui/Card";
import {
  LaptopIcon,
  VideoCallIcon,
  HandshakeIcon,
  BookIcon,
  HeartGuideIcon,
  CompassIcon,
  LeafIcon,
  ChatIcon,
  MailIcon,
  GraduationCapIcon,
  StarIcon,
} from "@/components/ui/icons";
import type { ServiceType } from "@/lib/types";

// המלצות-לדוגמה בלבד, לצורך הדגמת הפריסה הוויזואלית של הסקשן. העדויות
// האמיתיות של לקוחות דניאלה טרם אושרו בכתב לפרסום (ראו דרישות התוכן) —
// לכן מוצג כאן תוכן-מציין מסומן בבירור ככזה, לא שמות/ציטוטים אמיתיים.
const sampleTestimonials = [
  {
    quote: "טקסט לדוגמה: כאן יופיע ציטוט קצר של לקוח/ה שמתאר את החוויה מהליווי.",
    name: "שם לדוגמה",
    location: "עיר לדוגמה",
  },
  {
    quote: "טקסט לדוגמה: כאן יופיע ציטוט קצר של לקוח/ה שמתאר את החוויה מהקורס.",
    name: "שם לדוגמה",
    location: "עיר לדוגמה",
  },
  {
    quote: "טקסט לדוגמה: כאן יופיע ציטוט קצר של לקוח/ה שמתאר את התהליך מול הוועדה.",
    name: "שם לדוגמה",
    location: "עיר לדוגמה",
  },
] as const;

const serviceIcons = {
  digital: LaptopIcon,
  zoom: VideoCallIcon,
  "in-person": HandshakeIcon,
  other: CompassIcon,
} satisfies Record<ServiceType, typeof LaptopIcon>;

const serviceCtaLabels = {
  digital: "המשך לקורס",
  zoom: "לקביעת פגישה",
  "in-person": "לתיאם ליווי אישי",
  other: "לפרטים נוספים",
} satisfies Record<ServiceType, string>;

export default async function HomePage() {
  const [courses, siteSettings, articles, services, faqs] = await Promise.all([
    getCourses(),
    getSiteSettings(),
    getArticles(),
    getServices(),
    getFaqs(),
  ]);

  // "מוכן לאתר" = קורס שאושר לפרסום (פעיל) או שהוכרז רשמית כ"בקרוב". קורס
  // בסטטוס "טיוטה" אינו מאושר לפרסום (שם/תוכן לא סופיים) — לכן איננו מוצג
  // כ"קורס דגל" חי, כדי לא להציג מצג שווא של משהו קיים/ניתן-לרכישה
  // (ראו כללי התוכן המחייבים: "אם שם הקורס אינו סופי... לא להמציא/להציג כחי").
  const mainCourse = courses.find((course) => course.status === "published" || course.status === "coming-soon");
  const newsletterMode = getNewsletterMode();

  const servicesStructuredData =
    services.length > 0
      ? {
          "@context": "https://schema.org",
          "@graph": services.map((service, index) => ({
            "@type": "Service",
            "@id": `${SITE_URL.toString()}#service-${index}`,
            name: service.title,
            description: service.shortDescription,
            provider: { "@id": `${SITE_URL.toString()}#person` },
          })),
        }
      : null;

  const faqStructuredData =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: { "@type": "Answer", text: faq.answer },
          })),
        }
      : null;

  return (
    <>
      {servicesStructuredData && <JsonLd data={servicesStructuredData} />}
      {faqStructuredData && <JsonLd data={faqStructuredData} />}
      {/* ===== HERO ===== */}
      {/* לא עטוף ב-Section הרגיל (יש גרסה משלו של ה-container) כדי לשלוט
          בדיוק ברוחב ובמרכוז, אבל כפוף לאותם גבולות (max-w-6xl) כמו הכותרת
          העליונה ושאר העמוד — לא נשפך עד קצה הדפדפן (ראו הנחיית המשתמש). */}
      <section
        className="relative flex min-h-[70vh] items-center overflow-hidden bg-cream md:min-h-[75vh] lg:min-h-[80vh]"
        aria-label="דניאלה הדר — ידע מקצועי, ליווי אנושי"
      >
        {/* עלים דקורטיביים עדינים ברקע ההירו, בהשראת התכנון המקורי. */}
        <LeafIcon
          aria-hidden="true"
          className="pointer-events-none absolute end-6 top-6 hidden h-16 w-16 rotate-[18deg] text-sage/25 md:block lg:h-20 lg:w-20"
        />
        <LeafIcon
          aria-hidden="true"
          className="pointer-events-none absolute bottom-10 start-10 hidden h-20 w-20 -rotate-[20deg] text-terracotta/15 md:block"
        />
        <div className="relative mx-auto w-full max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-center">
            <div className="relative order-2 md:order-1 md:w-[44%]">
              <CmsImage
                image={siteSettings.heroImage}
                alt="דניאלה הדר, עובדת סוציאלית קלינית למיצוי זכויות רפואיות, מחייכת אל המצלמה"
                className="relative z-10 aspect-[4/5] w-full rounded-card"
                sizes="(min-width: 768px) 42vw, 100vw"
                priority
                fallback={
                  <LocalPhoto
                    src="/images/daniella-portrait-main.jpg"
                    alt="דניאלה הדר, עובדת סוציאלית קלינית למיצוי זכויות רפואיות, מחייכת אל המצלמה"
                    className="relative z-10 aspect-[4/5] w-full rounded-card"
                    sizes="(min-width: 768px) 42vw, 100vw"
                    priority
                  />
                }
              />
              {/* דהייה טבעית של התמונה אל תוך רקע הדף, כך שהכיתוב "מתלבש" עליה
                  במקום לשבת לידה בגבול חד (ראו הנחיית המשתמש: המשך טבעי משמאל). */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 end-0 z-20 hidden w-16 rounded-e-card bg-gradient-to-l from-transparent to-cream md:block lg:w-24"
              />
              <p className="relative z-10 px-4 pt-3 text-sm font-bold text-smoked-blue sm:px-6 md:hidden">
                דניאלה הדר · עובדת סוציאלית קלינית, מיצוי זכויות רפואיות
              </p>
            </div>

            <div className="relative z-30 order-1 flex items-center px-4 py-10 sm:px-6 sm:py-14 md:order-2 md:ms-4 md:w-[56%] md:px-0 md:py-16 lg:ms-6">
              <div className="max-w-xl">
                <h1 className="text-display font-serif font-normal leading-tight text-ink sm:text-display-lg lg:text-display-xl">
                  ידע מקצועי. ליווי אנושי.
                  <br />
                  יותר <span className="border-b-[3px] border-terracotta pb-0.5">בהירות</span> בדרך.
                </h1>
                <p className="mt-6 max-w-md text-body-lg text-ink/85">
                  עובדת סוציאלית המלווה משפחות ויחידים מול ביטוח לאומי והוועדות
                  הרפואיות — בידע מקצועי, בבהירות ובלי בירוקרטיה מיותרת.
                </p>
                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Button href="/contact">ליצירת קשר</Button>
                  <Button href="/courses" variant="secondary">
                    לצפייה בקורסים
                  </Button>
                </div>
                <p className="relative z-10 mt-6 hidden text-sm font-bold text-smoked-blue md:block">
                  דניאלה הדר · עובדת סוציאלית קלינית, מיצוי זכויות רפואיות
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== שלושה מסלולים ===== */}
      <Section className="text-center" ariaLabelledBy="paths-title">
        <SectionLabel centered>איך לעבוד איתי</SectionLabel>
        <h2 id="paths-title" className="mt-3.5 text-h2 font-serif font-normal text-ink">
          שלושה מסלולים, קצב אחד שלכם
        </h2>
        <div className="mt-12 grid grid-cols-1 md:flex md:flex-wrap">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.serviceType] ?? CompassIcon;
            const ctaLabel = serviceCtaLabels[service.serviceType] ?? serviceCtaLabels.other;
            return (
              <div
              key={service.title}
              className={`flex-1 px-6 py-7 text-center md:min-w-[220px] md:px-8 md:py-0 ${
                index > 0 ? "border-t border-ink/10 md:border-t-0 md:border-s md:border-ink/10" : ""
              }`}
            >
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
                <Icon width={24} height={24} />
              </span>
              {service.label && <p className="mt-4 text-caption font-bold text-terracotta">{service.label}</p>}
              <h3 className={`${service.label ? "mt-2" : "mt-4"} text-h3 font-serif font-normal text-ink`}>
                {service.title}
              </h3>
              <p className="mx-auto mt-2.5 max-w-[260px] text-[15px] leading-relaxed text-ink/80">
                {service.shortDescription}
              </p>
              <Button href={service.bookingUrl ?? "/contact"} variant="ghost" className="mt-3 inline-block">
                {ctaLabel} ←
              </Button>
            </div>
            );
          })}
        </div>
      </Section>

      {/* ===== הקורסים הדיגיטליים ===== */}
      <Section ariaLabelledBy="main-course-title" className="text-center">
        <h2
          id="main-course-title"
          className="flex items-center justify-center gap-2.5 text-h2 font-serif font-normal text-ink"
        >
          <GraduationCapIcon width={24} height={24} className="text-terracotta" />
          הקורסים הדיגיטליים
        </h2>
        <p className="mt-2.5 text-ink/80">קורסים דיגיטליים בזמן ובקצב שלך</p>
        <div className="mt-10 overflow-hidden rounded-card border border-ink/10 bg-white text-start shadow-[0_14px_34px_rgba(41,58,67,0.08)]">
          <div className="flex flex-wrap-reverse items-stretch">
            <div className="flex-1 basis-[420px] p-8 sm:p-12">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta/15 px-5 py-2.5 text-[13px] font-bold text-terracotta">
                {!mainCourse || mainCourse.status === "coming-soon" ? null : (
                  <StarIcon width={14} height={14} />
                )}
                {mainCourse
                  ? mainCourse.status === "coming-soon"
                    ? "הקורס הדיגיטלי המרכזי · בקרוב"
                    : "הקורס המוביל"
                  : "הקורס הדיגיטלי המרכזי · בהכנה"}
              </span>
              <h3 className="mt-5 text-h2 font-serif font-normal text-ink">
                {mainCourse ? mainCourse.title : "קורס דיגיטלי עצמאי בתהליכי השלמה"}
              </h3>
              <p className="mt-3.5 max-w-md text-[16px] leading-relaxed text-ink/80">
                {mainCourse
                  ? mainCourse.shortDescription
                  : "אני בתהליך בניית קורס דיגיטלי שילמד שלב-אחר-שלב איך לבדוק זכאות ולנהל את התהליך מול ביטוח לאומי והוועדות הרפואיות, בעצמכם ובקצב שלכם. שם הקורס ותוכנו המלא יפורסמו כאן רק לאחר אישור סופי."}
              </p>
              <div className="mt-6">
                {mainCourse ? (
                  <Button href={`/courses/${mainCourse.slug}`}>לפרטי הקורס</Button>
                ) : (
                  <Button href="/contact">ליצירת קשר</Button>
                )}
              </div>
            </div>

            {mainCourse ? (
              <CmsImage
                image={mainCourse.coverImage}
                alt={mainCourse.title}
                className="flex-1 basis-[320px] min-h-[280px]"
                sizes="(min-width: 768px) 420px, 100vw"
                fallback={
                  <LocalPhoto
                    src="/images/course-books.png"
                    alt="ערימת ספרים המסמלת ידע ולמידה מובנית"
                    className="flex-1 basis-[320px] min-h-[280px]"
                    sizes="(min-width: 768px) 420px, 100vw"
                  />
                }
              />
            ) : (
              <LocalPhoto
                src="/images/course-books.png"
                alt="ערימת ספרים המסמלת ידע ולמידה מובנית"
                className="flex-1 basis-[320px] min-h-[280px]"
                sizes="(min-width: 768px) 420px, 100vw"
              />
            )}
          </div>
        </div>
      </Section>

      {/* ===== הכירו את דניאלה ===== */}
      <section className="relative overflow-hidden bg-champagne/25 py-16 sm:py-24" aria-labelledby="about-preview-title">
        <LeafIcon
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 end-[6%] hidden h-24 w-24 rotate-[8deg] text-sage/20 md:block"
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:items-center">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[340px] md:mx-0">
              <LocalPhoto
                src="/images/daniella-portrait-outdoor.jpg"
                alt="דניאלה הדר בטבע, עובדת סוציאלית קלינית למיצוי זכויות רפואיות"
                className="relative z-10 h-full w-full rounded-card shadow-lg shadow-ink/15"
                sizes="(min-width: 768px) 340px, 70vw"
              />
            </div>
            <div className="mx-auto max-w-[460px] text-center md:mx-0 md:text-start">
              <SectionLabel>
                <span className="inline-flex items-center gap-1.5">
                  <LeafIcon width={15} height={16} className="text-sage" />
                  הכירו את דניאלה
                </span>
              </SectionLabel>
              <h2 id="about-preview-title" className="mt-2.5 text-h2 font-serif font-normal text-ink">
                עובדת מהשטח, לא רק מהספר
              </h2>
              <p className="mt-4 text-body-lg text-ink/85">
                אני דניאלה הדר, עובדת סוציאלית קלינית (MSW) עם 14 שנות ניסיון במיצוי
                זכויות רפואיות. עבדתי בתוך המערכות הציבוריות, כך שאני מכירה אותן
                מבפנים — ומסבירה הכול בשפה פשוטה, בלי בירוקרטיה מיותרת.
              </p>
              <div className="mt-5">
                <Button href="/about" variant="ghost">
                  לקריאת הסיפור שלי ←
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== מרכז הידע ===== */}
      <section className="bg-sage/[0.16] py-20 sm:py-24" aria-labelledby="knowledge-preview-title">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <SectionLabel centered>מרכז הידע</SectionLabel>
          <h2
            id="knowledge-preview-title"
            className="mt-3.5 flex items-center justify-center gap-2.5 text-h2 font-serif font-normal text-ink"
          >
            <BookIcon width={24} height={24} className="text-terracotta" />
            מאמרים מקצועיים, בלי ז&apos;רגון
          </h2>

          {articles.length === 0 ? (
            <div className="mx-auto mt-10 max-w-xl rounded-card bg-white p-9 sm:p-11">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
                <BookIcon width={24} height={24} />
              </span>
              <p className="mt-4 text-[17px] font-bold text-ink">מרכז הידע בבנייה</p>
              <p className="mt-2.5 text-ink/80">
                אני עובדת על המאמרים המקצועיים הראשונים, שיעלו כאן ברגע שיהיו
                מוכנים — בלי ז&apos;רגון, עם מקורות מאומתים.
              </p>
              <ContactActions
                phone={siteSettings.phone}
                email={siteSettings.email}
                centered
                className="mt-5"
              />
            </div>
          ) : (
            <>
              <div className="mt-10 grid gap-6 text-start sm:grid-cols-3">
                {articles.slice(0, 3).map((article) => (
                  <Card key={article.slug}>
                    <CmsImage image={article.coverImage} alt={article.title} className="mb-4 aspect-[4/3] rounded-card" />
                    <h3 className="text-h3 font-serif font-normal text-ink">{article.title}</h3>
                    <p className="mt-2 text-ink/80">{article.excerpt}</p>
                    <Button href={`/knowledge/${article.slug}`} variant="ghost" className="mt-4 inline-block">
                      לקריאת המאמר ←
                    </Button>
                  </Card>
                ))}
              </div>
              <div className="mt-8">
                <Button href="/knowledge" variant="ghost">
                  לכל המאמרים ←
                </Button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ===== מה אומרים עליי ===== */}
      {/* ההמלצות למטה הן תוכן-מציין לצורך הדגמת פריסת הסקשן בלבד — עדיין לא
          התקבל אישור כתוב מלקוחות לפרסום עדויות אמיתיות (ראו דרישות התוכן).
          מסומן בבירור כ"לדוגמה" על כל כרטיס, ולא מוזכר בניווט/בפוטר עד שיהיה
          תוכן אמיתי ומאושר. */}
      <section className="bg-sage/[0.1] py-16 sm:py-24" aria-labelledby="testimonials-preview-title">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <SectionLabel centered>
            <span className="inline-flex items-center gap-1.5">
              <ChatIcon width={16} height={16} />
              מה אומרים עליי
            </span>
          </SectionLabel>
          <h2 id="testimonials-preview-title" className="mt-3.5 text-h2 font-serif font-normal text-ink">
            המלצות לקוחות
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm text-ink/60">
            טרם התקבל אישור כתוב מלקוחות לפרסום — הכרטיסים הבאים הם תוכן-לדוגמה
            להמחשת העיצוב בלבד, לא עדויות אמיתיות.
          </p>
          <div className="mt-10 grid gap-6 text-start sm:grid-cols-3">
            {sampleTestimonials.map((item, index) => (
              <Card key={index} className="relative">
                <span className="absolute end-6 top-5 font-serif text-5xl leading-none text-terracotta/20" aria-hidden="true">
                  &rdquo;
                </span>
                <span className="inline-block rounded-full bg-ink/5 px-3 py-1 text-xs font-semibold text-ink/50">
                  לדוגמה בלבד
                </span>
                <p className="mt-4 text-ink/80">{item.quote}</p>
                <p className="mt-4 text-sm font-bold text-ink">
                  {item.name}
                  <span className="font-normal text-ink/60">, {item.location}</span>
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {faqs.length > 0 && (
        <Section ariaLabelledBy="faq-title">
          <div className="mx-auto max-w-3xl">
            <h2 id="faq-title" className="text-center text-h2 font-serif font-normal text-ink">
              שאלות נפוצות
            </h2>
            <div className="mt-9 divide-y divide-ink/10 border-y border-ink/10">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-1">
                  <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 font-semibold text-ink marker:content-none">
                    <span>{faq.question}</span>
                    <span aria-hidden="true" className="text-2xl font-light text-smoked-blue transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="max-w-[70ch] pb-5 leading-relaxed text-ink/80">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* ===== פס סיום: ניוזלטר + יצירת קשר ===== */}
      {/* פס דו-טורי בהשראת התכנון המקורי — רק בעמוד הבית (לא בכל האתר, לפי
          החלטת המשתמש). טופס הניוזלטר מוצג במצב preview מנוטרל (ראו
          NewsletterSignup/lib/newsletter.ts) — לא פעיל, לא שומר/שולח מידע. */}
      <section
        className="relative overflow-hidden border-t border-ink/10 bg-champagne/25"
        aria-labelledby="contact-title"
      >
        <LeafIcon
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 start-6 hidden h-28 w-28 -rotate-[15deg] text-sage/25 md:block"
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 sm:py-16 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="flex items-center gap-2.5 text-h3 font-serif font-normal text-ink">
              <MailIcon width={20} height={20} aria-hidden="true" className="text-terracotta" />
              רוצים לקבל טיפים ועדכונים?
            </h2>
            {newsletterMode === "preview" ? (
              <div className="mt-4 rounded-card bg-white p-5">
                <p className="text-sm text-ink/70">
                  ההרשמה עדיין אינה פעילה. התצוגה כאן מיועדת לבדיקה מקומית בלבד
                  ואינה שומרת או שולחת מידע.
                </p>
                <fieldset disabled className="mt-4 flex flex-wrap gap-3 opacity-70">
                  <label htmlFor="home-newsletter-email" className="sr-only">
                    כתובת אימייל
                  </label>
                  <input
                    id="home-newsletter-email"
                    type="email"
                    dir="ltr"
                    placeholder="כתובת אימייל"
                    className="min-h-11 min-w-0 flex-1 rounded-card border border-ink/20 bg-cream px-4 py-2.5 text-ink placeholder:text-ink/45"
                  />
                  <Button type="button">להצטרפות</Button>
                </fieldset>
              </div>
            ) : (
              <p className="mt-4 text-ink/80">
                הצטרפו לרשימת התפוצה של דניאלה לקבלת טיפים ועדכונים.
              </p>
            )}
          </div>

          <div className="md:text-end">
            <h2
              id="contact-title"
              className="flex items-center gap-2.5 text-h3 font-serif font-normal text-ink md:justify-end"
            >
              <HeartGuideIcon width={20} height={20} aria-hidden="true" className="text-terracotta" />
              יש לכם שאלה?
            </h2>
            <p className="mt-2 text-ink/80">אני כאן בשבילכם — אפשר ליצור קשר ישירות.</p>
            <div className="mt-5 flex flex-wrap gap-3 md:justify-end">
              <ContactActions phone={siteSettings.phone} email={siteSettings.email} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
