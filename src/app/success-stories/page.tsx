import SuccessStoriesClient from "./SuccessStoriesClient";
import { getPageMetadata } from "@/lib/seo";
import { POSTAL_ADDRESS_SCHEMA } from "@/lib/location";

export async function generateMetadata() {
  return getPageMetadata("/success-stories", {
    title: "Student & Brand Success Stories | ChyWeb Digital & Academy",
    description:
      "Discover how Nigerian entrepreneurs, career switchers, and freelancers built real skills and revenue outcomes with ChyWeb Academy in Lagos & virtual cohorts.",
    alternates: { canonical: "https://chyweb.com.ng/success-stories" },
  });
}

export default function SuccessStoriesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "ChyWeb Academy Student Success Stories",
    url: "https://chyweb.com.ng/success-stories",
    publisher: {
      "@type": "Organization",
      name: "ChyWeb Digital",
      address: POSTAL_ADDRESS_SCHEMA,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SuccessStoriesClient />
    </>
  );
}
