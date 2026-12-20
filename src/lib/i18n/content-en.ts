import { paragraph, bullet } from "@/lib/content";
import type { Course, Faq, Lesson, Service, Testimonial } from "@/lib/types";

// תרגומי תוכן לאנגלית, לפי מפתח יציב (slug / label / question), עבור
// העמודים שבתחום התרגום (בית, קורסים, אודות, צור קשר, ניווט/פוטר) —
// לא כולל מאמרי מרכז הידע. אם מגיע תוכן מ-Sanity בעברית שאין לו תרגום
// כאן (למשל קורס חדש שנוסף ב-CMS), מוצג התוכן המקורי כברירת מחדל,
// כדי שלעולם לא תיראה מחרוזת ריקה.

type CourseTranslation = {
  title: string;
  shortDescription: string;
  audience?: string;
  lessons?: Lesson[];
  fullDescription?: Course["fullDescription"];
};

export const courseTranslations: Record<string, CourseTranslation> = {
  "madrich-10-shlabim-nechut-refuit": {
    title: "The 10-Step Guide to Getting a Medical Disability Benefit",
    shortDescription:
      "A new diagnosis, a thousand questions, and no one to explain? A ten-step roadmap from a social worker who knows exactly where people get stuck.",
    audience: "Anyone going through a medical disability process, for themselves or a family member.",
    fullDescription: [
      paragraph("A new diagnosis. A thousand questions. And no one explaining."),
      paragraph(
        "Am I entitled to a benefit? How do I apply? What documents do I need? What happens at the committee? This guide answers all of that in ten clear steps, in plain language, from a social worker who worked inside the system and knows exactly where people get stuck."
      ),
      paragraph(
        "This isn't a pile of information. It's a roadmap: what to do first, what comes next, and where it's worth pausing to ask for help. You can read it in one evening and know exactly where you stand and what your next step is. And why pay thousands for someone to explain this, when you can start from just 47 NIS?"
      ),
      paragraph("What's inside:"),
      bullet("How to know if you're even eligible"),
      bullet("If you are eligible, will you definitely receive it"),
      bullet("What your chances are, and whether it's worth the time"),
      bullet("How to actually submit the application"),
      bullet("Which documents matter"),
      bullet("What happens after you submit the paperwork"),
      bullet("What a medical committee is and how to prepare for it"),
      bullet("How disability percentages and benefit amounts are calculated"),
      bullet("What to do if you want to appeal"),
      bullet("Which professionals can help"),
      paragraph("47 NIS. Delivered straight to your email, right after purchase."),
      paragraph(
        "This guide provides general knowledge and does not guarantee approval of a benefit. It is not legal or medical advice.",
        "em"
      ),
    ],
  },
  "ksavah-bli-byurokratya": {
    title: "A Benefit Without the Bureaucracy",
    shortDescription:
      "In one hour you'll know if you have a case to file: a short course from a social worker explaining how Bituach Leumi thinks and how to submit an organized claim.",
    audience: "Anyone wondering whether they're entitled to a disability benefit and wants to file on their own, properly.",
    lessons: [
      { title: "Part 1 - The world of Bituach Leumi" },
      { title: "Part 2 - Disability benefit" },
      { title: "Part 3 - The basic conditions everyone must know" },
      { title: "Part 4 - So how do I know if I even have a chance?" },
      { title: "Part 5 - Your decision - what's the next step?" },
      { title: "Bonus lesson - all the secrets that will move you up the list" },
    ],
    fullDescription: [
      paragraph("In one hour you'll know if you have a case to file."),
      paragraph(
        "Bituach Leumi is confusing, and everyone tells you something different. You read, you search, you ask in groups, and in the end you know less than before. Most people give up, or pay 15% to 20% of their benefit to a professional who files on their behalf."
      ),
      paragraph(
        "I'm a social worker who worked inside the system for over a decade and supported hundreds of people. In this course I show you how Bituach Leumi thinks, what it's looking for, how to submit an organized claim, and how to prepare for the medical committee. In plain language, with no scary words."
      ),
      paragraph(
        "In one hour, at your own pace, on any device, with immediate access by email right after payment. You're not starting from zero, and you don't need to pay a percentage for what you can learn on your own."
      ),
      paragraph("147 NIS, one-time payment."),
      paragraph(
        "This course provides knowledge and tools and does not guarantee approval of a benefit. The content is general guidance and is not legal or medical advice.",
        "em"
      ),
    ],
  },
  "tav-nechut-bli-metavchim": {
    title: "Disability Parking Permit Course",
    shortDescription:
      "The disability parking permit rules changed. Anyone who doesn't understand the new system pays for it. Coming soon: the course that sorts it all out.",
    audience: "Anyone eligible for a disability parking permit who wants to apply themselves, without paying intermediaries.",
    fullDescription: [
      paragraph("The disability parking permit rules changed. Anyone who doesn't understand the new system pays for it."),
      paragraph(
        "The permit used to not depend on a disability determination. Today it does, and because of that everything changed: the review method, how to apply, and even how to appeal a refusal. Intermediaries and companies charge hundreds of shekels or more just to file on your behalf, profiting from exactly the confusion that was created."
      ),
      paragraph(
        "The new course is built from scratch according to the current rules. It sorts out the new system and walks you through it step by step, from opening a username on the government site to receiving the permit. No guessing, no getting tangled up, and no depending on anyone."
      ),
      paragraph(
        "I'm a social worker who worked inside the system, and I got tired of watching people pay a fortune for something they're legally entitled to."
      ),
      paragraph("What's inside:"),
      bullet("How to open a username and password, including troubleshooting"),
      bullet("Who is eligible and how to check yourself"),
      bullet("Which medical documents to prepare"),
      bullet("Submitting the application step by step"),
      bullet("Mistakes that lead to a refusal"),
      bullet("What to do after you receive the permit, and what to do if you're refused"),
      paragraph("Coming soon. Leave your details to be the first to know."),
      paragraph("This course provides knowledge and tools and does not guarantee approval. The content is general guidance.", "em"),
    ],
  },
  "mukhanim-levaada-refuit": {
    title: "Ready for the Medical Committee",
    shortDescription: "The application is behind you. Now the committee. Let's prepare together.",
    audience: "Adults in a general disability process, ahead of a medical committee.",
    fullDescription: [
      paragraph(
        "Many people arrive at the committee without understanding what's being examined, and don't know how to describe their situation while their heart is racing. This course is built exactly for that moment."
      ),
      paragraph("What's inside:"),
      bullet("What a committee looks like: face to face, by video, or without attendance"),
      bullet("Who sits there and what each person's role is"),
      bullet("How to describe physical and emotional difficulties accurately"),
      bullet("How to behave when you're pressed with questions"),
      bullet("An example committee, and what happens after the decision"),
      paragraph("About an hour and a half of video, plus a personal preparation sheet you fill out and bring with you to the committee."),
      paragraph(
        "This course is intended for adults in a general disability process. It provides preparation and does not guarantee a disability percentage or approval.",
        "em"
      ),
    ],
  },
  "madrich-horim-zchuyot-yeladim": {
    title: "The Complete Guide for Parents: What Your Child Is Entitled to From the State",
    shortDescription: "You feel your child is entitled to more, but don't know how to get there?",
    audience: "Parents of children with special needs, dealing with Bituach Leumi, the Ministry of Education and the Ministry of Health.",
    fullDescription: [
      paragraph("Bituach Leumi, the Ministry of Education, the Ministry of Health. Each one tells you something different, and every form looks scary."),
      paragraph(
        "I'm a social worker who worked inside this system for years, and supported many parents. I'm giving you the map I built for myself."
      ),
      paragraph("What's inside, in six parts:"),
      bullet("How the system works and what each body checks"),
      bullet("The rights map: benefit, inclusion basket, special education and other entitlements"),
      bullet("How to know if your child meets the conditions"),
      bullet("Where to start"),
      bullet("How to write a claim in language you understand"),
      bullet("What happens after approval"),
      paragraph("About an hour and a half of video and lifetime access. Includes a \"ready to submit?\" checklist and letter templates."),
      paragraph(
        "This course provides knowledge and tools and does not guarantee approval. The content is general guidance and is not legal or medical advice.",
        "em"
      ),
    ],
  },
};

type ServiceTranslation = Pick<Service, "label" | "title" | "shortDescription" | "audience" | "duration" | "priceLabel">;

export const serviceTranslations: Record<string, ServiceTranslation> = {
  'קורס "קצבה בלי בירוקרטיות"': {
    label: "Recommended starting point",
    title: 'Course: "A Benefit Without the Bureaucracy"',
    shortDescription:
      "Learn on your own how to check eligibility, gather documents and submit an organized claim — without paying any fees.",
    audience: "For anyone who wants to file on their own, in an organized way, without paying fees.",
    duration: "About an hour, at your own pace",
    priceLabel: "147 NIS",
  },
  "פגישה אישית": {
    label: "Personal meeting",
    title: "Personal meeting",
    shortDescription:
      "One meeting in which we build a full, personalized action plan together, followed by light WhatsApp support if needed.",
    audience: "For anyone who wants to act on their own but needs guidance.",
    duration: "An hour and a half",
    priceLabel: "850 NIS",
  },
  "ליווי אישי (יד ביד)": {
    label: "Personal support",
    title: "Personal support (hand in hand)",
    shortDescription:
      "Full support throughout the entire process with Bituach Leumi, including committees — or a process built around a goal we define together.",
    audience: "For anyone who wants Daniella by their side, hand in hand, with Bituach Leumi.",
    duration: "Depends on the goal and process",
    priceLabel: "Price after a call",
  },
};

export const faqTranslations: Record<string, Faq> = {
  "מה אם אגלה בקורס שלא מגיעה לי קצבה?": {
    question: "What if I find out in the course that I'm not entitled to a benefit?",
    answer:
      "That's exactly what it's built for. In the first hour we'll check together whether you're even eligible. If not — you won't waste more time, running to doctors, or money. If yes — you'll know exactly how to move forward.",
  },
  "למה לא להגיש לבד או לקרוא בקבוצות בפייסבוק?": {
    question: "Why not file on my own or read about it in Facebook groups?",
    answer:
      "Because the groups are full of rumors that don't necessarily fit your medical file. An inaccurate claim can be rejected, and the appeal process is more complicated.",
  },
  "האם אני חייב/ת איש מקצוע?": {
    question: "Do I have to use a professional?",
    answer: "Not necessarily. But a professional can guide and focus you, and save hours of work and mistakes.",
  },
  "מה הקשר בין עובדת סוציאלית למיצוי זכויות?": {
    question: "What's the connection between a social worker and rights advocacy?",
    answer:
      "Everything. In public services, social workers are responsible for rights advocacy, and can look at the whole family picture — not just a benefit, but also discounts, referrals to treatment, social reports, rehabilitation baskets and more.",
  },
  "כמה זמן לוקח הקורס?": {
    question: "How long does the course take?",
    answer: "About an hour, in short videos. You can watch at your own pace and come back to it whenever you want.",
  },
  "האם הקורס מבטיח שתאושר לי קצבה?": {
    question: "Does the course guarantee my benefit will be approved?",
    answer: "No. The course provides knowledge and tools, and results vary from person to person.",
  },
  "מה ההבדל בין הקורס לליווי אישי?": {
    question: "What's the difference between the course and personal support?",
    answer: "In the course you learn and act on your own. With personal support, Daniella is by your side, hand in hand, throughout the process.",
  },
  "האם זה מתאים גם לגברים ולעולים חדשים?": {
    question: "Is this suitable for men and new immigrants too?",
    answer: "Yes. The course suits everyone, and personal support is also available for English speakers.",
  },
};

export const testimonialTranslations: Record<string, Pick<Testimonial, "quote">> = {
  "מורן ק.": {
    quote: "Hi Daniella, I was approved for the benefit, thank you for the precise tools.",
  },
  "משפחת לוי": {
    quote: "You came into our lives during a confusing, complicated time — we didn't know where to turn. Since we learned from you, we feel at ease.",
  },
  "אליעזר ג.": {
    quote:
      "I nearly paid crazy fees to a professional who wanted 20% of my benefit for life. Your course helped me file on my own within an hour and avoid the fees.",
  },
};

// סדר עדיפויות אחיד לכל פונקציות התרגום: ראשית שדה אנגלי שמולא ישירות
// ב-Sanity (ניהול עצמאי של דניאלה), אחרת התרגום הקבוע הקיים בקוד (לפי
// מפתח יציב), אחרת הטקסט המקורי בעברית (לעולם לא מחרוזת ריקה).
export function translateCourse(course: Course, lang: "he" | "en"): Course {
  if (lang === "he") return course;
  const translation = courseTranslations[course.slug];
  return {
    ...course,
    title: course.titleEn || translation?.title || course.title,
    shortDescription: course.shortDescriptionEn || translation?.shortDescription || course.shortDescription,
    audience: course.audienceEn || translation?.audience || course.audience,
    lessons: course.lessonsEn ?? translation?.lessons ?? course.lessons,
    fullDescription: course.fullDescriptionEn ?? translation?.fullDescription ?? course.fullDescription,
  };
}

export function translateService(service: Service, lang: "he" | "en"): Service {
  if (lang === "he") return service;
  const translation = serviceTranslations[service.title];
  return {
    ...service,
    title: service.titleEn || translation?.title || service.title,
    label: service.labelEn || translation?.label || service.label,
    shortDescription: service.shortDescriptionEn || translation?.shortDescription || service.shortDescription,
    audience: service.audienceEn || translation?.audience || service.audience,
    duration: service.durationEn || translation?.duration || service.duration,
    priceLabel: service.priceLabelEn || translation?.priceLabel || service.priceLabel,
  };
}

export function translateFaq(faq: Faq, lang: "he" | "en"): Faq {
  if (lang === "he") return faq;
  const translation = faqTranslations[faq.question];
  return {
    ...faq,
    question: faq.questionEn || translation?.question || faq.question,
    answer: faq.answerEn || translation?.answer || faq.answer,
  };
}

export function translateTestimonial(testimonial: Testimonial, lang: "he" | "en"): Testimonial {
  if (lang === "he") return testimonial;
  const translation = testimonialTranslations[testimonial.displayName];
  return {
    ...testimonial,
    quote: testimonial.quoteEn || translation?.quote || testimonial.quote,
  };
}

export function translateSiteName(name: string, lang: "he" | "en", nameEn?: string): string {
  if (lang === "he") return name;
  return nameEn || (name === "דניאלה הדר" ? "Daniella Hadar" : name);
}

const taglineTranslations: Record<string, string> = {
  "עובדת סוציאלית קלינית, מיצוי זכויות רפואיות": "Clinical social worker, medical rights advocate",
};

export function translateTagline(tagline: string | undefined, lang: "he" | "en", taglineEn?: string): string | undefined {
  if (!tagline || lang === "he") return tagline;
  return taglineEn || taglineTranslations[tagline] || tagline;
}
