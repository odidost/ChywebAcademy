import type { ReactNode } from "react";

export interface BlogSummary {
  id: string;
  slug: string;
  title: string;
  excerpt?: string | null;
  featured_image?: string | null;
  published_at: string;
  content?: string | null;
  readTimeMins?: number;
}

export type AudienceFilter = "all" | "agency" | "academy";
export type TopicCategory =
  | "All"
  | "SEO & AI Search"
  | "Web Design & Dev"
  | "AI & Productivity"
  | "Paid Ads & Growth";

export interface TocHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

/**
 * Classifies a blog article into an editorial topic and primary audience track
 * (Agency client vs. Academy learner) using title, slug, and excerpt signals.
 */
export function classifyPost(post: Pick<BlogSummary, "title" | "slug" | "excerpt">): {
  topic: Exclude<TopicCategory, "All">;
  audience: Exclude<AudienceFilter, "all">;
} {
  const titleLower = post.title.toLowerCase();
  const haystack = `${post.title} ${post.slug} ${post.excerpt || ""}`.toLowerCase();

  let topic: Exclude<TopicCategory, "All"> = "Paid Ads & Growth";
  if (/\b(seo|aeo|geo|search engine)\b/.test(titleLower)) {
    topic = "SEO & AI Search";
  } else if (
    /\b(ai tools?|chatgpt|claude|gemini|prompt|antigravity|productivity)\b/.test(titleLower)
  ) {
    topic = "AI & Productivity";
  } else if (
    /\b(web design|web designers?|domains?|hosting|wordpress|elementor|website|landing page|nextjs|supabase|vercel)\b/.test(
      titleLower
    )
  ) {
    topic = "Web Design & Dev";
  } else if (/\b(seo|aeo|geo|search|google|maps|rank|sitemap|backlink|keyword|console)\b/.test(haystack)) {
    topic = "SEO & AI Search";
  } else if (
    /\b(web design|web designers?|website|wordpress|elementor|ecommerce|woo|landing page|nextjs|html|css|supabase|vercel|domains?|hosting)\b/.test(
      haystack
    )
  ) {
    topic = "Web Design & Dev";
  } else if (/\b(ai tools?|chatgpt|claude|gemini|prompt|automation|antigravity|productivity)\b/.test(haystack)) {
    topic = "AI & Productivity";
  }

  const isAcademy =
    /\b(cost|learn|training|course|beginner|skill|career|freelance|tutorial|how much|earn|first web design client|first thing|student|cohort)\b/.test(
      haystack
    );

  return {
    topic,
    audience: isAcademy ? "academy" : "agency",
  };
}

/**
 * Converts heading text into a clean URL-safe anchor slug.
 */
export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[*_`~[\]()]/g, "")
    .replace(/&/g, "and")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/**
 * Extracts raw plain text recursively from ReactNode children.
 */
export function extractReactText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") {
    return String(node);
  }
  if (Array.isArray(node)) {
    return node.map(extractReactText).join("");
  }
  if (node && typeof node === "object" && "props" in node) {
    const props = (node as { props?: { children?: ReactNode } }).props;
    return props?.children ? extractReactText(props.children) : "";
  }
  return "";
}

/**
 * Parses H2 and H3 headings from Markdown content for the sticky Table of Contents.
 */
export function extractHeadings(markdown: string): TocHeading[] {
  if (!markdown) return [];
  const headings: TocHeading[] = [];
  const seen = new Map<string, number>();
  let inCodeFence = false;

  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (line.startsWith("```")) {
      inCodeFence = !inCodeFence;
      continue;
    }
    if (inCodeFence) continue;

    const match = /^(#{2,3})\s+(.+?)\s*#*$/.exec(line);
    if (!match) continue;

    const level = match[1].length as 2 | 3;
    const cleanText = match[2]
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[*_`~]/g, "")
      .trim();

    if (!cleanText) continue;

    const baseId = slugifyHeading(cleanText) || "section";
    const count = seen.get(baseId) ?? 0;
    seen.set(baseId, count + 1);
    const id = count === 0 ? baseId : `${baseId}-${count + 1}`;

    headings.push({ id, text: cleanText, level });
  }

  return headings;
}

export function formatBlogDate(dateInput?: string | null): string {
  const dateObj = dateInput ? new Date(dateInput) : new Date();
  return dateObj.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
