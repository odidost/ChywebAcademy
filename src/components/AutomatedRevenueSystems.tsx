"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  Database,
  ExternalLink,
  Globe,
  MessageCircle,
  Sparkles,
  TrendingUp,
  X,
  ZoomIn,
} from "lucide-react";
import { AnimatePresence, motion, useInView } from "framer-motion";

const WHATSAPP_NUMBER = "2349067623555";

function getWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

interface ProofImage {
  src: string;
  label: string;
}

interface SiteShowcase {
  domain: string;
  liveUrl?: string;
  imageSrc: string;
  logoSrc?: string;
  headline: string;
  stackTag: string;
}

interface SystemItem {
  id: string;
  category: "ads" | "seo" | "web";
  tabLabel: string;
  emoji: string;
  client: string;
  industry: string;
  timeframe: string;
  beforeText: string;
  afterText: string;
  outcomeMetric: string;
  outcomeDesc: string;
  packageAnchor: string;
  workflow: { label: string; tone: "blue" | "light" | "indigo" | "mint" }[];
  proofImages?: ProofImage[];
  siteShowcase?: SiteShowcase;
}

const INTENT_FILTERS = [
  { id: "all", label: "All Systems (8)" },
  { id: "ads", label: "🔥 Get Leads Today (Meta Ads)" },
  { id: "seo", label: "🔍 Rank on Google & AI (SEO)" },
  { id: "web", label: "💻 Convert Traffic (Websites)" },
] as const;

const AUTO_PREVIEW_IDS = ["marsan", "foci", "ecom-seo"];

const SYSTEMS: SystemItem[] = [
  {
    id: "marsan",
    category: "ads",
    tabLabel: "Marsan (Meta Ads)",
    emoji: "💬",
    client: "Marsan Fb Campaigns",
    industry: "Paid Meta Ads → WhatsApp DM Sales",
    timeframe: "Tracked Campaign Scale",
    beforeText: "Boosted posts with inconsistent DM flow and untracked spend",
    afterText: "1,522+ conversations from ₦751/chat & 220,149 tracked reach",
    outcomeMetric: "1,522+ Conversations · 220,149 Reach",
    outcomeDesc:
      "Built and managed high-intent Meta messaging campaigns generating 537,340 impressions (₦1,977,309.73 spent), 1,381 messaging conversations at ₦1,024.88/chat, and high-efficiency sprints at ₦751.00 per conversation.",
    packageAnchor: "Powered by Done-For-You Paid Meta Ads (₦200,000/mo)",
    workflow: [
      { label: "Meta Video & Feed Ads", tone: "blue" },
      { label: "Click-to-WhatsApp Funnel", tone: "light" },
      { label: "DM Lead Qualification", tone: "indigo" },
      { label: "Sales Conversion (₦751/Chat)", tone: "mint" },
    ],
    proofImages: [
      {
        src: "/images/meta-ads-marsan-reach.jpg",
        label: "Marsan Fb — 220,149 Reach • 537,340 Impressions • ₦1.97M Spend",
      },
      {
        src: "/images/meta-ads-conversations-1381.jpg",
        label: "1,381 Messaging Conversations Started @ ₦1,024.88",
      },
      {
        src: "/images/meta-ads-conversations-141.jpg",
        label: "141 Messaging Conversations Started @ ₦751.00",
      },
    ],
  },
  {
    id: "foci",
    category: "seo",
    tabLabel: "Foci Skills Academy",
    emoji: "🎓",
    client: "fociskillsacademy.com",
    industry: "EdTech Organic SEO & AI Search",
    timeframe: "90-Day SEO Sprint",
    beforeText: "Over-reliant on paid ads with weak Google Search visibility",
    afterText: "6.43K impressions, 5.5% CTR & 6.3 average position in 90 days",
    outcomeMetric: "6.43K Impressions · 5.5% CTR · Pos 6.3",
    outcomeDesc:
      "Executed full technical SEO cleanup, search-intent keyword mapping, and on-page restructuring—pushing average Google ranking to position 6.3 with a 5.5% organic click-through rate in 90 days.",
    packageAnchor: "Powered by Growth SEO Plan (₦350,000/mo)",
    workflow: [
      { label: "Technical SEO Audit", tone: "blue" },
      { label: "Course Page Optimization", tone: "light" },
      { label: "Search Console Indexing", tone: "indigo" },
      { label: "Consistent Student Enquiries", tone: "mint" },
    ],
    proofImages: [
      {
        src: "/images/gsc-fociskills-performance.jpg",
        label: "Foci Skills Academy GSC — 355 Clicks • 6.43K Impressions • 5.5% CTR • 6.3 Pos",
      },
    ],
  },
  {
    id: "ecom-seo",
    category: "seo",
    tabLabel: "Ecommerce SEO Scale",
    emoji: "🛍️",
    client: "Nigerian Ecommerce Scale",
    industry: "High-Volume Category & Product SEO",
    timeframe: "3-Month Scale",
    beforeText: "Unoptimized catalog pages missing Google & AI shopping traffic",
    afterText: "1.88M impressions & 7,510 organic clicks at 7.1 avg position",
    outcomeMetric: "1.88M Impressions · 7.51K Clicks (90 Days)",
    outcomeDesc:
      "Engineered scalable category architecture, schema markup, and buyer-guide content across Google Search and AI Overviews—generating 1.88 million impressions and 7,510 organic clicks in 3 months at position 7.1.",
    packageAnchor: "Powered by Ecommerce SEO Plan (₦450,000/mo)",
    workflow: [
      { label: "Keyword & Category Map", tone: "blue" },
      { label: "Product Schema & Speed", tone: "light" },
      { label: "AI Overview & ChatGPT SEO", tone: "indigo" },
      { label: "24/7 Organic Store Orders", tone: "mint" },
    ],
    proofImages: [
      {
        src: "/images/gsc-growth-performance.jpg",
        label: "3-Month Search Scale — 7.51K Clicks • 1.88M Impressions • 7.1 Avg Pos",
      },
    ],
  },
  {
    id: "mora",
    category: "web",
    tabLabel: "Mora Dental Clinic",
    emoji: "🦷",
    client: "Mora Dental Clinic",
    industry: "Healthcare Web Design & Booking",
    timeframe: "4–6 Week Build",
    beforeText: "Slow manual phone scheduling & buried dental treatment details",
    afterText: "Trust-first Next.js clinic site with 24/7 appointment requests",
    outcomeMetric: "Frictionless Patient Booking Funnel",
    outcomeDesc:
      "Built a modern, trust-first dental clinic Next.js platform designed around patient reassurance—featuring clear dental treatment pages, mobile-first appointment selection, and instant clinic confirmation.",
    packageAnchor: "Built on Web Design + Full-Service SEO (₦700,000)",
    workflow: [
      { label: "Local Clinic SEO & Ads", tone: "blue" },
      { label: "Mora Dental Next.js Site", tone: "light" },
      { label: "Treatment & Slot Selector", tone: "indigo" },
      { label: "Instant Appointment Alert", tone: "mint" },
    ],
    siteShowcase: {
      domain: "moradental.ng",
      imageSrc: "/images/portfolio-mora-dental.webp",
      headline: "Mora Dental — Feel good about your smile.",
      stackTag: "Next.js • Patient Booking • Local SEO",
    },
  },
  {
    id: "nera",
    category: "web",
    tabLabel: "NERA SPA (Jos)",
    emoji: "💆🏾‍♀️",
    client: "Nera Spa · Rayfield, Jos",
    industry: "Boutique Day Spa & Wellness",
    timeframe: "4-Week Build",
    beforeText: "Repetitive DM price-checking before guests book a spa session",
    afterText: "Interactive ritual picker & direct WhatsApp spa reservations",
    outcomeMetric: "Automated Spa Session Reservations",
    outcomeDesc:
      "Designed a serene, high-converting boutique day spa web platform for Rayfield, Jos—allowing guests to browse massage & facial rituals, pick a preferred time window, and reserve directly.",
    packageAnchor: "Built on Corporate / Booking Website (₦350,000)",
    workflow: [
      { label: "Instagram & Google Maps", tone: "blue" },
      { label: "NERA SPA Portal", tone: "light" },
      { label: "Ritual & Package Picker", tone: "indigo" },
      { label: "WhatsApp Concierge Sync", tone: "mint" },
    ],
    siteShowcase: {
      domain: "neraspa.ng",
      imageSrc: "/images/portfolio-nera-spa.jpg",
      headline: "Nera Spa · Rayfield, Jos · Boutique Day Spa",
      stackTag: "Next.js • Spa Ritual Selector • Google Maps",
    },
  },
  {
    id: "oreva",
    category: "web",
    tabLabel: "Oreva Apartments",
    emoji: "🏢",
    client: "Oreva Residences",
    industry: "Hospitality & Direct Reservations",
    timeframe: "4–6 Week Build",
    beforeText: "Losing 15–25% margin per booking to third-party OTA platforms",
    afterText: "Mobile-first direct suite booking flow engineered for 0% OTA fees",
    outcomeMetric: "Direct Guest Bookings (0% OTA Fee)",
    outcomeDesc:
      "Built a fast, mobile-first hospitality website for Oreva Apartments engineered to turn Google Maps and Instagram apartment searches into direct bookings without losing 15–25% to OTA commissions.",
    packageAnchor: "Built on Web Design + Full-Service SEO (₦700,000)",
    workflow: [
      { label: "Google Maps & Hospitality SEO", tone: "blue" },
      { label: "Oreva Residences Website", tone: "light" },
      { label: "Suite & Date Availability", tone: "indigo" },
      { label: "Direct Bank / Paystack Hold", tone: "mint" },
    ],
    siteShowcase: {
      domain: "orevaresidences.com",
      imageSrc: "/images/portfolio-oreva-apartments.webp",
      headline: "Oreva Residences — Direct Luxury Apartment Bookings",
      stackTag: "Next.js • 0% OTA Direct Booking • Speed Optimized",
    },
  },
  {
    id: "carethivo",
    category: "web",
    tabLabel: "Carethivo",
    emoji: "❤️",
    client: "Carethivo Health Platform",
    industry: "Healthcare & Homecare Discovery",
    timeframe: "Custom Healthcare Build",
    beforeText: "Generic site layout without care-type routing or compliance trust",
    afterText: "Structured homecare matching & NDPA-conscious patient intake",
    outcomeMetric: "Compliance-Ready Patient Funnel",
    outcomeDesc:
      "Architected a structured healthcare web platform connecting families with verified homecare and clinical support through clean navigation, trust credentials, and privacy-conscious inquiry capture.",
    packageAnchor: "Built on Corporate / Healthcare Website (₦350,000+)",
    workflow: [
      { label: "Condition & Care SEO", tone: "blue" },
      { label: "Carethivo Trust Portal", tone: "light" },
      { label: "Care Needs Screener", tone: "indigo" },
      { label: "Care Coordinator Dispatch", tone: "mint" },
    ],
    siteShowcase: {
      domain: "carethivo.com",
      imageSrc: "/images/portfolio-carethivo.webp",
      headline: "Carethivo — Clinical & Homecare Trust Platform",
      stackTag: "Healthcare Funnel • NDPA Ready • Search Schema",
    },
  },
  {
    id: "aitools",
    category: "seo",
    tabLabel: "AiToolsHaven & OGCheck",
    emoji: "🤖",
    client: "AiToolsHaven · OGCheck · Stevie",
    industry: "Programmatic SEO & SaaS Products",
    timeframe: "Edge Next.js Build",
    beforeText: "Static pages unable to capture long-tail product & tool searches",
    afterText: "Fast schema-driven Next.js platforms built for compounding search",
    outcomeMetric: "High-Scale Organic & Product Builds",
    outcomeDesc:
      "Built scalable Next.js web products—including AiToolsHaven (AI tools directory), OGCheck (social meta inspector), and personal brand hubs—engineered for fast Core Web Vitals, schema, and compounding organic search.",
    packageAnchor: "Built on Web Design + Full-Service SEO (₦700,000)",
    workflow: [
      { label: "Programmatic Next.js Build", tone: "blue" },
      { label: "Structured Schema & OG", tone: "light" },
      { label: "Google & AI Search Index", tone: "indigo" },
      { label: "Compounding Organic Traffic", tone: "mint" },
    ],
    siteShowcase: {
      domain: "aitoolshaven.com",
      liveUrl: "https://aitoolshaven.com",
      imageSrc: "/images/ecommerce_real_workspace_opt.jpg",
      logoSrc: "/images/aitoolshaven-logo.svg",
      headline: "AiToolsHaven & OGCheck — Programmatic SEO & SaaS",
      stackTag: "Next.js • Programmatic SEO • Edge Performance",
    },
  },
];

export default function AutomatedRevenueSystems() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });
  const [intentFilter, setIntentFilter] = useState<"all" | "ads" | "seo" | "web">("all");
  const [activeId, setActiveId] = useState<string>("marsan");
  const [userInteracted, setUserInteracted] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [businessInput, setBusinessInput] = useState("");
  const [activeProofIdx, setActiveProofIdx] = useState(0);
  const [lightbox, setLightbox] = useState<ProofImage | null>(null);

  // Gentle auto-preview across verified proof tabs only while section is in view
  useEffect(() => {
    if (!isInView || userInteracted || isHovering || lightbox || businessInput.trim() !== "") return;
    const timer = setInterval(() => {
      setActiveId((prev) => {
        const idx = AUTO_PREVIEW_IDS.indexOf(prev);
        const nextIdx = idx === -1 ? 0 : (idx + 1) % AUTO_PREVIEW_IDS.length;
        return AUTO_PREVIEW_IDS[nextIdx];
      });
      setActiveProofIdx(0);
    }, 5500);
    return () => clearInterval(timer);
  }, [isInView, userInteracted, isHovering, lightbox, businessInput]);

  const filteredSystems =
    intentFilter === "all" ? SYSTEMS : SYSTEMS.filter((s) => s.category === intentFilter);

  const activeSystem = SYSTEMS.find((s) => s.id === activeId) ?? SYSTEMS[0];

  const ctaWhatsAppUrl = getWhatsAppUrl(
    businessInput.trim()
      ? `Hello David, I saw the ${activeSystem.client} system (${activeSystem.packageAnchor}) on ChyWeb Digital. Please run a free audit for my business: ${businessInput.trim()}`
      : `Hello David, I saw the ${activeSystem.client} system (${activeSystem.packageAnchor}) on ChyWeb Digital and want to build this for my business.`
  );

  const handleSelectIntent = (intent: "all" | "ads" | "seo" | "web") => {
    setUserInteracted(true);
    setIntentFilter(intent);
    const matching = intent === "all" ? SYSTEMS : SYSTEMS.filter((s) => s.category === intent);
    if (matching.length > 0 && !matching.some((s) => s.id === activeId)) {
      setActiveId(matching[0].id);
      setActiveProofIdx(0);
    }
  };

  const handleSelectTab = (id: string) => {
    setUserInteracted(true);
    setActiveId(id);
    setActiveProofIdx(0);
  };

  return (
    <section
      ref={sectionRef}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className="py-20 md:py-24 bg-white border-b border-[#E5E7EB]"
    >
      <div className="max-w-[1160px] mx-auto px-4">
        {/* TITLE BLOCK */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="max-w-[780px] mx-auto text-center mb-10"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#4353FF] mb-3">
            A Preview of Our Automated Client Revenue Systems
          </span>
          <h2 className="font-soro-display text-[32px] sm:text-[38px] md:text-[44px] leading-[1.22] tracking-normal !font-normal text-black mb-4">
            See the Marketing Systems We Build for Your Business
          </h2>
          <p className="text-[17px] sm:text-[20px] leading-[1.45] text-[#777777] font-normal">
            We don&apos;t just sell static websites. We build integrated marketing machines—from Dental, Spa, and Hospitality booking sites to Google SEO and Paid Meta Ads funnels—that turn searches and clicks into booked revenue.
          </p>
        </motion.div>

        {/* INTENT-GROUPED SELECTOR BAR */}
        <div className="bg-[#F7F8FC] rounded-2xl border border-[#E5E7EB] p-4 sm:p-6 shadow-2xs mb-8 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-[#E5E7EB]">
            <div>
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0F172A]">
                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                <span>Filter by What Your Business Needs Now</span>
                {!userInteracted && (
                  <span className="px-2 py-0.5 rounded-full bg-[#EEF0FF] text-[#4353FF] text-[10px] font-bold">
                    Auto-Previewing Proof
                  </span>
                )}
              </div>
              <p className="text-xs text-[#64748B] mt-0.5">
                Pick a goal below or inspect any built website &amp; campaign dashboard.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {INTENT_FILTERS.map((f) => {
                const isSelected = intentFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => handleSelectIntent(f.id)}
                    className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#4353FF] text-white shadow-2xs"
                        : "bg-white hover:bg-[#EEF0FF] text-[#475569] border border-[#E5E7EB]"
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {filteredSystems.map((sys) => {
              const isOn = sys.id === activeId;
              return (
                <button
                  key={sys.id}
                  type="button"
                  onClick={() => handleSelectTab(sys.id)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                    isOn
                      ? "bg-[#0F172A] text-white shadow-sm border border-[#0F172A]"
                      : "bg-white hover:bg-[#EEF0FF] text-[#334155] border border-[#E5E7EB]"
                  }`}
                >
                  <span>{sys.emoji}</span>
                  <span>{sys.tabLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* MAIN TWO-COLUMN INTERACTIVE GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
          {/* LEFT COLUMN: CLIENT / PROJECT CONTAINER */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSystem.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#64748b] inline-flex items-center gap-1.5">
                    <Globe size={13} className="text-[#2258FF]" />
                    <span>Client / Project: {activeSystem.client}</span>
                  </span>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#06D6A0]/15 text-[#047857] text-[11px] font-bold">
                      {activeSystem.timeframe}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#EEF0FF] text-[#4353FF] text-[11px] font-bold">
                      {activeSystem.industry}
                    </span>
                  </div>
                </div>

                <h3 className="font-soro-display text-[26px] sm:text-[32px] leading-[1.18] tracking-normal !font-normal text-black mb-3">
                  {activeSystem.outcomeMetric}
                </h3>

                <p className="text-sm sm:text-base text-[#4a5565] leading-relaxed mb-5">
                  {activeSystem.outcomeDesc}
                </p>

                {/* Before -> After Problem Framing Strip */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  <div className="rounded-xl bg-rose-50/70 border border-rose-200/70 p-3.5">
                    <div className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-rose-600 mb-1">
                      Before ChyWeb
                    </div>
                    <p className="text-xs font-medium text-[#364153] leading-relaxed">
                      {activeSystem.beforeText}
                    </p>
                  </div>
                  <div className="rounded-xl bg-emerald-50/70 border border-emerald-200/80 p-3.5">
                    <div className="text-[10px] font-mono font-extrabold uppercase tracking-wider text-[#059669] mb-1">
                      After System Launch
                    </div>
                    <p className="text-xs font-semibold text-[#0b0f19] leading-relaxed">
                      {activeSystem.afterText}
                    </p>
                  </div>
                </div>

                {/* Package Price Anchor + 1-Field Micro-Capture + CTA */}
                <div className="pt-5 border-t border-[#E2E8F0] space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-[#EEF0FF]/70 border border-[#4353FF]/20">
                    <span className="text-xs font-bold text-[#0F172A]">
                      {activeSystem.packageAnchor}
                    </span>
                    <a
                      href="#pricing"
                      className="text-xs font-extrabold text-[#4353FF] hover:underline whitespace-nowrap"
                    >
                      Compare Packages ↑
                    </a>
                  </div>

                  {/* 1-Field Audit Micro-Capture */}
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      window.open(ctaWhatsAppUrl, "_blank", "noopener,noreferrer");
                    }}
                    className="space-y-3"
                  >
                    <div>
                      <label
                        htmlFor="chyweb-audit-input"
                        className="block text-[11px] font-bold uppercase tracking-wider text-[#312E60] mb-1.5"
                      >
                        Want a Free Audit Like This? Enter Your Website or @Handle
                      </label>
                      <div className="flex flex-col sm:flex-row gap-2.5">
                        <input
                          id="chyweb-audit-input"
                          type="text"
                          value={businessInput}
                          onChange={(e) => setBusinessInput(e.target.value)}
                          placeholder="e.g. yourbusiness.com.ng or @yourbrand"
                          className="flex-1 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] focus:border-[#2258FF] focus:bg-white focus:outline-none text-sm text-[#0b0f19] placeholder:text-[#94a3b8] transition-all"
                        />
                        <button
                          type="submit"
                          className="soro-primary-pill inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full text-white font-semibold text-sm hover:scale-[1.01] transition-transform cursor-pointer flex-shrink-0"
                        >
                          <MessageCircle size={17} />
                          <span>
                            {businessInput.trim()
                              ? "Send for Free Audit"
                              : "Build This System"}
                          </span>
                          <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[#64748b]">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar size={13} className="text-[#059669]" />
                        <span>Free 30-min audit • Fixed pricing • Zero obligation</span>
                      </span>
                      {businessInput.trim() && (
                        <span className="text-[#2258FF] font-bold">
                          ✓ Pre-filled for David on WhatsApp
                        </span>
                      )}
                    </div>
                  </form>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT COLUMN: BACKEND WORKFLOW + REAL PROOF / BUILT WEBSITE SHOWCASE */}
          <div className="lg:col-span-6 space-y-6">
            {/* Backend Workflow Panel */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 shadow-2xs">
              <div className="flex items-center justify-between gap-3 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0F172A] text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                  <Sparkles size={11} className="text-[#818CF8]" />
                  <span>System Backend Workflow</span>
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#059669]">
                  <Database size={13} />
                  <span>Auto-Synchronized</span>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {activeSystem.workflow.map((node, idx) => {
                  const toneMap = {
                    blue: "bg-[#4353FF] text-white",
                    light: "bg-[#F7F8FC] text-[#0F172A] border border-[#E5E7EB]",
                    indigo: "bg-[#0F172A] text-white",
                    mint: "bg-[#ECFDF5] text-[#059669] border border-[#10B981]/30 font-bold",
                  };
                  return (
                    <div key={node.label} className="flex items-center gap-2">
                      <div
                        className={`px-3 py-2 rounded-xl text-xs font-semibold ${toneMap[node.tone]}`}
                      >
                        {node.label}
                      </div>
                      {idx < activeSystem.workflow.length - 1 && (
                        <span className="text-[#4353FF] font-bold text-sm">➔</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Verified Analytics Proof or Built Website Showcase */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`visual-${activeSystem.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                {activeSystem.proofImages && activeSystem.proofImages.length > 0 && (
                  <div className="p-5 sm:p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="text-xs font-bold text-[#0b0f19] inline-flex items-center gap-1.5">
                        <TrendingUp size={14} className="text-[#2258FF]" />
                        <span>Verified Analytics Screenshot</span>
                      </span>
                      {activeSystem.proofImages.length > 1 && (
                        <div className="flex gap-1.5">
                          {activeSystem.proofImages.map((img, i) => (
                            <button
                              key={img.src}
                              type="button"
                              onClick={() => setActiveProofIdx(i)}
                              className={`px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer transition-all ${
                                activeProofIdx === i
                                  ? "bg-[#4353FF] text-white"
                                  : "bg-[#F7F8FC] text-[#64748B] border border-[#E5E7EB]"
                              }`}
                            >
                              Proof {i + 1}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {(() => {
                      const img =
                        activeSystem.proofImages[activeProofIdx] ?? activeSystem.proofImages[0];
                      return (
                        <button
                          type="button"
                          onClick={() => setLightbox(img)}
                          className="relative w-full aspect-[16/9] rounded-xl overflow-hidden bg-[#F4F6FF] border border-[#E2E8F0] group cursor-zoom-in block"
                        >
                          <Image
                            src={img.src}
                            alt={img.label}
                            fill
                            sizes="(max-width: 1024px) 100vw, 560px"
                            loading="eager"
                            className="object-contain p-1 group-hover:scale-[1.01] transition-transform duration-300"
                          />
                          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0b0f19]/80 text-white text-[11px] font-semibold">
                            <ZoomIn size={12} />
                            <span>Inspect Full Proof</span>
                          </span>
                        </button>
                      );
                    })()}
                    <p className="text-[11px] font-medium text-[#64748b] mt-2.5 text-center">
                      {
                        (activeSystem.proofImages[activeProofIdx] ?? activeSystem.proofImages[0])
                          .label
                      }
                    </p>
                  </div>
                )}

                {activeSystem.siteShowcase && (
                  <div className="rounded-2xl border border-[#E2E8F0] bg-white overflow-hidden shadow-xs">
                    {/* Browser Chrome Header */}
                    <div className="px-4 py-3 bg-[#F8FAFC] border-b border-[#E2E8F0] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="flex items-center gap-1 flex-shrink-0">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        </div>
                        <span className="text-[11px] font-mono text-[#4a5565] bg-white border border-[#E2E8F0] px-2.5 py-0.5 rounded-md truncate">
                          https://{activeSystem.siteShowcase.domain}
                        </span>
                      </div>

                      {activeSystem.siteShowcase.liveUrl ? (
                        <a
                          href={activeSystem.siteShowcase.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-[#2258FF] hover:underline flex-shrink-0"
                        >
                          <span>Visit Live</span>
                          <ExternalLink size={11} />
                        </a>
                      ) : (
                        <span className="text-[10px] font-bold text-[#059669] bg-[#06D6A0]/15 px-2 py-0.5 rounded-full flex-shrink-0">
                          Built Website
                        </span>
                      )}
                    </div>

                    {/* Real Project Hero Preview */}
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox({
                          src: activeSystem.siteShowcase!.imageSrc,
                          label: `${activeSystem.client} — ${activeSystem.siteShowcase!.headline}`,
                        })
                      }
                      className="relative w-full aspect-[16/9] overflow-hidden group cursor-zoom-in block bg-[#120f2d]"
                    >
                      <Image
                        src={activeSystem.siteShowcase.imageSrc}
                        alt={activeSystem.siteShowcase.headline}
                        fill
                        sizes="(max-width: 1024px) 100vw, 560px"
                        className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#120f2d]/90 via-[#120f2d]/35 to-transparent" />

                      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 text-left flex items-end justify-between gap-3">
                        <div className="min-w-0">
                          {activeSystem.siteShowcase.logoSrc && (
                            <img
                              src={activeSystem.siteShowcase.logoSrc}
                              alt={activeSystem.client}
                              className="h-6 w-auto mb-2 brightness-0 invert"
                            />
                          )}
                          <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#D9FF3F] mb-0.5">
                            {activeSystem.siteShowcase.stackTag}
                          </div>
                          <div className="text-sm sm:text-base font-bold text-white truncate">
                            {activeSystem.siteShowcase.headline}
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/15 backdrop-blur-md text-white text-[11px] font-semibold flex-shrink-0 border border-white/20">
                          <ZoomIn size={12} />
                          <span>Preview</span>
                        </span>
                      </div>
                    </button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* BOTTOM STATS BANNER (Matching wabdigital.com .wce-stats) */}
        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-6 sm:p-8 shadow-2xs">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="md:border-r md:border-[#E5E7EB] pr-2">
              <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-[#4353FF] mb-1.5">
                Tracked Meta Reach
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">220,149+</span>
            </div>
            <div className="md:border-r md:border-[#E5E7EB] pr-2">
              <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-[#059669] mb-1.5">
                90-Day Search Reach
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">1.88M+</span>
            </div>
            <div className="md:border-r md:border-[#E5E7EB] pr-2">
              <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-[#0284C7] mb-1.5">
                Meta DM Conversations
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">1,522+</span>
            </div>
            <div>
              <span className="block text-[10px] font-mono font-bold uppercase tracking-widest text-[#7C3AED] mb-1.5">
                Live Websites &amp; Systems
              </span>
              <span className="text-2xl sm:text-3xl font-extrabold text-[#0F172A]">10+ Built</span>
            </div>
          </div>
        </div>
      </div>

      {/* ZOOM LIGHTBOX FOR META ADS & GSC SCREENSHOTS */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm p-4 sm:p-8 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl"
            >
              <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between gap-4">
                <span className="text-xs sm:text-sm font-bold text-[#0b0f19]">{lightbox.label}</span>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-[#0b0f19] cursor-pointer"
                  aria-label="Close proof modal"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="relative w-full aspect-[16/9] bg-white">
                <Image src={lightbox.src} alt={lightbox.label} fill className="object-contain p-2" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
