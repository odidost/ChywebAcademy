"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Globe,
  MapPin,
  Megaphone,
  MessageCircle,
  Monitor,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import AutomatedRevenueSystems from "@/components/AutomatedRevenueSystems";

const WHATSAPP_NUMBER = "2349067623555";
const STEPHEN_WHATSAPP_NUMBER = "2348138780514";

function getWhatsAppUrl(message: string, phone: string = WHATSAPP_NUMBER) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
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

function VerifiedBadge({ inverse = false }: { inverse?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" className="flex-shrink-0" aria-hidden="true">
      <circle cx="10" cy="10" r="10" fill={inverse ? "#FFFFFF" : "#4353FF"} />
      <path
        d="M6.2 10.3L8.7 12.8L14 7.5"
        stroke={inverse ? "#4353FF" : "white"}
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
    <section ref={containerRef} className="py-20 md:py-24 bg-white border-b border-[#ebebeb]">
      <div className="max-w-[820px] mx-auto px-4 space-y-8 md:space-y-11 text-center">
        {lines.map((line, lineIdx) => (
          <h2
            key={lineIdx}
            className="font-soro-display text-[26px] sm:text-[34px] md:text-[44px] leading-[1.27] tracking-normal !font-normal text-black flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
          >
            {line.map((token, tokIdx) => {
              const start = cursor / totalTokens;
              const end = Math.min(1, (cursor + 1.5) / totalTokens);
              cursor += 1;

              if (token.type === "web-icon") {
                return (
                  <ScrollWord key={tokIdx} progress={scrollYProgress} range={[start, end]}>
                    <span className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-[#EEF0FF] text-[#4353FF] border border-[#4353FF]/25 shadow-xs align-middle">
                      <Monitor size={21} />
                    </span>
                  </ScrollWord>
                );
              }
              if (token.type === "google-icon") {
                return (
                  <ScrollWord key={tokIdx} progress={scrollYProgress} range={[start, end]}>
                    <span className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-[#fafafa] border border-[#ebebeb] shadow-xs align-middle">
                      <GoogleGIcon size={22} />
                    </span>
                  </ScrollWord>
                );
              }
              if (token.type === "chatgpt-icon") {
                return (
                  <ScrollWord key={tokIdx} progress={scrollYProgress} range={[start, end]}>
                    <span className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-[#ECFDF5] text-[#059669] border border-[#10B981]/30 shadow-xs align-middle">
                      <ChatGPTIcon size={22} />
                    </span>
                  </ScrollWord>
                );
              }
              if (token.type === "meta-icon") {
                return (
                  <ScrollWord key={tokIdx} progress={scrollYProgress} range={[start, end]}>
                    <span className="inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-[#F5F3FF] text-[#7C3AED] border border-[#7C3AED]/25 shadow-xs align-middle">
                      <Megaphone size={20} />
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
  { value: "7+ Years", label: "AGENCY & SEO EXPERIENCE" },
  { value: "1.88M+", label: "VERIFIED SEARCH IMPRESSIONS" },
  { value: "220K+", label: "META ADS CLIENT REACH" },
  { value: "30 Mins", label: "FREE STRATEGY CALL" },
];

const INTENT_OFFER_CARDS: {
  category: string;
  intent: string;
  desc: string;
  price: string;
  billing: string;
  cta: string;
  accent: string;
  featured: boolean;
  badge?: string;
  pricingTab: "web" | "seo" | "meta";
}[] = [
    {
      category: "CORPORATE / BUSINESS WEBSITE",
      intent: "I want you to build a website that converts visitors FOR me",
      desc: "Fast, mobile-first 5 to 15 page site built around lead capture forms, clear messaging, and analytics — not a static digital brochure.",
      price: "₦350,000",
      billing: "One-time payment",
      cta: "Book This Build",
      accent: "text-[#4353FF] bg-[#EEF0FF]",
      featured: false,
      pricingTab: "web",
    },
    {
      category: "WEBSITE REDESIGN",
      intent: "I want you to modernize my site WITHOUT losing rankings",
      desc: "Complete UX audit, content migration, proper URL redirects, and fresh search foundations so your redesign accelerates enquiries immediately.",
      price: "₦500,000",
      billing: "One-time payment",
      cta: "Book Redesign Audit",
      accent: "text-[#0284C7] bg-[#F0F9FF]",
      featured: false,
      pricingTab: "web",
    },
    {
      category: "ECOMMERCE STORE (WOOCOMMERCE)",
      intent: "I want an online store built that takes orders 24/7 FOR me",
      desc: "Custom storefront integrated with Paystack, Flutterwave & bank transfer, inventory rules, shipping zones, and automated email follow-up.",
      price: "₦600,000",
      billing: "One-time payment",
      cta: "Launch My Store",
      accent: "text-[#7C3AED] bg-[#F5F3FF]",
      featured: false,
      pricingTab: "web",
    },
    {
      category: "WEB DESIGN + 6 MONTHS FREE SEO",
      intent: "I want a full site built AND 6 months of SEO growth included",
      desc: "Our highest-value bundle: your business or ecommerce website plus 6 free months of keyword research, AI search SEO, and 5 blog posts monthly.",
      price: "₦700k / ₦900k",
      billing: "Business / Ecommerce (+₦350k/mo after 6 mos)",
      cta: "Claim Best Value",
      accent: "text-white bg-white/15",
      featured: true,
      badge: "BEST VALUE",
      pricingTab: "web",
    },
    {
      category: "SEO & AI SEARCH RETAINER",
      intent: "I want to attract buyers on Google & ChatGPT FOR me monthly",
      desc: "Technical cleanup, local Google Business optimization, 5 monthly articles, link building, and AI Overview / ChatGPT visibility without paying per click.",
      price: "₦350,000/mo",
      billing: "Starter audit from ₦200k • E-com ₦450k/mo",
      cta: "Rank on Google & AI",
      accent: "text-[#059669] bg-[#ECFDF5]",
      featured: false,
      pricingTab: "seo",
    },
    {
      category: "PAID META ADS MANAGEMENT",
      intent: "I want you to run my Facebook & Instagram ads FOR leads monthly",
      desc: "Campaign architecture, pixel & conversion tracking, creative testing, and weekly optimization built around one number: cost per qualified enquiry.",
      price: "₦200,000/mo",
      billing: "Audit ₦50k • Setup ₦100k • Excludes ad spend",
      cta: "Scale Meta Leads",
      accent: "text-[#4353FF] bg-[#EEF0FF]",
      featured: false,
      pricingTab: "meta",
    },
  ];

const WORK_TOGETHER_ACTIVITIES = [
  "Conversion Website Design",
  "WooCommerce & Paystack Stores",
  "Technical & On-Page SEO",
  "Google Business Profile (Maps)",
  "ChatGPT & AI Overview GEO",
  "Keyword & Competitor Mapping",
  "Meta Ads (FB + IG) Funnels",
  "Pixel & Conversion Telemetry",
  "Click-to-WhatsApp Lead Flows",
  "Direct-Response Copywriting",
  "Brand & Social Management",
  "Practical SEO & Ads Training",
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

const TECH_STACK = [
  {
    category: "Websites & Stores",
    categoryKey: "web",
    name: "Next.js + WordPress + WooCommerce",
    badgeClass: "bg-[#EEF0FF] text-[#4353FF]",
  },
  {
    category: "Analytics & SEO",
    categoryKey: "seo",
    name: "Google Analytics + Search Console",
    badgeClass: "bg-[#ECFDF5] text-[#059669]",
  },
  {
    category: "Paid Traffic",
    categoryKey: "ads",
    name: "Meta Ads + Pixel + Conversions API",
    badgeClass: "bg-[#F5F3FF] text-[#7C3AED]",
  },
  {
    category: "AI Search & GEO",
    categoryKey: "seo",
    name: "ChatGPT + AI Overviews + Perplexity",
    badgeClass: "bg-[#ECFDF5] text-[#059669]",
  },
  {
    category: "SEO Research",
    categoryKey: "seo",
    name: "Ahrefs + SEMrush + Schema Markup",
    badgeClass: "bg-[#F0F9FF] text-[#0284C7]",
  },
  {
    category: "Payments & Leads",
    categoryKey: "web",
    name: "Paystack + Flutterwave + WhatsApp",
    badgeClass: "bg-[#FEF3C7] text-[#B45309]",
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
    avatarBg: "bg-[#4353FF]",
    quote:
      "Our B2B buyers now find us on Google and mention discovering us via ChatGPT for commercial solar vendors in Lagos. Clear weekly reporting and real leads.",
    date: "Verified Client • Abuja",
  },
  {
    name: "Amaka Nwosu",
    company: "Zuri Botanicals",
    role: "Co-Founder • Ecommerce",
    initials: "AN",
    avatarBg: "bg-[#0F172A]",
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
  const [pricingFilter, setPricingFilter] = useState<"all" | "web" | "seo" | "meta">("web");
  const [stackFilter, setStackFilter] = useState<"all" | "web" | "seo" | "ads">("all");
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showStickyBar, setShowStickyBar] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setShowStickyBar(latest > 560);
  });

  const jumpToPricing = (tab: "all" | "web" | "seo" | "meta") => {
    setPricingFilter(tab);
    const el = document.getElementById("pricing");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const visibleStack =
    stackFilter === "all" ? TECH_STACK : TECH_STACK.filter((t) => t.categoryKey === stackFilter);

  return (
    <div className="w-full min-h-screen bg-white text-black selection:bg-[#4353FF] selection:text-white pb-20 md:pb-0">
      {/* ================================================================
          SECTION 1: HERO + COMPACT 4-METRIC STRIP (Matched to DM Mastery Hero Rhythm)
      ================================================================ */}
      <section className="relative bg-[#4353FF] text-white pt-10 pb-12 lg:pt-14 lg:pb-16 px-4 overflow-hidden">
        {/* Soft Zenith Glow & Architectural Grid */}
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

        <div className="max-w-3xl mx-auto text-center flex flex-col items-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1 text-xs font-bold text-[#E0E7FF] mb-4 max-w-full"
          >
            <span className="w-2 h-2 rounded-full bg-[#6EE7B7] animate-pulse flex-shrink-0" />
            <span className="whitespace-nowrap">Digital Marketing Agency in Lagos, Nigeria</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-soro-display text-3xl sm:text-5xl lg:text-[54px] leading-[1.08] tracking-normal !font-normal !text-[#E0E7FF] mb-4"
          >
            We Grow Nigerian Businesses with{" "}
            <span className="text-white underline decoration-[#A5B4FC]/60 decoration-4 underline-offset-8">
              Web Design, SEO &amp; Paid Meta Ads
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="text-base sm:text-lg leading-relaxed text-white/85 max-w-2xl mb-6 font-normal"
          >
            Attract the customers you deserve — with high-converting websites, Google &amp; AI
            search rankings, and ROI-tracked Meta campaigns.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="flex items-center justify-center gap-2.5 mb-7"
          >
            <div className="flex -space-x-2">
              <span className="w-8 h-8 rounded-full bg-[#0F172A] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-[#4353FF]">
                P
              </span>
              <span className="w-8 h-8 rounded-full bg-[#059669] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-[#4353FF]">
                M
              </span>
              <span className="w-8 h-8 rounded-full bg-[#7C3AED] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-[#4353FF]">
                T
              </span>
              <span className="w-8 h-8 rounded-full bg-[#0284C7] text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-[#4353FF]">
                S
              </span>
            </div>
            <span className="text-xs sm:text-sm text-white/90">
              <strong className="text-white font-semibold">Verified client systems</strong>{" "}across
              Nigeria
            </span>
            <VerifiedBadge inverse />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-3.5 mb-8"
          >
            <a
              href={getWhatsAppUrl(
                "Hello David, I'd like to book my free 30-minute strategy call with ChyWeb Digital."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white hover:bg-[#F4F6FF] text-[#4353FF] px-8 py-3.5 text-sm font-bold shadow-[0_12px_28px_rgba(11,15,25,0.22)] hover:scale-[1.02] transition-all"
            >
              <MessageCircle size={16} />
              <span>Book a Free Call</span>
              <ArrowRight size={15} />
            </a>

            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/50 bg-white/10 hover:bg-white/20 text-white px-7 py-3.5 text-sm font-bold transition-colors"
            >
              <span>How Can We Help?</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="w-full max-w-2xl grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-6 border-t border-white/20"
          >
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-center backdrop-blur-xs hover:bg-white/15 transition-colors"
              >
                <div className="text-base sm:text-lg font-extrabold tracking-tight text-white tabular-nums">
                  {stat.value}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#E0E7FF] mt-0.5 leading-tight">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: CLIENTS WE'VE HELPED TO SUCCEED
          (Exact WabDigital container [1290px wrap / 780px row / 36px gap] + 5 Uploaded Logos)
      ================================================================ */}
      <section className="w-full bg-white border-y border-[#ebebeb]">
        <div className="max-w-[1290px] mx-auto px-[20px] pt-[18px] pb-[18px] text-center">
          <p className="text-[11px] font-semibold tracking-[2px] text-[#9aa3b2] uppercase m-0 mb-[8px]">
            Clients we&apos;ve helped to succeed
          </p>
          <div className="w-[36px] h-[2px] bg-[#c7cdd8] mx-auto mb-[24px]" />

          <div className="group flex flex-wrap items-center justify-center gap-[22px] sm:gap-[36px] max-w-[780px] mx-auto">
            {/* 1. Marsand Bespoke Joinery */}
            <a
              href="https://marsandbespokejoinery.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="Marsan Bespoke Joinery"
              className="flex flex-col items-center justify-center min-h-[34px] grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
            >
              <Image
                src="/images/clients/marsan-joinery.webp"
                alt="Marsan Bespoke Joinery"
                width={100}
                height={34}
                unoptimized
                className="h-[34px] w-auto max-w-[128px] object-contain"
              />
            </a>

            {/* 2. Pine Crest Healthcare Ltd. */}
            <a
              href="https://pinecrestng.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="Pine Crest Healthcare Ltd."
              className="flex flex-col items-center justify-center min-h-[34px] grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
            >
              <Image
                src="/images/clients/pinecrest-healthcare.webp"
                alt="Pine Crest Healthcare Ltd."
                width={94}
                height={34}
                unoptimized
                className="h-[34px] w-auto max-w-[120px] object-contain"
              />
            </a>

            {/* 3. Marsand Logistics */}
            <div
              title="Marsand Logistics"
              className="flex flex-col items-center justify-center min-h-[34px] grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
            >
              <Image
                src="/images/clients/marsand-logistics.webp"
                alt="Marsand Logistics — We Move What Matters"
                width={60}
                height={42}
                unoptimized
                className="h-[42px] w-auto max-w-[120px] object-contain"
              />
            </div>

            {/* 4. Topmart Bespoke Joinery Limited */}
            <div
              title="Topmart Bespoke Joinery Limited"
              className="flex flex-col items-center justify-center min-h-[34px] grayscale opacity-65 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
            >
              <Image
                src="/images/clients/topmart-joinery.webp"
                alt="Topmart Bespoke Joinery Limited"
                width={40}
                height={36}
                unoptimized
                className="h-[36px] w-auto rounded-[6px] object-contain"
              />
            </div>

            {/* 5. Success Mobility */}
            <div
              title="Success Mobility"
              className="flex flex-col items-center justify-center min-h-[34px] grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
            >
              <Image
                src="/images/clients/success-mobility.webp"
                alt="Success Mobility"
                width={38}
                height={38}
                unoptimized
                className="h-[38px] w-auto max-w-[110px] object-contain"
              />
            </div>

            {/* 6. AI Tools Haven */}
            <a
              href="https://aitoolshaven.com/"
              target="_blank"
              rel="noopener noreferrer"
              title="AI Tools Haven"
              className="flex flex-col items-center justify-center min-h-[34px] grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
            >
              <Image
                src="/images/clients/aitoolshaven.webp"
                alt="AI Tools Haven"
                width={156}
                height={18}
                unoptimized
                className="h-[18px] w-auto object-contain"
              />
              <span className="text-[8.5px] font-medium tracking-[1.2px] uppercase text-[#9aa3b2] mt-[3px]">
                AI Tools Directory
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: DIGITAL MARKETING SERVICES ("How Can We Help You?" - WabDigital Intent Cards)
      ================================================================ */}
      <section id="services" className="py-20 md:py-24 bg-white border-b border-[#ebebeb]">
        <div className="max-w-[1160px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="max-w-[740px] mx-auto text-center mb-12"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#4353FF] mb-2">
              Digital Marketing Services
            </span>
            <h2 className="font-soro-display text-[32px] sm:text-[38px] md:text-[44px] leading-[1.2] tracking-normal !font-normal text-black mb-3">
              How Can We Help You?
            </h2>
            <div className="w-12 h-0.5 bg-[#4353FF] mx-auto rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {INTENT_OFFER_CARDS.map((card, idx) => (
              <motion.div
                key={card.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                whileHover={{ y: -4 }}
                className={`rounded-[24px] p-6 sm:p-7 flex flex-col justify-between transition-all border ${card.featured
                  ? "bg-[#4353FF] text-white border-[#4353FF] shadow-[0_24px_48px_-12px_rgba(67,83,255,0.38)]"
                  : "bg-[#fafafa] hover:bg-white text-black border-[#ebebeb] hover:border-[#4353FF]/45 hover:shadow-[0_14px_34px_rgba(67,83,255,0.08)]"
                  }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-block text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${card.accent}`}
                    >
                      {card.category}
                    </span>
                    {card.badge && (
                      <span className="inline-block text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white text-[#4353FF] whitespace-nowrap flex-shrink-0">
                        {card.badge}
                      </span>
                    )}
                  </div>

                  <h3
                    className={`font-soro-display text-[21px] sm:text-[23px] leading-[1.24] !font-normal mb-3 pb-3 border-b ${card.featured
                      ? "!text-white border-white/20"
                      : "text-black border-[#ebebeb]"
                      }`}
                  >
                    {card.intent}
                  </h3>

                  <p
                    className={`text-[14.5px] leading-relaxed mb-6 ${card.featured ? "text-white/90" : "text-[#777777]"
                      }`}
                  >
                    {card.desc}
                  </p>
                </div>

                <div>
                  <div
                    className={`rounded-2xl px-4 py-3.5 mb-4 flex items-center justify-between gap-3 ${card.featured
                      ? "bg-white/15 border border-white/20"
                      : "bg-white border border-[#ebebeb]"
                      }`}
                  >
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider ${card.featured ? "text-white/80" : "text-[#777777]"
                        }`}
                    >
                      Investment
                    </span>
                    <div className="text-right">
                      <div
                        className={`text-xl font-extrabold tracking-tight leading-tight tabular-nums ${card.featured ? "text-white" : "text-[#0F172A]"
                          }`}
                      >
                        {card.price}
                      </div>
                      <div
                        className={`text-[11px] ${card.featured ? "text-white/80" : "text-[#777777]"
                          }`}
                      >
                        {card.billing}
                      </div>
                    </div>
                  </div>

                  <a
                    href={getWhatsAppUrl(
                      `Hello David, I'm interested in: ${card.category} (${card.price}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-3.5 px-5 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-all ${card.featured
                      ? "bg-white hover:bg-[#F7F8FC] text-[#4353FF] shadow-md"
                      : "soro-primary-pill text-white hover:scale-[1.01]"
                      }`}
                  >
                    <Calendar size={15} />
                    <span>{card.cta}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => jumpToPricing(card.pricingTab)}
                    className={`w-full mt-2.5 text-[11.5px] font-semibold text-center py-1 transition-colors cursor-pointer ${card.featured
                      ? "text-white/85 hover:text-white"
                      : "text-[#777777] hover:text-[#4353FF]"
                      }`}
                  >
                    Compare included deliverables ↓
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* WabDigital-style Callout Banner below "How Can We Help You?" */}
          <div className="mt-10 rounded-[24px] bg-[#EEF0FF]/70 border border-[#4353FF]/20 p-6 sm:p-7 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-white border border-[#4353FF]/20 text-[#4353FF] flex items-center justify-center flex-shrink-0 shadow-xs">
                <Search size={20} />
              </div>
              <div>
                <div className="font-soro-display text-lg sm:text-xl !font-normal text-black">
                  Not sure which service fits your current business stage?
                </div>
                <p className="text-sm text-[#555555]">
                  Let Oko David and our team perform a free 30-minute audit of your website, rankings, and ad funnels.
                </p>
              </div>
            </div>
            <a
              href={getWhatsAppUrl(
                "Hello David, I'd like to request my free 30-minute audit to see which service fits best."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-full bg-white hover:bg-[#4353FF] text-[#4353FF] hover:text-white border border-[#4353FF]/30 text-sm font-semibold transition-all flex-shrink-0 shadow-xs"
            >
              Request Free Audit
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: NOW YOU CAN CHOOSE HOW WE WORK TOGETHER + STEP-BY-STEP FLOW
      ================================================================ */}
      <section id="process" className="py-20 md:py-24 bg-[#fafafa] border-b border-[#ebebeb] overflow-hidden">
        <div className="max-w-[1140px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="max-w-[820px] mx-auto text-center mb-12"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#4353FF] mb-3">
              Now You Can Choose How We Work Together
            </span>
            <h2 className="font-soro-display text-[32px] sm:text-[38px] md:text-[44px] leading-[1.2] tracking-normal !font-normal text-black mb-4">
              From One-Time Website &amp; SEO Fixes to Done-For-You Growth
            </h2>
            <div className="w-12 h-0.5 bg-[#4353FF] mx-auto mb-6 rounded-full" />
            <p className="text-[17px] sm:text-[19px] leading-relaxed text-[#777777] font-normal">
              ChyWeb Digital is a digital marketing agency in Lagos, Nigeria delivering web design, SEO, AI search optimization (AEO), Paid Meta Ads, and hands-on training. Instead of juggling disconnected vendors, our one-system approach covers:
            </p>
          </motion.div>

          {/* 3-Column Checkmark Capabilities List (WabDigital Content Style) */}
          <div className="max-w-[920px] mx-auto bg-white border border-[#ebebeb] rounded-[24px] p-6 sm:p-8 mb-10 shadow-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-3.5">
              {WORK_TOGETHER_ACTIVITIES.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-[14.5px] font-medium text-[#1E293B]">
                  <Check size={16} className="text-[#10B981] flex-shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
            <button
              type="button"
              onClick={() => jumpToPricing("all")}
              className="soro-primary-pill inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-semibold text-sm hover:scale-[1.02] transition-transform cursor-pointer"
            >
              <span>Compare All Packages</span>
              <ArrowRight size={15} />
            </button>
            <a
              href={getWhatsAppUrl(
                "Hello David, I'd like to get in touch regarding ChyWeb Digital services."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-white hover:bg-[#EEF0FF] text-[#4353FF] border border-[#4353FF]/30 font-semibold text-sm transition-colors"
            >
              <span>Get in Touch</span>
            </a>
          </div>

          {/* Clear Divider Header for 4-Step Launch Roadmap */}
          <div className="pt-12 border-t border-[#e5e7eb] text-center mb-10">
            <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4353FF]">
              Your 4-Step Launch Roadmap
            </span>
          </div>

          {/* 4-Step Soro Vignette Milestones */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {MILESTONES.map((m, idx) => {
              const badgeStyles = [
                "text-[#4353FF] bg-[#EEF0FF] border-[#4353FF]/20",
                "text-[#0284C7] bg-[#F0F9FF] border-[#0EA5E9]/25",
                "text-[#059669] bg-[#ECFDF5] border-[#10B981]/25",
                "text-[#7C3AED] bg-[#F5F3FF] border-[#7C3AED]/25",
              ];
              return (
                <motion.div
                  key={m.num}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  whileHover={{ y: -4 }}
                  className="rounded-[24px] bg-white border border-[#ebebeb] hover:border-[#4353FF]/40 hover:shadow-[0_14px_32px_rgba(67,83,255,0.08)] p-6 flex flex-col justify-between text-center transition-all group"
                >
                  <div>
                    <div className="h-24 rounded-2xl bg-[#fafafa] border border-[#ebebeb] mb-5 flex items-center justify-center p-3 overflow-hidden relative">
                      {idx === 0 && (
                        <div className="w-full space-y-2 animate-soro-float">
                          <div className="h-6 rounded-full bg-white border border-[#E2E8F0] px-2.5 flex items-center justify-between">
                            <span className="text-[10px] font-mono text-[#777777] truncate">
                              yourbrand.com.ng
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#4353FF] text-white text-[9px] font-bold">
                              Audit
                            </span>
                          </div>
                          <div className="flex items-center justify-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                            <span className="text-[10px] font-semibold text-[#0F172A]">
                              30-min call booked
                            </span>
                          </div>
                        </div>
                      )}
                      {idx === 1 && (
                        <div className="relative flex items-center justify-center w-full h-full">
                          <div className="w-28 h-16 rounded-xl bg-white border border-[#E2E8F0] p-2 rotate-[-3deg] group-hover:rotate-0 transition-transform space-y-1.5">
                            <div className="h-1.5 w-16 rounded bg-[#CBD5E1]" />
                            <div className="h-1.5 w-20 rounded bg-[#E2E8F0]" />
                            <div className="h-1.5 w-12 rounded bg-[#E2E8F0]" />
                          </div>
                          <span className="absolute -bottom-0.5 right-6 w-7 h-7 rounded-full bg-[#4353FF] text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                            <Check size={13} />
                          </span>
                        </div>
                      )}
                      {idx === 2 && (
                        <div className="w-full px-2">
                          <div className="flex items-center justify-between text-[9px] font-bold text-[#059669] mb-1.5">
                            <span>Google + Meta Live</span>
                            <span className="animate-pulse">● Live</span>
                          </div>
                          <svg viewBox="0 0 120 36" className="w-full h-9 overflow-visible" aria-hidden="true">
                            <path
                              d="M4 30 L28 24 L52 26 L78 14 L116 5"
                              fill="none"
                              stroke="#10B981"
                              strokeWidth="2.5"
                              strokeLinecap="round"
                            />
                            <circle cx="116" cy="5" r="3.5" fill="#4353FF" />
                          </svg>
                        </div>
                      )}
                      {idx === 3 && (
                        <div className="w-full space-y-2">
                          <div className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-[#ECFDF5] border border-[#10B981]/25">
                            <span className="text-[10px] font-bold text-[#059669]">Leads / Wk</span>
                            <span className="text-xs font-extrabold text-[#059669]">↑ 3.4x</span>
                          </div>
                          <div className="h-1.5 w-full rounded-full bg-[#EEF0FF] overflow-hidden">
                            <motion.div
                              initial={{ width: "25%" }}
                              whileInView={{ width: "92%" }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.9, delay: 0.2 }}
                              className="h-full rounded-full bg-gradient-to-r from-[#4353FF] to-[#10B981]"
                            />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-col items-center">
                      <span className={`text-[10px] font-bold border px-3 py-0.5 rounded-full mb-3 ${badgeStyles[idx % badgeStyles.length]}`}>
                        0{idx + 1} · {m.status}
                      </span>
                      <h3 className="font-soro-display text-[21px] sm:text-[23px] leading-[1.2] !font-normal text-black mb-2">
                        {m.title.replace(/^Free 30-Minute /, "")}
                      </h3>
                      <p className="text-[14.5px] text-[#777777] leading-relaxed">{m.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 5: EXECUTIVE LEADERSHIP DUO ("Hi, I'm Oko David" + "Hi, I'm Stephen Odido")
      ================================================================ */}
      <section id="team" className="py-20 md:py-24 bg-[#fafafa] border-b border-[#ebebeb]">
        <div className="max-w-[1160px] mx-auto px-4">
          <div className="max-w-[740px] mx-auto text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#4353FF] mb-2">
              Meet the Strategists &amp; Builders
            </span>
            <h2 className="font-soro-display text-[32px] sm:text-[38px] md:text-[44px] leading-[1.2] tracking-normal !font-normal text-black mb-3">
              The Team Behind Your Growth System
            </h2>
            <p className="text-[17px] sm:text-[19px] text-[#777777]">
              Direct senior execution from strategy to code — no hand-offs to junior account managers after you sign up.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7 items-stretch">
            {/* Profile 1: Oko David — Head of Marketing */}
            <div className="rounded-[28px] bg-white border border-[#E5E7EB] p-7 sm:p-9 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.06)] flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#4353FF] to-[#5F6DFD]" />
              <div>
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pb-6 mb-6 border-b border-[#EAEEF4] text-center sm:text-left">
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-[20px] overflow-hidden border border-[#E5E7EB] shadow-xs bg-[#F7F8FC] flex-shrink-0">
                    <Image
                      src="/images/oko-david-headshot.webp"
                      alt="Oko David Egbodor — Head of Marketing at ChyWeb Digital"
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 112px, 128px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-[#EEF0FF] text-[#4353FF] mb-2">
                      Marketing Head · Growth &amp; SEO
                    </span>
                    <h3 className="font-soro-display text-[26px] sm:text-[30px] leading-[1.15] !font-normal text-[#0F172A] mb-1">
                      Hi, I&apos;m Oko David
                    </h3>
                    <p className="text-sm font-semibold text-[#4353FF] mb-1.5">
                      Head of Marketing, SEO &amp; AI Search Strategy
                    </p>
                    <div className="text-xs text-[#64748B] flex items-center justify-center sm:justify-start gap-1.5">
                      <MapPin size={13} className="text-[#4353FF]" />
                      <span>Lagos, Nigeria · 7+ Years Experience</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-3.5 mb-8">
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#EEF0FF] text-[#4353FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={2.75} />
                    </span>
                    <span className="text-[14.5px] text-[#334155] leading-relaxed">
                      <strong>7+ years of hands-on experience</strong> helping businesses rank higher, cut wasted ad spend, and generate qualified enquiries.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#EEF0FF] text-[#4353FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={2.75} />
                    </span>
                    <span className="text-[14.5px] text-[#334155] leading-relaxed">
                      Directs search, web, and Meta acquisition strategies across <strong>healthcare, joinery, EdTech, hospitality, and ecommerce</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#EEF0FF] text-[#4353FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={2.75} />
                    </span>
                    <span className="text-[14.5px] text-[#334155] leading-relaxed">
                      <strong>Senior Marketing Instructor</strong>{" "}at ChyWeb Academy, training business owners and specialists in practical SEO &amp; AI search workflows.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#EEF0FF] text-[#4353FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={2.75} />
                    </span>
                    <span className="text-[14.5px] text-[#334155] leading-relaxed">
                      Personally leads your free strategy call and holds our growth team accountable to measurable leads and plain-language reporting.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={getWhatsAppUrl(
                    "Hello Oko David, I saw your profile on ChyWeb Digital and would like to discuss my growth strategy."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="soro-primary-pill flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-white font-semibold text-sm hover:scale-[1.01] transition-transform"
                >
                  <span>Discuss Strategy</span>
                  <ArrowRight size={15} />
                </a>
                <a
                  href="https://docs.google.com/presentation/d/1KyvBl-ELEAerCbYDDa-px8qnggOlYUcx/edit?slide=id.p12#slide=id.p12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-3.5 rounded-full bg-white hover:bg-[#F7F8FC] text-[#0F172A] border border-[#E5E7EB] hover:border-[#4353FF] font-semibold text-sm transition-colors"
                >
                  <span>SEO Results</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            {/* Profile 2: Stephen Odido — Chief Technology Officer (CTO) */}
            <div className="rounded-[28px] bg-white border border-[#E5E7EB] p-7 sm:p-9 shadow-[0_20px_50px_-15px_rgba(15,23,42,0.06)] flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0F172A] to-[#4353FF]" />
              <div>
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5 pb-6 mb-6 border-b border-[#EAEEF4] text-center sm:text-left">
                  <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-[20px] overflow-hidden border border-[#E5E7EB] shadow-xs bg-[#F7F8FC] flex-shrink-0">
                    <Image
                      src="/images/stephen-odido-headshot.webp"
                      alt="Stephen Odido — Chief Technology Officer (CTO) at ChyWeb Digital"
                      fill
                      unoptimized
                      sizes="(max-width: 640px) 112px, 128px"
                      className="object-cover object-[50%_15%] scale-[1.12]"
                    />
                  </div>
                  <div>
                    <span className="inline-block text-[10px] font-bold uppercase tracking-[0.14em] px-3 py-1 rounded-full bg-[#F1F5F9] text-[#0F172A] mb-2">
                      Chief Technology Officer · CTO
                    </span>
                    <h3 className="font-soro-display text-[26px] sm:text-[30px] leading-[1.15] !font-normal text-[#0F172A] mb-1">
                      Hi, I&apos;m Stephen Odido
                    </h3>
                    <p className="text-sm font-semibold text-[#4353FF] mb-1.5">
                      Chief Technology Officer (CTO) &amp; Systems Architect
                    </p>
                    <div className="text-xs text-[#64748B] flex items-center justify-center sm:justify-start gap-1.5">
                      <MapPin size={13} className="text-[#4353FF]" />
                      <span>Lagos, Nigeria · Web &amp; AI Engineering</span>
                    </div>
                  </div>
                </div>

                <ul className="space-y-3.5 mb-8">
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#EEF0FF] text-[#4353FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={2.75} />
                    </span>
                    <span className="text-[14.5px] text-[#334155] leading-relaxed">
                      Leads engineering for <strong>fast, conversion-first websites &amp; e-commerce platforms</strong> built on Next.js, WordPress, Tailwind CSS, and WooCommerce.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#EEF0FF] text-[#4353FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={2.75} />
                    </span>
                    <span className="text-[14.5px] text-[#334155] leading-relaxed">
                      Systems architect behind live client builds including <strong>AI Tools Haven, Mora Dental, Nera Spa, Carethivo &amp; ORÉVA Residences</strong>.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#EEF0FF] text-[#4353FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={2.75} />
                    </span>
                    <span className="text-[14.5px] text-[#334155] leading-relaxed">
                      <strong>CTO &amp; Technical Engineering Lead</strong> at ChyWeb Academy — mentoring builders on modern UI systems, AI workflows &amp; conversion architecture.
                    </span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full bg-[#EEF0FF] text-[#4353FF] flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check size={12} strokeWidth={2.75} />
                    </span>
                    <span className="text-[14.5px] text-[#334155] leading-relaxed">
                      Architects seamless <strong>Paystack/Flutterwave checkouts, WhatsApp lead automations</strong>, and technical SEO foundations from day one.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={getWhatsAppUrl(
                    "Hello Stephen Odido, I saw your CTO profile on ChyWeb Digital and would like to discuss a website or AI product build.",
                    STEPHEN_WHATSAPP_NUMBER
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="soro-primary-pill flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-white font-semibold text-sm hover:scale-[1.01] transition-transform"
                >
                  <span>Discuss Your Build</span>
                  <ArrowRight size={15} />
                </a>
                <a
                  href="https://docs.google.com/presentation/d/16MKpNZDsmSBWfDNQST2YfvIxNRTMAz_w/edit?usp=sharing&ouid=102164691056328297729&rtpof=true&sd=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-3.5 rounded-full bg-white hover:bg-[#F7F8FC] text-[#0F172A] border border-[#E5E7EB] hover:border-[#4353FF] font-semibold text-sm transition-colors"
                >
                  <span>View Portfolio</span>
                  <ArrowUpRight size={15} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 7: AUTOMATED CLIENT REVENUE SYSTEMS (Interactive Proof + Builds)
      ================================================================ */}
      <AutomatedRevenueSystems />

      {/* ================================================================
          SECTION 8: FULL PRICING TABLES (ALL 10 PUBLISHED PACKAGES)
      ================================================================ */}
      <section id="pricing" className="py-20 md:py-24 bg-[#fafafa] border-b border-[#ebebeb]">
        <div className="max-w-[1160px] mx-auto px-4 space-y-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#4353FF] mb-2">
                Full Package Comparison
              </span>
              <h2 className="font-soro-display text-[32px] sm:text-[38px] md:text-[44px] leading-[1.2] tracking-normal !font-normal text-black">
                Fixed prices, published up front
              </h2>
            </div>

            <div className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1.5 bg-white p-1.5 rounded-2xl sm:rounded-full border border-[#ebebeb] flex-shrink-0">
              {[
                { id: "web", label: "Web Design (4)" },
                { id: "seo", label: "SEO & AEO (3)" },
                { id: "meta", label: "Meta Ads (3)" },
                { id: "all", label: "All (10)" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPricingFilter(tab.id as "all" | "web" | "seo" | "meta")}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${pricingFilter === tab.id
                    ? "bg-[#4353FF] text-white shadow-xs"
                    : "text-[#777777] hover:text-black"
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {(pricingFilter === "all" || pricingFilter === "web") && (
            <div>
              <div className="mb-10">
                <h3 className="font-soro-display text-[26px] sm:text-[32px] leading-[1.2] tracking-normal !font-normal text-black mb-2">
                  Web design packages
                </h3>
                <p className="text-[16px] sm:text-[18px] text-[#777777]">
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
                    className={`rounded-2xl p-6 flex flex-col justify-between transition-all ${pkg.bestValue
                      ? "bg-[#4353FF] text-white border-2 border-[#4353FF] shadow-[0_24px_48px_-12px_rgba(67,83,255,0.42)]"
                      : "bg-white text-[#0F172A] border border-[#E5E7EB] hover:border-[#4353FF]/50 hover:shadow-md"
                      }`}
                  >
                    <div>
                      {pkg.badge && (
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/18 text-[10px] font-extrabold uppercase tracking-widest text-white mb-2.5">
                          {pkg.badge}
                        </span>
                      )}
                      <h4
                        className={`text-lg font-bold mb-3 leading-snug ${pkg.bestValue ? "!text-white" : "text-[#0F172A]"
                          }`}
                      >
                        {pkg.name}
                      </h4>
                      <div
                        className={`text-2xl sm:text-[26px] font-extrabold tracking-tight mb-1 ${pkg.bestValue ? "text-white" : "text-[#0F172A]"
                          }`}
                      >
                        {pkg.price}
                      </div>
                      <div
                        className={`text-xs mb-5 pb-5 border-b ${pkg.bestValue
                          ? "text-white/80 border-white/20"
                          : "text-[#64748B] border-[#E5E7EB]"
                          }`}
                      >
                        {pkg.billing}
                      </div>

                      <ul className="space-y-3 mb-7">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-xs sm:text-[13px]">
                            <Check
                              size={15}
                              className={`flex-shrink-0 mt-0.5 ${pkg.bestValue ? "text-[#A7F3D0]" : "text-[#4353FF]"
                                }`}
                            />
                            <span className={pkg.bestValue ? "text-white/95" : "text-[#334155]"}>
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
                      className={`w-full py-3 px-4 rounded-xl text-xs font-bold text-center transition-all ${pkg.bestValue
                        ? "bg-white hover:bg-[#F7F8FC] text-[#4353FF] shadow-md"
                        : "bg-[#EEF0FF] hover:bg-[#4353FF] text-[#4353FF] hover:text-white border border-[#4353FF]/25"
                        }`}
                    >
                      {pkg.cta}
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {(pricingFilter === "all" || pricingFilter === "seo") && (
            <div>
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                <div>
                  <h3 className="font-soro-display text-[26px] sm:text-[32px] leading-[1.2] tracking-normal !font-normal text-black mb-2">
                    SEO packages for B2B and ecommerce brands
                  </h3>
                  <p className="text-[16px] sm:text-[18px] text-[#777777]">
                    Pick the plan that fits your stage. Every plan starts with a full audit.
                  </p>
                </div>
                <Link
                  href="/seo-agency-nigeria"
                  prefetch={false}
                  className="text-xs font-bold text-[#4353FF] hover:underline inline-flex items-center gap-1"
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
                    className={`rounded-2xl p-7 flex flex-col justify-between transition-all ${pkg.featured
                      ? "bg-[#4353FF] text-white border-2 border-[#4353FF] shadow-[0_24px_48px_-12px_rgba(67,83,255,0.42)]"
                      : "bg-white text-[#0F172A] border border-[#E5E7EB] hover:border-[#4353FF]/50 hover:shadow-md"
                      }`}
                  >
                    <div>
                      {pkg.badge && (
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/18 text-[10px] font-extrabold uppercase tracking-widest text-white mb-2.5">
                          {pkg.badge}
                        </span>
                      )}
                      <h4
                        className={`text-xl font-bold mb-3 ${pkg.featured ? "!text-white" : "text-[#0F172A]"
                          }`}
                      >
                        {pkg.name}
                      </h4>
                      <div
                        className={`text-3xl font-extrabold tracking-tight mb-1 ${pkg.featured ? "text-white" : "text-[#0F172A]"
                          }`}
                      >
                        {pkg.price}
                      </div>
                      <div
                        className={`text-xs mb-6 pb-5 border-b ${pkg.featured
                          ? "text-white/80 border-white/20"
                          : "text-[#64748B] border-[#E5E7EB]"
                          }`}
                      >
                        {pkg.billing}
                      </div>

                      <ul className="space-y-3 mb-8">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm">
                            <Check
                              size={16}
                              className={`flex-shrink-0 mt-0.5 ${pkg.featured ? "text-[#A7F3D0]" : "text-[#059669]"
                                }`}
                            />
                            <span className={pkg.featured ? "text-white/95" : "text-[#334155]"}>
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
                      className={`w-full py-3.5 px-5 rounded-xl text-xs sm:text-sm font-bold text-center transition-all ${pkg.featured
                        ? "bg-white hover:bg-[#F7F8FC] text-[#4353FF] shadow-md"
                        : "bg-[#EEF0FF] hover:bg-[#4353FF] text-[#4353FF] hover:text-white border border-[#4353FF]/25"
                        }`}
                    >
                      {pkg.cta}
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {(pricingFilter === "all" || pricingFilter === "meta") && (
            <div>
              <div className="mb-10">
                <h3 className="font-soro-display text-[26px] sm:text-[32px] leading-[1.2] tracking-normal !font-normal text-black mb-2">
                  Paid Meta Ads packages
                </h3>
                <p className="text-[16px] sm:text-[18px] text-[#777777]">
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
                    className={`rounded-2xl p-7 flex flex-col justify-between transition-all ${pkg.featured
                      ? "bg-[#4353FF] text-white border-2 border-[#4353FF] shadow-[0_24px_48px_-12px_rgba(67,83,255,0.42)]"
                      : "bg-white text-[#0F172A] border border-[#E5E7EB] hover:border-[#4353FF]/50 hover:shadow-md"
                      }`}
                  >
                    <div>
                      {pkg.badge && (
                        <span className="inline-block px-2.5 py-0.5 rounded-full bg-white/18 text-[10px] font-extrabold uppercase tracking-widest text-white mb-2.5">
                          {pkg.badge}
                        </span>
                      )}
                      <h4
                        className={`text-xl font-bold mb-3 ${pkg.featured ? "!text-white" : "text-[#0F172A]"
                          }`}
                      >
                        {pkg.name}
                      </h4>
                      <div
                        className={`text-3xl font-extrabold tracking-tight mb-1 ${pkg.featured ? "text-white" : "text-[#0F172A]"
                          }`}
                      >
                        {pkg.price}
                      </div>
                      <div
                        className={`text-xs mb-6 pb-5 border-b ${pkg.featured
                          ? "text-white/80 border-white/20"
                          : "text-[#64748B] border-[#E5E7EB]"
                          }`}
                      >
                        {pkg.billing}
                      </div>

                      <ul className="space-y-3 mb-8">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5 text-sm">
                            <Check
                              size={16}
                              className={`flex-shrink-0 mt-0.5 ${pkg.featured ? "text-[#A7F3D0]" : "text-[#4353FF]"
                                }`}
                            />
                            <span className={pkg.featured ? "text-white/95" : "text-[#334155]"}>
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
                      className={`w-full py-3.5 px-5 rounded-xl text-xs sm:text-sm font-bold text-center transition-all ${pkg.featured
                        ? "bg-white hover:bg-[#F7F8FC] text-[#4353FF] shadow-md"
                        : "bg-[#EEF0FF] hover:bg-[#4353FF] text-[#4353FF] hover:text-white border border-[#4353FF]/25"
                        }`}
                    >
                      {pkg.cta}
                    </a>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Cross-link to Training Academy */}
          <div className="rounded-2xl bg-white border border-[#E5E7EB] p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[#EEF0FF] text-[#4353FF] flex items-center justify-center flex-shrink-0">
                <Sparkles size={19} />
              </div>
              <div>
                <div className="text-sm font-bold text-[#0F172A]">
                  Looking to learn Digital Marketing &amp; SEO yourself instead?
                </div>
                <div className="text-xs text-[#64748B]">
                  Explore our hands-on training cohorts at ChyWeb Academy Nigeria.
                </div>
              </div>
            </div>
            <Link
              href="/digital-marketing-training-nigeria"
              prefetch={false}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white hover:bg-[#4353FF] text-[#4353FF] hover:text-white border border-[#4353FF]/25 text-xs font-bold transition-colors flex-shrink-0"
            >
              <span>View Digital Marketing Training</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 9: CLIENTS' REVIEWS ("We Do What We Say, Hold Ourselves Accountable, Get Results")
      ================================================================ */}
      <section className="py-20 md:py-24 bg-white border-b border-[#ebebeb]">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="text-center space-y-3 mb-10 max-w-[740px] mx-auto">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#4353FF]">
              Clients&apos; Reviews
            </span>
            <h2 className="font-soro-display text-[32px] sm:text-[38px] md:text-[44px] leading-[1.2] tracking-normal !font-normal text-black">
              We Do What We Say, Hold Ourselves Accountable, Get Results
            </h2>
            <p className="text-[17px] sm:text-[20px] text-[#777777]">
              What Nigerian founders and marketing teams experience after launching with ChyWeb Digital.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(showAllReviews ? REVIEWS : REVIEWS.slice(0, 3)).map((r, idx) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05 }}
                className="bg-[#fafafa] hover:bg-white border border-[#ebebeb] hover:border-[#4353FF]/35 rounded-[24px] p-6 transition-all flex flex-col justify-between"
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
                      <div className="text-xs text-[#777777] truncate">
                        {r.role} • {r.company}
                      </div>
                    </div>
                  </div>
                  <p className="text-[15px] text-[#555555] leading-relaxed mb-4">
                    &ldquo;{r.quote}&rdquo;
                  </p>
                </div>
                <div className="text-[11px] font-medium text-[#999999] pt-3 border-t border-[#e5e7eb]">
                  {r.date}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="flex justify-center mt-8 relative z-10">
            <button
              type="button"
              onClick={() => setShowAllReviews(!showAllReviews)}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white border border-[#ebebeb] hover:border-[#4353FF]/40 shadow-xs text-xs sm:text-sm font-medium cursor-pointer"
            >
              <span className="text-[#777777]">Verified Nigerian client results</span>
              <span className="text-[#d4d4d4]">|</span>
              <span className="text-[#4353FF] font-semibold">
                {showAllReviews ? "Show fewer reviews" : "Read all 6 reviews"}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 10: INTEGRATED MARTECH DOCK + ASYMMETRIC WHY CHOOSE US SPLIT
      ================================================================ */}
      <section id="why-choose-us" className="py-20 md:py-24 bg-[#fafafa] border-b border-[#ebebeb]">
        <div className="max-w-[1140px] mx-auto px-4">
          {/* Sleek Compact MarTech Stack Dock */}
          <div className="rounded-[28px] bg-white border border-[#ebebeb] p-6 sm:p-8 mb-20 shadow-2xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 mb-6 border-b border-[#ebebeb]">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-widest text-[#4353FF] mb-1">
                  Integrated With Your Growth Stack
                </span>
                <h2 className="font-soro-display text-[24px] sm:text-[30px] leading-[1.2] tracking-normal !font-normal text-black">
                  Our Core MarTech &amp; Conversion Stack
                </h2>
              </div>

              <div className="inline-flex flex-wrap items-center gap-1.5 bg-[#fafafa] border border-[#ebebeb] p-1 rounded-full self-start lg:self-auto">
                {[
                  { id: "all", label: "All Tools" },
                  { id: "web", label: "Websites & Stores" },
                  { id: "seo", label: "SEO & AI Search" },
                  { id: "ads", label: "Paid Ads" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStackFilter(tab.id as "all" | "web" | "seo" | "ads")}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${stackFilter === tab.id
                      ? "bg-[#4353FF] text-white"
                      : "text-[#777777] hover:text-black"
                      }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {visibleStack.map((item) => (
                <div
                  key={item.name}
                  className="rounded-2xl bg-[#fafafa] border border-[#ebebeb] px-4 py-3.5 flex items-center justify-between gap-3 hover:border-[#4353FF]/40 transition-colors"
                >
                  <div className="min-w-0">
                    <span
                      className={`inline-block text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded mb-1 ${item.badgeClass}`}
                    >
                      {item.category}
                    </span>
                    <div className="font-soro-display text-[15px] !font-normal text-black truncate">
                      {item.name}
                    </div>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-[#10B981] flex-shrink-0" title="Ready" />
                </div>
              ))}
            </div>
          </div>

          {/* Asymmetric 2-Column Editorial Split: Why Choose Us */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#4353FF] mb-3">
                Why Choose Us
              </span>
              <h2 className="font-soro-display text-[32px] sm:text-[38px] md:text-[42px] leading-[1.18] !font-normal text-black mb-4">
                Why businesses choose ChyWeb Digital
              </h2>
              <p className="text-[16px] sm:text-[18px] text-[#777777] leading-relaxed mb-7">
                Plenty of agencies can build a website or run an ad. Here&apos;s what sets us apart — and why founders stay with us long term.
              </p>
              <a
                href={getWhatsAppUrl(
                  "Hello David, I'd like to book a free strategy call with ChyWeb Digital."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="soro-primary-pill inline-flex items-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold text-sm hover:scale-[1.02] transition-transform"
              >
                <span>Book Free Strategy Call</span>
                <ArrowRight size={15} />
              </a>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#ebebeb] rounded-[28px] divide-y divide-[#ebebeb] overflow-hidden shadow-2xs">
              {WHY_CHOOSE_US.map((item, idx) => {
                const dotColors = [
                  "bg-[#4353FF]",
                  "bg-[#10B981]",
                  "bg-[#0EA5E9]",
                  "bg-[#7C3AED]",
                  "bg-[#F59E0B]",
                  "bg-[#4353FF]",
                ];
                return (
                  <div
                    key={item.title}
                    className="p-6 sm:p-7 flex items-start gap-4 sm:gap-5 hover:bg-[#fafafa] transition-colors"
                  >
                    <div className="flex flex-col items-center gap-1.5 pt-1 flex-shrink-0">
                      <span className="text-[11px] font-bold font-mono text-[#94A3B8]">
                        0{idx + 1}
                      </span>
                      <span className={`w-2 h-2 rounded-full ${dotColors[idx % dotColors.length]}`} />
                    </div>
                    <div>
                      <h3 className="font-soro-display text-[20px] sm:text-[22px] leading-[1.22] !font-normal text-black mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-[14.5px] sm:text-[15px] text-[#777777] leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 11: FAQ ("Frequently asked questions")
      ================================================================ */}
      <section id="faq" className="py-20 md:py-24 bg-white border-b border-[#ebebeb]">
        <div className="max-w-[960px] mx-auto px-4">
          <div className="mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#4353FF] mb-2">
              FAQ
            </span>
            <h2 className="font-soro-display text-[32px] sm:text-[38px] md:text-[44px] leading-[1.22] tracking-normal !font-normal text-black">
              Frequently asked questions
            </h2>
          </div>

          <div className="bg-white border border-[#ebebeb] rounded-[24px] overflow-hidden divide-y divide-[#ebebeb]">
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
                    <span className="font-soro-display text-lg sm:text-xl !font-normal text-black">
                      {faq.question}
                    </span>
                    <span
                      className={`flex-shrink-0 w-6 h-6 flex items-center justify-center text-[#4353FF] transition-transform duration-300 ${isOpen ? "rotate-45" : ""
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
                        <div className="px-6 sm:px-8 pt-1 pb-6 text-base text-[#777777] leading-relaxed">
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
          SECTION 11.5: KINETIC SCROLL STATEMENT BAND
      ================================================================ */}
      <GrowthScrollStatement />

      {/* ================================================================
          SECTION 12: WAB-STYLE SELECTIVE QUALIFICATION & SORO FINALE CTA
      ================================================================ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[1060px] mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="rounded-[32px] bg-[#fafafa] text-black p-8 sm:p-12 md:p-16 relative overflow-hidden border border-[#ebebeb] shadow-[0_24px_60px_-15px_rgba(15,23,42,0.06)]"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
              <div className="lg:col-span-4 flex flex-col items-center text-center">
                <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-[3px] border-[#4353FF] shadow-lg mb-4 bg-white">
                  <Image
                    src="/images/oko-david-headshot.webp"
                    alt="Oko David — Lead SEO & AI Search Strategist"
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 144px, 176px"
                    loading="eager"
                    className="object-cover object-top"
                  />
                </div>
                <div className="font-soro-display text-xl !font-normal text-black">
                  Oko David
                </div>
                <div className="text-xs text-[#777777] font-medium">
                  Head of Marketing &amp; SEO Strategy
                </div>
              </div>

              <div className="lg:col-span-8 text-center lg:text-left">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#4353FF] mb-3">
                  <Calendar size={14} />
                  <span>Free 30-Minute Strategy Call</span>
                </div>
                <h2 className="font-soro-display text-[36px] sm:text-[46px] md:text-[52px] leading-[1.1] tracking-normal !font-normal text-black mb-4">
                  Are you ready to <span className="text-[#4353FF]">boost leads &amp; sales?</span>
                </h2>
                <p className="text-[17px] sm:text-[19px] text-[#777777] leading-relaxed mb-6">
                  We partner with serious businesses ready to invest in a website, SEO system, and Paid Meta Ads funnel that delivers ROI far beyond the package cost. Let&apos;s audit your competitors and map out your next 90 days.
                </p>

                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-8 text-xs">
                  <div className="bg-white border border-[#ebebeb] rounded-full px-4 py-2 flex items-center gap-2">
                    <Clock size={14} className="text-[#059669]" />
                    <span className="text-black font-medium">30 Mins on Google Meet</span>
                  </div>
                  <div className="bg-white border border-[#ebebeb] rounded-full px-4 py-2 flex items-center gap-2">
                    <Globe size={14} className="text-[#4353FF]" />
                    <span className="text-black font-medium">Live Competitor Check</span>
                  </div>
                  <div className="bg-white border border-[#ebebeb] rounded-full px-4 py-2 flex items-center gap-2">
                    <ShieldCheck size={14} className="text-[#059669]" />
                    <span className="text-black font-medium">Zero Obligation Audit</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                  <a
                    href={getWhatsAppUrl(
                      "Hello David, I want to book my free 30-minute strategy call with ChyWeb Digital."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="soro-primary-pill inline-flex items-center justify-center gap-2.5 px-10 sm:px-12 py-4 rounded-full text-white font-semibold text-[17px] hover:scale-[1.02] transition-transform"
                  >
                    <MessageCircle size={18} />
                    <span>Book My Free Strategy Call</span>
                    <ArrowRight size={17} />
                  </a>

                  <a
                    href="tel:+2349067623555"
                    className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-white hover:bg-[#EEF0FF] text-black border border-[#ebebeb] hover:border-[#4353FF] font-semibold text-sm transition-colors"
                  >
                    <Phone size={15} className="text-[#4353FF]" />
                    <span>0906 762 3555</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          MOBILE STICKY WHATSAPP BAR (Appears only after scrolling past Hero)
      ================================================================ */}
      <AnimatePresence>
        {showStickyBar && (
          <motion.div
            initial={{ y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 90, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="fixed bottom-0 left-0 right-0 z-40 p-3 bg-white/95 backdrop-blur-xl border-t border-[#E5E7EB] shadow-[0_-8px_30px_rgba(0,0,0,0.08)] md:hidden"
          >
            <a
              href={getWhatsAppUrl(
                "Hello David, I'd like to book my free 30-minute strategy call with ChyWeb Digital."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 px-5 rounded-full bg-[#4353FF] text-white font-semibold text-xs shadow-md flex items-center justify-between"
            >
              <div className="flex items-center gap-2.5">
                <MessageCircle size={17} className="text-white" />
                <div className="text-left">
                  <span className="block text-[10px] text-white/80 uppercase tracking-wider font-bold">
                    Free 30-Min Google Meet
                  </span>
                  <span className="text-xs font-bold text-white">
                    Book My Free Strategy Call
                  </span>
                </div>
              </div>
              <ArrowRight size={16} />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
