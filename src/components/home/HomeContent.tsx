"use client";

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
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { pick, ui } from "@/lib/i18n/ui";
import {
  translateCourse,
  translateFaq,
  translateService,
  translateTestimonial,
} from "@/lib/i18n/content-en";
import type { Article, Course, Faq, Service, ServiceType, SiteSettings, Testimonial } from "@/lib/types";
import type { NewsletterMode } from "@/lib/newsletter";

const serviceIcons = {
  digital: LaptopIcon,
  zoom: VideoCallIcon,
  "in-person": HandshakeIcon,
  other: CompassIcon,
} satisfies Record<ServiceType, typeof LaptopIcon>;

const serviceCtaLabels = {
  digital: { he: "המשך לקורס", en: "Continue to course" },
  zoom: { he: "לקביעת פגישה", en: "Book a meeting" },
  "in-person": { he: "לתיאם ליווי אישי", en: "Arrange personal support" },
  other: { he: "לפרטים נוספים", en: "More details" },
} satisfies Record<ServiceType, { he: string; en: string }>;

export default function HomeContent({
  courses,
  siteSettings,
  articles,
  services,
  faqs,
  testimonials,
  newsletterMode,
}: {
  courses: Course[];
  siteSettings: SiteSettings;
  articles: Article[];
  services: Service[];
  faqs: Faq[];
  testimonials: Testimonial[];
  newsletterMode: NewsletterMode;
}) {
  const { lang } = useLanguage();

  const mainCourseRaw = courses.find((course) => course.status === "published" || course.status === "coming-soon");
  const mainCourse = mainCourseRaw ? translateCourse(mainCourseRaw, lang) : undefined;

  return (
    <>
      {/* ===== HERO ===== */}
      <section
        className="relative flex min-h-[70vh] items-center overflow-hidden bg-cream md:min-h-[75vh] lg:min-h-[80vh]"
        aria-label={pick(ui.home.heroAriaLabel, lang)}
      >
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
                alt={pick(ui.home.heroCaption, lang)}
                className="relative z-10 aspect-[4/5] w-full rounded-card"
                sizes="(min-width: 768px) 42vw, 100vw"
                priority
                fallback={
                  <LocalPhoto
                    src="/images/daniella-portrait-main.jpg"
                    alt={pick(ui.home.heroCaption, lang)}
                    className="relative z-10 aspect-[4/5] w-full rounded-card"
                    sizes="(min-width: 768px) 42vw, 100vw"
                    priority
                  />
                }
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 end-0 z-20 hidden w-16 rounded-e-card bg-gradient-to-l from-transparent to-cream md:block lg:w-24"
              />
              <p className="relative z-10 px-4 pt-3 text-sm font-bold text-smoked-blue sm:px-6 md:hidden">
                {pick(ui.home.heroCaption, lang)}
              </p>
            </div>

            <div className="relative z-30 order-1 flex items-center px-4 py-10 sm:px-6 sm:py-14 md:order-2 md:ms-4 md:w-[56%] md:px-0 md:py-16 lg:ms-6">
              <div className="max-w-xl">
                <h1 className="text-display font-serif font-bold leading-tight text-ink sm:text-display-lg lg:text-display-xl">
                  {pick(ui.home.heroTitleLine1, lang)}
                  <br />
                  {pick(ui.home.heroTitleLine2Start, lang)}{" "}
                  <span className="border-b-[3px] border-terracotta pb-0.5">{pick(ui.home.heroTitleHighlight, lang)}</span>{" "}
                  {pick(ui.home.heroTitleLine2End, lang)}
                </h1>
                <p className="mt-6 max-w-md text-body-lg text-ink/85">{pick(ui.home.heroLede, lang)}</p>
                <div className="mt-8 flex flex-wrap gap-3.5">
                  <Button href="/contact">{pick(ui.home.heroContactCta, lang)}</Button>
                  <Button href="/courses" variant="secondary">
                    {pick(ui.home.heroCoursesCta, lang)}
                  </Button>
                </div>
                <p className="relative z-10 mt-6 hidden text-sm font-bold text-smoked-blue md:block">
                  {pick(ui.home.heroCaption, lang)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== שלושה מסלולים ===== */}
      <Section className="text-center" ariaLabelledBy="paths-title">
        <SectionLabel centered>{pick(ui.home.pathsLabel, lang)}</SectionLabel>
        <h2 id="paths-title" className="mt-3.5 text-h2 font-serif font-bold text-ink">
          {pick(ui.home.pathsTitle, lang)}
        </h2>
        <div className="mt-12 grid grid-cols-1 md:flex md:flex-wrap">
          {services.map((serviceRaw, index) => {
            const service = translateService(serviceRaw, lang);
            const Icon = serviceIcons[service.serviceType] ?? CompassIcon;
            const ctaLabel = pick(serviceCtaLabels[service.serviceType] ?? serviceCtaLabels.other, lang);
            return (
              <div
                key={serviceRaw.title}
                className={`flex-1 px-6 py-7 text-center md:min-w-[220px] md:px-8 md:py-0 ${
                  index > 0 ? "border-t border-ink/10 md:border-t-0 md:border-s md:border-ink/10" : ""
                }`}
              >
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
                  <Icon width={24} height={24} />
                </span>
                {service.label && <p className="mt-4 text-caption font-bold text-terracotta">{service.label}</p>}
                <h3 className={`${service.label ? "mt-2" : "mt-4"} text-h3 font-serif font-bold text-ink`}>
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
          className="flex items-center justify-center gap-2.5 text-h2 font-serif font-bold text-ink"
        >
          <GraduationCapIcon width={24} height={24} className="text-terracotta" />
          {pick(ui.home.coursesHeading, lang)}
        </h2>
        <p className="mt-2.5 text-ink/80">{pick(ui.home.coursesSub, lang)}</p>
        <div className="mt-10 overflow-hidden rounded-card border border-ink/10 bg-white text-start shadow-[0_14px_34px_rgba(41,58,67,0.08)]">
          <div className="flex flex-wrap-reverse items-stretch">
            <div className="flex-1 basis-[420px] p-8 sm:p-12">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-terracotta/15 px-5 py-2.5 text-[13px] font-bold text-terracotta">
                {!mainCourse || mainCourse.status === "coming-soon" ? null : <StarIcon width={14} height={14} />}
                {mainCourse
                  ? mainCourse.status === "coming-soon"
                    ? pick(ui.home.courseBadgeComingSoon, lang)
                    : pick(ui.home.courseBadgeLeading, lang)
                  : pick(ui.home.courseBadgeInPrep, lang)}
              </span>
              <h3 className="mt-5 text-h2 font-serif font-bold text-ink">
                {mainCourse ? mainCourse.title : pick(ui.home.courseFallbackTitle, lang)}
              </h3>
              <p className="mt-3.5 max-w-md text-[16px] leading-relaxed text-ink/80">
                {mainCourse ? mainCourse.shortDescription : pick(ui.home.courseFallbackDescription, lang)}
              </p>
              <div className="mt-6">
                {mainCourse ? (
                  <Button href={`/courses/${mainCourse.slug}`}>{pick(ui.home.courseDetailsCta, lang)}</Button>
                ) : (
                  <Button href="/contact">{pick(ui.home.heroContactCta, lang)}</Button>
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
                    alt={mainCourse.title}
                    className="flex-1 basis-[320px] min-h-[280px]"
                    sizes="(min-width: 768px) 420px, 100vw"
                  />
                }
              />
            ) : (
              <LocalPhoto
                src="/images/course-books.png"
                alt={pick(ui.home.courseFallbackTitle, lang)}
                className="flex-1 basis-[320px] min-h-[280px]"
                sizes="(min-width: 768px) 420px, 100vw"
              />
            )}
          </div>
        </div>
      </Section>

      {/* ===== הכירו את דניאלה ===== */}
      <section className="relative overflow-hidden bg-champagne/45 py-10 sm:py-14" aria-labelledby="about-preview-title">
        <LeafIcon
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-6 end-[6%] hidden h-24 w-24 rotate-[8deg] text-sage/20 md:block"
        />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 md:grid-cols-[0.85fr_1.15fr] md:items-center">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-[340px] md:mx-0">
              <LocalPhoto
                src="/images/daniella-portrait-outdoor.jpg"
                alt={pick(ui.home.heroCaption, lang)}
                className="relative z-10 h-full w-full rounded-card shadow-lg shadow-ink/15"
                sizes="(min-width: 768px) 340px, 70vw"
              />
            </div>
            <div className="mx-auto max-w-[460px] text-center md:mx-0 md:text-start">
              <SectionLabel>
                <span className="inline-flex items-center gap-1.5">
                  <LeafIcon width={15} height={16} className="text-sage" />
                  {pick(ui.home.aboutPreviewLabel, lang)}
                </span>
              </SectionLabel>
              <h2 id="about-preview-title" className="mt-2.5 text-h2 font-serif font-bold text-ink">
                {pick(ui.home.aboutPreviewTitle, lang)}
              </h2>
              <p className="mt-4 text-body-lg text-ink/85">{pick(ui.home.aboutPreviewBody, lang)}</p>
              <div className="mt-5">
                <Button href="/about" variant="ghost">
                  {pick(ui.home.aboutPreviewCta, lang)}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== מרכז הידע ===== */}
      <section className="bg-sage/[0.3] py-10 sm:py-14" aria-labelledby="knowledge-preview-title">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <SectionLabel centered>{pick(ui.home.knowledgeLabel, lang)}</SectionLabel>
          <h2
            id="knowledge-preview-title"
            className="mt-3.5 flex items-center justify-center gap-2.5 text-h2 font-serif font-bold text-ink"
          >
            <BookIcon width={24} height={24} className="text-terracotta" />
            {pick(ui.home.knowledgeTitle, lang)}
          </h2>

          {articles.length === 0 ? (
            <div className="mx-auto mt-10 max-w-xl rounded-card bg-white p-9 sm:p-11">
              <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-terracotta/15 text-terracotta">
                <BookIcon width={24} height={24} />
              </span>
              <p className="mt-4 text-[17px] font-bold text-ink">{pick(ui.home.knowledgeEmptyTitle, lang)}</p>
              <p className="mt-2.5 text-ink/80">{pick(ui.home.knowledgeEmptyBody, lang)}</p>
              <ContactActions phone={siteSettings.phone} email={siteSettings.email} centered className="mt-5" />
            </div>
          ) : (
            <>
              {/* תוכן המאמרים עצמו (כותרת/תקציר) נשאר בעברית במכוון — מרכז הידע לא בתחום התרגום. */}
              <div className="mt-10 grid gap-6 text-start sm:grid-cols-3">
                {articles.slice(0, 3).map((article) => (
                  <Card key={article.slug}>
                    <CmsImage image={article.coverImage} alt={article.title} className="mb-4 aspect-[4/3] rounded-card" />
                    <h3 className="text-h3 font-serif font-bold text-ink">{article.title}</h3>
                    <p className="mt-2 text-ink/80">{article.excerpt}</p>
                    <Button href={`/knowledge/${article.slug}`} variant="ghost" className="mt-4 inline-block">
                      {pick(ui.home.knowledgeReadCta, lang)}
                    </Button>
                  </Card>
                ))}
              </div>
              <div className="mt-8">
                <Button href="/knowledge" variant="ghost">
                  {pick(ui.home.knowledgeAllCta, lang)}
                </Button>
              </div>
            </>
          )}
        </div>
      </section>

      {/* ===== מה אומרים עליי ===== */}
      {testimonials.length > 0 && (
        <section className="border-t border-ink/10 py-10 sm:py-14" aria-labelledby="testimonials-preview-title">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
            <SectionLabel centered>
              <span className="inline-flex items-center gap-1.5">
                <ChatIcon width={16} height={16} />
                {pick(ui.home.testimonialsLabel, lang)}
              </span>
            </SectionLabel>
            <h2 id="testimonials-preview-title" className="mt-3.5 text-h2 font-serif font-bold text-ink">
              {pick(ui.home.testimonialsTitle, lang)}
            </h2>
            <div className="mt-10 grid gap-6 text-start sm:grid-cols-3">
              {testimonials.slice(0, 3).map((testimonialRaw, index) => {
                const testimonial = translateTestimonial(testimonialRaw, lang);
                return (
                  <Card key={`${testimonialRaw.displayName}-${index}`} className="relative">
                    <span className="absolute end-6 top-5 font-serif text-5xl leading-none text-terracotta/20" aria-hidden="true">
                      &rdquo;
                    </span>
                    <CmsImage
                      image={testimonial.image}
                      alt={testimonial.displayName}
                      className="mb-4 h-14 w-14 rounded-full"
                      placeholderCompact
                    />
                    <p className="text-ink/80">{testimonial.quote}</p>
                    <p className="mt-4 text-sm font-bold text-ink">{testimonial.displayName}</p>
                  </Card>
                );
              })}
            </div>
            <div className="mt-8">
              <Button href="/testimonials" variant="ghost">
                {pick(ui.home.testimonialsAllCta, lang)}
              </Button>
            </div>
          </div>
        </section>
      )}

      {faqs.length > 0 && (
        <Section ariaLabelledBy="faq-title">
          <div className="mx-auto max-w-3xl">
            <h2 id="faq-title" className="text-center text-h2 font-serif font-bold text-ink">
              {pick(ui.home.faqTitle, lang)}
            </h2>
            <div className="mt-9 divide-y divide-ink/10 border-y border-ink/10">
              {faqs.map((faqRaw) => {
                const faq = translateFaq(faqRaw, lang);
                return (
                  <details key={faqRaw.question} className="group py-1">
                    <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-5 py-4 font-semibold text-ink marker:content-none">
                      <span>{faq.question}</span>
                      <span aria-hidden="true" className="text-2xl font-light text-smoked-blue transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="max-w-[70ch] pb-5 leading-relaxed text-ink/80">{faq.answer}</p>
                  </details>
                );
              })}
            </div>
          </div>
        </Section>
      )}

      {/* ===== פס סיום: ניוזלטר + יצירת קשר ===== */}
      <section
        className="relative overflow-hidden border-t border-ink/10 bg-champagne/45"
        aria-labelledby="contact-title"
      >
        <LeafIcon
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 start-6 hidden h-28 w-28 -rotate-[15deg] text-sage/25 md:block"
        />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-10 sm:px-6 sm:py-14 md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="flex items-center gap-2.5 text-h3 font-serif font-bold text-ink">
              <MailIcon width={20} height={20} aria-hidden="true" className="text-terracotta" />
              {pick(ui.home.newsletterTitle, lang)}
            </h2>
            {newsletterMode === "preview" ? (
              <div className="mt-4 rounded-card bg-white p-5">
                <p className="text-sm text-ink/70">{pick(ui.home.newsletterPreviewNote, lang)}</p>
                <fieldset disabled className="mt-4 flex flex-wrap gap-3 opacity-70">
                  <label htmlFor="home-newsletter-email" className="sr-only">
                    {pick(ui.home.newsletterEmailLabel, lang)}
                  </label>
                  <input
                    id="home-newsletter-email"
                    type="email"
                    dir="ltr"
                    placeholder={pick(ui.home.newsletterEmailPlaceholder, lang)}
                    className="min-h-11 min-w-0 flex-1 rounded-card border border-ink/20 bg-cream px-4 py-2.5 text-ink placeholder:text-ink/45"
                  />
                  <Button type="button">{pick(ui.home.newsletterSubmit, lang)}</Button>
                </fieldset>
              </div>
            ) : (
              <p className="mt-4 text-ink/80">{pick(ui.home.newsletterActiveBody, lang)}</p>
            )}
          </div>

          <div className="md:text-end">
            <h2
              id="contact-title"
              className="flex items-center gap-2.5 text-h3 font-serif font-bold text-ink md:justify-end"
            >
              <HeartGuideIcon width={20} height={20} aria-hidden="true" className="text-terracotta" />
              {pick(ui.home.contactTitle, lang)}
            </h2>
            <p className="mt-2 text-ink/80">{pick(ui.home.contactBody, lang)}</p>
            <div className="mt-5 flex flex-wrap gap-3 md:justify-end">
              <ContactActions phone={siteSettings.phone} email={siteSettings.email} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
