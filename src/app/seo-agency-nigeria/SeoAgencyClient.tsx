"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  X,
  Check,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  MessageCircle,
  Video,
  Wrench,
  FileText,
  Link2,
  BarChart3,
  MapPin,
  Sparkles,
  GraduationCap,
  Calendar,
  Clock,
  Globe,
  ShieldCheck,
  Phone,
  ZoomIn,
} from "lucide-react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

const WHATSAPP_NUMBER = "2349067623555";

function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// 4-point star SVG matching Soro's marquee banner divider
function SoroStar({ size = 12 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M8 0C8.6 4.6 11.4 7.4 16 8C11.4 8.6 8.6 11.4 8 16C7.4 11.4 4.6 8.6 0 8C4.6 7.4 7.4 4.6 8 0Z" />
    </svg>
  );
}

// Google "G" 4-color icon matching Soro SERP pill badges
function GoogleGIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
      />
    </svg>
  );
}

// ChatGPT swirl mark
function ChatGPTIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5Z" />
    </svg>
  );
}

// Verified blue checkmark badge matching Soro's testimonials
function VerifiedBadge() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="flex-shrink-0" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill="#3080ff" />
      <path
        d="M6.2 10.3L8.7 12.8L14 7.5"
        stroke="white"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Soro-style scroll-illuminated word component
function ScrollWord({
  children,
  progress,
  range,
}: {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block transition-opacity duration-150">
      {children}
    </motion.span>
  );
}

function SoroScrollRevealLines() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  const lines = [
    [
      { text: "We", isIcon: false },
      { text: "audit", isIcon: false },
      { text: "your", isIcon: false },
      { text: "site", isIcon: false },
      { text: "and", isIcon: false },
      { text: "find", isIcon: false },
      { text: "the", isIcon: false },
      { text: "exact", isIcon: false },
      { text: "keywords", isIcon: false },
      { text: "that", isIcon: false },
      { text: "bring", isIcon: false },
      { text: "you", isIcon: false },
      { text: "buyers.", isIcon: false },
    ],
    [
      { text: "Then", isIcon: false },
      { text: "we", isIcon: false },
      { text: "optimize", isIcon: false },
      { text: "pages,", isIcon: false },
      { text: "publish", isIcon: false },
      { text: "content,", isIcon: false },
      { text: "and", isIcon: false },
      { text: "build", isIcon: false },
      { text: "real", isIcon: false },
      { text: "authority.", isIcon: false },
    ],
    [
      { text: "So", isIcon: false },
      { text: "you", isIcon: false },
      { text: "appear", isIcon: false },
      { text: "on", isIcon: false },
      { text: "google", isIcon: true },
      { text: "Google", isIcon: false },
      { text: "and", isIcon: false },
      { text: "chatgpt", isIcon: true },
      { text: "ChatGPT,", isIcon: false },
      { text: "winning", isIcon: false },
      { text: "consistent", isIcon: false },
      { text: "clients.", isIcon: false },
    ],
  ];

  const totalTokens = lines.reduce((acc, l) => acc + l.length, 0);
  let cursor = 0;

  return (
    <section ref={containerRef} className="max-w-[760px] mx-auto px-4">
      <div className="space-y-8 md:space-y-14 text-center">
        {lines.map((line, lineIdx) => (
          <h2
            key={lineIdx}
            className="text-[26px] md:text-[44px] leading-[38px] md:leading-[56px] font-bold tracking-[-0.03em] text-black flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1"
          >
            {line.map((token, tokIdx) => {
              const start = cursor / totalTokens;
              const end = Math.min(1, (cursor + 1.5) / totalTokens);
              cursor += 1;

              if (token.isIcon && token.text === "google") {
                return (
                  <ScrollWord key={tokIdx} progress={scrollYProgress} range={[start, end]}>
                    <span className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-[#f7f7ff] border border-[#e5e7eb] shadow-xs align-middle mx-1">
                      <GoogleGIcon size={24} />
                    </span>
                  </ScrollWord>
                );
              }
              if (token.isIcon && token.text === "chatgpt") {
                return (
                  <ScrollWord key={tokIdx} progress={scrollYProgress} range={[start, end]}>
                    <span className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-[#10a37f]/10 text-[#10a37f] border border-[#10a37f]/25 shadow-xs align-middle mx-1">
                      <ChatGPTIcon size={24} />
                    </span>
                  </ScrollWord>
                );
              }
              return (
                <ScrollWord key={tokIdx} progress={scrollYProgress} range={[start, end]}>
                  {token.text}
                </ScrollWord>
              );
            })}
          </h2>
        ))}
      </div>
    </section>
  );
}

const MARQUEE_ITEMS = [
  "Free 30-Min SEO Discovery Call",
  "Google + ChatGPT + Perplexity Visibility",
  "Full Technical & AI Search Audit",
  "Transparent Naira Pricing",
  "B2B & Ecommerce SEO Specialists in Nigeria",
  "Plain-English Monthly Reporting",
];

const GSC_SLIDES = [
  {
    src: "/images/gsc-fociskills-performance.jpg",
    client: "fociskillsacademy.com",
    industry: "EdTech & Training • Nigeria",
    clicks: "355",
    impressions: "6.43K",
    ctr: "5.5%",
    position: "6.3",
    caption:
      "Technical cleanup + on-page restructuring pushed average position to 6.3 and 5.5% organic CTR within 90 days.",
  },
  {
    src: "/images/gsc-growth-performance.jpg",
    client: "Zuri Botanicals & High-Growth Ecommerce",
    industry: "Ecommerce & Content Scale • Nigeria",
    clicks: "7.51K",
    impressions: "1.88M",
    ctr: "0.4%",
    position: "7.1",
    caption:
      "Category & product page optimization scaled monthly reach to 1.88M impressions and 7.51K organic buyer clicks.",
  },
];

const SERP_PREVIEWS = [
  {
    resultLabel: "Result 1",
    query: "digital skills academy in nigeria",
    brandName: "Foci Skills Academy",
    initials: "FS",
    badgeBg: "bg-[#10b981]",
    url: "https://fociskillsacademy.com",
    rankBadge: "Top 3",
    title: "Foci Skills Academy — Practical Tech & Digital Training in Nigeria",
    snippet:
      "Gain job-ready digital skills with live mentorship, portfolio projects, and career guidance. Ranked across high-intent Nigerian training searches.",
    resultTag: "5.5% CTR • Avg Pos 6.3",
  },
  {
    resultLabel: "Result 2",
    query: "commercial solar inverter supplier lagos",
    brandName: "VoltGrid Energy",
    initials: "VG",
    badgeBg: "bg-[#5855ff]",
    url: "https://voltgridenergy.ng",
    rankBadge: "Top 1",
    title: "Industrial Solar & Hybrid Inverter Systems for Nigerian Businesses",
    snippet:
      "Turnkey 10kVA–500kVA commercial solar installations for offices, factories, and warehouses in Lagos & Abuja. Request a technical site audit.",
    resultTag: "42 B2B Quote Leads/Mo",
  },
  {
    resultLabel: "Result 3",
    query: "organic skincare store nigeria",
    brandName: "Zuri Botanicals",
    initials: "ZB",
    badgeBg: "bg-[#1d153e]",
    url: "https://zuribotanicals.com.ng",
    rankBadge: "Top 2",
    title: "Zuri Botanicals — Dermatologist-Tested Nigerian Skincare Store",
    snippet:
      "Shop natural brightening serums, body oils, and cleansers formulated for melanin-rich skin. Same-day Lagos delivery & nationwide shipping.",
    resultTag: "1.88M Impressions • 7.51K Clicks",
  },
  {
    resultLabel: "Result 4",
    query: "b2b haulage and freight company lagos",
    brandName: "SwiftHaul Logistics",
    initials: "SH",
    badgeBg: "bg-slate-900",
    url: "https://swifthaul.ng",
    rankBadge: "Top 1",
    title: "SwiftHaul — Dedicated B2B Freight & Supply Chain Logistics in Nigeria",
    snippet:
      "Nationwide container haulage, cold-chain distribution, and customs clearance for manufacturers and FMCG distributors across Nigeria.",
    resultTag: "+310% Inbound Quote Leads",
  },
  {
    resultLabel: "Result 5",
    query: "wholesale medical equipment supplier nigeria",
    brandName: "ApexMed Supplies",
    initials: "AM",
    badgeBg: "bg-indigo-600",
    url: "https://apexmed.ng",
    rankBadge: "Top 2",
    title: "ApexMed — Hospital & Diagnostic Equipment Supplier Across Nigeria",
    snippet:
      "NAFDAC-compliant diagnostic scanners, ICU beds, and clinic consumables supplied to private hospitals and pharmacies nationwide.",
    resultTag: "Cited on Google & ChatGPT",
  },
];

const TESTIMONIALS = [
  {
    name: "Tunde Adeyemi",
    company: "Foci Skills Academy",
    role: "Founder • EdTech",
    initials: "TA",
    avatarBg: "bg-emerald-600",
    quote:
      "Before working with ChyWeb Academy, we relied 100% on paid ads for student signups. Within 90 days of their technical cleanup and on-page overhaul, our Google Search Console impressions jumped to 6.43K with a 5.5% CTR and 6.3 average position.",
    date: "Verified Client • Lagos",
  },
  {
    name: "Chinedu Okafor",
    company: "VoltGrid Energy Nigeria",
    role: "Managing Director • B2B Solar",
    initials: "CO",
    avatarBg: "bg-[#5855ff]",
    quote:
      "Our B2B procurement buyers now find us directly on Google—and multiple prospects told us ChatGPT recommended our company when they searched for commercial solar vendors in Lagos. The monthly reporting is clear and completely jargon-free.",
    date: "Verified Client • Abuja",
  },
  {
    name: "Amaka Nwosu",
    company: "Zuri Botanicals",
    role: "Co-Founder • Ecommerce",
    initials: "AN",
    avatarBg: "bg-[#1d153e]",
    quote:
      "Optimizing our category and product pages paid for itself fast. We crossed 1.88 million Search Console impressions and 7.51K clicks in 3 months, cutting our dependence on expensive Instagram ads.",
    date: "Verified Client • Lagos",
  },
  {
    name: "Ibrahim Danjuma",
    company: "SwiftHaul B2B Logistics",
    role: "Head of Growth • Logistics",
    initials: "ID",
    avatarBg: "bg-slate-800",
    quote:
      "David's 30-minute discovery call showed us 4 technical crawl errors blocking our service pages. Fixing those and publishing targeted B2B articles lifted our inbound freight quote requests every single month.",
    date: "Verified Client • Port Harcourt",
  },
  {
    name: "Funke Olawale",
    company: "Maison Kemi Home",
    role: "Founder • Ecommerce Retail",
    initials: "FO",
    avatarBg: "bg-indigo-600",
    quote:
      "Other agencies sent confusing spreadsheets. ChyWeb showed us exact keywords, fixed our product schema, and now our store shows up in Google Shopping results and AI search summaries.",
    date: "Verified Client • Lagos",
  },
  {
    name: "Kelechi Eze",
    company: "ApexMed Supplies",
    role: "Marketing Lead • B2B Wholesale",
    initials: "KE",
    avatarBg: "bg-violet-600",
    quote:
      "We also put our internal marketing team through their 5-week Business Growth SEO Training. Having our staff understand Yoast, Search Console, and AI on-page SEO transformed how we publish content.",
    date: "Verified Client • Enugu",
  },
];

const PROCESS_PHASES = [
  {
    phase: "Phase 1",
    title: "Strategy",
    desc: "A 30-minute virtual call on Google Meet, plus a full website SEO audit.",
    icon: Video,
  },
  {
    phase: "Phase 2",
    title: "Keyword research and technical SEO",
    desc: "We find the searches your buyers use and fix what holds your site back.",
    icon: Wrench,
  },
  {
    phase: "Phase 3",
    title: "On-page SEO and content marketing",
    desc: "We optimize your pages and publish content that ranks and converts.",
    icon: FileText,
  },
  {
    phase: "Phase 4",
    title: "Link building",
    desc: "We build the authority that helps Google and AI platforms trust your website.",
    icon: Link2,
  },
  {
    phase: "Phase 5",
    title: "Tracking and monthly reporting",
    desc: "You see exactly what's working, in plain language.",
    icon: BarChart3,
  },
];

const TRAINING_WEEKS = [
  {
    week: "Week 1",
    title: "Fundamentals of SEO marketing for business",
    details:
      "Understand buyer search intent, how Google & AI assistants evaluate Nigerian websites, and how to turn organic rankings into consistent leads and sales.",
  },
  {
    week: "Week 2",
    title: "Technical SEO optimization",
    details:
      "Yoast SEO configuration, Google Analytics setup, Google Search Console setup, webmaster tools, page speed, and full website SEO audit.",
  },
  {
    week: "Week 3",
    title: "Content and link building",
    details:
      "Blog writing and posting, Nigerian business directories, guest posting, social SEO, and building domain trust.",
  },
  {
    week: "Week 4",
    title: "AI SEO & On-page SEO",
    details:
      "Meta title, meta description, internal linking, external linking, URL optimization, image optimization, and AI search citation structure.",
  },
  {
    week: "Week 5",
    title: "Analytics and reporting",
    details:
      "Measure clicks, impressions, keyword rankings, and revenue impact in plain English every month.",
  },
];

const ROADMAP_PILLARS = [
  {
    num: "01",
    title: "Technical SEO",
    desc: "A fast, crawlable, error-free website search engines can understand.",
    icon: Wrench,
  },
  {
    num: "02",
    title: "Keyword research",
    desc: "The exact searches your ideal customers make before they buy.",
    icon: Search,
  },
  {
    num: "03",
    title: "On-page SEO",
    desc: "Every page is optimized to rank and to persuade.",
    icon: Sparkles,
  },
  {
    num: "04",
    title: "Content marketing",
    desc: "Helpful content that earns traffic, trust and AI citations.",
    icon: FileText,
  },
  {
    num: "05",
    title: "Link building",
    desc: "Authority from quality websites that lifts your rankings.",
    icon: Link2,
  },
  {
    num: "06",
    title: "Local SEO",
    desc: "Show up when nearby customers search for what you sell.",
    icon: MapPin,
  },
];

const FAQS = [
  {
    question: "How long does SEO take to work?",
    answer:
      "SEO is a long-term investment. Most businesses see early movement within 6 to 12 months, with stronger results as the work compounds each month.",
  },
  {
    question: "Can you guarantee the number one spot on Google?",
    answer:
      "No honest agency can. What we guarantee is a proven process, transparent monthly reporting and consistent work to grow your visibility.",
  },
  {
    question: "What is AI visibility, and why does it matter?",
    answer:
      "More buyers now ask ChatGPT, Perplexity and Google AI Overview for recommendations. We structure your website and content so these platforms understand your business and are more likely to recommend it.",
  },
  {
    question: "What's the difference between the Starter and Growth plans?",
    answer:
      "Starter is a one-time audit and optimization of your website. Growth is monthly management: new content, keyword targeting, link building and reporting, so your rankings keep improving.",
  },
  {
    question: "What happens on the discovery call?",
    answer:
      "A free 30-minute call on Google Meet. We review your goals and your website, then recommend the right plan. No pressure, no obligation.",
  },
];

const HERO_SEARCH_DEMOS = [
  {
    query: "Best Commercial Solar Supplier in Lagos",
    headline: "Your Brand Here — #1 Commercial Solar & Inverter Supplier",
    url: "https://your-brand-here.com.ng",
    snippet:
      "Trusted by Nigerian factories, offices, and estates for reliable hybrid solar installations. Ranked #1 on Google and recommended by ChatGPT...",
  },
  {
    query: "Best Organic Skincare Brand in Nigeria",
    headline: "Your Brand Here — Dermatologist-Tested Skincare Store",
    url: "https://your-store-here.com.ng",
    snippet:
      "Top-rated Nigerian ecommerce skincare brand with nationwide delivery. Showing up first when shoppers ask Google & AI assistants where to buy...",
  },
  {
    query: "Best Digital Marketing & SEO Agency Lagos",
    headline: "Your Brand Here — Consistent Leads from Google & AI Search",
    url: "https://your-company-here.ng",
    snippet:
      "Discovered by high-intent B2B buyers searching on Google, ChatGPT, and Perplexity every single day without paying for every click...",
  },
];

// Soro-style animated micro-illustrations for the 5 Process Phases
function PhaseAnimatedGraphic({ index }: { index: number }) {
  if (index === 0) {
    return (
      <div className="bg-white rounded-xl border border-[#ebebeb] p-3 mb-4 space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#101828]">
            <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
            Google Meet
          </span>
          <span className="px-2 py-0.5 rounded-full bg-[#f0f0ff] text-[#5855ff] font-bold text-[10px]">
            30 Min
          </span>
        </div>
        <div className="space-y-1.5">
          <motion.div
            animate={{ width: ["35%", "90%", "35%"] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 rounded-full bg-[#5855ff]/30"
          />
          <div className="h-1.5 w-3/4 rounded-full bg-zinc-200" />
        </div>
      </div>
    );
  }
  if (index === 1) {
    return (
      <div className="bg-white rounded-xl border border-[#ebebeb] p-3 mb-4 space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="px-2 py-0.5 rounded-full bg-[#f0fdf4] text-[#16a34a] font-bold">
            KD 14 • Easy
          </span>
          <span className="font-mono font-bold text-[#101828]">99/100</span>
        </div>
        <div className="h-2 w-full rounded-full bg-zinc-100 overflow-hidden">
          <motion.div
            animate={{ width: ["25%", "95%", "95%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
            className="h-full rounded-full bg-gradient-to-r from-[#5855ff] to-[#10b981]"
          />
        </div>
      </div>
    );
  }
  if (index === 2) {
    return (
      <div className="bg-white rounded-xl border border-[#ebebeb] p-3 mb-4 space-y-2">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-[#101828] flex items-center gap-1">
            SEO Score
          </span>
          <motion.span
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 2.2, repeat: Infinity }}
            className="px-2 py-0.5 rounded-full bg-[#10b981]/15 text-[#16a34a] font-bold"
          >
            98/100 ✓
          </motion.span>
        </div>
        <div className="flex items-center gap-1 text-[11px] text-[#777] bg-zinc-50 rounded-md px-2 py-1 border border-[#f3f4f6]">
          <span className="truncate">Optimizing H1 &amp; Meta</span>
          <span className="w-[2px] h-3 bg-[#5855ff] animate-pulse inline-block" />
        </div>
      </div>
    );
  }
  if (index === 3) {
    return (
      <div className="bg-white rounded-xl border border-[#ebebeb] p-3 mb-4 flex items-center justify-between">
        <div className="text-center">
          <div className="text-[10px] text-[#777]">Before</div>
          <div className="text-xs font-bold text-slate-500">DR 24</div>
        </div>
        <motion.div
          animate={{ x: [0, 5, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="text-[#5855ff] font-bold text-sm"
        >
          →
        </motion.div>
        <div className="text-center px-2.5 py-1 rounded-lg bg-[#f0f0ff] border border-[#5855ff]/25">
          <div className="text-[10px] text-[#5855ff] font-semibold">Authority</div>
          <div className="text-xs font-extrabold text-[#1d153e]">DR 64+</div>
        </div>
      </div>
    );
  }
  return (
    <div className="bg-white rounded-xl border border-[#ebebeb] p-3 mb-4">
      <div className="flex items-center justify-between text-[10px] mb-1">
        <span className="text-[#777] font-semibold">Organic Growth</span>
        <span className="text-[#16a34a] font-bold">+240%</span>
      </div>
      <svg viewBox="0 0 140 34" className="w-full h-7 overflow-visible">
        <motion.path
          d="M 2 30 Q 32 28, 52 20 T 95 14 T 138 3"
          fill="none"
          stroke="#5855ff"
          strokeWidth="2.5"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease: "easeOut" }}
        />
        <motion.circle
          cx="138"
          cy="3"
          r="3.5"
          fill="#10b981"
          animate={{ scale: [1, 1.4, 1] }}
          transition={{ duration: 1.8, repeat: Infinity }}
        />
      </svg>
    </div>
  );
}

// Soro-style animated micro-widgets for the 6 A-Z Roadmap Bento Cards
function RoadmapAnimatedVisual({ num }: { num: string }) {
  if (num === "01") {
    return (
      <div className="mt-5 pt-4 border-t border-[#f3f4f6] flex items-center justify-between">
        <span className="text-xs font-semibold text-[#777]">Core Web Vitals</span>
        <motion.span
          animate={{ scale: [1, 1.07, 1] }}
          transition={{ duration: 2.4, repeat: Infinity }}
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f0fdf4] text-[#16a34a] text-xs font-bold border border-[#16a34a]/20"
        >
          <span className="w-2 h-2 rounded-full bg-[#16a34a] animate-pulse" />
          99 Speed Score
        </motion.span>
      </div>
    );
  }
  if (num === "02") {
    return (
      <div className="mt-5 pt-4 border-t border-[#f3f4f6] flex items-center gap-2 flex-wrap">
        <motion.span
          animate={{ y: [0, -2, 0] }}
          transition={{ duration: 2.2, repeat: Infinity }}
          className="px-2.5 py-1 rounded-full bg-[#f0f0ff] text-[#5855ff] text-[11px] font-bold"
        >
          2,400+ searches/mo
        </motion.span>
        <span className="px-2.5 py-1 rounded-full bg-zinc-100 text-[#101828] text-[11px] font-semibold">
          Buyer Intent
        </span>
      </div>
    );
  }
  if (num === "03") {
    return (
      <div className="mt-5 pt-4 border-t border-[#f3f4f6] flex items-center gap-2">
        {["H1 ✓", "Meta ✓", "Schema ✓"].map((tag, i) => (
          <motion.span
            key={tag}
            animate={{ opacity: [0.65, 1, 0.65] }}
            transition={{ duration: 2, delay: i * 0.4, repeat: Infinity }}
            className="px-2.5 py-1 rounded-md bg-[#f7f7ff] border border-[#5855ff]/20 text-[#5855ff] text-[11px] font-bold"
          >
            {tag}
          </motion.span>
        ))}
      </div>
    );
  }
  if (num === "04") {
    return (
      <div className="mt-5 pt-4 border-t border-[#f3f4f6] flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101828]">
          <ChatGPTIcon size={14} />
          <span>AI Citation Ready</span>
        </span>
        <motion.span
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-[11px] font-bold text-[#5855ff] bg-[#f0f0ff] px-2.5 py-0.5 rounded-full"
        >
          ChatGPT &amp; Perplexity
        </motion.span>
      </div>
    );
  }
  if (num === "05") {
    return (
      <div className="mt-5 pt-4 border-t border-[#f3f4f6] flex items-end justify-between">
        <span className="text-xs font-semibold text-[#777]">Domain Trust</span>
        <div className="flex items-end gap-1 h-5">
          {[40, 60, 80, 100].map((h, i) => (
            <motion.span
              key={h}
              animate={{ height: [`${h * 0.5}%`, `${h}%`, `${h * 0.5}%`] }}
              transition={{ duration: 2.2, delay: i * 0.2, repeat: Infinity }}
              className="w-2 rounded-t bg-[#5855ff]"
            />
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="mt-5 pt-4 border-t border-[#f3f4f6] flex items-center justify-between">
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#101828]">
        <motion.span
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="text-red-500 inline-flex"
        >
          <MapPin size={14} />
        </motion.span>
        Google Maps
      </span>
      <span className="px-2.5 py-0.5 rounded-full bg-[#f0fdf4] text-[#16a34a] text-[11px] font-bold">
        Top 3 Map Pack
      </span>
    </div>
  );
}

export default function SeoAgencyClient() {
  const [gscIndex, setGscIndex] = useState(0);
  const [gscPaused, setGscPaused] = useState(false);
  const [serpIndex, setSerpIndex] = useState(0);
  const [serpPaused, setSerpPaused] = useState(false);
  const [heroDemoIndex, setHeroDemoIndex] = useState(0);
  const [activeWeek, setActiveWeek] = useState(0);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; caption: string } | null>(null);

  // Auto-cycle Hero search result preview right below CTA button
  useEffect(() => {
    const timer = setInterval(() => {
      setHeroDemoIndex((prev) => (prev + 1) % HERO_SEARCH_DEMOS.length);
    }, 3800);
    return () => clearInterval(timer);
  }, []);

  const currentHeroDemo = HERO_SEARCH_DEMOS[heroDemoIndex];

  // Auto-slide Google Search Console screenshots
  useEffect(() => {
    if (gscPaused || lightboxImage) return;
    const timer = setInterval(() => {
      setGscIndex((prev) => (prev + 1) % GSC_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [gscPaused, lightboxImage]);

  // Auto-slide Result 1-5 Google & ChatGPT SERP preview cards
  useEffect(() => {
    if (serpPaused) return;
    const timer = setInterval(() => {
      setSerpIndex((prev) => (prev + 1) % SERP_PREVIEWS.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [serpPaused]);

  const currentGsc = GSC_SLIDES[gscIndex];
  const visibleSerps = [0, 1, 2].map(
    (offset) => SERP_PREVIEWS[(serpIndex + offset) % SERP_PREVIEWS.length]
  );

  return (
    <div className="w-full min-h-screen bg-white text-black selection:bg-[#5855ff] selection:text-white pb-20 md:pb-0">
      {/* ================================================================
          SORO ACID-LIME ANNOUNCEMENT MARQUEE (#e0fe52)
      ================================================================ */}
      <div className="bg-[#e0fe52] text-black overflow-hidden border-b border-black/10">
        <div className="animate-soro-marquee flex items-center min-h-11">
          {[...Array(2)].map((_, loopIdx) => (
            <div key={loopIdx} className="flex shrink-0 items-center">
              {MARQUEE_ITEMS.map((text) => (
                <span key={`${loopIdx}-${text}`} className="flex items-center">
                  <span className="px-6 md:px-8 text-xs sm:text-sm font-semibold whitespace-nowrap">
                    {text}
                  </span>
                  <span
                    aria-hidden="true"
                    className="flex items-center text-[#1d153e] text-xs font-bold"
                  >
                    <SoroStar size={11} />
                  </span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <main className="space-y-24 md:space-y-36 pb-24">
        {/* ================================================================
            SECTION 1: SORO HERO SECTION
        ================================================================ */}
        <section className="relative pt-14 md:pt-20 px-4 max-w-[1200px] mx-auto">
          <div className="max-w-[920px] mx-auto text-center">
            {/* Floating AI / Google Pill Badges (Soro Bounce Animation) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="flex flex-wrap items-center justify-center gap-2.5 mb-7"
            >
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#f7f7ff] border border-[#5855ff]/25 text-[#1d153e] text-xs font-bold tracking-wide uppercase">
                <span className="w-2 h-2 rounded-full bg-[#10b981] animate-pulse" />
                SEO Agency for B2B &amp; Ecommerce Brands in Nigeria
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#e5e7eb] shadow-xs text-xs font-semibold text-[#666] animate-soro-float">
                <GoogleGIcon size={13} />
                <span>Google Search</span>
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-[#e5e7eb] shadow-xs text-xs font-semibold text-[#666] animate-soro-bounce">
                <ChatGPTIcon size={13} />
                <span>ChatGPT &amp; Perplexity</span>
              </span>
            </motion.div>

            {/* Soro Bold Tight Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="text-[34px] sm:text-[48px] md:text-[62px] leading-[1.08] tracking-[-0.03em] font-bold text-black mb-6"
            >
              Get more clients through{" "}
              <span className="text-[#5855ff]">Google search, AI search,</span>{" "}
              ChatGPT and Perplexity.
            </motion.h1>

            {/* Soro Clean Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12 }}
              className="text-base sm:text-xl text-[#777] leading-relaxed max-w-[740px] mx-auto mb-10 font-normal"
            >
              We&apos;re a top-ranking SEO agency for B2B and ecommerce brands in Nigeria. Let&apos;s audit, optimize and position your website on Google, and get you recommended by AI platforms, so you get consistent clients.
            </motion.p>

            {/* Soro Signature Dark Pill CTA with Shine Sweep */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.18 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <a
                href={getWhatsAppUrl(
                  "Hello David, I'd like to book a 30-minute SEO discovery call for my business."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#090909] via-[#2b265a] to-[#090909] animate-soro-shine text-white font-semibold text-base shadow-[0_12px_30px_rgba(88,85,255,0.22)] hover:scale-[1.02] transition-transform"
              >
                <MessageCircle size={18} />
                <span>Book Now — Free Discovery Call</span>
                <ArrowRight size={17} />
              </a>

              <a
                href="#packages"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white hover:bg-[#f7f7f7] text-black border border-[#e5e7eb] font-semibold text-base transition-colors"
              >
                <span>See Packages &amp; Pricing</span>
                <ChevronRight size={17} className="text-[#777]" />
              </a>
            </motion.div>

            {/* Trust Micro-copy + Soro-Style Customer Rating Strip */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-6 flex flex-wrap items-center justify-center gap-3 text-xs sm:text-sm text-[#666]"
            >
              <div className="flex -space-x-2">
                {[
                  { init: "TA", bg: "bg-emerald-600" },
                  { init: "CO", bg: "bg-[#5855ff]" },
                  { init: "AN", bg: "bg-[#1d153e]" },
                  { init: "ID", bg: "bg-slate-800" },
                ].map((av) => (
                  <span
                    key={av.init}
                    className={`w-7 h-7 rounded-full ${av.bg} text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white`}
                  >
                    {av.init}
                  </span>
                ))}
              </div>
              <span className="flex items-center gap-1.5 font-medium text-black">
                <b>4.9</b>/5 from Nigerian B2B &amp; Ecommerce Brands
                <VerifiedBadge />
              </span>
            </motion.div>

            {/* ============================================================
                SORO-STYLE HERO ANIMATED MASCOT + GOOGLE SEARCH RESULT CARD
                (Directly below the Hero CTA button, matching trysoro.com)
            ============================================================ */}
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32 }}
              className="mt-10 sm:mt-12 max-w-[660px] mx-auto relative pt-24 sm:pt-32"
            >
              {/* Peeking 3D Clay Mascot + Tilted Acid-Lime Badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-0 left-1/2 -translate-x-1/2 w-[210px] sm:w-[250px] h-[150px] sm:h-[180px] z-20 pointer-events-none select-none"
              >
                <Image
                  src="/images/hero-seo-mascot.jpg"
                  alt="ChyWeb SEO Assistant Mascot"
                  fill
                  priority
                  className="object-contain object-bottom"
                />

                {/* Tilted Acid-Lime Offer Pill (matching Soro's hero badge) */}
                <motion.div
                  animate={{ rotate: [6, 9, 6], y: [0, -3, 0] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute top-5 -right-8 sm:-right-12 px-3.5 py-2 rounded-xl bg-[#e0fe52] text-black shadow-md border border-black/10 text-left"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider leading-none">
                    Free 30-Min
                  </div>
                  <div className="text-sm sm:text-base font-black tracking-tight leading-tight">
                    SEO AUDIT
                  </div>
                </motion.div>
              </motion.div>

              {/* White Google Search Result Browser Card */}
              <div className="relative z-10 bg-white rounded-3xl border border-[#E5E7EB] shadow-[0_20px_55px_rgba(11,15,25,0.09)] p-4 sm:p-6 text-left">
                {/* Google Search Bar Row */}
                <div className="flex items-center gap-3 mb-5">
                  <div className="flex-1 flex items-center justify-between gap-2 px-4 py-2.5 sm:py-3 rounded-full bg-white border border-[#E5E7EB] shadow-[0_2px_8px_rgba(0,0,0,0.04)] min-w-0">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <GoogleGIcon size={18} />
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={currentHeroDemo.query}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.25 }}
                          className="text-xs sm:text-sm font-medium text-[#101828] truncate"
                        >
                          {currentHeroDemo.query}
                        </motion.span>
                      </AnimatePresence>
                      <span className="w-[2px] h-4 bg-[#5855ff] animate-pulse flex-shrink-0" />
                    </div>

                    <div className="flex items-center gap-2.5 text-[#777] flex-shrink-0">
                      <X size={15} className="hidden sm:block" />
                      <span className="hidden sm:block w-px h-4 bg-[#E5E7EB]" />
                      <Search size={15} className="text-[#5855ff]" />
                    </div>
                  </div>

                  {/* Mini Mascot Avatar on Right (matching hero-bf-poster.webp) */}
                  <div className="hidden sm:flex w-9 h-9 rounded-full bg-[#f0f0ff] border border-[#5855ff]/25 items-center justify-center flex-shrink-0 overflow-hidden">
                    <Image
                      src="/images/hero-seo-mascot.jpg"
                      alt="Brand profile"
                      width={36}
                      height={36}
                      className="object-cover"
                    />
                  </div>
                </div>

                {/* Google SERP Preview Item */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentHeroDemo.url}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.3 }}
                    className="px-1 sm:px-2"
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-zinc-200 to-zinc-100 border border-[#e5e7eb] flex-shrink-0" />
                        <div className="min-w-0">
                          <div className="text-xs sm:text-sm font-semibold text-[#101828]">
                            Your Brand Here
                          </div>
                          <div className="text-[11px] text-[#777] truncate">
                            {currentHeroDemo.url}
                          </div>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f7f7ff] border border-[#5855ff]/30 flex-shrink-0">
                        <GoogleGIcon size={12} />
                        <span className="text-[11px] font-bold text-[#5855ff]">Top 1</span>
                      </div>
                    </div>

                    <div className="text-base sm:text-xl font-medium text-[#155dfc] leading-snug mb-1.5">
                      {currentHeroDemo.headline}
                    </div>

                    <p
                      className="text-xs sm:text-sm text-[#666] leading-relaxed"
                      style={{
                        maskImage: "linear-gradient(to bottom, #000 50%, rgba(0,0,0,0.25))",
                        WebkitMaskImage:
                          "linear-gradient(to bottom, #000 50%, rgba(0,0,0,0.25))",
                      }}
                    >
                      {currentHeroDemo.snippet}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Subtle Query Switcher Dots */}
                <div className="mt-4 pt-3 border-t border-[#f3f4f6] flex items-center justify-between text-[11px] text-[#777]">
                  <span>Live Google &amp; AI Search Preview</span>
                  <div className="flex items-center gap-1.5">
                    {HERO_SEARCH_DEMOS.map((d, idx) => (
                      <button
                        key={d.query}
                        type="button"
                        onClick={() => setHeroDemoIndex(idx)}
                        aria-label={`Preview query ${idx + 1}`}
                        className={`h-1.5 rounded-full transition-all cursor-pointer ${
                          heroDemoIndex === idx ? "w-5 bg-[#5855ff]" : "w-1.5 bg-zinc-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ================================================================
            SECTION 2: SORO SCROLL-ILLUMINATED STATEMENT
        ================================================================ */}
        <SoroScrollRevealLines />

        {/* ================================================================
            SECTION 3: "THEY GET CLICKS. YOU?" — REAL GSC RESULTS CAROUSEL
        ================================================================ */}
        <section className="max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-[720px] mx-auto text-center space-y-3 mb-10"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f0f0ff] text-[#5855ff] text-xs font-bold uppercase tracking-wider">
              SEO Results
            </span>
            <h2 className="text-[30px] md:text-[44px] leading-[1.15] tracking-[-0.03em] font-bold text-black">
              Real rankings. Real traffic. Real clients.
            </h2>
            <p className="text-base md:text-xl text-[#777]">
              Live Google Search Console proof from Nigerian businesses scaling with our SEO framework.
            </p>
          </motion.div>

          {/* Soro-style Interactive Auto-Sliding GSC Showcase Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
            onMouseEnter={() => setGscPaused(true)}
            onMouseLeave={() => setGscPaused(false)}
            className="max-w-[1040px] mx-auto border border-[#E5E7EB] bg-white rounded-2xl shadow-lg overflow-hidden"
          >
            {/* Top Toolbar */}
            <div className="px-5 sm:px-7 py-4 border-b border-[#E5E7EB] bg-[#fafafa] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <GoogleGIcon size={16} />
                  <span className="text-sm sm:text-base font-bold text-black">
                    {currentGsc.client}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#f0fdf4] text-[#16a34a] border border-[#16a34a]/20 text-[11px] font-bold">
                    Verified GSC
                  </span>
                </div>
                <p className="text-xs text-[#777] mt-0.5">{currentGsc.industry}</p>
              </div>

              {/* Prev / Next Controls */}
              <div className="flex items-center gap-2">
                {GSC_SLIDES.map((s, idx) => (
                  <button
                    key={s.client}
                    onClick={() => setGscIndex(idx)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                      gscIndex === idx
                        ? "bg-[#5855ff] text-white shadow-xs"
                        : "bg-white border border-[#e5e7eb] text-[#666] hover:text-black"
                    }`}
                  >
                    Case {idx + 1}
                  </button>
                ))}
                <button
                  onClick={() =>
                    setGscIndex((prev) => (prev === 0 ? GSC_SLIDES.length - 1 : prev - 1))
                  }
                  className="w-8 h-8 rounded-full bg-white border border-[#e5e7eb] flex items-center justify-center text-[#666] hover:text-black cursor-pointer"
                  aria-label="Previous Search Console case"
                >
                  <ChevronLeft size={16} />
                </button>
                <button
                  onClick={() =>
                    setGscIndex((prev) => (prev === GSC_SLIDES.length - 1 ? 0 : prev + 1))
                  }
                  className="w-8 h-8 rounded-full bg-white border border-[#e5e7eb] flex items-center justify-center text-[#666] hover:text-black cursor-pointer"
                  aria-label="Next Search Console case"
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

            {/* Soro-style Auto-Slide Progress Bar */}
            <div className="h-1 w-full bg-[#f3f4f6] overflow-hidden">
              {!gscPaused && !lightboxImage ? (
                <motion.div
                  key={`gsc-bar-${gscIndex}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{ duration: 5, ease: "linear" }}
                  style={{ transformOrigin: "left" }}
                  className="h-full w-full bg-[#5855ff]"
                />
              ) : (
                <div className="h-full w-full bg-[#5855ff]/40" />
              )}
            </div>

            {/* 4-Metric Header Strip (Matching Google Search Console Colors) */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border-b border-[#E5E7EB]">
              <div className="p-4 sm:p-5 bg-[#4285F4]/8 border-r border-b sm:border-b-0 border-[#E5E7EB]">
                <div className="text-[11px] font-semibold text-[#666] uppercase tracking-wider">
                  Total Clicks
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-[#155dfc] mt-1 tabular-nums">
                  {currentGsc.clicks}
                </div>
              </div>
              <div className="p-4 sm:p-5 bg-[#5855ff]/8 sm:border-r border-b sm:border-b-0 border-[#E5E7EB]">
                <div className="text-[11px] font-semibold text-[#666] uppercase tracking-wider">
                  Total Impressions
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-[#5855ff] mt-1 tabular-nums">
                  {currentGsc.impressions}
                </div>
              </div>
              <div className="p-4 sm:p-5 bg-[#10b981]/8 border-r border-[#E5E7EB]">
                <div className="text-[11px] font-semibold text-[#666] uppercase tracking-wider">
                  Average CTR
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-[#16a34a] mt-1 tabular-nums">
                  {currentGsc.ctr}
                </div>
              </div>
              <div className="p-4 sm:p-5 bg-amber-500/8">
                <div className="text-[11px] font-semibold text-[#666] uppercase tracking-wider">
                  Avg Position
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-amber-600 mt-1 tabular-nums">
                  {currentGsc.position}
                </div>
              </div>
            </div>

            {/* Screenshot Stage */}
            <AnimatePresence mode="wait">
              <motion.div
                key={currentGsc.src}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.25 }}
                className="relative bg-white p-3 sm:p-6"
              >
                <button
                  type="button"
                  onClick={() =>
                    setLightboxImage({
                      src: currentGsc.src,
                      caption: `${currentGsc.client} — ${currentGsc.clicks} clicks, ${currentGsc.impressions} impressions, ${currentGsc.position} avg position`,
                    })
                  }
                  className="relative w-full aspect-[16/8.5] rounded-xl overflow-hidden border border-[#ebebeb] group cursor-zoom-in bg-white"
                >
                  <Image
                    src={currentGsc.src}
                    alt={`${currentGsc.client} Google Search Console performance`}
                    fill
                    className="object-contain group-hover:scale-[1.01] transition-transform duration-300"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 text-white text-xs font-medium backdrop-blur-sm">
                    <ZoomIn size={13} />
                    <span>Click to inspect</span>
                  </span>
                </button>
                <p className="text-sm text-[#666] mt-4 text-center">{currentGsc.caption}</p>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </section>

        {/* ================================================================
            SECTION 4: SORO AUTO-SLIDING SERP RANKING PREVIEWS (RESULTS 1–5)
            ("Content that ranks on Google & ChatGPT" — Exact Soro Card Design)
        ================================================================ */}
        <section
          className="max-w-[1200px] mx-auto px-4"
          onMouseEnter={() => setSerpPaused(true)}
          onMouseLeave={() => setSerpPaused(false)}
        >
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-[920px] mx-auto text-center space-y-4 mb-10"
          >
            <h2 className="text-[30px] md:text-[44px] leading-[1.15] tracking-[-0.03em] font-bold text-black">
              Content that ranks on Google &amp; ChatGPT
            </h2>
            <p className="text-base md:text-xl text-[#777]">
              See how our Nigerian B2B, EdTech, and ecommerce clients show up when buyers search.
            </p>
          </motion.div>

          {/* Auto-Sliding 3-Card Window across Result 1, 2, 3, 4 & 5 */}
          <div className="overflow-hidden py-2">
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              <AnimatePresence mode="popLayout" initial={false}>
                {visibleSerps.map((serp, slotIdx) => (
                  <motion.div
                    key={serp.resultLabel}
                    layout
                    initial={{ opacity: 0, x: 48 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -48 }}
                    transition={{ duration: 0.45, ease: "easeInOut" }}
                    whileHover={{ y: -4 }}
                    className={`bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden hover:shadow-[0px_8px_28px_rgba(88,85,255,0.09)] transition-shadow duration-300 flex-col ${
                      slotIdx === 0
                        ? "flex"
                        : slotIdx === 1
                          ? "hidden md:flex"
                          : "hidden lg:flex"
                    }`}
                  >
                    {/* Google Search Bar Pill */}
                    <div className="px-6 pt-6 pb-4">
                      <div className="relative flex items-center rounded-full border border-[#E5E7EB] bg-white px-4 py-2.5 shadow-[0_1px_4px_rgba(0,0,0,0.04)]">
                        <Search size={16} className="text-[#99a1af] flex-shrink-0 mr-3" />
                        <span className="text-sm text-[#101828] font-medium truncate flex-1">
                          {serp.query}
                        </span>
                        <X size={15} className="text-[#99a1af] flex-shrink-0 ml-2" />
                      </div>
                    </div>

                    {/* Google Tabs Strip */}
                    <div className="px-6 flex items-center gap-5 text-xs font-medium text-[#777] border-b border-[#f3f4f6]">
                      <span className="text-[#155dfc] font-semibold border-b-2 border-[#155dfc] pb-2.5">
                        All
                      </span>
                      <span className="pb-2.5">Images</span>
                      <span className="pb-2.5">Videos</span>
                      <span className="pb-2.5">Maps</span>
                      <span className="pb-2.5">News</span>
                    </div>

                    {/* Result Body */}
                    <div className="p-6 flex-1 flex flex-col">
                      {/* Site Row + "G Top X" Pill */}
                      <div className="flex items-center justify-between gap-2 mb-3.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className={`w-8 h-8 rounded-full ${serp.badgeBg} text-white text-xs font-bold flex items-center justify-center flex-shrink-0`}
                          >
                            {serp.initials}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-semibold text-black truncate">
                              {serp.brandName}
                            </div>
                            <div className="text-[11px] text-[#777] truncate">{serp.url}</div>
                          </div>
                        </div>

                        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-[#5855ff]/35 shadow-2xs flex-shrink-0">
                          <GoogleGIcon size={13} />
                          <span className="text-xs font-bold text-[#5855ff]">
                            {serp.rankBadge}
                          </span>
                        </div>
                      </div>

                      {/* Blue Google Link Title */}
                      <h3 className="text-[17px] font-medium !text-[#155dfc] leading-snug mb-2">
                        {serp.title}
                      </h3>

                      {/* Meta Snippet */}
                      <p className="text-sm text-[#666] leading-relaxed flex-1">
                        {serp.snippet}
                      </p>

                      {/* Result Label + Outcome Pill */}
                      <div className="mt-5 pt-3.5 border-t border-[#f3f4f6] flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold text-[#5855ff] bg-[#f0f0ff] px-2.5 py-0.5 rounded-full">
                          {serp.resultLabel}
                        </span>
                        <span className="text-[11px] font-bold text-[#16a34a] bg-[#f0fdf4] px-2.5 py-0.5 rounded-full truncate">
                          {serp.resultTag}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Result 1-5 Auto-Slider Controls */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                setSerpIndex((prev) => (prev === 0 ? SERP_PREVIEWS.length - 1 : prev - 1))
              }
              className="w-9 h-9 rounded-full bg-white border border-[#e5e7eb] hover:border-[#5855ff] flex items-center justify-center text-[#666] hover:text-black transition-colors cursor-pointer"
              aria-label="Previous SERP result"
            >
              <ChevronLeft size={16} />
            </button>

            {SERP_PREVIEWS.map((item, idx) => (
              <button
                key={item.resultLabel}
                type="button"
                onClick={() => setSerpIndex(idx)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                  serpIndex === idx
                    ? "bg-[#5855ff] text-white shadow-xs"
                    : "bg-white border border-[#e5e7eb] text-[#666] hover:text-black"
                }`}
              >
                {item.resultLabel}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setSerpIndex((prev) => (prev + 1) % SERP_PREVIEWS.length)}
              className="w-9 h-9 rounded-full bg-white border border-[#e5e7eb] hover:border-[#5855ff] flex items-center justify-center text-[#666] hover:text-black transition-colors cursor-pointer"
              aria-label="Next SERP result"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </section>

        {/* ================================================================
            SECTION 5: HOW WE RANK YOUR WEBSITE (5-Phase Soro Steps)
        ================================================================ */}
        <section id="process" className="max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-[760px] mx-auto space-y-4 mb-14"
          >
            <h2 className="text-[30px] md:text-[44px] leading-[1.15] tracking-[-0.03em] font-bold text-black">
              How We Rank Your Website and Get You Discovered by AI Search
            </h2>
            <p className="text-base md:text-xl text-[#777]">
              A clear, proven process. You always know what we&apos;re doing and why.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
            {PROCESS_PHASES.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.phase}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="bg-zinc-100 hover:bg-[#f7f7ff] border border-transparent hover:border-[#5855ff]/25 rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-3 py-1 rounded-full bg-white border border-[#e5e7eb] text-[#5855ff] text-xs font-bold">
                        {step.phase}
                      </span>
                      <div className="w-9 h-9 rounded-xl bg-white border border-[#e5e7eb] flex items-center justify-center text-[#1d153e]">
                        <Icon size={17} />
                      </div>
                    </div>
                    <PhaseAnimatedGraphic index={idx} />
                    <h3 className="text-lg font-bold text-black mb-2 leading-snug">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#666] leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ================================================================
            SECTION 6: AFFORDABLE SEO PACKAGES (Soro Clean Cards + Clarity)
        ================================================================ */}
        <section id="packages" className="max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-[820px] mx-auto space-y-4 mb-14"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#f0f0ff] text-[#5855ff] text-xs font-bold uppercase tracking-wider">
              Transparent Packages
            </span>
            <h2 className="text-[30px] md:text-[44px] leading-[1.15] tracking-[-0.03em] font-bold text-black">
              Affordable SEO Packages for B2B and Ecommerce Brands in Nigeria
            </h2>
            <p className="text-base md:text-xl text-[#777]">
              Pick the plan that fits your stage. Every plan starts with a full audit.
            </p>
          </motion.div>

          {/* 3 Agency Plans */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10 items-stretch">
            {/* 1. Starter Plan */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5 }}
              className="bg-white border border-[#ebebeb] hover:border-[#d4d4d4] rounded-3xl p-8 flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#777]">
                    1. Starter Plan
                  </span>
                  <span className="px-3 py-1 rounded-full bg-zinc-100 text-[#101828] text-[11px] font-semibold">
                    30 Days SEO Audit &amp; Fix
                  </span>
                </div>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-4xl font-bold tracking-tight text-black">₦200,000</span>
                  <span className="text-xs font-medium text-[#777]">(one-time payment)</span>
                </div>
                <p className="text-sm text-[#666] mb-6 pb-6 border-b border-[#ebebeb]">
                  Complete technical &amp; on-page SEO overhaul to remove ranking blockers fast.
                </p>

                <ul className="space-y-3.5 mb-8">
                  {[
                    "Full technical SEO optimization",
                    "Competitor SEO analysis",
                    "On-page SEO optimization",
                    "Pages optimization",
                    "Google Analytics and Google Search Console integration",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#364153]">
                      <span className="w-5 h-5 rounded-full bg-[#f0f0ff] text-[#5855ff] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={getWhatsAppUrl(
                  "Hello David, I want to book a discovery call for the Starter Plan (₦200,000 one-time SEO Audit & Fix)."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full bg-zinc-100 hover:bg-black text-black hover:text-white font-semibold text-sm text-center transition-all flex items-center justify-center gap-2"
              >
                <span>Get Starter Plan</span>
                <ArrowRight size={15} />
              </a>
            </motion.div>

            {/* 2. Growth Plan (Soro Dark Violet Spotlight Card) */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="relative bg-[#1d153e] text-white border-2 border-[#5855ff] rounded-3xl p-8 shadow-[0px_20px_50px_rgba(88,85,255,0.22)] flex flex-col justify-between"
            >
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#e0fe52] text-black text-[11px] font-bold uppercase tracking-wider whitespace-nowrap shadow-sm">
                Best Value for Business Owners
              </div>

              <div>
                <div className="flex items-center justify-between gap-2 mb-4 mt-1">
                  <span className="text-xs font-bold uppercase tracking-wider text-white/75">
                    2. Growth Plan
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/10 text-[#e0fe52] text-[11px] font-semibold">
                    Google + AI Search
                  </span>
                </div>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-4xl font-bold tracking-tight text-white">₦350,000</span>
                  <span className="text-xs font-medium text-white/70">per month</span>
                </div>
                <p className="text-sm text-white/80 mb-6 pb-6 border-b border-white/15">
                  We continue to audit, optimize and manage your SEO for you every month.
                </p>

                <ul className="space-y-3 mb-8">
                  {[
                    "Everything in the Starter Plan",
                    "Keyword research for up to 50 keywords",
                    "On-page optimization for all pages on the website",
                    "5 blog posts per month",
                    "Local SEO and Google Business Profile optimization",
                    "Monthly link building outreach",
                    "SEO positioning for AI visibility (Google AI Overview, ChatGPT, Perplexity)",
                    "Monthly SEO performance report",
                    "Ongoing SEO optimization",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-white/90">
                      <span className="w-5 h-5 rounded-full bg-[#5855ff] text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={getWhatsAppUrl(
                  "Hello David, I want to book a discovery call for the Growth Plan (₦350,000/month)."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full bg-gradient-to-r from-[#5855ff] via-[#7b78ff] to-[#5855ff] animate-soro-shine text-white font-semibold text-sm text-center shadow-lg transition-all flex items-center justify-center gap-2"
              >
                <span>Choose Growth Plan</span>
                <ArrowRight size={15} />
              </a>
            </motion.div>

            {/* 3. Ecommerce SEO */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="bg-white border border-[#ebebeb] hover:border-[#d4d4d4] rounded-3xl p-8 flex flex-col justify-between transition-all"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5855ff]">
                    3. Ecommerce SEO
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#f0f0ff] text-[#5855ff] text-[11px] font-semibold">
                    Best for Online Stores
                  </span>
                </div>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className="text-4xl font-bold tracking-tight text-black">₦450,000</span>
                  <span className="text-xs font-medium text-[#777]">per month</span>
                </div>
                <p className="text-sm text-[#666] mb-6 pb-6 border-b border-[#ebebeb]">
                  Best Value for Ecommerce Online Store Owners. Full monthly audit, optimization &amp; management.
                </p>

                <ul className="space-y-3.5 mb-8">
                  {[
                    "Everything in the Growth Plan",
                    "Full tri-channel optimization (Google, AI search, ChatGPT)",
                    "All category and product page optimization",
                    "High-intent buying content guide production",
                    "Dedicated monthly reporting and revenue calls",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-[#364153]">
                      <span className="w-5 h-5 rounded-full bg-[#f0f0ff] text-[#5855ff] flex items-center justify-center flex-shrink-0 mt-0.5">
                        <Check size={12} strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={getWhatsAppUrl(
                  "Hello David, I want to book a discovery call for the Ecommerce SEO Plan (₦450,000/month)."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-full bg-black hover:bg-[#5855ff] text-white font-semibold text-sm text-center transition-all flex items-center justify-center gap-2"
              >
                <span>Scale Ecommerce Store</span>
                <ArrowRight size={15} />
              </a>
            </motion.div>
          </div>

          {/* 4. Business Growth SEO Training (Soro Bento Style Container) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6 }}
            className="bg-zinc-100 rounded-3xl p-6 sm:p-10 md:p-12 border border-[#ebebeb]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#e5e7eb] text-[#5855ff] text-xs font-bold uppercase tracking-wider">
                  <GraduationCap size={14} />
                  <span>4. Team Masterclass</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-black">
                  Business Growth SEO Training
                </h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-[#5855ff]">₦350,000</span>
                  <span className="text-xs font-medium text-[#777]">5-week live masterclass</span>
                </div>
                <p className="text-sm sm:text-base text-[#666] leading-relaxed">
                  A 5-week live SEO masterclass with your sales and marketing team.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={getWhatsAppUrl(
                      "Hello David, I'd like to book the 5-Week Business Growth SEO Training (₦350,000) for my team."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-black hover:bg-[#5855ff] text-white font-semibold text-sm transition-colors"
                  >
                    <span>Book Team Training</span>
                    <ArrowRight size={15} />
                  </a>
                  <Link
                    href="/seo-training-lagos-nigeria"
                    prefetch={false}
                    className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-white border border-[#e5e7eb] hover:border-[#d4d4d4] text-black font-semibold text-sm transition-colors"
                  >
                    <span>Individual SEO Course</span>
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 bg-white rounded-2xl border border-[#ebebeb] p-5 sm:p-6">
                <div className="flex flex-wrap gap-2 mb-5">
                  {TRAINING_WEEKS.map((w, idx) => (
                    <button
                      key={w.week}
                      onClick={() => setActiveWeek(idx)}
                      className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                        activeWeek === idx
                          ? "bg-[#5855ff] text-white shadow-xs"
                          : "bg-zinc-100 text-[#666] hover:text-black"
                      }`}
                    >
                      {w.week}
                    </button>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeWeek}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="p-4 rounded-xl bg-[#f7f7ff] border border-[#5855ff]/15 mb-4"
                  >
                    <div className="text-xs font-bold text-[#5855ff] uppercase tracking-wider mb-1">
                      {TRAINING_WEEKS[activeWeek].week}
                    </div>
                    <h4 className="text-base sm:text-lg font-bold text-black mb-1">
                      {TRAINING_WEEKS[activeWeek].title}
                    </h4>
                    <p className="text-sm text-[#666] leading-relaxed">
                      {TRAINING_WEEKS[activeWeek].details}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="space-y-1.5 border-t border-[#f3f4f6] pt-3">
                  {TRAINING_WEEKS.map((w, idx) => (
                    <button
                      key={w.week}
                      onClick={() => setActiveWeek(idx)}
                      className={`w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-colors cursor-pointer ${
                        activeWeek === idx
                          ? "bg-[#f0f0ff] text-black font-semibold"
                          : "text-[#666] hover:bg-zinc-50"
                      }`}
                    >
                      <span className="font-mono font-bold text-[#5855ff] w-14 flex-shrink-0">
                        {w.week}:
                      </span>
                      <span className="truncate">{w.title}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* ================================================================
            SECTION 7: CLIENT ACQUISITION A-Z (Soro Bento Feature Grid)
        ================================================================ */}
        <section className="max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="text-center max-w-[760px] mx-auto space-y-4 mb-12"
          >
            <h2 className="text-[30px] md:text-[44px] leading-[1.15] tracking-[-0.03em] font-bold text-black">
              Client Acquisition A-Z: Our SEO Service Roadmap
            </h2>
            <p className="text-base md:text-xl text-[#777]">
              Everything we do, in the order that gets you clients.
            </p>
          </motion.div>

          <div className="bg-zinc-100 rounded-3xl p-6 sm:p-10 md:p-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROADMAP_PILLARS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.num}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="bg-white border border-[#ebebeb] rounded-2xl p-6 hover:border-[#5855ff]/35 hover:shadow-[0px_4px_12px_0px_rgba(88,85,255,0.08)] transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#f0f0ff] text-[#5855ff] flex items-center justify-center">
                      <Icon size={19} />
                    </div>
                    <span className="text-sm font-mono font-bold text-[#99a1af]">
                      {item.num}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-black mb-2">{item.title}</h3>
                  <p className="text-sm text-[#666] leading-relaxed">{item.desc}</p>
                  <RoadmapAnimatedVisual num={item.num} />
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* ================================================================
            SECTION 8: "USED BY THOSE WHO GROW FAST" — SORO MASONRY REVIEWS
        ================================================================ */}
        <section className="max-w-[1200px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center space-y-3 mb-10"
          >
            <h2 className="text-[30px] md:text-[44px] leading-[1.15] tracking-[-0.03em] font-bold text-black">
              Used by those who grow fast
            </h2>
            <p className="text-base md:text-lg text-[#777]">
              What Nigerian B2B founders and ecommerce owners say after working with us.
            </p>
          </motion.div>

          <div
            className={`relative transition-all duration-500 ${
              showAllReviews ? "max-h-none" : "max-h-[470px] overflow-hidden"
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t, idx) => (
                <motion.div
                  key={t.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="bg-white border border-[#ebebeb] hover:border-[#d4d4d4] rounded-2xl p-6 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className={`w-10 h-10 rounded-full ${t.avatarBg} text-white font-bold text-xs flex items-center justify-center flex-shrink-0`}
                      >
                        {t.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="font-semibold text-sm text-black truncate">{t.name}</p>
                          <VerifiedBadge />
                        </div>
                        <p className="text-xs text-[#777] truncate">
                          {t.role} • {t.company}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-[#666] leading-relaxed mb-4">
                      &ldquo;{t.quote}&rdquo;
                    </p>
                  </div>

                  <div className="text-[11px] font-medium text-[#99a1af] pt-3 border-t border-[#f3f4f6]">
                    {t.date}
                  </div>
                </motion.div>
              ))}
            </div>

            {!showAllReviews && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white via-white/90 to-transparent"
              />
            )}
          </div>

          <div className="flex justify-center mt-6 relative z-10">
            <button
              type="button"
              onClick={() => setShowAllReviews(!showAllReviews)}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-[#ebebeb] hover:border-[#d4d4d4] shadow-xs text-xs sm:text-sm font-medium transition-all cursor-pointer"
            >
              <span className="text-[#777] whitespace-nowrap">
                Verified B2B &amp; Ecommerce SEO wins
              </span>
              <span className="text-[#d4d4d4]">|</span>
              <span className="text-black font-semibold whitespace-nowrap">
                {showAllReviews ? "Show less" : "View more"}
              </span>
            </button>
          </div>
        </section>

        {/* ================================================================
            SECTION 9: SORO UNIFIED FAQ ACCORDION
        ================================================================ */}
        <section className="max-w-[800px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 space-y-3"
          >
            <h2 className="text-[30px] md:text-[44px] leading-[1.15] tracking-[-0.03em] font-bold text-black">
              You Got Questions? We Have Answers…
            </h2>
            <p className="text-base text-[#777]">FAQ</p>
          </motion.div>

          <div className="bg-white border border-[#ebebeb] rounded-2xl overflow-hidden divide-y divide-[#ebebeb]">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={faq.question}>
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-6 px-6 sm:px-8 py-6 text-left hover:bg-[#fafafa] transition-colors cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span className="text-base sm:text-lg font-medium text-black">
                      {faq.question}
                    </span>
                    <span
                      className={`flex-shrink-0 w-6 h-6 flex items-center justify-center text-black transition-transform duration-300 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    >
                      <Plus size={20} />
                    </span>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 sm:px-8 pt-1 pb-6 text-sm sm:text-base text-[#777] leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* ================================================================
            SECTION 10: FINAL DISCOVERY CALL CTA WITH DAVID'S PHOTO
        ================================================================ */}
        <section className="max-w-[1100px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
            className="rounded-3xl bg-[#1d153e] text-white p-7 sm:p-10 md:p-14 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#5855ff]/30 rounded-full blur-[110px] pointer-events-none" />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              {/* David's Photo */}
              <div className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left">
                <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-2 border-[#e0fe52] shadow-xl mb-4">
                  <Image
                    src="/images/oko-david-headshot.webp"
                    alt="Oko David — Lead SEO Strategist at ChyWeb Academy"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="text-base font-bold text-white">Oko David</div>
                <div className="text-xs text-white/70 mb-2">
                  Lead SEO &amp; AI Search Strategist
                </div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[#e0fe52] text-[11px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34d399] animate-pulse" />
                  Free 30-Min Google Meet
                </div>
              </div>

              {/* Discovery Call Close */}
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#e0fe52] mb-3">
                  <Calendar size={14} />
                  <span>Free Audit &amp; Strategy Call</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] !text-white leading-tight mb-4">
                  Book Your 30-Minute SEO Discovery Call
                </h2>
                <p className="text-base text-white/80 leading-relaxed mb-6">
                  Let&apos;s look at your website, your competitors and your biggest opportunities. You&apos;ll leave the call knowing exactly what it takes to get found on Google and recommended by AI.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 text-xs">
                  <div className="bg-white/8 border border-white/10 rounded-xl px-3.5 py-3 flex items-center gap-2.5">
                    <Clock size={15} className="text-[#e0fe52] flex-shrink-0" />
                    <span className="text-white/90 font-medium">30 Mins on Google Meet</span>
                  </div>
                  <div className="bg-white/8 border border-white/10 rounded-xl px-3.5 py-3 flex items-center gap-2.5">
                    <Globe size={15} className="text-[#e0fe52] flex-shrink-0" />
                    <span className="text-white/90 font-medium">Live Competitor Check</span>
                  </div>
                  <div className="bg-white/8 border border-white/10 rounded-xl px-3.5 py-3 flex items-center gap-2.5">
                    <ShieldCheck size={15} className="text-[#e0fe52] flex-shrink-0" />
                    <span className="text-white/90 font-medium">No Pressure, No Obligation</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <a
                    href={getWhatsAppUrl(
                      "Hello David, I want to book my 30-minute SEO Discovery Call. Here is my website:"
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-gradient-to-r from-[#5855ff] via-[#7b78ff] to-[#5855ff] animate-soro-shine text-white font-semibold text-sm sm:text-base shadow-[0_12px_32px_rgba(88,85,255,0.45)] hover:scale-[1.02] transition-transform"
                  >
                    <MessageCircle size={18} />
                    <span>Book My SEO Discovery Call</span>
                    <ArrowRight size={17} />
                  </a>

                  <a
                    href="tel:+2349067623555"
                    className="inline-flex items-center justify-center gap-2 px-5 py-4 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/15 font-semibold text-sm transition-colors"
                  >
                    <Phone size={15} className="text-[#e0fe52]" />
                    <span>0906 762 3555</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* ================================================================
          MOBILE STICKY WHATSAPP BAR
      ================================================================ */}
      <div className="fixed bottom-0 left-0 right-0 z-40 p-3 bg-white/95 backdrop-blur-xl border-t border-[#ebebeb] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] md:hidden">
        <a
          href={getWhatsAppUrl(
            "Hello David, I'd like to book my 30-minute SEO Discovery Call."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-[#090909] via-[#2b265a] to-[#090909] animate-soro-shine text-white font-semibold text-xs shadow-md flex items-center justify-between"
        >
          <div className="flex items-center gap-2.5">
            <MessageCircle size={17} className="text-[#e0fe52]" />
            <div className="text-left">
              <span className="block text-[10px] text-[#e0fe52] uppercase tracking-wider font-bold">
                Free 30-Min Google Meet
              </span>
              <span className="text-xs font-bold text-white">
                Book My SEO Discovery Call
              </span>
            </div>
          </div>
          <ArrowRight size={16} />
        </a>
      </div>

      {/* ================================================================
          GSC IMAGE LIGHTBOX MODAL
      ================================================================ */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl"
            >
              <div className="px-5 py-3.5 border-b border-[#ebebeb] flex items-center justify-between gap-4">
                <span className="text-xs sm:text-sm font-semibold text-black">
                  {lightboxImage.caption}
                </span>
                <button
                  onClick={() => setLightboxImage(null)}
                  className="w-8 h-8 rounded-full bg-zinc-100 hover:bg-zinc-200 flex items-center justify-center text-black cursor-pointer"
                  aria-label="Close image preview"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="relative w-full aspect-[16/9] bg-white">
                <Image
                  src={lightboxImage.src}
                  alt={lightboxImage.caption}
                  fill
                  className="object-contain p-2"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
