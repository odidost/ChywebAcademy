"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  Clock,
  Globe,
  Layers,
  Megaphone,
  MessageCircle,
  Monitor,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Target,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import AutomatedRevenueSystems from "@/components/AutomatedRevenueSystems";

const WHATSAPP_NUMBER = "2349067623555";

function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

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

function ChatGPTIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22.282 9.821a5.985 5.985 0 0 0-.516-4.91 6.046 6.046 0 0 0-6.51-2.9A6.065 6.065 0 0 0 4.981 4.18a5.985 5.985 0 0 0-3.998 2.9 6.046 6.046 0 0 0 .743 7.097 5.98 5.98 0 0 0 .51 4.911 6.051 6.051 0 0 0 6.515 2.9A5.985 5.985 0 0 0 13.26 24a6.056 6.056 0 0 0 5.772-4.206 5.99 5.99 0 0 0 3.997-2.9 6.056 6.056 0 0 0-.747-7.073zM13.26 22.43a4.476 4.476 0 0 1-2.876-1.04l.141-.081 4.779-2.758a.795.795 0 0 0 .392-.681v-6.737l2.02 1.168a.071.071 0 0 1 .038.052v5.583a4.504 4.504 0 0 1-4.494 4.494zM3.6 18.304a4.47 4.47 0 0 1-.535-3.014l.142.085 4.783 2.759a.771.771 0 0 0 .78 0l5.843-3.369v2.332a.08.08 0 0 1-.033.062L9.74 19.95a4.5 4.5 0 0 1-6.14-1.646zM2.34 7.896a4.485 4.485 0 0 1 2.366-1.973V11.6a.766.766 0 0 0 .388.676l5.815 3.355-2.02 1.168a.076.076 0 0 1-.071 0l-4.83-2.786A4.504 4.504 0 0 1 2.34 7.872zm16.597 3.855l-5.833-3.387L15.119 7.2a.076.076 0 0 1 .071 0l4.83 2.791a4.494 4.494 0 0 1-.676 8.105v-5.678a.79.79 0 0 0-.407-.667zm2.01-3.023l-.141-.085-4.774-2.782a.776.776 0 0 0-.785 0L9.409 9.23V6.897a.066.066 0 0 1 .028-.061l4.83-2.787a4.5 4.5 0 0 1 6.68 4.66zm-12.64 4.135l-2.02-1.164a.08.08 0 0 1-.038-.057V6.075a4.5 4.5 0 0 1 7.375-3.453l-.142.08L8.704 5.46a.795.795 0 0 0-.393.681zm1.097-2.365l2.602-1.5 2.607 1.5v2.999l-2.597 1.5-2.607-1.5Z" />
    </svg>
  );
}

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

function GrowthScrollStatement() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  const lines = [
    [
      { text: "Your", type: "word" },
      { text: "web", type: "web-icon" },
      { text: "website", type: "word" },
      { text: "turns", type: "word" },
      { text: "visitors", type: "word" },
      { text: "into", type: "word" },
      { text: "paying", type: "word" },
      { text: "customers.", type: "word" },
    ],
    [
      { text: "Your", type: "word" },
      { text: "google", type: "google-icon" },
      { text: "SEO", type: "word" },
      { text: "&", type: "word" },
      { text: "chatgpt", type: "chatgpt-icon" },
      { text: "AI", type: "word" },
      { text: "search", type: "word" },
      { text: "compound", type: "word" },
      { text: "every", type: "word" },
      { text: "month.", type: "word" },
    ],
    [
      { text: "Your", type: "word" },
      { text: "meta", type: "meta-icon" },
      { text: "Paid", type: "word" },
      { text: "Meta", type: "word" },
      { text: "Ads", type: "word" },
      { text: "capture", type: "word" },
      { text: "demand", type: "word" },
      { text: "today.", type: "word" },
    ],
  ];

  const totalTokens = lines.reduce((acc, l) => acc + l.length, 0);
  let cursor = 0;

  return (
    <section ref={containerRef} className="py-20 md:py-28 bg-white border-b border-[#ebebeb]">
      <div className="max-w-[820px] mx-auto px-4 space-y-8 md:space-y-12 text-center">
        {lines.map((line, lineIdx) => (
          <h2
            key={lineIdx}
            className="text-[24px] sm:text-[32px] md:text-[42px] leading-[1.28] font-bold tracking-[-0.03em] text-black flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1.5"
          >
            {line.map((token, tokIdx) => {
              const start = cursor / totalTokens;
              const end = Math.min(1, (cursor + 1.5) / totalTokens);
              cursor += 1;

              if (token.type === "web-icon") {
                return (
                  <ScrollWord key={tokIdx} progress={scrollYProgress} range={[start, end]}>
                    <span className="inline-flex items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-2xl bg-[#2258FF]/12 text-[#2258FF] border border-[#2258FF]/30 shadow-xs align-middle">
                      <Monitor size={20} />
                    </span>
                  </ScrollWord>
                );
              }
              if (token.type === "google-icon") {
                return (
                  <ScrollWord key={tokIdx} progress={scrollYProgress} range={[start, end]}>
                    <span className="inline-flex items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-2xl bg-[#F4F6FF] border border-[#2258FF]/20 shadow-xs align-middle">
                      <GoogleGIcon size={21} />
                    </span>
                  </ScrollWord>
                );
              }
              if (token.type === "chatgpt-icon") {
                return (
                  <ScrollWord key={tokIdx} progress={scrollYProgress} range={[start, end]}>
                    <span className="inline-flex items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-2xl bg-[#06D6A0]/15 text-[#059669] border border-[#06D6A0]/35 shadow-xs align-middle">
                      <ChatGPTIcon size={21} />
                    </span>
                  </ScrollWord>
                );
              }
              if (token.type === "meta-icon") {
                return (
                  <ScrollWord key={tokIdx} progress={scrollYProgress} range={[start, end]}>
                    <span className="inline-flex items-center justify-center w-9 h-9 md:w-11 md:h-11 rounded-2xl bg-[#312E60] text-[#D9FF3F] border border-[#4338CA]/40 shadow-xs align-middle">
                      <Megaphone size={19} />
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

const HERO_STATS = [
  { value: "30 mins", label: "FREE STRATEGY CALL", valueColor: "text-[#D9FF3F]", barColor: "bg-[#D9FF3F]" },
  { value: "3", label: "CORE SERVICES", valueColor: "text-[#06D6A0]", barColor: "bg-[#06D6A0]" },
  { value: "SEO + AEO", label: "SEARCH COVERAGE", valueColor: "text-[#7DD3FC]", barColor: "bg-[#38BDF8]" },
  { value: "Free", label: "AUDIT INCLUDED", valueColor: "text-[#D9FF3F]", barColor: "bg-[#06D6A0]" },
];

const WHAT_WE_DO_CARDS = [
  {
    title: "Web Design",
    desc: "Fast, mobile-first websites built to turn visitors into enquiries, bookings, and sales. Lead forms and trust signals designed in from day one.",
    tag: "99 Speed • Mobile-First",
    icon: Monitor,
    dark: false,
    iconBoxClass: "bg-[#2258FF]/12 text-[#2258FF]",
    tagClass: "bg-[#2258FF]/10 text-[#2258FF]",
    borderHoverClass: "border-[#2258FF]/20 hover:border-[#2258FF]/50 hover:shadow-[0_12px_30px_rgba(34,88,255,0.12)]",
  },
  {
    title: "SEO, AEO & AI Search",
    desc: "Ranked on Google and cited when customers ask ChatGPT, Gemini, and Google's AI Overview. Aimed at enquiries, not vanity traffic.",
    tag: "Google + AI Overview",
    icon: Search,
    dark: false,
    iconBoxClass: "bg-[#06D6A0]/15 text-[#059669]",
    tagClass: "bg-[#06D6A0]/15 text-[#047857]",
    borderHoverClass: "border-[#06D6A0]/25 hover:border-[#06D6A0]/60 hover:shadow-[0_12px_30px_rgba(6,214,160,0.14)]",
  },
  {
    title: "Paid Meta Ads",
    desc: "Facebook and Instagram campaigns built around one number: cost per qualified lead. Clear tracking and weekly optimization.",
    tag: "Cost Per Lead Focus",
    icon: Target,
    dark: false,
    iconBoxClass: "bg-[#4338CA]/12 text-[#4338CA]",
    tagClass: "bg-[#4338CA]/10 text-[#4338CA]",
    borderHoverClass: "border-[#4338CA]/20 hover:border-[#4338CA]/50 hover:shadow-[0_12px_30px_rgba(67,56,202,0.12)]",
  },
  {
    title: "Built to work together",
    desc: "Most agencies sell these separately. We run them as one growth system with one team and one report.",
    tag: "1 Team • 1 Report",
    icon: Layers,
    dark: true,
    iconBoxClass: "bg-white/15 text-[#D9FF3F]",
    tagClass: "bg-[#D9FF3F]/20 text-[#D9FF3F]",
    borderHoverClass: "border-[#4338CA]/60 shadow-[0_18px_42px_rgba(49,46,96,0.28)]",
  },
];

const MILESTONES = [
  {
    num: "MILESTONE 01",
    title: "Free 30-Minute Strategy Call",
    desc: "We learn your business and goals, confirm budget and timeline, and find your biggest opportunity.",
    status: "Discovery & Audit",
  },
  {
    num: "MILESTONE 02",
    title: "Audit, Strategy & Creative",
    desc: "We audit your site, rankings, and competitors, then write the copy and design the pages and ads.",
    status: "Roadmap & Copy",
  },
  {
    num: "MILESTONE 03",
    title: "Build & Launch",
    desc: "Website and SEO foundations go live, with campaigns set up inside your own Meta ad account.",
    status: "Full System Live",
  },
  {
    num: "MILESTONE 04",
    title: "Report, Optimize & Scale",
    desc: "We track enquiries and cost per lead, then put more budget behind the winners. Plain-language reports.",
    status: "Weekly Compounding",
  },
];

const WEB_PACKAGES = [
  {
    name: "Corporate / Business Website",
    price: "₦350,000",
    billing: "one-time payment",
    badge: null,
    bestValue: false,
    cta: "Get This Package",
    features: [
      "Mobile responsive website",
      "Basic SEO optimization",
      "Analytics tracking set up",
      "5 to 15 page website",
      "Lead capture form integrations",
    ],
  },
  {
    name: "Ecommerce Store",
    price: "₦600,000",
    billing: "one-time payment",
    badge: null,
    bestValue: false,
    cta: "Get This Package",
    features: [
      "WooCommerce (WordPress)",
      "Paystack, Flutterwave, bank transfer",
      "Inventory, shipping, promo codes",
      "Custom UI/UX and copywriting",
      "Email marketing automation",
      "Takes orders 24/7",
    ],
  },
  {
    name: "Website Redesign",
    price: "₦500,000",
    billing: "one-time payment",
    badge: null,
    bestValue: false,
    cta: "Get This Package",
    features: [
      "Full UX audit before redesign",
      "Content migration and URL redirects",
      "Basic SEO integration",
      "Content plan",
    ],
  },
  {
    name: "Web Design + Full-Service SEO",
    price: "₦700,000 / ₦900,000",
    billing: "business site / ecommerce site",
    badge: "BEST VALUE",
    bestValue: true,
    cta: "Claim the Best Value Package",
    features: [
      "Bonus: 6 months of free SEO management and maintenance",
      "On-page SEO for every page",
      "5 SEO blog posts per month",
      "Keyword research and local SEO",
      "AI visibility: AI Overview, ChatGPT, Perplexity",
      "Monthly performance reporting",
      "After 6 free months: ₦350,000/month",
    ],
  },
];

const SEO_PACKAGES = [
  {
    name: "Starter Plan",
    price: "₦200,000",
    billing: "one-time payment · 30-day audit and fix",
    badge: null,
    featured: false,
    cta: "Get the Starter Plan",
    features: [
      "Full technical SEO optimization",
      "Competitor SEO analysis",
      "On-page SEO optimization",
      "Google Analytics and Search Console set up",
    ],
  },
  {
    name: "Growth Plan",
    price: "₦350,000",
    billing: "per month · for business owners",
    badge: "MOST POPULAR",
    featured: true,
    cta: "Get the Growth Plan",
    features: [
      "Everything in Starter",
      "Keyword research, up to 50 keywords",
      "5 blog posts per month",
      "Local SEO and Google Business Profile",
      "Monthly link building outreach",
      "AI visibility: AI Overview, ChatGPT, Perplexity",
      "Monthly SEO performance report",
    ],
  },
  {
    name: "Ecommerce SEO",
    price: "₦450,000",
    billing: "per month · for online store owners",
    badge: null,
    featured: false,
    cta: "Get Ecommerce SEO",
    features: [
      "Everything in Growth",
      "Optimization across Google, AI Overview, and ChatGPT",
      "All category and product pages",
      "High-intent buying guide content",
      "Monthly reporting and revenue calls",
    ],
  },
];

const META_PACKAGES = [
  {
    name: "Audit",
    price: "₦50,000",
    billing: "one-time · find out what's wasting your budget",
    badge: null,
    featured: false,
    cta: "Book an Audit",
    features: [
      "Full Meta ads account audit",
      "Campaign and targeting review",
      "Competitor research",
      "Pixel, tracking and landing page review",
      "Clear action plan",
    ],
  },
  {
    name: "Setup",
    price: "₦100,000",
    billing: "one-time · built in 1 week, you run it",
    badge: null,
    featured: false,
    cta: "Get Setup",
    features: [
      "Everything in Audit",
      "Campaign setup",
      "Ad copy and creative direction",
      "Audience setup and conversion tracking",
      "7-day launch support",
    ],
  },
  {
    name: "Done for You",
    price: "₦200,000",
    billing: "per month · we manage everything",
    badge: "HIGHLY RECOMMENDED",
    featured: true,
    cta: "Get Done-for-You Ads",
    features: [
      "Everything in Setup",
      "Full hands-on management",
      "Ongoing budget optimisation",
      "Creative and copy testing",
      "Analytics dashboard",
      "Weekly campaign review",
    ],
  },
];

const WHY_CHOOSE_US = [
  {
    title: "We teach this for a living",
    desc: "We train marketers and business owners in SEO and digital marketing, so we work from the current playbook, not last year's.",
  },
  {
    title: "Built for AI search, not just Google",
    desc: "Customers now ask ChatGPT, Gemini, and Google's AI Overview before they click a link. Our SEO packages cover both.",
  },
  {
    title: "Website, SEO, and ads as one system",
    desc: "You don't juggle three vendors who never talk to each other. The site converts, SEO compounds, and ads bring enquiries now.",
  },
  {
    title: "Fixed prices, published up front",
    desc: 'Every package on this page has a price. No vague "contact us for a quote" gates before you know if we fit your budget.',
  },
  {
    title: "Reports you can actually read",
    desc: "We report on enquiries and cost per lead, in plain language, not a spreadsheet of impressions that says nothing about sales.",
  },
  {
    title: "A strategist, not a salesperson",
    desc: "Your free call is with Oko David, our Lead SEO & AI Search Strategist, who looks at your actual website and competitors.",
  },
];

const REVIEWS = [
  {
    name: "Tunde Adeyemi",
    company: "Foci Skills Academy",
    role: "Founder • EdTech",
    initials: "TA",
    avatarBg: "bg-emerald-600",
    quote:
      "Within 90 days of their technical cleanup and on-page overhaul, our Search Console impressions surged to 6.43K with a 5.5% CTR and 6.3 average position.",
    date: "Verified Client • Lagos",
  },
  {
    name: "Chinedu Okafor",
    company: "VoltGrid Energy Nigeria",
    role: "Managing Director • B2B Solar",
    initials: "CO",
    avatarBg: "bg-[#5855ff]",
    quote:
      "Our B2B buyers now find us on Google and mention discovering us via ChatGPT for commercial solar vendors in Lagos. Clear weekly reporting and real leads.",
    date: "Verified Client • Abuja",
  },
  {
    name: "Amaka Nwosu",
    company: "Zuri Botanicals",
    role: "Co-Founder • Ecommerce",
    initials: "AN",
    avatarBg: "bg-[#1d153e]",
    quote:
      "Combining our WooCommerce store upgrade with their SEO & Meta Ads brought 1.88M impressions and 7.51K organic clicks while lowering our ad cost per order.",
    date: "Verified Client • Lagos",
  },
  {
    name: "Ibrahim Danjuma",
    company: "SwiftHaul B2B Logistics",
    role: "Head of Growth • Logistics",
    initials: "ID",
    avatarBg: "bg-slate-800",
    quote:
      "Having one team handle the landing page speed, SEO rankings, and Meta retargeting turned our website into a predictable B2B lead machine.",
    date: "Verified Client • Port Harcourt",
  },
  {
    name: "Funke Olawale",
    company: "Maison Kemi Home",
    role: "Founder • Ecommerce Retail",
    initials: "FO",
    avatarBg: "bg-indigo-600",
    quote:
      "No vague quotes or vanity reports. Every naira we spent was tied to real enquiries and orders, with fixed pricing published right up front.",
    date: "Verified Client • Lagos",
  },
  {
    name: "Kelechi Eze",
    company: "ApexMed Supplies",
    role: "Marketing Lead • B2B Wholesale",
    initials: "KE",
    avatarBg: "bg-violet-600",
    quote:
      "Our 30-minute call with Oko David immediately uncovered technical bottlenecks and wasted Meta ad spend that paid for the fix in week one.",
    date: "Verified Client • Enugu",
  },
];

const FAQS = [
  {
    question: "Which service should I start with?",
    answer:
      "If your website is slow or outdated, start there, since SEO and ads both send traffic to it. If your site is solid, start SEO or Paid Meta Ads right away. The free call will show which gives the fastest return.",
  },
  {
    question: "How long before I see results?",
    answer:
      "Paid Meta Ads can bring enquiries within days. SEO typically takes 3 to 6 months to build traction, then keeps compounding. Many clients run both.",
  },
  {
    question: "Is ad spend included in the Paid Meta Ads packages?",
    answer:
      "No. Ad spend is paid directly to Meta. Our packages cover the audit, setup, or management, so your budget goes entirely into running the ads.",
  },
  {
    question: "What happens after the 6 free months of SEO?",
    answer:
      "In the Web Design + Full-Service SEO package, SEO management continues at ₦350,000 per month once the free period ends.",
  },
];

export default function HomePageClient() {
  const [pricingFilter, setPricingFilter] = useState<"all" | "web" | "seo" | "meta">("all");
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="w-full min-h-screen bg-white text-black selection:bg-[#5855ff] selection:text-white pb-20 md:pb-0">
      {/* ================================================================
          SECTION 1: ROYAL INDIGO HERO + 4 VIBRANT STATS
      ================================================================ */}
      <section className="relative bg-gradient-to-br from-[#312E60] via-[#3A357A] to-[#4338CA] text-white pt-16 pb-20 md:pt-24 md:pb-24 px-4 overflow-hidden">
        {/* Bright Ambient Cobalt, Mint & Acid-Lime Glows */}
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[780px] h-[380px] bg-[#2258FF]/35 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute top-1/3 -left-24 w-[340px] h-[340px] bg-[#06D6A0]/20 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-[360px] h-[360px] bg-[#D9FF3F]/15 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-[1140px] mx-auto relative z-10">
          <div className="max-w-[820px] mx-auto text-center">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/12 border border-white/25 backdrop-blur-md mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#06D6A0] animate-pulse" />
              <span className="text-[11px] sm:text-xs font-bold tracking-widest uppercase text-[#D9FF3F]">
                Digital Marketing Agency in Lagos, Nigeria
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="text-[36px] sm:text-[50px] md:text-[60px] leading-[1.08] tracking-[-0.03em] font-bold !text-white mb-6"
            >
              We Grow Nigerian Businesses with Web Design, SEO &amp; Paid Meta Ads
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-base sm:text-xl text-white/85 leading-relaxed max-w-[660px] mx-auto mb-9 font-normal"
            >
              We build the website, the search rankings, and the ads that turn customers searching for what you sell into paying customers.
            </motion.p>

            {/* Hero Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="flex flex-wrap items-center justify-center gap-4 mb-12"
            >
              <a
                href={getWhatsAppUrl(
                  "Hello David, I'd like to book my free 30-minute strategy call with ChyWeb Digital."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#2258FF] via-[#4F46E5] to-[#2258FF] animate-soro-shine text-white font-semibold text-sm sm:text-base shadow-[0_12px_32px_rgba(34,88,255,0.45)] hover:scale-[1.02] transition-transform"
              >
                <MessageCircle size={17} />
                <span>Book a Free Call</span>
                <ArrowRight size={16} />
              </a>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/12 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm sm:text-base transition-colors"
              >
                <span>See Our Services</span>
              </a>
            </motion.div>
          </div>

          {/* 4 PDF Hero Stat Boxes */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.22 }}
            className="grid grid-cols-2 lg:grid-cols-4 gap-4"
          >
            {HERO_STATS.map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl bg-white/[0.10] hover:bg-white/[0.16] border border-white/20 hover:border-[#D9FF3F]/50 p-5 sm:p-6 text-center backdrop-blur-sm transition-all"
              >
                <div className={`text-2xl sm:text-3xl font-extrabold tracking-tight mb-1.5 ${stat.valueColor}`}>
                  {stat.value}
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-white/80">
                  {stat.label}
                </div>
                <div className={`mt-3 h-1 w-9 mx-auto rounded-full ${stat.barColor}`} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: SCROLL-ILLUMINATED STATEMENT BAND
      ================================================================ */}
      <GrowthScrollStatement />

      {/* ================================================================
          SECTION 3: WHAT WE DO ("One system, not three disconnected vendors")
      ================================================================ */}
      <section id="services" className="py-20 md:py-24 bg-[#F4F6FF] border-b border-[#E2E8F0]">
        <div className="max-w-[1140px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="max-w-[740px] mx-auto text-center mb-12"
          >
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#2258FF] mb-2.5">
              What We Do
            </span>
            <h2 className="text-[30px] sm:text-[40px] leading-[1.15] tracking-[-0.03em] font-bold text-[#0b0f19] mb-3">
              One system, not three disconnected vendors
            </h2>
            <p className="text-base sm:text-lg text-[#4a5565]">
              The site converts, SEO compounds, and ads capture demand today.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {WHAT_WE_DO_CARDS.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.07 }}
                  whileHover={{ y: -4 }}
                  className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between text-center border transition-all ${
                    card.dark
                      ? `bg-gradient-to-br from-[#312E60] to-[#4338CA] text-white ${card.borderHoverClass}`
                      : `bg-white text-black ${card.borderHoverClass}`
                  }`}
                >
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 ${card.iconBoxClass}`}
                    >
                      <Icon size={21} />
                    </div>
                    <span
                      className={`text-[11px] font-bold px-3 py-1 rounded-full mb-4 ${card.tagClass}`}
                    >
                      {card.tag}
                    </span>

                    <h3
                      className={`text-xl font-bold mb-3 ${
                        card.dark ? "!text-white" : "text-[#0b0f19]"
                      }`}
                    >
                      {card.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        card.dark ? "text-white/85" : "text-[#4a5565]"
                      }`}
                    >
                      {card.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: HOW WE WORK (4 Milestones on Royal Indigo Gradient)
      ================================================================ */}
      <section id="process" className="relative py-20 md:py-24 bg-gradient-to-br from-[#312E60] via-[#3A357A] to-[#4338CA] text-white overflow-hidden">
        <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#06D6A0]/20 blur-[110px] rounded-full pointer-events-none" />
        <div className="max-w-[1140px] mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="max-w-[740px] mx-auto text-center mb-12"
          >
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#D9FF3F] mb-2.5">
              How We Work
            </span>
            <h2 className="text-[30px] sm:text-[40px] leading-[1.15] tracking-[-0.03em] font-bold !text-white mb-3">
              How we grow your business, step by step
            </h2>
            <p className="text-base sm:text-lg text-white/85">
              We plan, build, launch, and manage your website, SEO, and ads so you can focus on the customers who come in.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {MILESTONES.map((m, idx) => (
              <motion.div
                key={m.num}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="rounded-2xl bg-white/[0.10] hover:bg-white/[0.15] border border-white/20 hover:border-[#06D6A0]/60 p-6 flex flex-col justify-between text-center backdrop-blur-sm transition-all"
              >
                <div className="flex flex-col items-center">
                  <span className="text-[11px] font-extrabold uppercase tracking-widest text-[#D9FF3F] mb-2">
                    {m.num}
                  </span>
                  <span className="text-[10px] font-bold text-[#06D6A0] bg-[#06D6A0]/15 border border-[#06D6A0]/30 px-2.5 py-0.5 rounded-full mb-4">
                    {m.status}
                  </span>
                  <h3 className="text-lg font-bold !text-white mb-2.5 leading-snug">
                    {m.title}
                  </h3>
                  <p className="text-sm text-white/80 leading-relaxed">{m.desc}</p>
                </div>

                {/* Animated progress bar */}
                <div className="mt-6 h-1.5 w-full rounded-full bg-white/15 overflow-hidden">
                  <motion.div
                    initial={{ width: "0%" }}
                    whileInView={{ width: `${(idx + 1) * 25}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 + idx * 0.1 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#06D6A0] to-[#D9FF3F]"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 6: PRICING (WEB DESIGN, SEO & PAID META ADS PACKAGES)
      ================================================================ */}
      <section id="pricing" className="py-20 md:py-24 bg-[#F4F6FF] border-b border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto px-4 space-y-20">
          {/* Interactive Pricing Filter Bar */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#2258FF] mb-2">
                Pricing
              </span>
              <h2 className="text-[30px] sm:text-[42px] leading-[1.15] tracking-[-0.03em] font-bold text-[#0b0f19]">
                Fixed prices, published up front
              </h2>
            </div>

            <div className="inline-flex flex-wrap gap-2 bg-white p-1.5 rounded-full border border-[#E2E8F0] shadow-2xs">
              {[
                { id: "all", label: "All Packages" },
                { id: "web", label: "Web Design" },
                { id: "seo", label: "SEO" },
                { id: "meta", label: "Paid Meta Ads" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPricingFilter(tab.id as "all" | "web" | "seo" | "meta")}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    pricingFilter === tab.id
                      ? "bg-[#312E60] text-[#D9FF3F] shadow-xs"
                      : "text-[#64748b] hover:text-[#0b0f19]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 1. WEB DESIGN PACKAGES */}
          {(pricingFilter === "all" || pricingFilter === "web") && (
            <div>
              <div className="mb-10">
                <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0b0f19] mb-2">
                  Web design packages
                </h3>
                <p className="text-sm sm:text-base text-[#4a5565]">
                  One-time payments. Fixed prices. Pick the package that fits where your business is today.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
                {WEB_PACKAGES.map((pkg, idx) => (
                  <motion.div
                    key={pkg.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className={`rounded-2xl p-6 flex flex-col justify-between transition-all ${
                      pkg.bestValue
                        ? "bg-gradient-to-br from-[#312E60] to-[#4338CA] text-white border-2 border-[#06D6A0] shadow-[0_20px_48px_rgba(49,46,96,0.28)]"
                        : "bg-white text-black border border-[#E2E8F0] hover:border-[#2258FF]/45 hover:shadow-md"
                    }`}
                  >
                    <div>
                      {pkg.badge && (
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D9FF3F]/20 text-[10px] font-extrabold uppercase tracking-widest text-[#D9FF3F] mb-2.5">
                          {pkg.badge}
                        </span>
                      )}
                      <h4
                        className={`text-lg font-bold mb-3 leading-snug ${
                          pkg.bestValue ? "!text-white" : "text-[#0b0f19]"
                        }`}
                      >
                        {pkg.name}
                      </h4>
                      <div
                        className={`text-2xl sm:text-[26px] font-extrabold tracking-tight mb-1 ${
                          pkg.bestValue ? "text-white" : "text-[#0b0f19]"
                        }`}
                      >
                        {pkg.price}
                      </div>
                      <div
                        className={`text-xs mb-5 pb-5 border-b ${
                          pkg.bestValue
                            ? "text-white/75 border-white/20"
                            : "text-[#64748b] border-[#E2E8F0]"
                        }`}
                      >
                        {pkg.billing}
                      </div>

                      <ul className="space-y-3 mb-7">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-[13px]">
                            <Check
                              size={15}
                              className={`flex-shrink-0 mt-0.5 ${
                                pkg.bestValue ? "text-[#06D6A0]" : "text-[#2258FF]"
                              }`}
                            />
                            <span className={pkg.bestValue ? "text-white/90" : "text-[#364153]"}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={getWhatsAppUrl(
                        `Hello David, I want to get the ${pkg.name} package (${pkg.price}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3 px-4 rounded-xl text-xs font-bold text-center transition-all ${
                        pkg.bestValue
                          ? "bg-[#D9FF3F] hover:bg-[#ccfa20] text-[#0b0f19] shadow-md"
                          : "bg-white hover:bg-[#2258FF] text-[#2258FF] hover:text-white border border-[#2258FF]/50"
                      }`}
                    >
                      {pkg.cta}
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* 2. SEO PACKAGES */}
          {(pricingFilter === "all" || pricingFilter === "seo") && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0b0f19] mb-2">
                    SEO packages for B2B and ecommerce brands
                  </h3>
                  <p className="text-sm sm:text-base text-[#4a5565]">
                    Pick the plan that fits your stage. Every plan starts with a full audit.
                  </p>
                </div>
                <Link
                  href="/seo-agency-nigeria"
                  className="text-xs font-bold text-[#2258FF] hover:underline inline-flex items-center gap-1"
                >
                  <span>Explore dedicated SEO Agency page</span>
                  <ArrowRight size={13} />
                </Link>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {SEO_PACKAGES.map((pkg, idx) => (
                  <motion.div
                    key={pkg.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className={`rounded-2xl p-7 flex flex-col justify-between transition-all ${
                      pkg.featured
                        ? "bg-gradient-to-br from-[#312E60] to-[#4338CA] text-white border-2 border-[#06D6A0] shadow-[0_20px_48px_rgba(49,46,96,0.28)]"
                        : "bg-white text-black border border-[#E2E8F0] hover:border-[#2258FF]/45 hover:shadow-md"
                    }`}
                  >
                    <div>
                      {pkg.badge && (
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D9FF3F]/20 text-[10px] font-extrabold uppercase tracking-widest text-[#D9FF3F] mb-2.5">
                          {pkg.badge}
                        </span>
                      )}
                      <h4
                        className={`text-xl font-bold mb-3 ${
                          pkg.featured ? "!text-white" : "text-[#0b0f19]"
                        }`}
                      >
                        {pkg.name}
                      </h4>
                      <div
                        className={`text-3xl font-extrabold tracking-tight mb-1 ${
                          pkg.featured ? "text-white" : "text-[#0b0f19]"
                        }`}
                      >
                        {pkg.price}
                      </div>
                      <div
                        className={`text-xs mb-6 pb-5 border-b ${
                          pkg.featured
                            ? "text-white/75 border-white/20"
                            : "text-[#64748b] border-[#E2E8F0]"
                        }`}
                      >
                        {pkg.billing}
                      </div>

                      <ul className="space-y-3 mb-8">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm">
                            <Check
                              size={16}
                              className={`flex-shrink-0 mt-0.5 ${
                                pkg.featured ? "text-[#06D6A0]" : "text-[#059669]"
                              }`}
                            />
                            <span className={pkg.featured ? "text-white/90" : "text-[#364153]"}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={getWhatsAppUrl(
                        `Hello David, I want to book a call for the SEO ${pkg.name} (${pkg.price}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3.5 px-5 rounded-xl text-xs sm:text-sm font-bold text-center transition-all ${
                        pkg.featured
                          ? "bg-[#D9FF3F] hover:bg-[#ccfa20] text-[#0b0f19] shadow-md"
                          : "bg-white hover:bg-[#2258FF] text-[#2258FF] hover:text-white border border-[#2258FF]/50"
                      }`}
                    >
                      {pkg.cta}
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* 3. PAID META ADS PACKAGES */}
          {(pricingFilter === "all" || pricingFilter === "meta") && (
            <div>
              <div className="mb-10">
                <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#0b0f19] mb-2">
                  Paid Meta Ads packages
                </h3>
                <p className="text-sm sm:text-base text-[#4a5565]">
                  Simple pricing. Start where you need to. Ad spend is paid separately to Meta.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
                {META_PACKAGES.map((pkg, idx) => (
                  <motion.div
                    key={pkg.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className={`rounded-2xl p-7 flex flex-col justify-between transition-all ${
                      pkg.featured
                        ? "bg-gradient-to-br from-[#312E60] to-[#4338CA] text-white border-2 border-[#06D6A0] shadow-[0_20px_48px_rgba(49,46,96,0.28)]"
                        : "bg-white text-black border border-[#E2E8F0] hover:border-[#2258FF]/45 hover:shadow-md"
                    }`}
                  >
                    <div>
                      {pkg.badge && (
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#D9FF3F]/20 text-[10px] font-extrabold uppercase tracking-widest text-[#D9FF3F] mb-2.5">
                          {pkg.badge}
                        </span>
                      )}
                      <h4
                        className={`text-xl font-bold mb-3 ${
                          pkg.featured ? "!text-white" : "text-[#0b0f19]"
                        }`}
                      >
                        {pkg.name}
                      </h4>
                      <div
                        className={`text-3xl font-extrabold tracking-tight mb-1 ${
                          pkg.featured ? "text-white" : "text-[#0b0f19]"
                        }`}
                      >
                        {pkg.price}
                      </div>
                      <div
                        className={`text-xs mb-6 pb-5 border-b ${
                          pkg.featured
                            ? "text-white/75 border-white/20"
                            : "text-[#64748b] border-[#E2E8F0]"
                        }`}
                      >
                        {pkg.billing}
                      </div>

                      <ul className="space-y-3 mb-8">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm">
                            <Check
                              size={16}
                              className={`flex-shrink-0 mt-0.5 ${
                                pkg.featured ? "text-[#06D6A0]" : "text-[#2258FF]"
                              }`}
                            />
                            <span className={pkg.featured ? "text-white/90" : "text-[#364153]"}>
                              {feat}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={getWhatsAppUrl(
                        `Hello David, I want to book the Paid Meta Ads ${pkg.name} package (${pkg.price}).`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3.5 px-5 rounded-xl text-xs sm:text-sm font-bold text-center transition-all ${
                        pkg.featured
                          ? "bg-[#D9FF3F] hover:bg-[#ccfa20] text-[#0b0f19] shadow-md"
                          : "bg-white hover:bg-[#2258FF] text-[#2258FF] hover:text-white border border-[#2258FF]/50"
                      }`}
                    >
                      {pkg.cta}
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Subtle cross-link to Digital Marketing Training */}
          <div className="rounded-2xl bg-white border border-[#E2E8F0] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-2xs">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#2258FF]/10 text-[#2258FF] flex items-center justify-center flex-shrink-0">
                <Sparkles size={19} />
              </div>
              <div>
                <div className="text-sm font-bold text-[#0b0f19]">
                  Looking to learn Digital Marketing &amp; SEO yourself instead?
                </div>
                <div className="text-xs text-[#64748b]">
                  Explore our hands-on training cohorts at ChyWeb Academy Nigeria.
                </div>
              </div>
            </div>
            <Link
              href="/digital-marketing-training-nigeria"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F4F6FF] hover:bg-[#312E60] text-[#312E60] hover:text-[#D9FF3F] text-xs font-bold transition-colors flex-shrink-0"
            >
              <span>View Digital Marketing Training</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 7: WHY CHOOSE US (Royal Indigo Gradient Band)
      ================================================================ */}
      <section className="relative py-20 md:py-24 bg-gradient-to-br from-[#312E60] via-[#3A357A] to-[#4338CA] text-white overflow-hidden">
        <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#2258FF]/25 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-[1140px] mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="max-w-[740px] mx-auto text-center mb-12"
          >
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#D9FF3F] mb-2.5">
              Why Choose Us
            </span>
            <h2 className="text-[30px] sm:text-[40px] leading-[1.15] tracking-[-0.03em] font-bold !text-white mb-3">
              Why businesses choose ChyWeb Digital
            </h2>
            <p className="text-base sm:text-lg text-white/85">
              Plenty of agencies can build a website or run an ad. Here&apos;s what sets us apart.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
            {WHY_CHOOSE_US.map((item, idx) => {
              const barColors = [
                "bg-[#D9FF3F]",
                "bg-[#06D6A0]",
                "bg-[#38BDF8]",
                "bg-[#D9FF3F]",
                "bg-[#06D6A0]",
                "bg-[#38BDF8]",
              ];
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="rounded-2xl bg-white/[0.10] hover:bg-white/[0.16] border border-white/20 hover:border-[#D9FF3F]/50 p-6 sm:p-7 text-center backdrop-blur-sm transition-all"
                >
                  <div className={`w-10 h-1 rounded-full mx-auto mb-4 ${barColors[idx % barColors.length]}`} />
                  <h3 className="text-lg font-bold !text-white mb-2.5">{item.title}</h3>
                  <p className="text-sm text-white/80 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="flex justify-center">
            <a
              href={getWhatsAppUrl(
                "Hello David, I'd like to book my free strategy call with ChyWeb Digital."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-[#D9FF3F] hover:bg-[#ccfa20] text-[#0b0f19] font-bold text-sm shadow-lg transition-all"
            >
              <span>Book Your Free Strategy Call</span>
              <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 7.5: AUTOMATED CLIENT REVENUE SYSTEMS (Built Websites + Proof)
      ================================================================ */}
      <AutomatedRevenueSystems />

      {/* ================================================================
          SECTION 8: CLIENTS' REVIEWS (SORO-STYLE VERIFIED MASONRY)
      ================================================================ */}
      <section className="py-20 md:py-24 bg-white border-b border-[#ebebeb]">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="text-center space-y-3 mb-10">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#2258FF]">
              Clients&apos; Reviews
            </span>
            <h2 className="text-[30px] md:text-[42px] leading-[1.15] tracking-[-0.03em] font-bold text-black">
              Used by businesses that grow fast
            </h2>
            <p className="text-base text-[#666]">
              What Nigerian founders and marketing teams say after launching with us.
            </p>
          </div>

          <div
            className={`relative transition-all duration-500 ${
              showAllReviews ? "max-h-none" : "max-h-[450px] overflow-hidden"
            }`}
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {REVIEWS.map((r, idx) => (
                <motion.div
                  key={r.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="bg-white border border-[#ebebeb] hover:border-[#d4d4d4] rounded-2xl p-6 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        className={`w-10 h-10 rounded-full ${r.avatarBg} text-white font-bold text-xs flex items-center justify-center flex-shrink-0`}
                      >
                        {r.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-sm text-black truncate">
                            {r.name}
                          </span>
                          <VerifiedBadge />
                        </div>
                        <div className="text-xs text-[#777] truncate">
                          {r.role} • {r.company}
                        </div>
                      </div>
                    </div>
                    <p className="text-sm text-[#666] leading-relaxed mb-4">
                      &ldquo;{r.quote}&rdquo;
                    </p>
                  </div>
                  <div className="text-[11px] font-medium text-[#99a1af] pt-3 border-t border-[#f3f4f6]">
                    {r.date}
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
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-[#ebebeb] hover:border-[#d4d4d4] shadow-xs text-xs sm:text-sm font-medium cursor-pointer"
            >
              <span className="text-[#777]">Verified Nigerian client results</span>
              <span className="text-[#d4d4d4]">|</span>
              <span className="text-black font-semibold">
                {showAllReviews ? "Show less" : "View more"}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 9: FAQ ("Frequently asked questions")
      ================================================================ */}
      <section id="faq" className="py-20 md:py-24 bg-[#F4F6FF] border-b border-[#E2E8F0]">
        <div className="max-w-[960px] mx-auto px-4">
          <div className="mb-10">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#2258FF] mb-2">
              FAQ
            </span>
            <h2 className="text-[30px] md:text-[42px] leading-[1.15] tracking-[-0.03em] font-bold text-[#0b0f19]">
              Frequently asked questions
            </h2>
          </div>

          <div className="bg-white border border-[#E2E8F0] rounded-2xl overflow-hidden divide-y divide-[#E2E8F0]">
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
                    <span className="text-base sm:text-lg font-bold text-black">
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
                        <div className="px-6 sm:px-8 pt-1 pb-6 text-sm sm:text-base text-[#666] leading-relaxed">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 10: BOTTOM STRATEGY CALL CARD (Oko David Portrait + CTA)
      ================================================================ */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1060px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl bg-gradient-to-br from-[#312E60] via-[#3A357A] to-[#4338CA] text-white p-7 sm:p-10 md:p-14 relative overflow-hidden shadow-2xl"
          >
            <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#06D6A0]/25 rounded-full blur-[110px] pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-[#2258FF]/30 rounded-full blur-[110px] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              {/* Left: Oko David Portrait */}
              <div className="lg:col-span-4 flex flex-col items-center text-center">
                <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-2 border-[#D9FF3F] shadow-xl mb-4">
                  <Image
                    src="/images/oko-david-headshot.webp"
                    alt="Oko David — Lead SEO & AI Search Strategist"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="text-base font-bold text-white">Oko David</div>
                <div className="text-xs text-white/80">
                  Lead SEO &amp; AI Search Strategist
                </div>
              </div>

              {/* Right: Strategy Call Close */}
              <div className="lg:col-span-8">
                <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#D9FF3F] mb-3">
                  <Calendar size={14} />
                  <span>Free Audit &amp; Strategy Call</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] !text-white leading-tight mb-4">
                  Book Your Free 30-Minute Strategy Call
                </h2>
                <p className="text-base text-white/85 leading-relaxed mb-6">
                  Let&apos;s look at your website, your competitors, and your biggest opportunities. You&apos;ll leave knowing exactly what it takes to get found on Google, recommended by AI, and turned into paying customers.
                </p>

                <div className="flex flex-wrap gap-3 mb-8 text-xs">
                  <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 flex items-center gap-2">
                    <Clock size={14} className="text-[#06D6A0]" />
                    <span className="text-white/95 font-medium">30 Mins on Google Meet</span>
                  </div>
                  <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 flex items-center gap-2">
                    <Globe size={14} className="text-[#06D6A0]" />
                    <span className="text-white/95 font-medium">Live Competitor Check</span>
                  </div>
                  <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 flex items-center gap-2">
                    <ShieldCheck size={14} className="text-[#06D6A0]" />
                    <span className="text-white/95 font-medium">No Pressure, No Obligation</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
                  <a
                    href={getWhatsAppUrl(
                      "Hello David, I want to book my free 30-minute strategy call with ChyWeb Digital."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#2258FF] via-[#4F46E5] to-[#2258FF] animate-soro-shine text-white font-bold text-sm sm:text-base shadow-[0_12px_32px_rgba(34,88,255,0.45)] hover:scale-[1.02] transition-transform"
                  >
                    <MessageCircle size={18} />
                    <span>Book My Free Strategy Call</span>
                    <ArrowRight size={17} />
                  </a>

                  <a
                    href="tel:+2349067623555"
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/12 hover:bg-white/20 text-white border border-white/25 font-bold text-sm transition-colors"
                  >
                    <Phone size={15} className="text-[#D9FF3F]" />
                    <span>0906 762 3555</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          MOBILE STICKY WHATSAPP BAR
      ================================================================ */}
      <div className="fixed bottom-0 left-0 right-0 z-40 p-3 bg-white/95 backdrop-blur-xl border-t border-[#E2E8F0] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] md:hidden">
        <a
          href={getWhatsAppUrl(
            "Hello David, I'd like to book my free 30-minute strategy call with ChyWeb Digital."
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-5 rounded-full bg-gradient-to-r from-[#312E60] to-[#4338CA] text-white font-semibold text-xs shadow-md flex items-center justify-between"
        >
          <div className="flex items-center gap-2.5">
            <MessageCircle size={17} className="text-[#D9FF3F]" />
            <div className="text-left">
              <span className="block text-[10px] text-[#D9FF3F] uppercase tracking-wider font-bold">
                Free 30-Min Google Meet
              </span>
              <span className="text-xs font-bold text-white">
                Book My Free Strategy Call
              </span>
            </div>
          </div>
          <ArrowRight size={16} />
        </a>
      </div>
    </div>
  );
}
