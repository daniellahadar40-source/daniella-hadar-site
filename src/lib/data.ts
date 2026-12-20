import { client } from "@/sanity/lib/client";
import { isSanityConfigured } from "@/sanity/env";
import {
  articleBySlugQuery,
  articleSlugsQuery,
  articlesQuery,
  courseBySlugQuery,
  coursesQuery,
  faqsQuery,
  servicesQuery,
  assistantSettingsQuery,
  siteSettingsQuery,
  testimonialsQuery,
} from "@/sanity/lib/queries";
import {
  fallbackArticles,
  fallbackAssistantSettings,
  fallbackCourses,
  fallbackFaqs,
  fallbackServices,
  fallbackSiteSettings,
  fallbackTestimonials,
} from "./content";
import type { Article, AssistantSettings, Course, Faq, Service, SiteSettings, Testimonial } from "./types";

// Cache/Revalidation: ISR כל שעה כברירת מחדל לתוכן שמגיע מה-CMS, כדי שעדכון
// תוכן בידי דניאלה יתפרסם באתר בלי צורך בדיפלוי מחדש (ראו סעיף 4 בדרישות M2).
const REVALIDATE_SECONDS = 3600;

// חשוב: אסור "לבלוע" כשל API ולהחליף אותו בשקט בתוכן הגיבוי המקומי -
// תוכן שדניאלה מחקה/הסתירה ב-Sanity עלול להופיע מחדש מתוך קוד ישן, גם
// כשה-API פשוט נפל זמנית. לכן בכשל רשת/API אמיתי הפונקציה זורקת הלאה
// (אחרי לוג), ו-Next.js ISR ימשיך להגיש את הגרסה האחרונה שהצליחה
// (stale-while-error) במקום שלנו להמציא תוכן. תוכן גיבוי מקומי משמש אך
// ורק כשה-CMS כלל לא מוגדר (isSanityConfigured === false), כלומר לפני
// שהפרויקט חובר ל-Sanity בכלל - לא כרשת ביטחון לתקלות בזמן ריצה.
async function fetchSanity<T>(query: string, params: Record<string, unknown> = {}): Promise<T> {
  try {
    return await client.fetch<T>(query, params, {
      next: { revalidate: REVALIDATE_SECONDS },
    });
  } catch (error) {
    console.error("Sanity fetch failed:", error);
    throw error;
  }
}

export async function getCourses(): Promise<Course[]> {
  if (!isSanityConfigured) return fallbackCourses;
  return fetchSanity<Course[]>(coursesQuery);
}

export async function getCourseBySlug(slug: string): Promise<Course | null> {
  if (!isSanityConfigured) {
    return fallbackCourses.find((course) => course.slug === slug) ?? null;
  }
  return fetchSanity<Course | null>(courseBySlugQuery, { slug });
}

// רק קורסים גלויים לציבור (לא טיוטה ולא מוסתר) - ראו גם ההגנה הכפולה
// בעמוד הקורס עצמו (src/app/(site)/courses/[slug]/page.tsx), שחוסמת
// גישה ישירה גם אם ה-slug לא הוגרל כאן מראש (Next יכול לרנדר דינמית
// slug שלא ב-generateStaticParams אלא אם dynamicParams=false מוגדר).
export async function getCourseSlugs(): Promise<string[]> {
  const courses = await getCourses();
  return courses
    .filter((course) => course.status === "published" || course.status === "coming-soon")
    .map((course) => course.slug);
}

export async function getArticles(): Promise<Article[]> {
  if (!isSanityConfigured) return fallbackArticles;
  return fetchSanity<Article[]>(articlesQuery);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  if (!isSanityConfigured) {
    return fallbackArticles.find((article) => article.slug === slug) ?? null;
  }
  return fetchSanity<Article | null>(articleBySlugQuery, { slug });
}

export async function getArticleSlugs(): Promise<string[]> {
  if (!isSanityConfigured) return fallbackArticles.map((article) => article.slug);
  return fetchSanity<string[]>(articleSlugsQuery);
}

// מחזיר רק המלצות שאושרו לפרסום במפורש (ראו שאילתת testimonialsQuery).
export async function getTestimonials(): Promise<Testimonial[]> {
  if (!isSanityConfigured) return fallbackTestimonials;
  return fetchSanity<Testimonial[]>(testimonialsQuery);
}

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!isSanityConfigured) return fallbackSiteSettings;
  const result = await fetchSanity<SiteSettings | null>(siteSettingsQuery);
  // אין למחוק את מסמך siteSettings היחיד בכוונה - היעדרו המוחלט (ולא
  // כשל API) מטופל כתקלת תצורה, לא כעריכת תוכן מכוונת.
  return result ?? fallbackSiteSettings;
}

export async function getServices(): Promise<Service[]> {
  if (!isSanityConfigured) return fallbackServices;
  return fetchSanity<Service[]>(servicesQuery);
}

export async function getFaqs(): Promise<Faq[]> {
  if (!isSanityConfigured) return fallbackFaqs;
  return fetchSanity<Faq[]>(faqsQuery);
}

export async function getAssistantSettings(): Promise<AssistantSettings> {
  if (!isSanityConfigured) return fallbackAssistantSettings;
  const result = await fetchSanity<Partial<AssistantSettings> | null>(assistantSettingsQuery);
  if (!result) return fallbackAssistantSettings;
  return {
    ...fallbackAssistantSettings,
    ...result,
    suggestedQuestions: result.suggestedQuestions ?? fallbackAssistantSettings.suggestedQuestions,
  };
}
