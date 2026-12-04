"use client";

import CmsImage from "@/components/CmsImage";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import EmptyState from "@/components/ui/EmptyState";
import PageHeader from "@/components/ui/PageHeader";
import ContactActions from "@/components/ContactActions";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { pick, ui } from "@/lib/i18n/ui";
import { translateCourse } from "@/lib/i18n/content-en";
import type { Course, SiteSettings } from "@/lib/types";

export default function CoursesListContent({
  courses,
  siteSettings,
}: {
  courses: Course[];
  siteSettings: SiteSettings;
}) {
  const { lang } = useLanguage();

  return (
    <div>
      <PageHeader eyebrow={pick(ui.courses.eyebrow, lang)} title={pick(ui.courses.title, lang)} lede={pick(ui.courses.lede, lang)} />
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        {courses.length === 0 ? (
          <div className="mt-10">
            <EmptyState
              title={pick(ui.courses.emptyTitle, lang)}
              description={pick(ui.courses.emptyDescription, lang)}
              action={<ContactActions phone={siteSettings.phone} email={siteSettings.email} centered />}
            />
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((courseRaw) => {
              const course = translateCourse(courseRaw, lang);
              return (
                <Card key={course.slug} className="flex h-full flex-col">
                  <CmsImage image={course.coverImage} alt={course.title} className="mb-4 aspect-[4/3] rounded-card" />
                  <h2 className="text-h3 font-serif font-normal text-ink">{course.title}</h2>
                  <p className="mt-2 text-ink/80">{course.shortDescription}</p>
                  <div className="mt-auto flex flex-col items-start gap-3 pt-4">
                    {course.status === "coming-soon" ? (
                      <p className="inline-block rounded-card bg-champagne/50 px-3 py-1 text-sm font-semibold text-ink">
                        {pick(ui.courses.comingSoon, lang)}
                      </p>
                    ) : course.price ? (
                      <p className="font-semibold text-smoked-blue">{course.price} ₪</p>
                    ) : null}
                    <Button href={`/courses/${course.slug}`}>{pick(ui.courses.detailsCta, lang)}</Button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
