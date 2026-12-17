import AiProductivityClient from "./AiProductivityClient";
import { getPageMetadata } from "@/lib/seo";
import { POSTAL_ADDRESS_SCHEMA } from "@/lib/location";

export async function generateMetadata() {
  return getPageMetadata("/ai-productivity", {
    title:
      "AI & Productivity Training (ChatGPT, Claude, Antigravity IDE) | ChyWeb Academy",
    description:
      "Master prompt engineering, generative copywriting, AI workflows, and Antigravity/Cursor IDE prototyping in 4 practical weeks (₦80,000). Virtual & Lagos classes.",
    alternates: { canonical: "https://chyweb.com.ng/ai-productivity" },
  });
}

export default function AiProductivityPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "AI Marketing & Productivity Course",
    description:
      "4-week practical AI training covering ChatGPT, Claude, Gemini, Perplexity, workflow automation, and AI-assisted development.",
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
      <AiProductivityClient />
    </>
  );
}
