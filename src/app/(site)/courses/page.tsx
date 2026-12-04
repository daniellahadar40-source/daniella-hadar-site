import type { Metadata } from "next";
import { getCourses, getSiteSettings } from "@/lib/data";
import { createPageMetadata } from "@/lib/metadata";
import CoursesListContent from "@/components/courses/CoursesListContent";

export async function generateMetadata(): Promise<Metadata> {
  const courses = await getCourses();
  const hasPublishedCourse = courses.some((course) => course.status === "published");

  return createPageMetadata({
    title: "קורסים דיגיטליים",
    description: "קטלוג הקורסים הדיגיטליים של דניאלה הדר למיצוי זכויות רפואיות.",
    path: "/courses",
    index: hasPublishedCourse,
  });
}

export default async function CoursesPage() {
  const [courses, siteSettings] = await Promise.all([
    getCourses().then((list) =>
      list.filter((course) => course.status === "published" || course.status === "coming-soon")
    ),
    getSiteSettings(),
  ]);

  return <CoursesListContent courses={courses} siteSettings={siteSettings} />;
}
