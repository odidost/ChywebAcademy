import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Calendar,
  Clock,
  GraduationCap,
  MapPin,
  Sparkles,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { CHYWEB_LOCATION, POSTAL_ADDRESS_SCHEMA } from "@/lib/location";
import {
  classifyPost,
  extractHeadings,
  extractReactText,
  formatBlogDate,
  slugifyHeading,
  type BlogSummary,
} from "@/lib/blog";
import {
  ReadingProgressBar,
  ShareArticleActions,
  StickyTableOfContents,
} from "./BlogInteractive";
import EditorialPostCard from "@/components/EditorialPostCard";

export const revalidate = 86400; // Revalidate once per day (on-demand invalidation via /api/revalidate)

const getPublishedPostBySlug = cache(async (rawSlug: string) => {
  const decodedSlug = decodeURIComponent(rawSlug);
  const { data } = await supabase
    .from("blog_posts")
    .select(
      "id, title, slug, excerpt, featured_image, published_at, created_at, content"
    )
    .eq("slug", decodedSlug)
    .eq("published", true)
    .single();
  return data;
});

const getRelatedCandidates = cache(async (excludeId: string) => {
  const { data } = await supabase
    .from("blog_posts")
    .select("id, slug, title, excerpt, featured_image, published_at, content")
    .eq("published", true)
    .neq("id", excludeId)
    .order("published_at", { ascending: false })
    .limit(18);
  return (data || []) as BlogSummary[];
});

export async function generateStaticParams() {
  if (!process.env.NEXT_PUBLIC_SUPABASE_URL) {
    return [];
  }
  try {
    const { data: posts } = await supabase
      .from("blog_posts")
      .select("slug")
      .eq("published", true);
    return (posts || []).filter((p) => p.slug).map((p) => ({ slug: p.slug }));
  } catch {
    return [];
  }
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const post = await getPublishedPostBySlug(params.slug);

  if (!post) {
    return { title: "Post Not Found | ChyWeb Digital Blog" };
  }

  const canonical = `https://chyweb.com.ng/blog/${post.slug}`;

  return {
    title: `${post.title} | ChyWeb Digital`,
    description: post.excerpt || undefined,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      title: post.title,
      description: post.excerpt || undefined,
      publishedTime: post.published_at || post.created_at,
      authors: ["Oko David"],
      images: post.featured_image ? [{ url: post.featured_image }] : [],
    },
  };
}

function getContextualCta(
  topic: ReturnType<typeof classifyPost>["topic"],
  audience: ReturnType<typeof classifyPost>["audience"]
) {
  if (audience === "academy") {
    if (topic === "SEO & AI Search") {
      return {
        eyebrow: "ChyWeb Academy · Lagos & Online",
        title: "Master SEO & AI Search Hands-On",
        desc: "Go beyond theory. Learn technical SEO, Google Business Profile domination, and GEO/AEO in our live cohort starting Friday, Jan 29, 2027.",
        primaryHref: "/seo-training-lagos-nigeria",
        primaryLabel: "View SEO Training Cohort",
        whatsappTopic: "SEO Training in Lagos (Jan 29 Cohort)",
      };
    }
    if (topic === "Web Design & Dev") {
      return {
        eyebrow: "ChyWeb Academy · 10-Week Cohort",
        title: "Become a High-Earning Web Designer",
        desc: "Build production Next.js, Supabase & AI-powered client websites from scratch. Next Lagos & live virtual cohort starts Friday, Jan 29, 2027.",
        primaryHref: "/web-design-training-lagos-nigeria",
        primaryLabel: "Explore Web Design Course",
        whatsappTopic: "Web Design & AI Development Training (Jan 29 Cohort)",
      };
    }
    return {
      eyebrow: "ChyWeb Academy · Practical Cohort",
      title: "Build Job-Ready Digital & AI Skills",
      desc: "Train directly with practitioners in Lagos (Molat Plaza, Awoyaya) or online on real client campaigns starting Friday, Jan 29, 2027.",
      primaryHref: "/digital-marketing-training-nigeria",
      primaryLabel: "Explore Digital Marketing Cohort",
      whatsappTopic: "Digital Marketing Training in Nigeria",
    };
  }

  if (topic === "Web Design & Dev") {
    return {
      eyebrow: "ChyWeb Digital Agency",
      title: "Need a High-Converting Business Website?",
      desc: "Get an engineering-grade Next.js website built to load fast on Nigerian networks, rank on Google, and turn visitors into WhatsApp & form leads.",
      primaryHref: "/web-design-agency-lagos-nigeria",
      primaryLabel: "Explore Web Design Agency",
      whatsappTopic: "Website Design & Development Project",
    };
  }

  return {
    eyebrow: "ChyWeb Digital Agency",
    title: "Turn Google & AI Search Into Qualified Leads",
    desc: "Book a complimentary technical SEO, AI Search (GEO/AEO), and conversion audit with our Lagos growth engineering team.",
    primaryHref: "/seo-agency-nigeria",
    primaryLabel: "Explore SEO Agency Services",
    whatsappTopic: "SEO & AI Search Strategy Audit",
  };
}

export default async function BlogPostPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const post = await getPublishedPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const publishedIso = post.published_at || post.created_at;
  const dateStr = formatBlogDate(publishedIso);
  const wordCount = post.content ? post.content.trim().split(/\s+/).length : 0;
  const readTimeMins = Math.max(1, Math.ceil(wordCount / 200));

  const { topic, audience } = classifyPost({
    title: post.title,
    slug: post.slug,
    excerpt: post.excerpt,
  });

  const headings = extractHeadings(post.content || "");
  const cta = getContextualCta(topic, audience);

  // Build deterministic heading ID resolver matching extractHeadings()
  const seenHeadingIds = new Map<string, number>();
  const resolveHeadingId = (rawChildren: React.ReactNode) => {
    const text = extractReactText(rawChildren).trim();
    const base = slugifyHeading(text) || "section";
    const count = seenHeadingIds.get(base) ?? 0;
    seenHeadingIds.set(base, count + 1);
    return count === 0 ? base : `${base}-${count + 1}`;
  };

  // Pick up to 3 topically/audience-relevant related articles
  const candidates = await getRelatedCandidates(post.id);
  const relatedPosts = [...candidates]
    .sort((a, b) => {
      const ca = classifyPost(a);
      const cb = classifyPost(b);
      const scoreA =
        (ca.topic === topic ? 2 : 0) + (ca.audience === audience ? 1 : 0);
      const scoreB =
        (cb.topic === topic ? 2 : 0) + (cb.audience === audience ? 1 : 0);
      return scoreB - scoreA;
    })
    .slice(0, 3);

  const articleUrl = `https://chyweb.com.ng/blog/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BlogPosting",
        headline: post.title,
        description: post.excerpt || undefined,
        image: post.featured_image ? [post.featured_image] : undefined,
        datePublished: publishedIso,
        mainEntityOfPage: articleUrl,
        author: {
          "@type": "Person",
          name: "Oko David",
          jobTitle: "Founder & Lead Strategist",
        },
        publisher: {
          "@type": "Organization",
          name: "ChyWeb Digital",
          url: "https://chyweb.com.ng",
          address: POSTAL_ADDRESS_SCHEMA,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://chyweb.com.ng",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Insights & Blog",
            item: "https://chyweb.com.ng/blog",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: post.title,
            item: articleUrl,
          },
        ],
      },
    ],
  };

  return (
    <div className="relative min-h-screen bg-[#F7F8FC] text-[#0B0F19] overflow-x-clip">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ReadingProgressBar />

      {/* ================================================================
          MAGAZINE EDITORIAL HERO HEADER
      ================================================================ */}
      <header className="relative bg-white border-b border-[#E2E8F0] pt-10 sm:pt-14 pb-10 sm:pb-12 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:24px_24px] opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[280px] rounded-full bg-[#4353FF]/10 blur-3xl"
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
          {/* Breadcrumb + Back Link */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs font-semibold text-[#64748B]"
            >
              <Link
                href="/"
                prefetch={false}
                className="hover:text-[#4353FF] transition-colors"
              >
                Home
              </Link>
              <span>/</span>
              <Link
                href="/blog"
                prefetch={false}
                className="hover:text-[#4353FF] transition-colors"
              >
                Insights
              </Link>
              <span>/</span>
              <span className="text-[#0B0F19] font-bold">{topic}</span>
            </nav>

            <Link
              href="/blog"
              prefetch={false}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F8FC] hover:bg-[#EEF2FF] border border-[#E2E8F0] hover:border-[#4353FF]/40 px-3.5 py-1.5 text-xs font-bold text-[#0B0F19] hover:text-[#4353FF] transition-colors"
            >
              <ArrowLeft size={13} />
              <span>All Playbooks</span>
            </Link>
          </div>

          {/* Topic + Track Pills */}
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] border border-[#4353FF]/20 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF]">
              <Sparkles size={11} />
              <span>{topic}</span>
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider border ${
                audience === "academy"
                  ? "bg-[#ECFDF5] border-[#059669]/25 text-[#047857]"
                  : "bg-[#0B0F19] border-[#0B0F19] text-white"
              }`}
            >
              {audience === "academy" ? (
                <>
                  <GraduationCap size={12} />
                  <span>ChyWeb Academy Track</span>
                </>
              ) : (
                <>
                  <Briefcase size={12} />
                  <span>ChyWeb Agency Playbook</span>
                </>
              )}
            </span>
          </div>

          {/* Display Title */}
          <h1 className="font-soro-display text-3xl sm:text-4xl lg:text-[44px] !font-normal text-[#0B0F19] leading-[1.14] tracking-[-0.025em] mb-4 max-w-4xl">
            {post.title}
          </h1>

          {/* Standfirst / Excerpt */}
          {post.excerpt && (
            <p className="text-base sm:text-[18px] text-[#475569] leading-[1.6] max-w-3xl mb-7">
              {post.excerpt}
            </p>
          )}

          {/* Author + Meta + Share Actions */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-[#E2E8F0]">
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-3">
                <img
                  src="/images/oko-david-headshot.webp"
                  alt="Oko David"
                  className="w-10 h-10 rounded-full object-cover object-top border border-[#CBD5E1] shadow-2xs"
                />
                <div className="leading-tight">
                  <div className="text-sm font-bold text-[#0B0F19]">
                    Oko David
                  </div>
                  <div className="text-[11px] font-medium text-[#64748B]">
                    Founder &amp; Lead Strategist · ChyWeb Digital
                  </div>
                </div>
              </div>

              <div className="hidden sm:block h-6 w-px bg-[#E2E8F0]" />

              <div className="flex items-center gap-4 text-xs font-semibold text-[#64748B]">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} className="text-[#4353FF]" />
                  {dateStr}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={14} className="text-[#4353FF]" />
                  {readTimeMins} min read
                </span>
              </div>
            </div>

            <ShareArticleActions title={post.title} slug={post.slug} />
          </div>
        </div>
      </header>

      {/* ================================================================
          FRAMED FEATURED COVER MEDIA
      ================================================================ */}
      {post.featured_image && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 mt-8 sm:mt-10">
          <div className="rounded-[24px] sm:rounded-[28px] overflow-hidden aspect-[16/9] max-h-[460px] w-full bg-[#0B0F19] border border-[#E2E8F0] shadow-[0_24px_60px_-24px_rgba(11,15,25,0.22)]">
            <img
              src={post.featured_image}
              alt={post.title}
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* ================================================================
          2-COLUMN EDITORIAL BODY + STICKY SIDEBAR
      ================================================================ */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* MAIN ARTICLE COLUMN */}
          <div className="lg:col-span-8 space-y-8 min-w-0">
            <article className="rounded-[24px] sm:rounded-[28px] bg-white border border-[#E2E8F0]/90 p-6 sm:p-10 lg:p-12 shadow-[0_14px_40px_-22px_rgba(11,15,25,0.08)]">
              <div className="max-w-none">
                <ReactMarkdown
                  remarkPlugins={[remarkGfm]}
                  components={{
                    h1: ({ children }) => (
                      <h2
                        id={resolveHeadingId(children)}
                        className="font-soro-display text-2xl sm:text-[28px] !font-normal text-[#0B0F19] leading-[1.24] tracking-[-0.02em] mt-10 mb-4 pt-6 border-t border-[#F1F5F9] first:mt-0 first:pt-0 first:border-t-0 scroll-mt-28"
                      >
                        {children}
                      </h2>
                    ),
                    h2: ({ children }) => (
                      <h2
                        id={resolveHeadingId(children)}
                        className="font-soro-display text-2xl sm:text-[28px] !font-normal text-[#0B0F19] leading-[1.24] tracking-[-0.02em] mt-10 mb-4 pt-6 border-t border-[#F1F5F9] first:mt-0 first:pt-0 first:border-t-0 scroll-mt-28"
                      >
                        {children}
                      </h2>
                    ),
                    h3: ({ children }) => (
                      <h3
                        id={resolveHeadingId(children)}
                        className="text-lg sm:text-xl font-extrabold text-[#0B0F19] leading-snug mt-7 mb-3 scroll-mt-28"
                      >
                        {children}
                      </h3>
                    ),
                    p: ({ children }) => (
                      <p className="text-[16px] sm:text-[16.5px] text-[#334155] leading-[1.78] mb-5">
                        {children}
                      </p>
                    ),
                    a: ({ href, children }) => (
                      <a
                        href={href}
                        className="text-[#4353FF] font-semibold underline decoration-[#4353FF]/35 underline-offset-4 hover:decoration-[#4353FF] transition-colors"
                      >
                        {children}
                      </a>
                    ),
                    strong: ({ children }) => (
                      <strong className="font-bold text-[#0B0F19]">
                        {children}
                      </strong>
                    ),
                    ul: ({ children }) => (
                      <ul className="list-disc pl-6 mb-6 space-y-2.5 text-[16px] text-[#334155] leading-[1.7] marker:text-[#4353FF]">
                        {children}
                      </ul>
                    ),
                    ol: ({ children }) => (
                      <ol className="list-decimal pl-6 mb-6 space-y-2.5 text-[16px] text-[#334155] leading-[1.7] marker:text-[#4353FF] marker:font-bold">
                        {children}
                      </ol>
                    ),
                    li: ({ children }) => <li className="pl-1">{children}</li>,
                    blockquote: ({ children }) => (
                      <blockquote className="my-7 rounded-r-2xl border-l-4 border-[#4353FF] bg-[#F7F8FC] px-5 py-4 text-[#1E293B] italic [&>p]:mb-0">
                        {children}
                      </blockquote>
                    ),
                    hr: () => <hr className="my-8 border-[#E2E8F0]" />,
                    table: ({ children }) => (
                      <div className="my-7 overflow-x-auto rounded-2xl border border-[#E2E8F0] shadow-2xs">
                        <table className="w-full border-collapse text-left text-sm">
                          {children}
                        </table>
                      </div>
                    ),
                    thead: ({ children }) => (
                      <thead className="bg-[#F7F8FC] border-b border-[#E2E8F0]">
                        {children}
                      </thead>
                    ),
                    th: ({ children }) => (
                      <th className="px-4 py-3 text-xs font-extrabold uppercase tracking-wider text-[#0B0F19]">
                        {children}
                      </th>
                    ),
                    td: ({ children }) => (
                      <td className="px-4 py-3 text-sm text-[#334155] border-t border-[#F1F5F9]">
                        {children}
                      </td>
                    ),
                    img: ({ src, alt }) => (
                      <img
                        src={src}
                        alt={alt || ""}
                        loading="lazy"
                        decoding="async"
                        className="my-7 w-full h-auto rounded-2xl border border-[#E2E8F0] shadow-sm"
                      />
                    ),
                    code: ({ className, children, ...props }) => {
                      const match = /language-(\w+)/.exec(className || "");
                      return !match ? (
                        <code
                          className="bg-[#EEF2FF] text-[#3730A3] px-1.5 py-0.5 rounded-md text-[13.5px] font-mono"
                          {...props}
                        >
                          {children}
                        </code>
                      ) : (
                        <pre className="bg-[#0B0F19] text-[#F8FAFC] p-5 rounded-2xl overflow-x-auto my-6 text-sm font-mono border border-[#1E293B]">
                          <code className={className} {...props}>
                            {children}
                          </code>
                        </pre>
                      );
                    },
                  }}
                >
                  {post.content}
                </ReactMarkdown>
              </div>
            </article>

            {/* AUTHOR & LAGOS CAMPUS CREDIBILITY CARD */}
            <div className="rounded-[24px] bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-[0_14px_34px_-20px_rgba(11,15,25,0.08)] flex flex-col sm:flex-row items-start gap-5">
              <img
                src="/images/oko-david-headshot.webp"
                alt="Oko David — Founder, ChyWeb Digital"
                loading="lazy"
                decoding="async"
                className="w-16 h-16 rounded-2xl object-cover object-top border border-[#CBD5E1] flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-1">
                  About the Author
                </div>
                <h3 className="font-soro-display text-xl !font-normal text-[#0B0F19] mb-2">
                  Oko David · Lead Strategist at ChyWeb Digital
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-4">
                  With 7+ years building revenue-generating websites, technical
                  SEO pipelines, and AI search workflows across Nigeria, Oko
                  David leads client growth architecture and mentors upcoming
                  designers and marketers at ChyWeb Academy.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a
                    href={CHYWEB_LOCATION.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F8FC] hover:bg-[#EEF2FF] border border-[#E2E8F0] hover:border-[#4353FF]/40 px-3.5 py-1.5 text-xs font-bold text-[#0B0F19] hover:text-[#4353FF] transition-colors"
                  >
                    <MapPin size={13} className="text-[#4353FF]" />
                    <span>{CHYWEB_LOCATION.shortAddress}</span>
                  </a>
                  <Link
                    href={cta.primaryHref}
                    prefetch={false}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4353FF] hover:underline"
                  >
                    <span>{cta.primaryLabel}</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* STICKY RIGHT SIDEBAR */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <StickyTableOfContents headings={headings} />

            {/* CONTEXTUAL TRACK CONVERSION CARD */}
            <div className="rounded-3xl bg-[#4353FF] text-white p-6 shadow-[0_24px_54px_-18px_rgba(67,83,255,0.5)] relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-white/15 blur-2xl"
              />
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white mb-3">
                  <Sparkles size={11} />
                  <span>{cta.eyebrow}</span>
                </span>
                <h3 className="font-soro-display text-2xl !font-normal !text-white leading-tight mb-2.5">
                  {cta.title}
                </h3>
                <p className="text-sm text-[#E0E7FF] leading-relaxed mb-5">
                  {cta.desc}
                </p>

                <div className="flex flex-col gap-2.5">
                  <Link
                    href={cta.primaryHref}
                    prefetch={false}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#F7F8FC] text-[#0B0F19] px-5 py-3 text-xs sm:text-sm font-extrabold shadow-sm transition-all"
                  >
                    <span>{cta.primaryLabel}</span>
                    <ArrowRight size={14} />
                  </Link>
                  <a
                    href={`https://wa.me/2349067623555?text=${encodeURIComponent(
                      `Hello ChyWeb Digital! I just read "${post.title}" and want to discuss ${cta.whatsappTopic}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white px-5 py-2.5 text-xs font-bold transition-all"
                  >
                    <span>Chat on WhatsApp</span>
                    <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </div>

            {/* CAMPUS LOCATION CARD */}
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 shadow-2xs">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-[#EEF2FF] text-[#4353FF] flex items-center justify-center flex-shrink-0">
                  <MapPin size={17} />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-0.5">
                    Lagos Campus &amp; Agency Office
                  </div>
                  <p className="text-xs font-semibold text-[#0B0F19] leading-relaxed mb-2">
                    {CHYWEB_LOCATION.fullAddress}
                  </p>
                  <a
                    href={CHYWEB_LOCATION.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#4353FF] hover:underline"
                  >
                    <span>Open Google Maps Directions</span>
                    <ArrowUpRight size={12} />
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* ================================================================
            RELATED PLAYBOOKS GRID (COMPACT EDITORIAL CARDS)
        ================================================================ */}
        {relatedPosts.length > 0 && (
          <section className="mt-14 pt-12 border-t border-[#E2E8F0]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-1">
                  Continue Reading
                </div>
                <h2 className="font-soro-display text-2xl sm:text-3xl !font-normal text-[#0B0F19]">
                  Related Playbooks &amp; Guides
                </h2>
              </div>
              <Link
                href="/blog"
                prefetch={false}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#4353FF] hover:underline"
              >
                <span>View all playbooks</span>
                <ArrowRight size={14} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedPosts.map((rel) => {
                const relClass = classifyPost(rel);
                const relWords = rel.content
                  ? rel.content.trim().split(/\s+/).length
                  : 0;
                const relReadTime = `${Math.max(1, Math.ceil(relWords / 200))} min read`;
                const relDate = formatBlogDate(rel.published_at);

                return (
                  <article
                    key={rel.id}
                    className="group rounded-[20px] border border-[#E2E8F0]/90 bg-white overflow-hidden shadow-[0_10px_28px_-16px_rgba(11,15,25,0.12)] hover:shadow-[0_22px_44px_-18px_rgba(67,83,255,0.24)] hover:border-[#4353FF]/45 hover:-translate-y-1 transition-all duration-300 flex flex-col"
                  >
                    <EditorialPostCard
                      slug={rel.slug}
                      title={rel.title}
                      desc={rel.excerpt}
                      featuredImage={rel.featured_image}
                      topic={relClass.topic}
                      audience={relClass.audience}
                      author="Oko David"
                      date={relDate}
                      readTime={relReadTime}
                    />
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
