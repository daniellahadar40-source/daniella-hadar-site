import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCourseBySlug, getCourseSlugs } from "@/lib/data";
import { createPageMetadata, SITE_URL } from "@/lib/metadata";
import JsonLd from "@/components/JsonLd";
import CourseDetailContent from "@/components/courses/CourseDetailContent";

export async function generateStaticParams() {
  const slugs = await getCourseSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  // אותה הגנה כמו בעמוד עצמו - אין להפיק metadata (כולל canonical/OG)
  // לקורס שבכל מקרה יחזיר 404, כדי שלא יישאר רמז עקיף לתוכן לא-ציבורי.
  if (!course || course.status === "hidden" || course.status === "draft") return {};
  return createPageMetadata({
    title: course.title,
    description: course.shortDescription,
    path: `/courses/${slug}`,
    index: course.status === "published",
  });
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = await getCourseBySlug(slug);
  // מוסתר וטיוטה כאחד אינם נגישים דרך קישור ישיר - רק קורס פעיל או "בקרוב".
  if (!course || course.status === "hidden" || course.status === "draft") notFound();

  // קישור רכישה פעיל רק עבור קורס בסטטוס "פעיל" עם קישור מאומת - קורס
  // "בקרוב" או "טיוטה" לעולם לא יציג כפתור רכישה פעיל (ראו דרישות M2, סעיף 3).
  const courseStructuredData =
    course.status === "published"
      ? {
          "@context": "https://schema.org",
          "@type": "Course",
          name: course.title,
          description: course.shortDescription,
          url: new URL(`/courses/${slug}`, SITE_URL).toString(),
          provider: { "@id": `${SITE_URL.toString()}#person` },
          inLanguage: "he-IL",
        }
      : null;

  return (
    <>
      {courseStructuredData && <JsonLd data={courseStructuredData} />}
      <CourseDetailContent course={course} />
    </>
  );
}
