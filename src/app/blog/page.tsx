import BlogClient from "./BlogClient";
import { getPageMetadata } from "@/lib/seo";
import { supabase } from "@/lib/supabase";
import { POSTAL_ADDRESS_SCHEMA } from "@/lib/location";

export const revalidate = 86400; // Revalidate once per day (on-demand invalidation via /api/revalidate)

export async function generateMetadata() {
  return getPageMetadata("/blog", {
    title: "ChyWeb Digital Blog | SEO, Web Design, AI & Digital Marketing Insights",
    description:
      "Actionable playbooks for Nigerian business leaders and builders—covering technical SEO, AI Search (GEO/AEO), high-converting web design, Paid Ads, and practical tech careers.",
    keywords: [
      "ChyWeb Digital blog",
      "SEO tips Nigeria",
      "Web design agency blog Lagos",
      "Digital marketing training guides Nigeria",
      "AI SEO GEO AEO insights",
    ],
  });
}

export default async function BlogPage() {
  const { data: posts } = await supabase
    .from("blog_posts")
    .select("id, title, slug, excerpt, featured_image, published_at, content")
    .eq("published", true)
    .order("published_at", { ascending: false });

  const summaries = (posts || []).map(({ content, ...rest }) => {
    const wordCount = content ? content.trim().split(/\s+/).length : 0;
    return {
      ...rest,
      readTimeMins: Math.max(1, Math.ceil(wordCount / 200)),
    };
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "ChyWeb Digital Agency & Academy Insights",
    description:
      "Editorial playbooks and practical digital marketing, SEO, web design, and AI tutorials from ChyWeb Digital in Lagos, Nigeria.",
    publisher: {
      "@type": "Organization",
      name: "ChyWeb Digital",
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
      <BlogClient initialPosts={summaries} />
    </>
  );
}
