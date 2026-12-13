import CoursesClient from "./CoursesClient";
import { getPageMetadata } from "@/lib/seo";
import { POSTAL_ADDRESS_SCHEMA } from "@/lib/location";

export async function generateMetadata() {
  return getPageMetadata("/courses", {
    title:
      "Digital Skills Training Courses in Lagos & Virtual | ChyWeb Academy",
    description:
      "Explore practical Web Design & AI Development, SEO/GEO/AEO, and Digital Marketing cohorts at ChyWeb Academy Lagos & live virtual classes. Next cohort starts Friday, Jan 29, 2027.",
    alternates: { canonical: "https://chyweb.com.ng/courses" },
  });
}

export default function CoursesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "ChyWeb Academy",
    url: "https://chyweb.com.ng/courses",
    address: POSTAL_ADDRESS_SCHEMA,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CoursesClient />
    </>
  );
}
