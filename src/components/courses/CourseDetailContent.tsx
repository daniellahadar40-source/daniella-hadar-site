"use client";

import { PortableText } from "@portabletext/react";
import CmsImage from "@/components/CmsImage";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/ui/SectionLabel";
import AbstractArt from "@/components/ui/AbstractArt";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { pick, ui } from "@/lib/i18n/ui";
import { translateCourse } from "@/lib/i18n/content-en";
import type { Course } from "@/lib/types";

export default function CourseDetailContent({ course: courseRaw }: { course: Course }) {
  const { lang } = useLanguage();
  const course = translateCourse(courseRaw, lang);

  const canPurchase = course.status === "published" && Boolean(course.purchaseUrl);

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
      {course.status === "draft" && (
        <p className="mb-6 inline-block rounded-card border border-champagne bg-champagne/40 px-4 py-2 text-sm font-semibold text-ink">
          {pick(ui.courses.draftNotice, lang)}
        </p>
      )}
      <CmsImage
        image={course.coverImage}
        alt={course.title}
        className="mb-8 aspect-[16/9] rounded-card"
        priority
        fallback={<AbstractArt variant="course" className="mb-8 aspect-[16/9] rounded-card" />}
      />
      <SectionLabel>{course.status === "coming-soon" ? pick(ui.courses.labelComingSoon, lang) : pick(ui.courses.labelDefault, lang)}</SectionLabel>
      <h1 className="mt-3 text-display font-serif font-normal text-ink">{course.title}</h1>
      <p className="mt-4 text-body-lg text-ink/80">{course.shortDescription}</p>

      {course.fullDescription && (
        <div className="prose mt-6 max-w-none text-ink/90">
          <PortableText value={course.fullDescription} />
        </div>
      )}

      {course.lessons.length > 0 && (
        <section className="mt-10" aria-labelledby="lessons-title">
          <h2 id="lessons-title" className="text-h2 font-serif font-normal text-ink">
            {pick(ui.courses.lessonsTitle, lang)}
          </h2>
          <ol className="mt-4 space-y-4">
            {course.lessons.map((lesson, index) => (
              <li key={lesson.title} className="rounded-card border border-sage/40 bg-white/60 p-5">
                <p className="text-sm font-semibold text-smoked-blue">
                  {pick(ui.courses.lessonLabel, lang)} {index + 1}
                </p>
                <h3 className="mt-1 font-serif font-normal text-ink">{lesson.title}</h3>
                {lesson.description && <p className="mt-1 text-ink/80">{lesson.description}</p>}
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="mt-10 rounded-card bg-champagne/40 p-6" aria-labelledby="pricing-title">
        <h2 id="pricing-title" className="text-h3 font-serif font-normal text-ink">
          {course.status === "coming-soon" ? pick(ui.courses.pricingComingSoon, lang) : pick(ui.courses.pricingTitle, lang)}
        </h2>

        {course.status === "coming-soon" ? (
          <p className="mt-2 text-ink/80">{pick(ui.courses.pricingComingSoonBody, lang)}</p>
        ) : course.price ? (
          <p className="mt-2 text-2xl font-bold text-smoked-blue">
            {course.price} {course.currency === "ILS" ? "₪" : course.currency}
          </p>
        ) : null}

        {canPurchase ? (
          <Button href={course.purchaseUrl!} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block">
            {pick(ui.courses.purchaseCta, lang)}
          </Button>
        ) : (
          <p className="mt-4 text-sm text-ink/70">{pick(ui.courses.purchaseUnavailable, lang)}</p>
        )}
      </section>
    </div>
  );
}
