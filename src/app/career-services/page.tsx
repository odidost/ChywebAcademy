import CareerServicesClient from "./CareerServicesClient";
import { getPageMetadata } from "@/lib/seo";
import { POSTAL_ADDRESS_SCHEMA } from "@/lib/location";

export async function generateMetadata() {
  return getPageMetadata("/career-services", {
    title: "Career & Freelance Placement Support | ChyWeb Academy",
    description:
      "Portfolio audits, technical CV upgrades, Upwork/Fiverr positioning, and client pitch coaching for ChyWeb Academy graduates in Lagos & virtual cohorts.",
    alternates: { canonical: "https://chyweb.com.ng/career-services" },
  });
}

export default function CareerServicesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "ChyWeb Academy Career Services",
    url: "https://chyweb.com.ng/career-services",
    address: POSTAL_ADDRESS_SCHEMA,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <CareerServicesClient />
    </>
  );
}
