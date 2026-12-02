import SeoAgencyClient from "./SeoAgencyClient";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getPageMetadata("/seo-agency-nigeria", {
    title: "SEO Agency for B2B and Ecommerce Brands in Nigeria | ChyWeb Academy",
    description:
      "Get more clients through Google search, AI search, ChatGPT and Perplexity. Nigeria's top-ranking SEO agency for B2B and ecommerce brands. Book your 30-minute SEO discovery call.",
    keywords: [
      "SEO agency in Nigeria",
      "B2B SEO agency Nigeria",
      "Ecommerce SEO agency Nigeria",
      "AI search optimization Nigeria",
      "ChatGPT SEO Nigeria",
      "Perplexity SEO Nigeria",
      "SEO packages Nigeria",
      "SEO training Nigeria",
    ],
  });
}

export default function SeoAgencyNigeriaPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "SEO Agency for B2B and Ecommerce Brands in Nigeria",
        provider: {
          "@type": "LocalBusiness",
          name: "ChyWeb Academy",
          telephone: "+2349067623555",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lagos",
            addressCountry: "NG",
          },
        },
        description:
          "Top-ranking SEO agency for B2B and ecommerce brands in Nigeria. Technical SEO, keyword research, content marketing, link building, local SEO, and AI visibility across Google AI Overview, ChatGPT, and Perplexity.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How long does SEO take to work?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "SEO is a long-term investment. Most businesses see early movement within 6 to 12 months, with stronger results as the work compounds each month.",
            },
          },
          {
            "@type": "Question",
            name: "Can you guarantee the number one spot on Google?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No honest agency can. What we guarantee is a proven process, transparent monthly reporting and consistent work to grow your visibility.",
            },
          },
          {
            "@type": "Question",
            name: "What is AI visibility, and why does it matter?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "More buyers now ask ChatGPT, Perplexity and Google AI Overview for recommendations. We structure your website and content so these platforms understand your business and are more likely to recommend it.",
            },
          },
          {
            "@type": "Question",
            name: "What's the difference between the Starter and Growth plans?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Starter is a one-time audit and optimization of your website. Growth is monthly management: new content, keyword targeting, link building and reporting, so your rankings keep improving.",
            },
          },
          {
            "@type": "Question",
            name: "What happens on the discovery call?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A free 30-minute call on Google Meet. We review your goals and your website, then recommend the right plan. No pressure, no obligation.",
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
      <SeoAgencyClient />
    </>
  );
}
