import type { Lang } from "./LanguageContext";

export type Bilingual<T = string> = { he: T; en: T };

export function pick<T>(dict: Bilingual<T>, lang: Lang): T {
  return lang === "en" ? dict.en : dict.he;
}

// מחרוזות ממשק קבועות (ניווט, כפתורים, כותרות) בעברית/אנגלית.
// לא כולל תוכן ממאמרי מרכז הידע, שנשאר בעברית בלבד לפי החלטת המשתמש.
export const ui = {
  languageToggle: { he: "English", en: "עברית" },
  languageToggleAria: { he: "להצגת האתר באנגלית", en: "Show site in Hebrew" },

  nav: {
    ariaLabel: { he: "ניווט ראשי", en: "Main navigation" },
    ariaLabelMobile: { he: "ניווט ראשי - מובייל", en: "Main navigation - mobile" },
    home: { he: "בית", en: "Home" },
    courses: { he: "קורסים", en: "Courses" },
    knowledge: { he: "מרכז ידע", en: "Knowledge Center" },
    about: { he: "אודות", en: "About" },
    contact: { he: "יצירת קשר", en: "Contact" },
    testimonials: { he: "המלצות", en: "Testimonials" },
    coursesFull: { he: "קורסים דיגיטליים", en: "Digital Courses" },
    knowledgeFull: { he: "מרכז הידע", en: "Knowledge Center" },
    menuOpen: { he: "פתיחת תפריט ניווט", en: "Open navigation menu" },
    menuClose: { he: "סגירת תפריט ניווט", en: "Close navigation menu" },
    siteNav: { he: "ניווט באתר", en: "Site navigation" },
  },

  siteTagline: {
    he: "עובדת סוציאלית קלינית, מיצוי זכויות רפואיות",
    en: "Clinical social worker, medical rights advocate",
  },

  header: {
    contactCta: { he: "ליצירת קשר", en: "Contact me" },
  },

  contactActions: {
    groupAria: { he: "אפשרויות יצירת קשר ישירות", en: "Direct contact options" },
    whatsappAriaWithValue: { he: "פנייה בוואטסאפ אל", en: "Message on WhatsApp:" },
    whatsappAria: { he: "פנייה לדניאלה בוואטסאפ", en: "Message Daniella on WhatsApp" },
    whatsappLabel: { he: "שלחו וואטסאפ", en: "Send WhatsApp" },
    callAriaWithValue: { he: "התקשרות אל", en: "Call" },
    callAria: { he: "התקשרות לדניאלה", en: "Call Daniella" },
    callLabel: { he: "התקשרו", en: "Call" },
    emailAriaWithValue: { he: "שליחת מייל אל", en: "Email" },
    emailAria: { he: "שליחת מייל לדניאלה", en: "Email Daniella" },
    emailLabel: { he: "שלחו מייל", en: "Send email" },
  },

  footer: {
    navHeading: { he: "ניווט", en: "Navigation" },
    contactHeading: { he: "יצירת קשר", en: "Contact" },
    accessibility: { he: "הצהרת נגישות", en: "Accessibility statement" },
    privacy: { he: "מדיניות פרטיות", en: "Privacy policy" },
    legalLine: {
      he: "התוכן באתר זה הוא הדרכה כללית ואינו מהווה ייעוץ משפטי או רפואי אישי.",
      en: "The content on this site is general guidance and does not constitute personal legal or medical advice.",
    },
  },

  home: {
    heroAriaLabel: { he: "דניאלה הדר — ידע מקצועי, ליווי אנושי", en: "Daniella Hadar — professional knowledge, human support" },
    heroTitleLine1: { he: "ידע מקצועי. ליווי אנושי.", en: "Professional knowledge. Human support." },
    heroTitleLine2Start: { he: "יותר", en: "More" },
    heroTitleHighlight: { he: "בהירות", en: "clarity" },
    heroTitleLine2End: { he: "בדרך.", en: "along the way." },
    heroLede: {
      he: "עובדת סוציאלית המלווה משפחות ויחידים מול ביטוח לאומי והוועדות הרפואיות — בידע מקצועי, בבהירות ובלי בירוקרטיה מיותרת.",
      en: "A social worker supporting families and individuals through Bituach Leumi (National Insurance) and medical committees — with professional knowledge, clarity, and no unnecessary bureaucracy.",
    },
    heroContactCta: { he: "ליצירת קשר", en: "Contact me" },
    heroCoursesCta: { he: "לצפייה בקורסים", en: "View courses" },
    heroCaption: {
      he: "דניאלה הדר · עובדת סוציאלית קלינית, מיצוי זכויות רפואיות",
      en: "Daniella Hadar · Clinical social worker, medical rights advocate",
    },

    pathsLabel: { he: "איך לעבוד איתי", en: "How to work with me" },
    pathsTitle: { he: "שלושה מסלולים, קצב אחד שלכם", en: "Three paths, one pace — yours" },

    coursesHeading: { he: "הקורסים הדיגיטליים", en: "Digital Courses" },
    coursesSub: { he: "קורסים דיגיטליים בזמן ובקצב שלך", en: "Digital courses, on your own time and pace" },
    courseBadgeLeading: { he: "הקורס המוביל", en: "Our flagship course" },
    courseBadgeComingSoon: { he: "הקורס הדיגיטלי המרכזי · בקרוב", en: "The main digital course · coming soon" },
    courseBadgeInPrep: { he: "הקורס הדיגיטלי המרכזי · בהכנה", en: "The main digital course · in preparation" },
    courseFallbackTitle: { he: "קורס דיגיטלי עצמאי בתהליכי השלמה", en: "An independent digital course, in the works" },
    courseFallbackDescription: {
      he: "אני בתהליך בניית קורס דיגיטלי שילמד שלב-אחר-שלב איך לבדוק זכאות ולנהל את התהליך מול ביטוח לאומי והוועדות הרפואיות, בעצמכם ובקצב שלכם. שם הקורס ותוכנו המלא יפורסמו כאן רק לאחר אישור סופי.",
      en: "I'm building a step-by-step digital course on checking eligibility and managing the process with Bituach Leumi and medical committees, on your own and at your own pace. The course name and full content will be published here once finalized.",
    },
    courseDetailsCta: { he: "לפרטי הקורס", en: "Course details" },

    aboutPreviewLabel: { he: "הכירו את דניאלה", en: "Meet Daniella" },
    aboutPreviewTitle: { he: "עובדת מהשטח, לא רק מהספר", en: "Working from the field, not just from the book" },
    aboutPreviewBody: {
      he: "אני דניאלה הדר, עובדת סוציאלית קלינית (MSW) עם 14 שנות ניסיון במיצוי זכויות רפואיות. עבדתי בתוך המערכות הציבוריות, כך שאני מכירה אותן מבפנים — ומסבירה הכול בשפה פשוטה, בלי בירוקרטיה מיותרת.",
      en: "I'm Daniella Hadar, a clinical social worker (MSW) with 14 years of experience in medical rights advocacy. I worked inside the public systems, so I know them from the inside — and I explain everything in plain language, without unnecessary bureaucracy.",
    },
    aboutPreviewCta: { he: "לקריאת הסיפור שלי ←", en: "Read my story ←" },

    knowledgeLabel: { he: "מרכז הידע", en: "Knowledge Center" },
    knowledgeTitle: { he: "מאמרים מקצועיים, בלי ז'רגון", en: "Professional articles, no jargon" },
    knowledgeEmptyTitle: { he: "מרכז הידע בבנייה", en: "Knowledge Center is under construction" },
    knowledgeEmptyBody: {
      he: "אני עובדת על המאמרים המקצועיים הראשונים, שיעלו כאן ברגע שיהיו מוכנים — בלי ז'רגון, עם מקורות מאומתים.",
      en: "I'm working on the first professional articles, which will go up here as soon as they're ready — no jargon, with verified sources.",
    },
    knowledgeReadCta: { he: "לקריאת המאמר ←", en: "Read the article ←" },
    knowledgeAllCta: { he: "לכל המאמרים ←", en: "All articles ←" },

    testimonialsLabel: { he: "מה אומרים עליי", en: "What people say" },
    testimonialsTitle: { he: "המלצות לקוחות", en: "Client testimonials" },
    testimonialsAllCta: { he: "לכל ההמלצות ←", en: "All testimonials ←" },

    faqTitle: { he: "שאלות נפוצות", en: "Frequently asked questions" },

    newsletterTitle: { he: "רוצים לקבל טיפים ועדכונים?", en: "Want tips and updates?" },
    newsletterPreviewNote: {
      he: "ההרשמה עדיין אינה פעילה. התצוגה כאן מיועדת לבדיקה מקומית בלבד ואינה שומרת או שולחת מידע.",
      en: "Sign-up isn't active yet. This preview is for local testing only and doesn't save or send any information.",
    },
    newsletterEmailLabel: { he: "כתובת אימייל", en: "Email address" },
    newsletterEmailPlaceholder: { he: "כתובת אימייל", en: "Email address" },
    newsletterSubmit: { he: "להצטרפות", en: "Subscribe" },
    newsletterActiveBody: {
      he: "הצטרפו לרשימת התפוצה של דניאלה לקבלת טיפים ועדכונים.",
      en: "Join Daniella's mailing list for tips and updates.",
    },

    contactTitle: { he: "יש לכם שאלה?", en: "Have a question?" },
    contactBody: { he: "אני כאן בשבילכם — אפשר ליצור קשר ישירות.", en: "I'm here for you — feel free to reach out directly." },
  },

  about: {
    eyebrow: { he: "מי אני", en: "Who I am" },
    title: { he: "עובדת מהשטח, לא רק מהספר", en: "Working from the field, not just from the book" },
    lede: {
      he: "ליווי שמחבר בין ניסיון במערכות הציבוריות לבין הסבר פשוט, ברור ואנושי.",
      en: "Support that connects experience in the public systems with a simple, clear, human explanation.",
    },
    storyTitle: { he: "ידע מקצועי שנועד להפוך לדרך ברורה", en: "Professional knowledge, turned into a clear path" },
    storyParagraphs: {
      he: [
        "אני דניאלה הדר, עובדת סוציאלית קלינית (MSW), עם תואר שני בעבודה סוציאלית קלינית במגמת ילד ונוער מהאוניברסיטה העברית, ותואר ראשון מאוניברסיטת אריאל. יש לי 14 שנות ניסיון: ניהול צוותים בבריאות הנפש, ליווי משפחות בטיפול ביתי, הנחיית קבוצות והרצאות, ותיאום טיפול ומיצוי זכויות רפואיות מול ביטוח לאומי, משרד הבריאות, משרד החינוך והרווחה.",
        "עבדתי יותר מעשור כעובדת סוציאלית בתוך המערכות הציבוריות, כך שאני מכירה את התסכול, את הפחד ואת התחושה שאתם לבד מול קירות. התחלתי בליווי משפחות בבית, והמשכתי לטיפול בילדים ובני נוער ולניהול צוותים בבריאות הנפש.",
        "בדרך ראיתי איך אנשים מוותרים על זכויות רק כי אף אחד לא הסביר להם איך עושים את זה — ומשום כך התחלתי ללוות ולהעביר קורסים. זו הדרך שלי להושיט יד, על מנת שתדעו, תבינו ותרגישו בטוחים מול ביטוח לאומי. גם אני עולה בעצמי, ובעלת רקע בחינוך בלתי פורמלי.",
      ],
      en: [
        "I'm Daniella Hadar, a clinical social worker (MSW) with a master's degree in clinical social work, specializing in children and youth, from the Hebrew University, and a bachelor's degree from Ariel University. I have 14 years of experience: managing mental-health teams, supporting families in home care, facilitating groups and lectures, and coordinating care and medical-rights advocacy with Bituach Leumi, the Ministry of Health, the Ministry of Education and welfare services.",
        "I worked for over a decade as a social worker inside the public systems, so I know the frustration, the fear, and the feeling of facing walls alone. I started by supporting families at home, and went on to work with children and teens and to manage mental-health teams.",
        "Along the way I saw how people give up on rights simply because no one explained how to claim them — and that's why I started guiding people and running courses. It's my way of reaching out, so you can know, understand, and feel confident facing Bituach Leumi. I'm an immigrant myself, and I have a background in informal education.",
      ],
    },
    approachTitle: { he: "מה חשוב לי בתהליך", en: "What matters to me in the process" },
    approachItems: {
      he: [
        { title: "ידע שמחובר למציאות", body: "היכרות עם ביטוח לאומי והוועדות הרפואיות, כדי להפוך תהליך מורכב לצעדים שאפשר להבין." },
        { title: "בהירות בלי ז'רגון", body: "הסבר פשוט ומסודר, שמאפשר להבין מה עומד לפניכם ומה אפשר לעשות בכל שלב." },
        { title: "קצב שמתאים לכם", body: "אפשר ללמוד באופן עצמאי, להתייעץ בזום או להיפגש פנים אל פנים בהתאם לצורך ולזמינות." },
      ],
      en: [
        { title: "Knowledge grounded in reality", body: "Familiarity with Bituach Leumi and the medical committees, turning a complex process into steps you can understand." },
        { title: "Clarity, no jargon", body: "A simple, organized explanation, so you understand what's ahead of you and what you can do at every stage." },
        { title: "A pace that suits you", body: "You can learn independently, consult over Zoom, or meet face to face — whatever fits your needs and availability." },
      ],
    },
    contactBandTitle: { he: "לא בטוחים איזו דרך מתאימה לכם?", en: "Not sure which path is right for you?" },
    contactBandBody: {
      he: "אפשר לפנות ישירות, לספר בקצרה במה אתם מתלבטים ולבדוק מה יכול להתאים.",
      en: "Feel free to reach out directly, share briefly what you're weighing, and we'll see what might fit.",
    },
    contactCta: { he: "ליצירת קשר", en: "Contact me" },
  },

  contact: {
    eyebrow: { he: "יצירת קשר", en: "Contact" },
    title: { he: "יצירת קשר", en: "Contact" },
    lede: {
      he: "הפנייה הראשונה מתבצעת בוואטסאפ — אפשר גם בטלפון או במייל.",
      en: "The first point of contact is WhatsApp — you can also reach me by phone or email.",
    },
    hoursBody: {
      he: "אפשר לפנות בכל ימות השבוע בין השעות 8:00–16:00. הפגישות מתקיימות בקריית גת בתיאום מראש, או אונליין בזום מכל הארץ. ליווי מול ביטוח לאומי והוועדות מתקיים בכל האזור — מהדרום, דרך השפלה ועד המרכז.",
      en: "You can reach out any day of the week between 8:00 AM and 4:00 PM. Meetings take place in Kiryat Gat by prior arrangement, or online via Zoom from anywhere in the country. In-person support with Bituach Leumi and the committees is available throughout the area — from the South, through the Shfela, to the Center.",
    },
    formTitle: { he: "אפשר גם להשאיר פרטים", en: "You can also leave your details" },
    formBody: { he: "נחזור אליכם בהקדם האפשרי.", en: "We'll get back to you as soon as possible." },

    newsletterTitle: { he: "הרשמה לעדכונים", en: "Sign up for updates" },
    newsletterBody: {
      he: "ההרשמה עדיין אינה פעילה. התצוגה מיועדת לבדיקה מקומית בלבד ואינה שומרת או שולחת מידע.",
      en: "Sign-up isn't active yet. This preview is for local testing only and doesn't save or send any information.",
    },
    newsletterEmailLabel: { he: "כתובת אימייל", en: "Email address" },
    newsletterConsentPrefix: { he: "אני מאשר/ת לקבל עדכונים בהתאם ל", en: "I agree to receive updates in accordance with the " },
    newsletterConsentLink: { he: "מדיניות הפרטיות", en: "privacy policy" },
    newsletterSubmit: { he: "הרשמה לעדכונים", en: "Sign up for updates" },
    newsletterPreviewNote: { he: "לא ניתן לשלוח את הטופס במצב תצוגה מקדימה.", en: "The form can't be submitted in preview mode." },
  },

  courses: {
    eyebrow: { he: "קורסים דיגיטליים", en: "Digital Courses" },
    title: { he: "קורסים דיגיטליים", en: "Digital Courses" },
    lede: {
      he: "קורסים מעשיים וממוקדים, שנבנו מתוך ניסיון מקצועי בשטח.",
      en: "Practical, focused courses, built on real professional experience.",
    },
    emptyTitle: { he: "קורסים בדרך", en: "Courses on the way" },
    emptyDescription: {
      he: "הקורסים בהכנה ויתפרסמו כאן לאחר השלמת התוכן ואישורו.",
      en: "Courses are in preparation and will be published here once the content is completed and approved.",
    },
    comingSoon: { he: "בקרוב", en: "Coming soon" },
    detailsCta: { he: "לפרטי הקורס", en: "Course details" },

    draftNotice: {
      he: "קורס זה נמצא עדיין בשלבי הכנה וטרם אושר לפרסום סופי.",
      en: "This course is still in preparation and has not yet been approved for final publication.",
    },
    labelComingSoon: { he: "קורס דיגיטלי · בקרוב", en: "Digital course · coming soon" },
    labelDefault: { he: "קורס דיגיטלי", en: "Digital course" },
    lessonsTitle: { he: "מבנה הקורס", en: "Course structure" },
    lessonLabel: { he: "שיעור", en: "Lesson" },
    pricingComingSoon: { he: "בקרוב", en: "Coming soon" },
    pricingTitle: { he: "מחיר", en: "Price" },
    pricingComingSoonBody: { he: "הקורס נמצא בהכנה ויפורסם כאן בקרוב.", en: "This course is in preparation and will be published here soon." },
    purchaseCta: { he: "לרכישת הקורס", en: "Purchase the course" },
    purchaseUnavailable: {
      he: "קישור רכישה יוצג רק לאחר אימות כתובת התשלום הרשמית. האתר אינו אוסף פרטי תשלום בעצמו.",
      en: "A purchase link will appear once the official payment address is verified. This site does not itself collect payment details.",
    },
  },
};
