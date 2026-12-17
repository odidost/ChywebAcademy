import { getPageMetadata } from "@/lib/seo";
import { POSTAL_ADDRESS_SCHEMA } from "@/lib/location";
import { META_FAQS } from "./metaAdsData";
import MetaAdsAgencyClient from "./MetaAdsAgencyClient";

export async function generateMetadata() {
  return getPageMetadata("/meta-ads-agency-lagos-nigeria", {
    title:
      "Meta Ads Agency in Lagos, Nigeria | Facebook & Instagram Lead Generation — ChyWeb Digital",
    description:
      "Get 300+ qualified leads a month from Meta ads on Facebook and Instagram. Creative copy, conversion landing pages, Pixel tracking, and daily optimisation for Nigerian B2B & e-commerce brands. Plans from ₦50,000.",
    keywords: [
      "Meta ads agency Nigeria",
      "Facebook ads agency Lagos",
      "Instagram ads management Nigeria",
      "Paid social agency Lagos Nigeria",
      "ChyWeb Digital Meta Ads",
    ],
    alternates: {
      canonical: "https://chyweb.com.ng/meta-ads-agency-lagos-nigeria",
    },
  });
}

export default function MetaAdsAgencyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Meta Ads Management & Funnel Agency (Facebook & Instagram)",
        serviceType: "Paid Social & Meta Ads Management",
        provider: {
          "@type": "LocalBusiness",
          name: "ChyWeb Digital",
          url: "https://chyweb.com.ng",
          telephone: "+2349067623555",
          address: POSTAL_ADDRESS_SCHEMA,
        },
        areaServed: "Nigeria",
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: "NGN",
          lowPrice: "50000",
          highPrice: "200000",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: META_FAQS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <MetaAdsAgencyClient />
    </>
  );
}
