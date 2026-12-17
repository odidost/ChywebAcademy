import DigitalMarketingClient from "./DigitalMarketingClient";
import { getPageMetadata } from "@/lib/seo";
import { POSTAL_ADDRESS_SCHEMA } from "@/lib/location";

export async function generateMetadata() {
  return getPageMetadata("/digital-marketing", {
    title:
      "Digital Marketing Training Program (Lagos & Virtual) | ChyWeb Academy",
    description:
      "Master SEO, AI Search (GEO/AEO), Google Ads, Meta Ads, Conversion Copywriting & GA4 Analytics in 10 practical weeks. Cohort starts Friday, Jan 29, 2027.",
    alternates: { canonical: "https://chyweb.com.ng/digital-marketing" },
  });
}

export default function DigitalMarketingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Digital Marketing Training Program",
    description:
      "10-week practical Digital Marketing, Technical SEO, Meta Ads, Google Ads, and GA4 training program in Lagos & live online.",
    provider: {
      "@type": "EducationalOrganization",
      name: "ChyWeb Academy",
      url: "https://chyweb.com.ng",
      address: POSTAL_ADDRESS_SCHEMA,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DigitalMarketingClient />
    </>
  );
}
