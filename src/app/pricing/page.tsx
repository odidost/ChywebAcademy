import PricingClient from "./PricingClient";
import { getPageMetadata } from "@/lib/seo";
import { POSTAL_ADDRESS_SCHEMA } from "@/lib/location";

export async function generateMetadata() {
  return getPageMetadata("/pricing", {
    title:
      "Tuition & Training Pricing (Virtual & Lagos) | ChyWeb Academy",
    description:
      "Transparent tuition for Web Design (from ₦120,000), SEO/GEO/AEO (from ₦25,000), Digital Marketing (from ₦80,000), and Corporate Team Training. Cohort starts Friday, Jan 29, 2027.",
    alternates: { canonical: "https://chyweb.com.ng/pricing" },
  });
}

export default function PricingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: "ChyWeb Academy",
    url: "https://chyweb.com.ng/pricing",
    address: POSTAL_ADDRESS_SCHEMA,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PricingClient />
    </>
  );
}
