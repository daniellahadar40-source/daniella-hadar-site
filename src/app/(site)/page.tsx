import { getArticles, getCourses, getFaqs, getServices, getSiteSettings, getTestimonials } from "@/lib/data";
import { SITE_URL } from "@/lib/metadata";
import { getNewsletterMode } from "@/lib/newsletter";
import JsonLd from "@/components/JsonLd";
import HomeContent from "@/components/home/HomeContent";

export default async function HomePage() {
  const [courses, siteSettings, articles, services, faqs, testimonials] = await Promise.all([
    getCourses(),
    getSiteSettings(),
    getArticles(),
    getServices(),
    getFaqs(),
    getTestimonials(),
  ]);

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
      <HomeContent
        courses={courses}
        siteSettings={siteSettings}
        articles={articles}
        services={services}
        faqs={faqs}
        testimonials={testimonials}
        newsletterMode={newsletterMode}
      />
    </>
  );
}
