import { MetadataRoute } from "next";
import { supabase } from "@/lib/supabase";

export const revalidate = 86400; // Refresh once per day (or on-demand via /api/revalidate)

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://chyweb.com.ng";
  const now = new Date();

  const routes = [
    "",
    "/about",
    "/courses",
    "/pricing",
    "/contact",
    "/faq",
    "/blog",
    "/enroll",
    "/free-resources",
    "/digital-marketing",
    "/digital-marketing-training-nigeria",
    "/seo-training-lagos-nigeria",
    "/career-services",
    "/ai-productivity",
    "/graphic-design",
    "/student-work",
    "/success-stories",
    "/web-design-training-lagos-nigeria",
    "/web-design-agency-lagos-nigeria",
    "/hospitality-digital-marketing-agency-nigeria",
    "/hospitality-web-designer-nigeria",
    "/hotel-digital-marketing-agency-nigeria",
    "/hotel-booking-web-designer-nigeria",
    "/hotel-seo-agency-nigeria",
    "/hospitality-audit",
    "/ecommerce-seo-agency-nigeria",
    "/seo-agency-nigeria",
    "/meta-ads-agency-lagos-nigeria",
    "/seo-for-real-estate-developers-in-nigeria",
    "/real-estate-web-designer-nigeria",
    "/healthcare-digital-marketing-nigeria",
    "/healthcare-web-designer-nigeria",
    "/seo-for-healthcare-nigeria",
  ];

  const staticEntries: MetadataRoute.Sitemap = routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return staticEntries;
  }

  try {
    const { data: posts } = await supabase
      .from("blog_posts")
      .select("slug, published_at, created_at")
      .eq("published", true)
      .order("published_at", { ascending: false });

    const blogEntries: MetadataRoute.Sitemap = (posts || [])
      .filter((p) => Boolean(p.slug))
      .map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified:
          post.published_at || post.created_at
            ? new Date(post.published_at || post.created_at)
            : now,
        changeFrequency: "monthly",
        priority: 0.7,
      }));

    return [...staticEntries, ...blogEntries];
  } catch {
    return staticEntries;
  }
}
