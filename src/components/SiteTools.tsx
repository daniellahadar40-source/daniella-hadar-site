"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { AssistantSettings } from "@/lib/types";
import { AccessibilityIcon, ChatIcon, CloseIcon } from "@/components/ui/icons";
import { toWhatsAppNumber } from "@/lib/phone";

type TextSize = "default" | "large" | "larger";

type AssistantLink = {
  href: string;
  label: string;
  // true כאשר הקישור יוצא מהאתר (לדוגמה וואטסאפ) וצריך להיפתח בטאב חדש,
  // במקום ניווט פנימי רגיל דרך next/link.
  external?: boolean;
};

type AssistantAnswer = {
  text: string;
  href?: string;
  linkLabel?: string;
  external?: boolean;
  // כאשר יש יותר מקישור אחד (למשל יצירת קשר + וואטסאפ); אם קיים, מוצג
  // במקום href/linkLabel הבודדים.
  links?: AssistantLink[];
};

const STORAGE_KEY = "daniella-accessibility-preferences";

function applyAccessibilityPreferences(textSize: TextSize, contrast: boolean, underlineLinks: boolean, reduceMotion: boolean) {
  const root = document.documentElement;
  root.dataset.textSize = textSize;
  root.dataset.contrast = contrast ? "high" : "default";
  root.dataset.underlineLinks = underlineLinks ? "true" : "false";
  root.dataset.reduceMotion = reduceMotion ? "true" : "false";
}

function AccessibilityPanel({ onClose }: { onClose: () => void }) {
  const [textSize, setTextSize] = useState<TextSize>("default");
  const [contrast, setContrast] = useState(false);
  const [underlineLinks, setUnderlineLinks] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [preferencesLoaded, setPreferencesLoaded] = useState(false);
  const firstControlRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const preferences = JSON.parse(saved) as {
          textSize?: TextSize;
          contrast?: boolean;
          underlineLinks?: boolean;
          reduceMotion?: boolean;
        };
        setTextSize(preferences.textSize ?? "default");
        setContrast(Boolean(preferences.contrast));
        setUnderlineLinks(Boolean(preferences.underlineLinks));
        setReduceMotion(Boolean(preferences.reduceMotion));
        applyAccessibilityPreferences(
          preferences.textSize ?? "default",
          Boolean(preferences.contrast),
          Boolean(preferences.underlineLinks),
          Boolean(preferences.reduceMotion),
        );
      } catch {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    }
    setPreferencesLoaded(true);
    firstControlRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!preferencesLoaded) return;
    applyAccessibilityPreferences(textSize, contrast, underlineLinks, reduceMotion);
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ textSize, contrast, underlineLinks, reduceMotion }),
    );
  }, [preferencesLoaded, textSize, contrast, underlineLinks, reduceMotion]);

  const reset = () => {
    setTextSize("default");
    setContrast(false);
    setUnderlineLinks(false);
    setReduceMotion(false);
  };

  return (
    <section
      id="accessibility-panel"
      className="site-tool-panel"
      role="dialog"
      aria-modal="false"
      aria-labelledby="accessibility-panel-title"
      onKeyDown={(event) => event.key === "Escape" && onClose()}
    >
      <div className="site-tool-panel__header">
        <div>
          <h2 id="accessibility-panel-title" className="font-serif text-xl text-ink">
            התאמות תצוגה
          </h2>
          <p className="mt-1 text-sm text-ink/70">הבחירות נשמרות במכשיר הזה.</p>
        </div>
        <button type="button" className="site-tool-icon-button" onClick={onClose} aria-label="סגירת התאמות תצוגה">
          <CloseIcon width={20} height={20} />
        </button>
      </div>

      <div className="mt-5 space-y-3">
        <div>
          <p className="mb-2 text-sm font-semibold text-ink">גודל טקסט</p>
          <div className="grid grid-cols-3 gap-2">
            {([
              ["default", "רגיל"],
              ["large", "גדול"],
              ["larger", "גדול מאוד"],
            ] as const).map(([value, label], index) => (
              <button
                ref={index === 0 ? firstControlRef : undefined}
                key={value}
                type="button"
                className="site-tool-option"
                aria-pressed={textSize === value}
                onClick={() => setTextSize(value)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <button type="button" className="site-tool-toggle" aria-pressed={contrast} onClick={() => setContrast((value) => !value)}>
          <span>ניגודיות מוגברת</span>
          <span aria-hidden="true" className="site-tool-switch" />
        </button>
        <button
          type="button"
          className="site-tool-toggle"
          aria-pressed={underlineLinks}
          onClick={() => setUnderlineLinks((value) => !value)}
        >
          <span>הדגשת קישורים</span>
          <span aria-hidden="true" className="site-tool-switch" />
        </button>
        <button
          type="button"
          className="site-tool-toggle"
          aria-pressed={reduceMotion}
          onClick={() => setReduceMotion((value) => !value)}
        >
          <span>הפחתת תנועה</span>
          <span aria-hidden="true" className="site-tool-switch" />
        </button>
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
        <button type="button" className="text-sm font-semibold text-smoked-blue underline underline-offset-4" onClick={reset}>
          איפוס התאמות
        </button>
        <Link href="/accessibility-statement" className="text-sm font-semibold text-smoked-blue underline underline-offset-4" onClick={onClose}>
          הצהרת נגישות
        </Link>
      </div>
    </section>
  );
}

type AssistantTopic = {
  keywords: RegExp;
  answer: Omit<AssistantAnswer, "text"> & { text: string };
};

// שני המוצרים הדיגיטליים היחידים שיש להם היום מחיר וקישור רכישה אמיתיים
// (ראו content.ts / fallbackCourses). "בירוקרטי" ו"מדריך/10 השלבים" הם מחרוזות
// ייחודיות דיין לזהות איזה מוצר נשאל עליו, בלי להסתמך על המילה "קצבה" בלבד
// (שמופיעה גם בשאלות זכאות רגישות ולא אמורה, לבדה, להפעיל הפניה לדניאלה).
const COURSES = [
  {
    pattern: /בירוקרטי/,
    name: "קצבה בלי בירוקרטיות",
    href: "/courses/ksavah-bli-byurokratya",
    price: 147,
    summary:
      'קורס וידאו קצר (כשעה) שמסביר איך בודקים זכאות לקצבת נכות ומגישים תביעה לבד, כולל הכנה לוועדה הרפואית.',
  },
  {
    pattern: /מדריך|10 ה?שלבים|עשר(ה)? ה?שלבים/,
    name: "מדריך 10 השלבים לקבלת נכות רפואית",
    href: "/courses/madrich-10-shlabim-nechut-refuit",
    price: 47,
    summary:
      "מדריך כתוב בעשרה סעיפים שעובר על כל שלבי התהליך של נכות רפואית, ומגיע למייל מיד אחרי הרכישה.",
  },
] as const;

function findCourse(input: string) {
  return COURSES.find((course) => course.pattern.test(input));
}

// \s+ (לא רק רווח בודד) בין המילים כדי שהביטוי יתפוס גם "מה   המחיר" וכד'.
const PRICE_INTENT = /כמה\s+(זה\s+|זאת\s+)?עולה?|מה\s+ה?מחיר|מה\s+ה?עלות|^עלות\b|מחיר\s+ה?קורס/;

// נבדקות ראשונות תמיד (לפני כל כלל הפניה): תשובות קבועות על הקורסים עצמם
// (מחיר/תוכן/גישה) ועל קביעת פגישה — כדי ששאלת מחיר שמכילה גם מילה "רגישה"
// (למשל "קצבה") עדיין תקבל תשובה עניינית ולא סירוב.
function createAssistantAnswer(input: string, fallbackMessage: string): AssistantAnswer {
  const normalized = input.trim();
  if (!normalized) return { text: fallbackMessage, href: "/contact", linkLabel: "ליצירת קשר" };

  const course = findCourse(normalized);

  // 1. מחיר קורס/מדריך.
  if (PRICE_INTENT.test(normalized)) {
    if (course) {
      return {
        text: `"${course.name}" עולה ${course.price} ₪.`,
        href: course.href,
        linkLabel: "לעמוד הקורס",
      };
    }
    return {
      text: `"קצבה בלי בירוקרטיות" עולה 147 ₪, ו"מדריך 10 השלבים לקבלת נכות רפואית" עולה 47 ₪.`,
      href: "/courses",
      linkLabel: "לעמוד הקורסים",
    };
  }

  // 2. מה יש בקורס / תוכן.
  if (/מה יש בקורס|מה כלול בקורס|תוכן הקורס|מה לומדים בקורס/.test(normalized)) {
    if (course) {
      return { text: course.summary, href: course.href, linkLabel: "לעמוד הקורס" };
    }
    return {
      text: `יש שני מוצרים דיגיטליים: קורס הווידאו "קצבה בלי בירוקרטיות" (147 ₪), ו"מדריך 10 השלבים לקבלת נכות רפואית" (47 ₪). התיאור המלא של כל אחד נמצא בעמוד שלו.`,
      href: "/courses",
      linkLabel: "לעמוד הקורסים",
    };
  }

  // 3. גישה לקורס אחרי רכישה.
  // הטקסט מבוסס על תהליך הרכישה האמיתי דרך Schooler שהוגדר ב-2026-11-29
  // (ראו זיכרון daniella_hadar_course_purchase_link) — לאמת מול דניאלה שוב אם
  // תהליך הרכישה או ספק הקורסים משתנים בעתיד.
  if (/גישה לקורס|נכנסים לקורס|איך מקבלים את הקורס|אחרי הרכישה/.test(normalized)) {
    return {
      text: "אחרי השלמת הרכישה מגיע מייל עם פרטי כניסה למערכת הלימוד (Schooler).",
      href: "/courses",
      linkLabel: "לעמוד הקורסים",
    };
  }

  // 4. קביעת פגישה/ליווי — הסבר קצר והפניה ישירה לוואטסאפ של דניאלה.
  if (/פגישה|ליווי|זום|להיפגש|לקבוע תור/.test(normalized)) {
    return {
      text: "יש פגישת זום אישית ופגישה פרונטלית, בהתאמה למצב האישי. הכי מהיר לתאם זמן בוואטסאפ.",
      href: "whatsapp",
      linkLabel: "שליחת וואטסאפ לדניאלה",
      external: true,
    };
  }

  // 5. השארת פרטים / רשימת תפוצה: בלי טופס ובלי לאסוף שם/אימייל/טלפון
  // בעוזר עצמו — רק הפניה לדניאלה.
  if (/להשאיר פרטים|השארת פרטים|רשימת תפוצה|רשימת מתעניינים|להצטרף|דיוור|ניוזלטר|ליצור איתי קשר/.test(normalized)) {
    return {
      text: "כדי להשאיר פרטים או להתעניין, אפשר לפנות לדניאלה בעמוד יצירת הקשר או בוואטסאפ.",
      links: [
        { href: "/contact", label: "ליצירת קשר" },
        { href: "whatsapp", label: "שליחת וואטסאפ לדניאלה", external: true },
      ],
    };
  }

  // 6. הפניה לדניאלה בלי תשובה עניינית: מקרה אישי/זכאות/מצב רפואי, הבטחת
  // תוצאה, וביטולים/החזרים. "קצבה" לבדה לא מפעילה את הכלל הזה.
  if (/החזר כ?ספ|ביטול עסקה|לבטל (את ה)?רכישה|לבטל מנוי/.test(normalized)) {
    return {
      text: "ביטולים והחזרים כספיים מטופלים אישית מול דניאלה.",
      href: "/contact",
      linkLabel: "ליצירת קשר",
    };
  }
  if (/מובטח|מבטיח|הבטח|100%|בטוח לקבל/.test(normalized)) {
    return {
      text: "אני לא יכול להבטיח תוצאה או אישור קצבה. לשאלה אישית אפשר לפנות לדניאלה.",
      href: "/contact",
      linkLabel: "ליצירת קשר",
    };
  }

  // 7. שאלה רפואית אישית: לפני כלל הזכאות/רפואה הכללי, ולפני ברירת המחדל.
  if (/סוכרת|מחלה|תרופה|תרופות|אבחנה|אבחון|טיפול|ניתוח|יש לי|אני סובל|אני סובלת|הרופא/.test(normalized)) {
    return {
      text: "אני לא יכול לענות על מצב רפואי אישי, ובבקשה אל תכתבו כאן פרטים רפואיים. לשאלה אישית אפשר לפנות לדניאלה.",
      href: "/contact",
      linkLabel: "ליצירת קשר",
    };
  }
  if (/זכאי|זכאות|מגיע לי|אבחון|רפוא|משפט|עורך דין/.test(normalized)) {
    const disabilityTopic = /נכות|קצבה/.test(normalized);
    return {
      text: disabilityTopic
        ? 'אני לא יכול לקבוע זכאות או לתת ייעוץ רפואי או משפטי, אבל זה בדיוק הנושא של הקורס "קצבה בלי בירוקרטיות" שמסביר איך בודקים זכאות לקצבת נכות ומגישים תביעה. למקרה אישי אפשר לפנות ישירות לדניאלה.'
        : "אני לא יכול לקבוע זכאות או לתת ייעוץ רפואי או משפטי. אפשר לקרוא מידע כללי במרכז הידע, ובמקרה אישי לפנות ישירות לדניאלה.",
      links: [
        disabilityTopic
          ? { href: "/courses/ksavah-bli-byurokratya", label: "לקורס קצבה בלי בירוקרטיות" }
          : { href: "/knowledge", label: "למרכז הידע" },
        { href: "/contact", label: "ליצירת קשר" },
      ],
    };
  }

  for (const topic of NAVIGATION_TOPICS) {
    if (topic.keywords.test(normalized)) {
      return topic.answer;
    }
  }

  return { text: fallbackMessage, href: "/contact", linkLabel: "ליצירת קשר" };
}

const NAVIGATION_TOPICS: AssistantTopic[] = [
  {
    keywords: /קורס|ללמוד|דיגיטל/,
    answer: { text: "מידע על הקורסים הדיגיטליים, כולל תכנים ומחירים, נמצא בעמוד הקורסים.", href: "/courses", linkLabel: "לעמוד הקורסים" },
  },
  {
    keywords: /מאמר|ידע|מידע/,
    answer: { text: "מרכז הידע מרכז מאמרים מקצועיים ומקורות לקריאה נוספת.", href: "/knowledge", linkLabel: "למרכז הידע" },
  },
  {
    keywords: /המלצ|ביקור|לקוחות|חוות דעת/,
    answer: { text: "אפשר לקרוא המלצות של תלמידות ותלמידים על הקורסים והליווי.", href: "/testimonials", linkLabel: "לעמוד ההמלצות" },
  },
  {
    keywords: /דניאלה|מי את|אודות|ניסיון|הכשרה|תעודה|רקע מקצועי/,
    answer: { text: "בעמוד האודות אפשר לקרוא על דניאלה ועל דרך העבודה שלה.", href: "/about", linkLabel: "לעמוד האודות" },
  },
  {
    keywords: /נגיש|התאמ.{0,3}תצוגה|הגדיל.{0,2}טקסט|ניגודיות/,
    answer: { text: "אפשר להתאים את גודל הטקסט, הניגודיות ועוד בעזרת כפתור הנגישות בתחתית המסך.", href: "/accessibility-statement", linkLabel: "להצהרת הנגישות" },
  },
  {
    keywords: /קשר|טלפון|מייל|וואטסאפ|לתאם/,
    answer: { text: "כל דרכי הפנייה מרוכזות בעמוד יצירת הקשר.", href: "/contact", linkLabel: "ליצירת קשר" },
  },
  {
    keywords: /עמוד הבית|דף הבית|האתר הזה|מה האתר/,
    answer: { text: "זה עמוד הבית של האתר, ומכאן אפשר להגיע לכל שאר הדפים.", href: "/", linkLabel: "לעמוד הבית" },
  },
];

function NavigationAssistant({
  settings,
  phone,
  onClose,
}: {
  settings: AssistantSettings;
  phone?: string;
  onClose: () => void;
}) {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState<AssistantAnswer | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const submitQuestion = (value: string) => {
    const cleanValue = value.trim();
    if (!cleanValue) return;
    setQuestion(cleanValue);
    const result = createAssistantAnswer(cleanValue, settings.fallbackMessage);
    // "whatsapp" הוא ערך-תפס לקישור וואטסאפ; מומר כאן לכתובת אמיתית לפי
    // מספר הטלפון שהגיע מהגדרות האתר (אותו מספר ששימוש בו ב-ContactActions).
    const resolveWhatsapp = (link: AssistantLink): AssistantLink =>
      link.href === "whatsapp"
        ? phone
          ? { ...link, href: `https://wa.me/${toWhatsAppNumber(phone)}` }
          : { href: "/contact", label: "ליצירת קשר" }
        : link;

    if (result.links) {
      setAnswer({ ...result, links: result.links.map(resolveWhatsapp) });
    } else if (result.href === "whatsapp" && phone) {
      setAnswer({ ...result, href: `https://wa.me/${toWhatsAppNumber(phone)}` });
    } else if (result.href === "whatsapp") {
      setAnswer({ ...result, href: "/contact", linkLabel: "ליצירת קשר" });
    } else {
      setAnswer(result);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    submitQuestion(question);
  };

  return (
    <section
      id="assistant-panel"
      className="site-tool-panel site-tool-panel--assistant"
      role="dialog"
      aria-modal="false"
      aria-labelledby="assistant-panel-title"
      onKeyDown={(event) => event.key === "Escape" && onClose()}
    >
      <div className="site-tool-panel__header">
        <div>
          <p className="text-xs font-bold text-smoked-blue">הדגמה מקומית</p>
          <h2 id="assistant-panel-title" className="mt-1 font-serif text-xl text-ink">
            עוזר הניווט
          </h2>
        </div>
        <button type="button" className="site-tool-icon-button" onClick={onClose} aria-label="סגירת עוזר הניווט">
          <CloseIcon width={20} height={20} />
        </button>
      </div>

      <p className="mt-4 text-[15px] leading-relaxed text-ink/80">{settings.welcomeMessage}</p>
      <p className="mt-2 rounded-xl bg-[#efe7d9] px-3 py-2.5 text-xs leading-relaxed text-ink">{settings.disclaimer}</p>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="שאלות מוצעות">
        {settings.suggestedQuestions.map((suggestion) => (
          <button key={suggestion} type="button" className="site-tool-suggestion" onClick={() => submitQuestion(suggestion)}>
            {suggestion}
          </button>
        ))}
      </div>

      <form className="mt-4" onSubmit={handleSubmit}>
        <label htmlFor="assistant-question" className="text-sm font-semibold text-ink">
          מה תרצו למצוא?
        </label>
        <div className="mt-2 flex gap-2">
          <input
            ref={inputRef}
            id="assistant-question"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            maxLength={180}
            className="min-w-0 flex-1 rounded-xl border border-ink/20 bg-white px-3 py-2.5 text-base text-ink placeholder:text-ink/55"
            placeholder="לדוגמה: איפה המאמרים?"
          />
          <button type="submit" className="rounded-xl bg-smoked-blue px-4 py-2.5 font-semibold text-white hover:bg-ink">
            חיפוש
          </button>
        </div>
      </form>

      <div className="mt-4 min-h-16" aria-live="polite">
        {answer && (
          <div className="rounded-xl border border-sage/70 bg-sage/15 p-3.5 text-sm leading-relaxed text-ink">
            <p>{answer.text}</p>
            {answer.links ? (
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                {answer.links.map((link) =>
                  link.external ? (
                    <a
                      key={link.href + link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block font-bold text-smoked-blue underline underline-offset-4"
                      onClick={onClose}
                    >
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      key={link.href + link.label}
                      href={link.href}
                      className="inline-block font-bold text-smoked-blue underline underline-offset-4"
                      onClick={onClose}
                    >
                      {link.label}
                    </Link>
                  ),
                )}
              </div>
            ) : (
              answer.href &&
              answer.linkLabel &&
              (answer.external ? (
                <a
                  href={answer.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block font-bold text-smoked-blue underline underline-offset-4"
                  onClick={onClose}
                >
                  {answer.linkLabel}
                </a>
              ) : (
                <Link href={answer.href} className="mt-2 inline-block font-bold text-smoked-blue underline underline-offset-4" onClick={onClose}>
                  {answer.linkLabel}
                </Link>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default function SiteTools({
  assistantSettings,
  phone,
}: {
  assistantSettings: AssistantSettings;
  phone?: string;
}) {
  const [activePanel, setActivePanel] = useState<"accessibility" | "assistant" | null>(null);
  const accessibilityButtonRef = useRef<HTMLButtonElement>(null);
  const assistantButtonRef = useRef<HTMLButtonElement>(null);

  const closePanel = () => {
    const panelToRestore = activePanel;
    setActivePanel(null);
    requestAnimationFrame(() => {
      if (panelToRestore === "assistant") assistantButtonRef.current?.focus();
      if (panelToRestore === "accessibility") accessibilityButtonRef.current?.focus();
    });
  };

  const togglePanel = (panel: "accessibility" | "assistant") => {
    if (activePanel === panel) {
      closePanel();
      return;
    }
    setActivePanel(panel);
  };

  return (
    <aside className="site-tools" data-open={activePanel ?? "none"} aria-label="כלי עזר באתר">
      {activePanel === "accessibility" && <AccessibilityPanel onClose={closePanel} />}
      {activePanel === "assistant" && assistantSettings.enabled && (
        <NavigationAssistant settings={assistantSettings} phone={phone} onClose={closePanel} />
      )}

      <div className="site-tools__actions" role="group" aria-label="פתיחת כלי עזר">
        {assistantSettings.enabled && (
          <button
            ref={assistantButtonRef}
            type="button"
            className="site-tool-launcher site-tool-launcher--assistant"
            aria-haspopup="dialog"
            aria-expanded={activePanel === "assistant"}
            aria-controls="assistant-panel"
            onClick={() => togglePanel("assistant")}
          >
            <ChatIcon width={21} height={21} />
            <span>עוזר ניווט</span>
          </button>
        )}
        <button
          ref={accessibilityButtonRef}
          type="button"
          className="site-tool-launcher"
          aria-haspopup="dialog"
          aria-expanded={activePanel === "accessibility"}
          aria-controls="accessibility-panel"
          onClick={() => togglePanel("accessibility")}
        >
          <AccessibilityIcon width={21} height={21} />
          <span>נגישות</span>
        </button>
      </div>
    </aside>
  );
}
