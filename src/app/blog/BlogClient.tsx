"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  MapPin,
  Search,
  Sparkles,
  User,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { CHYWEB_LOCATION } from "@/lib/location";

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

type AudienceFilter = "all" | "agency" | "academy";
type TopicCategory =
  | "All"
  | "SEO & AI Search"
  | "Web Design & Dev"
  | "AI & Productivity"
  | "Paid Ads & Growth";

const POSTS_PER_PAGE = 6;

function classifyPost(post: BlogSummary): {
  topic: Exclude<TopicCategory, "All">;
  audience: Exclude<AudienceFilter, "all">;
} {
  const titleLower = post.title.toLowerCase();
  const haystack = `${post.title} ${post.slug} ${post.excerpt || ""}`.toLowerCase();

  let topic: Exclude<TopicCategory, "All"> = "Paid Ads & Growth";
  if (/\b(seo|aeo|geo|search engine)\b/.test(titleLower)) {
    topic = "SEO & AI Search";
  } else if (
    /\b(ai tools?|chatgpt|claude|gemini|prompt|antigravity|productivity)\b/.test(
      titleLower
    )
  ) {
    topic = "AI & Productivity";
  } else if (
    /\b(web design|web designers?|domains?|hosting|wordpress|elementor|website|landing page|nextjs|supabase|vercel)\b/.test(
      titleLower
    )
  ) {
    topic = "Web Design & Dev";
  } else if (
    /\b(seo|aeo|geo|search|google|maps|rank|sitemap|backlink|keyword|console)\b/.test(
      haystack
    )
  ) {
    topic = "SEO & AI Search";
  } else if (
    /\b(web design|web designers?|website|wordpress|elementor|ecommerce|woo|landing page|nextjs|html|css|supabase|vercel|domains?|hosting)\b/.test(
      haystack
    )
  ) {
    topic = "Web Design & Dev";
  } else if (
    /\b(ai tools?|chatgpt|claude|gemini|prompt|automation|antigravity|productivity)\b/.test(
      haystack
    )
  ) {
    topic = "AI & Productivity";
  }

  const isAcademy =
    /\b(cost|learn|training|course|beginner|skill|career|freelance|tutorial|how much|earn|first web design client|first thing|student|cohort)\b/.test(
      haystack
    );
  const audience: Exclude<AudienceFilter, "all"> = isAcademy
    ? "academy"
    : "agency";

  return { topic, audience };
}

export default function BlogClient({
  initialPosts = [],
}: {
  initialPosts?: BlogSummary[];
}) {
  const [audienceFilter, setAudienceFilter] = useState<AudienceFilter>("all");
  const [activeTopic, setActiveTopic] = useState<TopicCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const [digestTrack, setDigestTrack] = useState<"Agency Growth Briefs" | "Academy Tutorials">(
    "Agency Growth Briefs"
  );
  const [email, setEmail] = useState("");
  const [submittingDigest, setSubmittingDigest] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const articlesSectionRef = useRef<HTMLDivElement>(null);

  const articles = useMemo(() => {
    return initialPosts.map((post) => {
      const readTimeMins =
        typeof post.readTimeMins === "number"
          ? post.readTimeMins
          : Math.max(
            1,
            Math.ceil((post.content ? post.content.split(/\s+/).length : 0) / 200)
          );

      const dateObj = new Date(post.published_at);
      const dateStr = dateObj.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });

      const { topic, audience } = classifyPost(post);

      return {
        id: post.id,
        slug: post.slug,
        title: post.title,
        desc: post.excerpt || "Read the full guide for practical implementation steps.",
        topic,
        audience,
        date: dateStr,
        author: "Oko David",
        readTime: `${readTimeMins} min read`,
        featured_image: post.featured_image,
      };
    });
  }, [initialPosts]);

  const availableTopics = useMemo(() => {
    const present = new Set(articles.map((a) => a.topic));
    const ordered: TopicCategory[] = [
      "All",
      "SEO & AI Search",
      "Web Design & Dev",
      "AI & Productivity",
      "Paid Ads & Growth",
    ];
    return ordered.filter((t) => t === "All" || present.has(t));
  }, [articles]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((a) => {
      const matchesAudience = audienceFilter === "all" || a.audience === audienceFilter;
      const matchesTopic = activeTopic === "All" || a.topic === activeTopic;
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.desc.toLowerCase().includes(q) ||
        a.topic.toLowerCase().includes(q);
      return matchesAudience && matchesTopic && matchesQuery;
    });
  }, [articles, audienceFilter, activeTopic, searchQuery]);

  const showFeatured =
    filtered.length > 0 &&
    currentPage === 1 &&
    searchQuery.trim() === "" &&
    audienceFilter === "all" &&
    activeTopic === "All";

  const featuredArticle = showFeatured ? filtered[0] : null;
  const gridPool = showFeatured ? filtered.slice(1) : filtered;

  const totalPages = Math.max(1, Math.ceil(gridPool.length / POSTS_PER_PAGE));
  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
  const currentArticles = gridPool.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const handleAudienceChange = (next: AudienceFilter) => {
    setAudienceFilter(next);
    setCurrentPage(1);
  };

  const handleTopicChange = (topic: TopicCategory) => {
    setActiveTopic(topic);
    setCurrentPage(1);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handlePageChange = (newPage: number) => {
    setCurrentPage(newPage);
    if (articlesSectionRef.current) {
      articlesSectionRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned) return;
    setSubmittingDigest(true);
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      if (supabaseUrl && !supabaseUrl.includes("placeholder.supabase.co")) {
        await supabase.from("contact_messages").insert([
          {
            name: "Blog Digest Subscriber",
            email: cleaned,
            phone: null,
            subject: `[Blog Digest] ${digestTrack}`,
            message: `Subscribed to ChyWeb Digest (${digestTrack}) from /blog.`,
            status: "new",
          },
        ]);
      }
    } catch {
      // Keep UI confirmation resilient even if offline
    } finally {
      setSubmittingDigest(false);
      setSubscribed(true);
      setEmail("");
    }
  };

  const agencyCount = articles.filter((a) => a.audience === "agency").length;
  const academyCount = articles.filter((a) => a.audience === "academy").length;

  return (
    <div className="min-h-screen bg-[#F7F9FF] text-[#0B0F19]">
      {/* ================================================================
          SECTION 1: COBALT EDITORIAL HERO (AGENCY + ACADEMY FRAMING)
      ================================================================ */}
      <section className="relative pt-6 pb-8 lg:pt-8 lg:pb-9 bg-[#4353FF] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(255,255,255,0.16),transparent_65%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-3.5 py-0.5 text-[11px] font-bold text-[#E0E7FF] mb-3"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#6EE7B7] animate-pulse" />
            <span>ChyWeb Dispatch · Agency Playbooks &amp; Academy Guides</span>
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-soro-display text-2xl sm:text-4xl lg:text-[44px] leading-[1.1] tracking-normal !font-normal !text-white mb-2.5"
          >
            Insights Built for{" "}
            <span className="inline-block rounded-xl border border-white/25 bg-white/14 px-3 py-0.5 text-[#E0E7FF] backdrop-blur-xs">
              Brands &amp; Builders.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="text-sm sm:text-[15px] text-white/90 leading-relaxed mb-5 max-w-xl"
          >
            Practical strategies on Google &amp; AI Search (GEO/AEO), high-converting websites,
            Paid Meta funnels, and real-world digital skills from ChyWeb Digital in Lagos.
          </motion.p>

          {/* Dual Audience Switcher Pills */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="inline-flex flex-wrap justify-center gap-1 p-1 rounded-2xl bg-white/12 border border-white/20 backdrop-blur-xs"
          >
            {[
              { id: "all" as const, label: `All Briefs (${articles.length})` },
              {
                id: "agency" as const,
                label: `For Businesses · Agency (${agencyCount})`,
              },
              {
                id: "academy" as const,
                label: `For Learners · Academy (${academyCount})`,
              },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleAudienceChange(tab.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${audienceFilter === tab.id
                  ? "bg-white text-[#4353FF] shadow-sm"
                  : "text-white/90 hover:bg-white/10"
                  }`}
              >
                {tab.label}
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: FILTER BAR, SEARCH, FEATURED & EDITORIAL GRID
      ================================================================ */}
      <section className="py-12 md:py-16 max-w-[1160px] mx-auto px-4 sm:px-6">
        {/* Sticky-Free Clean Topic Filters & Search */}
        <div
          ref={articlesSectionRef}
          className="flex flex-col md:flex-row gap-4 justify-between items-stretch md:items-center mb-10 pb-6 border-b border-[#E2E8F0]"
        >
          <div className="flex flex-wrap gap-2">
            {availableTopics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => handleTopicChange(topic)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${activeTopic === topic
                  ? "bg-[#4353FF] text-white shadow-sm"
                  : "bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#4353FF]/45 hover:text-[#0B0F19]"
                  }`}
              >
                {topic === "All" ? "All Topics" : topic}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#64748B]"
              size={16}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Search SEO, web design, AI..."
              className="w-full rounded-xl border border-[#CBD5E1] bg-white pl-10 pr-4 py-2.5 text-sm text-[#0B0F19] placeholder:text-[#64748B] focus:border-[#4353FF] focus:outline-none shadow-2xs"
            />
          </div>
        </div>

        {/* Featured Editorial Lead Card */}
        {featuredArticle && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-9 mb-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-[0_24px_60px_-20px_rgba(11,15,25,0.1)]"
          >
            <div className="lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1 rounded-full bg-[#EEF0FF] border border-[#4353FF]/20 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#4353FF]">
                  <Sparkles size={11} />
                  <span>Featured Dispatch</span>
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider border ${featuredArticle.audience === "academy"
                    ? "bg-[#ECFDF5] border-[#10B981]/30 text-[#059669]"
                    : "bg-[#F8FAFF] border-[#CBD5E1] text-[#0B0F19]"
                    }`}
                >
                  {featuredArticle.audience === "academy" ? "Academy Guide" : "Agency Strategy"}
                </span>
                <span className="text-xs font-bold text-[#64748B]">
                  {featuredArticle.topic}
                </span>
              </div>

              <h2 className="font-soro-display text-2xl sm:text-3xl lg:text-[34px] leading-[1.15] !font-normal text-[#0B0F19] mb-3.5">
                <Link
                  href={`/blog/${featuredArticle.slug}`}
                  prefetch={false}
                  className="hover:text-[#4353FF] transition-colors"
                >
                  {featuredArticle.title}
                </Link>
              </h2>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6 line-clamp-3">
                {featuredArticle.desc}
              </p>

              <div className="flex flex-wrap items-center gap-5 text-xs text-[#64748B] font-medium mb-6">
                <span className="inline-flex items-center gap-1.5 text-[#0B0F19] font-semibold">
                  <User size={14} className="text-[#4353FF]" />
                  <span>{featuredArticle.author}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar size={14} />
                  <span>{featuredArticle.date}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen size={14} />
                  <span>{featuredArticle.readTime}</span>
                </span>
              </div>

              <Link
                href={`/blog/${featuredArticle.slug}`}
                prefetch={false}
                className="group inline-flex items-center gap-2 rounded-full bg-[#4353FF] hover:bg-[#3242EE] px-6 py-3 text-sm font-bold text-white shadow-md transition-all"
              >
                <span>Read Full Article</span>
                <ArrowRight
                  size={15}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>
            </div>

            <Link
              href={`/blog/${featuredArticle.slug}`}
              prefetch={false}
              className="lg:col-span-6 relative aspect-[16/10] w-full rounded-2xl border border-[#E2E8F0] bg-[#0B0F19] overflow-hidden group block"
            >
              {featuredArticle.featured_image ? (
                <img
                  src={featuredArticle.featured_image}
                  alt={featuredArticle.title}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0B0F19] via-[#172144] to-[#4353FF]/80 text-white">
                  <span className="text-xs font-extrabold uppercase tracking-widest text-[#93A4FF] mb-2">
                    ChyWeb Editorial
                  </span>
                  <span className="font-soro-display text-xl max-w-sm">
                    {featuredArticle.title}
                  </span>
                </div>
              )}
            </Link>
          </motion.div>
        )}

        {/* Editorial Grid or Empty State */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-[#E2E8F0] mb-14 px-6 shadow-2xs">
            <h3 className="font-soro-display text-2xl !font-normal text-[#0B0F19] mb-2">
              No matching articles found
            </h3>
            <p className="text-[#475569] text-sm max-w-md mx-auto mb-6">
              Try a broader keyword or reset your audience and topic filters to explore all
              published playbooks and guides.
            </p>
            <button
              type="button"
              onClick={() => {
                setAudienceFilter("all");
                setActiveTopic("All");
                setSearchQuery("");
                setCurrentPage(1);
              }}
              className="px-6 py-2.5 bg-[#4353FF] hover:bg-[#3242EE] text-white rounded-full text-xs font-bold transition-colors cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <>
            {currentArticles.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                {currentArticles.map((art, idx) => (
                  <motion.article
                    key={art.id || idx}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: (idx % 3) * 0.05 }}
                    className="group rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden shadow-[0_14px_34px_-18px_rgba(11,15,25,0.1)] hover:border-[#4353FF]/45 hover:-translate-y-1 transition-all flex flex-col"
                  >
                    <Link
                      href={`/blog/${art.slug}`}
                      prefetch={false}
                      className="relative aspect-[16/10] w-full bg-[#0B0F19] overflow-hidden border-b border-[#E2E8F0] block"
                    >
                      {art.featured_image ? (
                        <img
                          src={art.featured_image}
                          alt={art.title}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center p-5 text-center bg-gradient-to-br from-[#0B0F19] to-[#27367A] text-white">
                          <span className="text-xs font-bold text-[#C7D2FE] line-clamp-2">
                            {art.title}
                          </span>
                        </div>
                      )}
                      <span
                        className={`top-3 left-3 absolute rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-md border ${art.audience === "academy"
                          ? "bg-[#059669]/90 border-white/20 text-white"
                          : "bg-[#0B0F19]/85 border-white/15 text-white"
                          }`}
                      >
                        {art.audience === "academy" ? "Academy" : "Agency"}
                      </span>
                    </Link>

                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-1.5">
                          {art.topic}
                        </div>
                        <h3 className="text-base sm:text-[17px] font-extrabold text-[#0B0F19] leading-snug mb-2 group-hover:text-[#4353FF] transition-colors line-clamp-2">
                          <Link href={`/blog/${art.slug}`} prefetch={false}>
                            {art.title}
                          </Link>
                        </h3>
                        <p className="text-xs sm:text-sm text-[#475569] leading-relaxed line-clamp-3 mb-5">
                          {art.desc}
                        </p>
                      </div>

                      <div className="pt-3.5 border-t border-[#F1F5F9] flex items-center justify-between text-[11px] text-[#64748B] font-medium">
                        <span>{art.author}</span>
                        <span>
                          {art.date} · {art.readTime}
                        </span>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 py-4 px-5 bg-white rounded-2xl border border-[#E2E8F0] mb-14 shadow-2xs">
                <div className="text-xs text-[#64748B]">
                  Showing{" "}
                  <span className="font-bold text-[#0B0F19]">{startIndex + 1}</span> to{" "}
                  <span className="font-bold text-[#0B0F19]">
                    {Math.min(startIndex + POSTS_PER_PAGE, gridPool.length)}
                  </span>{" "}
                  of <span className="font-bold text-[#0B0F19]">{gridPool.length}</span> guides
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    aria-label="Previous Page"
                    className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${currentPage === 1
                      ? "opacity-40 cursor-not-allowed bg-[#F1F5F9] text-[#64748B]"
                      : "bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0B0F19]"
                      }`}
                  >
                    <ChevronLeft size={15} />
                    <span>Prev</span>
                  </button>

                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                      <button
                        key={pageNum}
                        type="button"
                        onClick={() => handlePageChange(pageNum)}
                        className={`w-8 h-8 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${currentPage === pageNum
                          ? "bg-[#4353FF] text-white shadow-sm"
                          : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] hover:border-[#4353FF]"
                          }`}
                      >
                        {pageNum}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    aria-label="Next Page"
                    className={`inline-flex items-center gap-1 px-4 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${currentPage === totalPages
                      ? "opacity-40 cursor-not-allowed bg-[#F1F5F9] text-[#64748B]"
                      : "bg-[#4353FF] hover:bg-[#3242EE] text-white shadow-sm"
                      }`}
                  >
                    <span>Next</span>
                    <ChevronRight size={15} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}

        {/* ================================================================
            SECTION 3: DUAL CONVERSION SPLIT (HIRE AGENCY VS. JOIN ACADEMY)
        ================================================================ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
          {/* Card 1: ChyWeb Digital Agency */}
          <div className="rounded-3xl bg-[#4353FF] text-white p-7 sm:p-9 shadow-[0_24px_60px_-20px_rgba(67,83,255,0.45)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  <Briefcase size={12} />
                  <span>ChyWeb Digital Agency</span>
                </span>
                <span className="text-xs font-bold text-[#E0E7FF]">From ₦350,000 fixed</span>
              </div>

              <h3 className="font-soro-display text-2xl sm:text-3xl leading-[1.15] !font-normal text-white mb-3">
                Want our team to build &amp; rank your business?
              </h3>
              <p className="text-sm text-white/85 leading-relaxed mb-6">
                Skip months of trial and error. Our senior engineering and SEO team delivers
                conversion websites, Paystack ecommerce stores, Google &amp; AI Search (AEO)
                rankings, and Meta lead funnels.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/web-design-agency-lagos-nigeria"
                prefetch={false}
                className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#F4F6FF] text-[#4353FF] px-5 py-2.5 text-xs font-extrabold transition-colors"
              >
                <span>Web Design Agency</span>
                <ArrowRight size={13} />
              </Link>
              <Link
                href="/seo-agency-nigeria"
                prefetch={false}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white/10 hover:bg-white/20 text-white px-5 py-2.5 text-xs font-bold transition-colors"
              >
                <span>SEO &amp; AI Search</span>
              </Link>
            </div>
          </div>

          {/* Card 2: ChyWeb Academy */}
          <div className="rounded-3xl bg-[#ECFDF5] border border-[#10B981]/30 text-[#0B0F19] p-7 sm:p-9 shadow-[0_14px_34px_-16px_rgba(11,15,25,0.08)] flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#10B981]/30 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#059669]">
                  <GraduationCap size={12} />
                  <span>ChyWeb Academy</span>
                </span>
                <span className="text-xs font-bold text-[#059669]">From ₦25,000</span>
              </div>

              <h3 className="font-soro-display text-2xl sm:text-3xl leading-[1.15] !font-normal text-[#0B0F19] mb-3">
                Ready to master these skills step by step?
              </h3>
              <p className="text-sm text-[#334155] leading-relaxed mb-4">
                Join live cohorts in Web Design &amp; AI Development (10 weeks), SEO/GEO/AEO (5
                weeks), or Digital Marketing with direct mentor code &amp; campaign reviews.
              </p>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#059669] mb-6">
                <MapPin size={13} className="shrink-0" />
                <span>Online Live &amp; {CHYWEB_LOCATION.shortAddress}</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/web-design-training-lagos-nigeria"
                prefetch={false}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#0B0F19] hover:bg-[#1E293B] text-white px-5 py-2.5 text-xs font-extrabold transition-colors"
              >
                <span>Web Design Training</span>
                <ArrowRight size={13} />
              </Link>
              <Link
                href="/seo-training-lagos-nigeria"
                prefetch={false}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white hover:border-[#059669] text-[#0B0F19] px-5 py-2.5 text-xs font-bold transition-colors"
              >
                <span>SEO Masterclass</span>
              </Link>
            </div>
          </div>
        </div>

        {/* ================================================================
            SECTION 4: BRAND COBALT CHYWEB DISPATCH NEWSLETTER (SUPABASE WIRED)
        ================================================================ */}
        <div
          id="digest"
          className="rounded-3xl bg-[#4353FF] text-white p-7 sm:p-11 relative overflow-hidden shadow-[0_28px_70px_-20px_rgba(67,83,255,0.45)]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[620px] h-[240px] bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.18),transparent_70%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.045]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />

          <div className="max-w-2xl mx-auto text-center relative z-10">
            <span className="inline-block rounded-full bg-white/15 border border-white/25 px-3.5 py-1 text-[11px] font-bold text-[#E0E7FF] mb-3.5">
              ChyWeb Dispatch · Weekly Playbooks
            </span>
            <h2 className="font-soro-display text-2xl sm:text-4xl !font-normal text-white mb-2.5">
              Get practical SEO &amp; web checklists first.
            </h2>
            <p className="text-white/85 text-sm mb-6">
              Pick the briefs you want—zero fluff, only frameworks we actively test on client
              campaigns and live cohorts.
            </p>

            {/* Preference Selector */}
            <div className="inline-flex flex-wrap justify-center gap-1.5 p-1 rounded-xl bg-white/15 border border-white/25 mb-6">
              {(["Agency Growth Briefs", "Academy Tutorials"] as const).map((track) => (
                <button
                  key={track}
                  type="button"
                  onClick={() => setDigestTrack(track)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${digestTrack === track
                    ? "bg-white text-[#4353FF] shadow-sm"
                    : "text-white/90 hover:bg-white/10"
                    }`}
                >
                  {track}
                </button>
              ))}
            </div>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 rounded-2xl bg-white/15 border border-white/30 px-6 py-4 text-sm font-bold text-white backdrop-blur-xs">
                <CheckCircle2 size={17} className="text-[#6EE7B7]" />
                <span>
                  You&apos;re subscribed to {digestTrack}! Look out for our next dispatch.
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center max-w-xl mx-auto"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="flex-1 rounded-full border border-white/30 bg-white/15 px-5 py-3.5 text-sm text-white placeholder:text-white/75 focus:border-white focus:outline-none backdrop-blur-xs"
                />
                <button
                  type="submit"
                  disabled={submittingDigest}
                  className="px-7 py-3.5 rounded-full bg-white hover:bg-[#F4F6FF] disabled:opacity-60 text-[#4353FF] font-extrabold text-sm shadow-[0_12px_28px_rgba(11,15,25,0.22)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {submittingDigest ? "Subscribing..." : "Join Dispatch"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
