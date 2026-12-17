import FreeResourcesClient from "./FreeResourcesClient";
import { getPageMetadata } from "@/lib/seo";
import { POSTAL_ADDRESS_SCHEMA } from "@/lib/location";

export async function generateMetadata() {
  return getPageMetadata("/free-resources", {
    title: "Free SEO, Web Launch & Copywriting Checklists | ChyWeb Digital",
    description:
      "Download practical Google Search Console checklists, on-page SEO title/meta templates, launch QA SOPs, and ChyWeb Digital's company portfolio PDF.",
    alternates: { canonical: "https://chyweb.com.ng/free-resources" },
  });
}

export default function FreeResourcesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "ChyWeb Digital Free Checklists & Templates",
    url: "https://chyweb.com.ng/free-resources",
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
      <FreeResourcesClient />
    </>
  );
}
