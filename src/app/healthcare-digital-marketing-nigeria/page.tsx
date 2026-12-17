import HealthcareMarketingClient from "./HealthcareMarketingClient";
import { getPageMetadata } from "@/lib/seo";
import { POSTAL_ADDRESS_SCHEMA } from "@/lib/location";

export async function generateMetadata() {
  return getPageMetadata("/healthcare-digital-marketing-nigeria", {
    title: "Healthcare Digital Marketing in Nigeria | Hospitals, Clinics & Pharmacies",
    description:
      "Nigeria's specialist healthcare digital marketing agency for clinics, hospitals, and pharmacies. One-time compliant setup for local SEO, Google Maps 3-Pack, and NDPA-safe patient acquisition.",
    keywords: [
      "Healthcare Digital Marketing in Nigeria",
      "hospital digital marketing Lagos",
      "clinic marketing agency Abuja",
      "pharmacy digital marketing Nigeria",
      "healthcare SEO Nigeria",
      "Electronic Pharmacy Regulations 2026 marketing",
      "NDPA compliant medical marketing",
    ],
    alternates: {
      canonical: "https://chyweb.com.ng/healthcare-digital-marketing-nigeria",
    },
    openGraph: {
      title: "Healthcare Digital Marketing in Nigeria | Hospitals, Clinics & Pharmacies",
      description:
        "One-time patient acquisition build, Google Maps 3-Pack optimisation, and NDPA-aligned marketing for Nigerian clinics, hospitals, and licensed pharmacies.",
      url: "https://chyweb.com.ng/healthcare-digital-marketing-nigeria",
      type: "website",
    },
  });
}

export default function HealthcareDigitalMarketingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalOrganization",
        "@id": "https://chyweb.com.ng/#healthcare-marketing",
        name: "ChyWeb Digital - Healthcare Digital Marketing in Nigeria",
        url: "https://chyweb.com.ng/healthcare-digital-marketing-nigeria",
        telephone: "+234 906 762 3555",
        email: "chywebacademy@gmail.com",
        address: POSTAL_ADDRESS_SCHEMA,
        description:
          "Specialist healthcare digital marketing agency in Nigeria for hospitals, specialist clinics, and pharmacies. Compliant patient discovery, Google Maps, and local search.",
      },
      {
        "@type": "Service",
        name: "Healthcare Digital Marketing Services",
        provider: {
          "@type": "Organization",
          name: "ChyWeb Digital",
          url: "https://chyweb.com.ng",
        },
        areaServed: {
          "@type": "Country",
          name: "Nigeria",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Healthcare Digital Marketing One-Time Packages",
          itemListElement: [
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Clinic Starter Package (One-Time)",
              },
              price: "500000",
              priceCurrency: "NGN",
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Clinic Growth System (One-Time)",
              },
              price: "650000",
              priceCurrency: "NGN",
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Hospital Multi-Department Suite (One-Time)",
              },
              price: "800000",
              priceCurrency: "NGN",
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Pharmacy Visibility Package (2026 Regs · One-Time)",
              },
              price: "550000",
              priceCurrency: "NGN",
            },
          ],
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "Can you help us advertise prescription medications?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No, and any agency claiming otherwise is putting your facility at regulatory risk. Nigerian advertising rules restrict direct-to-consumer marketing of prescription drugs. We focus on facility visibility, services, over-the-counter offerings where applicable, and general health information.",
            },
          },
          {
            "@type": "Question",
            name: "How do you handle patient data and privacy in marketing campaigns?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "We build every campaign with the Nigeria Data Protection Act (NDPA) in mind, avoiding the collection or use of sensitive patient information in ways that create compliance risk, and keeping marketing data separate from clinical systems.",
            },
          },
          {
            "@type": "Question",
            name: "How long does it take to see results for a clinic or hospital?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Google Business Profile and local SEO improvements can show movement within 4-8 weeks. Broader organic visibility and paid campaign results typically build over 2-4 months depending on your specialty and local competition.",
            },
          },
          {
            "@type": "Question",
            name: "Do you work with pharmacies specifically, given the new 2026 regulations?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. We build marketing strategies that stay aligned with the Electronic Pharmacy Regulations 2026, including how online dispensing and delivery services can be promoted compliantly.",
            },
          },
          {
            "@type": "Question",
            name: "How much does healthcare digital marketing cost in Nigeria?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Our complete one-time packages (30 Days Done-For-You) are ₦500,000 for Clinic Starter, ₦550,000 for Pharmacy Visibility, ₦650,000 for Clinic Growth, and ₦800,000 for Hospital Enterprise. Ad spend is separate and paid directly to your own Meta or Google Ads account.",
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
      <HealthcareMarketingClient />
    </>
  );
}
