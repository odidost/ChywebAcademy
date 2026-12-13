import SeoTrainingClient from "./SeoTrainingClient";
import { getPageMetadata } from "@/lib/seo";
import { POSTAL_ADDRESS_SCHEMA } from "@/lib/location";

export async function generateMetadata() {
  return getPageMetadata("/seo-training-lagos-nigeria", {
    title: "SEO Training Course Masterclass (SEO, GEO, AEO, AI SEO) Lagos Nigeria | ChyWeb Academy",
    description:
      "Learn SEO, GEO, AEO & AI SEO live online in 5 weeks with Oko David Egbodor. Next cohort starts Friday, Jan 29, 2027. Group class ₦25,000, One-on-One ₦100,000, Corporate ₦350,000.",
    keywords: [
      "SEO training in Lagos Nigeria",
      "SEO training course Nigeria",
      "Learn SEO Lagos",
      "AI SEO GEO AEO course Nigeria",
      "ChyWeb Academy SEO training",
      "Oko David Egbodor SEO course",
    ],
  });
}

export default function SeoTrainingLagosNigeriaPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: "SEO Training Course Masterclass (SEO, GEO, AEO, AI SEO)",
        description:
          "5-week live online SEO, GEO, AEO, and AI SEO training taught by Oko David Egbodor. Work step by step on one real website with practical weekly projects and Certificate of Completion.",
        provider: {
          "@type": "Organization",
          name: "ChyWeb Academy",
          sameAs: "https://chyweb.com.ng",
          address: POSTAL_ADDRESS_SCHEMA,
        },
        offers: [
          {
            "@type": "Offer",
            name: "Virtual SEO Training (Group Class)",
            price: "25000",
            priceCurrency: "NGN",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "One-on-One SEO Training (Personalized Mentorship)",
            price: "100000",
            priceCurrency: "NGN",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Corporate SEO Training (For Teams & Agencies)",
            price: "350000",
            priceCurrency: "NGN",
            availability: "https://schema.org/InStock",
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Is this course for beginners?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. The course runs from beginner to intermediate and starts with the fundamentals in Week 1.",
            },
          },
          {
            "@type": "Question",
            name: "How are classes held?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "100% live online, every Friday at 4PM and Saturday at 11AM, starting Friday, January 29, 2027.",
            },
          },
          {
            "@type": "Question",
            name: "Will I get a certificate?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes, every student receives a Certificate of Completion.",
            },
          },
          {
            "@type": "Question",
            name: "Group class or one-on-one?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Group class is ₦25,000 with live sessions on a fixed schedule. One-on-One is ₦100,000 with personal coaching and a flexible schedule. Corporate training for teams and agencies is ₦350,000 and customized to your company.",
            },
          },
          {
            "@type": "Question",
            name: "What is SEO?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "SEO is the process of improving a website's visibility on search engines like Google to increase organic traffic, leads and sales.",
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
      <SeoTrainingClient />
    </>
  );
}
