import GraphicDesignClient from "./GraphicDesignClient";
import { getPageMetadata } from "@/lib/seo";
import { POSTAL_ADDRESS_SCHEMA } from "@/lib/location";

export async function generateMetadata() {
  return getPageMetadata("/graphic-design", {
    title:
      "Graphic Design & Brand Identity Training (Lagos & Virtual) | ChyWeb Academy",
    description:
      "Master Adobe Photoshop, Illustrator, Canva Pro & Figma branding in 6 practical weeks. Cohort starts Friday, Jan 29, 2027 (₦100,000).",
    alternates: { canonical: "https://chyweb.com.ng/graphic-design" },
  });
}

export default function GraphicDesignPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Graphic Design & Brand Identity Course",
    description:
      "6-week practical course covering Photoshop, Illustrator, Canva Pro, and corporate brand identity design.",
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
      <GraphicDesignClient />
    </>
  );
}
