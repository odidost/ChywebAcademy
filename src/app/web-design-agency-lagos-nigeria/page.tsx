import WebDesignAgencyClient from "./WebDesignAgencyClient";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getPageMetadata("/web-design-agency-lagos-nigeria", {
    title: "Web Design Agency for B2B & Ecommerce Brands in Nigeria | ChyWeb Digital",
    description:
      "Get a professionally designed website built to convert visitors into paying customers. Corporate websites from ₦350,000, WooCommerce stores from ₦600,000, website redesigns, and 6-month free SEO bundles.",
    keywords: [
      "Web design agency in Nigeria",
      "B2B web design Nigeria",
      "Ecommerce website designer Nigeria",
      "WooCommerce developer Lagos",
      "Corporate website design Nigeria price",
      "Website redesign agency Lagos",
    ],
  });
}

export default function WebDesignAgencyPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: "Web Design for B2B and Ecommerce Brands in Nigeria",
        provider: {
          "@type": "LocalBusiness",
          name: "ChyWeb Digital",
          telephone: "+2349067623555",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Lagos",
            addressCountry: "NG",
          },
        },
        description:
          "Fixed-price conversion web design for B2B and ecommerce brands in Nigeria: corporate websites from ₦350,000, WooCommerce stores from ₦600,000, UX redesigns, and bundled SEO retainers.",
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "How does payment work?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Every project is fixed price. We start once 50% is paid upfront, and the balance is due as agreed in your proposal.",
            },
          },
          {
            "@type": "Question",
            name: "How long will my website take?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Your exact timeline is set in your proposal after the discovery call. Typical projects take 3 to 5 weeks.",
            },
          },
          {
            "@type": "Question",
            name: "Will I own my website?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. After handover, the website is yours. Care plans are optional if you want us to keep managing it.",
            },
          },
          {
            "@type": "Question",
            name: "Can I accept payments from customers in Naira?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Ecommerce stores include Paystack, Flutterwave and bank transfer integration.",
            },
          },
          {
            "@type": "Question",
            name: "What happens after launch?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You get a full handover. You can add an optional retainer care plan, or choose the SEO package and receive 6 months of free SEO management and maintenance.",
            },
          },
          {
            "@type": "Question",
            name: "What is included in the discovery call?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "A free 35-minute conversation about your goals, your customers and the right package. No pressure, no obligation.",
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
      <WebDesignAgencyClient />
    </>
  );
}
