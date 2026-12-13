import FaqClient from "./FaqClient";
import { FAQ_CATEGORIES_DATA } from "./faqData";
import { getPageMetadata } from "@/lib/seo";
import { POSTAL_ADDRESS_SCHEMA } from "@/lib/location";

export async function generateMetadata() {
  return getPageMetadata("/faq", {
    title:
      "Frequently Asked Questions | ChyWeb Academy & Digital Agency Lagos",
    description:
      "Answers on admissions, Virtual & Physical Classes at 1 Molat Plaza Lagos, tuition installments, certificates, and the Friday, Jan 29, 2027 cohort.",
    alternates: { canonical: "https://chyweb.com.ng/faq" },
  });
}

export default function FaqPage() {
  const allQuestions = Object.values(FAQ_CATEGORIES_DATA).flat();

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        mainEntity: allQuestions.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
      {
        "@type": "EducationalOrganization",
        name: "ChyWeb Academy",
        url: "https://chyweb.com.ng",
        address: POSTAL_ADDRESS_SCHEMA,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <FaqClient />
    </>
  );
}
