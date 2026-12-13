import EnrollClient from "./EnrollClient";
import { getPageMetadata } from "@/lib/seo";
import { POSTAL_ADDRESS_SCHEMA } from "@/lib/location";

export async function generateMetadata() {
  return getPageMetadata("/enroll", {
    title:
      "Enroll in ChyWeb Academy | Web Design, SEO & Digital Marketing Cohorts (Lagos & Virtual)",
    description:
      "Reserve your seat for ChyWeb Academy's next cohort starting Friday, Jan 29, 2027. Join virtually from anywhere or physically at 1 Molat Plaza, Awoyaya, Lagos.",
    alternates: { canonical: "https://chyweb.com.ng/enroll" },
  });
}

export default function EnrollPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "ChyWeb Academy",
    url: "https://chyweb.com.ng/enroll",
    telephone: "+2349067623555",
    address: POSTAL_ADDRESS_SCHEMA,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <EnrollClient />
    </>
  );
}
