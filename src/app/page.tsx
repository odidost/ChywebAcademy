import HomePageClient from "./HomePageClient";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getPageMetadata("/", {
    title: "ChyWeb Digital | Web Design, SEO & Paid Meta Ads Agency in Lagos, Nigeria",
    description:
      "We grow Nigerian businesses with Web Design, SEO & Paid Meta Ads. We build the website, the search rankings, and the ads that turn customers searching for what you sell into paying customers.",
    keywords: [
      "Digital Marketing Agency in Lagos Nigeria",
      "ChyWeb Digital",
      "Web Design Nigeria",
      "SEO Agency Nigeria",
      "Paid Meta Ads Nigeria",
      "AEO AI Search Optimization Nigeria",
      "B2B and Ecommerce Marketing Nigeria",
    ],
  });
}

export default function HomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        name: "ChyWeb Digital",
        alternateName: "ChyWeb Academy",
        telephone: "+2349067623555",
        email: "chywebacademy@gmail.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lagos",
          addressCountry: "NG",
        },
        description:
          "Digital marketing agency in Lagos, Nigeria helping businesses grow with Web Design, SEO, AEO & AI Search, and Paid Meta Ads as one integrated system.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Which service should I start with?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "If your website is slow or outdated, start there, since SEO and ads both send traffic to it. If your site is solid, start SEO or Paid Meta Ads right away. The free call will show which gives the fastest return.",
            },
          },
          {
            "@type": "Question",
            name: "How long before I see results?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Paid Meta Ads can bring enquiries within days. SEO typically takes 3 to 6 months to build traction, then keeps compounding. Many clients run both.",
            },
          },
          {
            "@type": "Question",
            name: "Is ad spend included in the Paid Meta Ads packages?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Ad spend is paid directly to Meta. Our packages cover the audit, setup, or management, so your budget goes entirely into running the ads.",
            },
          },
          {
            "@type": "Question",
            name: "What happens after the 6 free months of SEO?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "In the Web Design + Full-Service SEO package, SEO management continues at ₦350,000 per month once the free period ends.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomePageClient />
    </>
  );
}
