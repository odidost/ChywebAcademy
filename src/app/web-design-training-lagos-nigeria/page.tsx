import WebDesignTrainingClient from "./WebDesignTrainingClient";
import { getPageMetadata } from "@/lib/seo";
import { POSTAL_ADDRESS_SCHEMA } from "@/lib/location";

export async function generateMetadata() {
  return getPageMetadata("/web-design-training-lagos-nigeria", {
    title: "AI-Powered Web Design & Development Training in Lagos, Nigeria | ChyWeb Academy",
    description:
      "Learn AI-powered web design & development live in 10 weeks with Stephen Odido & Oko David. Master ChatGPT, Google Antigravity IDE, HTML5, CSS3, JavaScript, GitHub, Vercel & Supabase. Cohort tuition ₦120,000.",
    keywords: [
      "Web design training in Lagos Nigeria",
      "AI web development course Nigeria",
      "HTML CSS JavaScript Supabase Vercel training Lagos",
      "Learn web design Nigeria",
      "ChyWeb Academy web design course",
      "Antigravity IDE web development training",
    ],
  });
}

export default function WebDesignTrainingLagosPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        name: "AI-Powered Web Design & Development Training Programme",
        description:
          "10-week practical AI-powered web design & development cohort covering UI/UX planning, ChatGPT, Google Antigravity IDE, HTML5, CSS3, JavaScript, Supabase backend, GitHub/Vercel deployment, SEO/QA, and freelancing.",
        provider: {
          "@type": "Organization",
          name: "ChyWeb Academy",
          sameAs: "https://chyweb.com.ng",
          address: POSTAL_ADDRESS_SCHEMA,
        },
        offers: [
          {
            "@type": "Offer",
            name: "Virtual Cohort · Live Group Class",
            price: "120000",
            priceCurrency: "NGN",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Web Design + Digital Marketing Combo",
            price: "150000",
            priceCurrency: "NGN",
            availability: "https://schema.org/InStock",
          },
          {
            "@type": "Offer",
            name: "Corporate Team Web & AI Training",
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
            name: "Do I need prior coding experience to learn Web Design?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No coding background is required. The programme starts from beginner fundamentals in Week 1—HTML5, CSS3, UI/UX planning—and guides you step by step into JavaScript, Supabase, GitHub, and Vercel deployment.",
            },
          },
          {
            "@type": "Question",
            name: "How are classes delivered — online or in Lagos?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "You can join live instructor-led online classes from anywhere in Nigeria or attend our Lagos hybrid studio mentorship with direct code and portfolio feedback.",
            },
          },
          {
            "@type": "Question",
            name: "Will I build and deploy real websites during training?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Yes. Every student builds four real projects—from a business landing page and 5-page company website to a Supabase-backed booking app and deployed final capstone on Vercel.",
            },
          },
          {
            "@type": "Question",
            name: "How much is tuition and how long does the training take?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "The 10-week AI-Powered Web Design & Development cohort costs ₦120,000 (payable in full or 2 installments). You can also choose the ₦150,000 Web Design + Digital Marketing Combo or ₦350,000 Corporate Team Training.",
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
      <WebDesignTrainingClient />
    </>
  );
}
