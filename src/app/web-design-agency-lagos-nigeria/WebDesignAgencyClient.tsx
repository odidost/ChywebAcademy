"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  CreditCard,
  ExternalLink,
  Gauge,
  Globe,
  Layers,
  Lock,
  MessageCircle,
  Monitor,
  Plus,
  Rocket,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Wrench,
  X,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { sendFormNotification } from "@/lib/notify";
import CallSlotPicker from "@/components/CallSlotPicker";

const buildWhatsAppUrl = (number: string, text: string) =>
  `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;

/** Shared dual-arrow conveyor icon for editorial CTAs */
function SwapArrow({ size = 15 }: { size?: number }) {
  return (
    <span className="relative inline-flex w-4 h-4 overflow-hidden items-center justify-center shrink-0">
      <ArrowRight
        size={size}
        className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-5"
      />
      <ArrowRight
        size={size}
        className="absolute -translate-x-5 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0"
      />
    </span>
  );
}

/** Editorial Naira rate display with raised muted currency glyph */
function NairaAmount({
  amount,
  className = "text-4xl font-extrabold tracking-[-0.03em] text-[#0B0F19]",
  symbolClass = "text-xl font-medium text-[#64748B]",
}: {
  amount: string;
  className?: string;
  symbolClass?: string;
}) {
  return (
    <span className={`inline-flex items-start tabular-nums ${className}`}>
      <span className={`leading-none mt-1 mr-1 ${symbolClass}`}>₦</span>
      <span className="leading-none">{amount}</span>
    </span>
  );
}

/** Subtle SVG paper grain texture for magazine surface depth */
function PaperGrain({ opacityClass = "opacity-[0.03]" }: { opacityClass?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 ${opacityClass} mix-blend-overlay`}
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
      }}
    />
  );
}

const HERO_PILLARS = [
  { value: "Fixed Scope", label: "From ₦350,000 One-Time" },
  { value: "3–5 Weeks", label: "Clear Launch Sprint" },
  { value: "Paystack Ready", label: "Naira Checkout & CRM" },
  { value: "100% Owned", label: "Domain & Code in Your Name" },
];

const CLIENT_LOGOS = [
  {
    name: "Marsan Bespoke Joinery",
    href: "https://marsandbespokejoinery.com/",
    src: "/images/clients/marsan-joinery.webp",
    width: 100,
    maxW: "max-w-[128px]",
  },
  {
    name: "Pine Crest Healthcare Ltd.",
    href: "https://pinecrestng.com/",
    src: "/images/clients/pinecrest-healthcare.webp",
    width: 94,
    maxW: "max-w-[120px]",
  },
  {
    name: "Marsand Logistics",
    href: "/student-work",
    src: "/images/clients/marsand-logistics.webp",
    width: 82,
    maxW: "max-w-[104px]",
  },
  {
    name: "Topmart Bespoke Joinery",
    href: "/student-work",
    src: "/images/clients/topmart-joinery.webp",
    width: 58,
    maxW: "max-w-[74px]",
  },
  {
    name: "Success Mobility",
    href: "/student-work",
    src: "/images/clients/success-mobility.webp",
    width: 68,
    maxW: "max-w-[86px]",
  },
  {
    name: "AI Tools Haven",
    href: "https://aitoolshaven.com/",
    src: "/images/clients/aitoolshaven.webp",
    width: 120,
    maxW: "max-w-[144px]",
  },
];

const PREVIEW_SHOWCASE = [
  {
    id: "marsan",
    tab: "Marsan Joinery",
    industry: "Bespoke Joinery & Architecture",
    stack: "WordPress · Technical SEO · Meta Ads",
    domain: "marsandbespokejoinery.com",
    outcome: "1.16K Organic Clicks · 64.7K Impr. · 220K+ Meta Reach",
    summary:
      "Bespoke showroom engineered for high-ticket kitchen and wardrobe enquiries with local search architecture and Meta awareness funnels.",
    desktopImage: "/images/work/marsan-desktop.webp",
    mobileImage: "/images/work/marsan-mobile.webp",
  },
  {
    id: "mora",
    tab: "Mora Dental",
    industry: "Healthcare & Dental Practice",
    stack: "Next.js · CRO Copy · Local SEO",
    domain: "mora-dental.vercel.app",
    outcome: "Mobile-First UI · Interactive Visit-Request Funnel",
    summary:
      "Trust-led clinical website structured around patient reassurance, structured treatments, and instant mobile appointment capture.",
    desktopImage: "/images/work/mora-desktop.webp",
    mobileImage: "/images/work/mora-mobile.webp",
  },
  {
    id: "oreva",
    tab: "ORÉVA Residences",
    industry: "Hospitality & Serviced Apartments",
    stack: "Hospitality UX · Direct Stay Flow",
    domain: "oreva-residence.vercel.app",
    outcome: "Direct Booking Flow · 0% Third-Party OTA Commission",
    summary:
      "Luxury Lagos serviced apartments designed with curated suite tiers to convert corporate travellers directly without aggregator fees.",
    desktopImage: "/images/work/oreva-desktop.webp",
    mobileImage: "/images/work/oreva-mobile.webp",
  },
  {
    id: "nera",
    tab: "Nera Spa",
    industry: "Wellness & Aesthetics",
    stack: "Landing Architecture · WhatsApp Sync",
    domain: "nera-spa.vercel.app",
    outcome: "Treatment Menu UX · Direct WhatsApp Concierge",
    summary:
      "Eliminates endless DM price questions through editorial treatment menus and one-tap mobile slot reservation.",
    desktopImage: "/images/work/nera-desktop.webp",
    mobileImage: "/images/work/nera-mobile.webp",
  },
  {
    id: "aitoolshaven",
    tab: "AI Tools Haven",
    industry: "SaaS & AI Directory",
    stack: "Programmatic SEO · App Architecture",
    domain: "aitoolshaven.com",
    outcome: "1,200+ Listed AI Tools · 100+ Search Categories",
    summary:
      "Programmatic directory platform engineered for ultra-fast discovery, side-by-side comparisons, and organic search scale.",
    desktopImage: "/images/work/aitoolshaven-desktop.webp",
    mobileImage: "/images/work/aitoolshaven-mobile.webp",
  },
];

const PAIN_POINTS = [
  {
    code: "01",
    tag: "Dead Funnel",
    leakMetric: "Zero Enquiry Path",
    severityPct: 88,
    icon: AlertTriangle,
    title: "Pretty Brochure, Zero Enquiries",
    desc: "Generic templates bury your value proposition with no structured next step — costing ready-to-buy leads daily.",
    fixText: "Conversion hero + clear CTA",
  },
  {
    code: "02",
    tag: "Slow 4G Load",
    leakMetric: "6.2s+ Mobile Wait",
    severityPct: 92,
    icon: Gauge,
    title: "Slow Loads on Mobile Data",
    desc: "Uncompressed media and bloated plugins stall on MTN/Airtel 4G — pushing buyers away before the headline loads.",
    fixText: "Compressed Core Web Vitals speed",
  },
  {
    code: "03",
    tag: "Tracking Leak",
    leakMetric: "Untracked Ad Spend",
    severityPct: 84,
    icon: CreditCard,
    title: "Broken Checkouts & Tracking",
    desc: "Sending paid ads to a store without Paystack UX, GA4 events, or Meta Pixel CAPI burns ad spend silently.",
    fixText: "Paystack + GA4 & Meta CAPI wiring",
  },
  {
    code: "04",
    tag: "Search Gap",
    leakMetric: "0 AI & Map Citations",
    severityPct: 95,
    icon: Search,
    title: "Invisible on Google & ChatGPT",
    desc: "Missing heading semantics, schema markup, and technical speed means AI search recommends competitors instead.",
    fixText: "Schema, Search Console & AI SEO",
  },
];

const COMPARISON_ROWS = [
  {
    feature: "Scope & Timeline",
    why: "Protects budget & launch date",
    chyweb: "Fixed Naira scope & written 3–5 week sprint",
    freelancer: "Vague quotes that drag on with hidden fees",
  },
  {
    feature: "Senior Accountability",
    why: "Shipped by experienced leads",
    chyweb: "CTO Stephen Odido & Growth Head Oko David",
    freelancer: "Junior generalists or recycled templates",
  },
  {
    feature: "Conversion & Tracking",
    why: "Ties traffic directly to revenue",
    chyweb: "Sales copy, GA4, Meta Pixel & WhatsApp funnels",
    freelancer: "Generic text with zero conversion tracking",
  },
  {
    feature: "Mobile 4G Speed & UX",
    why: "Keeps Nigerian mobile buyers",
    chyweb: "Compressed media & fast Core Web Vitals",
    freelancer: "Bloated plugins taking 6+ seconds to load",
  },
  {
    feature: "Google & AI Search",
    why: "Win Google & ChatGPT answers",
    chyweb: "Schema markup, metadata & Search Console setup",
    freelancer: "Unindexed pages built without SEO basics",
  },
  {
    feature: "Naira Checkout Flows",
    why: "Collects orders automatically 24/7",
    chyweb: "Paystack, Flutterwave & verified transfers",
    freelancer: "Broken carts or manual DM screenshot chasing",
  },
  {
    feature: "Domain Ownership",
    why: "Zero agency or vendor lock-in",
    chyweb: "Domain, code & hosting in your name from Day 1",
    freelancer: "Locked inside the developer's own account",
  },
];

const BUILD_STEPS = [
  {
    step: "01",
    cadence: "Day 1",
    title: "35-Min Discovery",
    desc: "We align on business goals, buyer objections, and conversion priorities.",
    deliverable: "Site Map & Strategy",
    icon: Sparkles,
  },
  {
    step: "02",
    cadence: "Within 48h",
    title: "Proposal & Scope",
    desc: "Fixed Naira investment and launch date. 50% upfront payment begins work.",
    deliverable: "Fixed Scope Agreement",
    icon: Layers,
  },
  {
    step: "03",
    cadence: "Weeks 1 – 3",
    title: "Design & Build",
    desc: "Crafted around mobile speed, direct-response structure, and clarity.",
    deliverable: "Private Staging Preview",
    icon: Monitor,
  },
  {
    step: "04",
    cadence: "Week 3 – 4",
    title: "Review & Launch",
    desc: "Inspect every page, verify tracking & Paystack, then deploy cleanly.",
    deliverable: "QA & Live Deployment",
    icon: Rocket,
  },
  {
    step: "05",
    cadence: "Handover",
    title: "Full Handover",
    desc: "100% ownership in your accounts, plus optional SEO or care retainers.",
    deliverable: "100% Admin Credentials",
    icon: ShieldCheck,
  },
];

const PACKAGE_OPTIONS = [
  "Corporate / Business Website — ₦350,000",
  "Ecommerce Store (WooCommerce) — ₦600,000",
  "Website Redesign — ₦500,000",
  "Business Website + 6-Mo Free SEO Bundle — ₦700,000",
  "Ecommerce Store + 6-Mo Free SEO Bundle — ₦900,000",
];

const DEPOSIT_BY_PACKAGE: Record<string, string> = {
  [PACKAGE_OPTIONS[0]]: "₦175,000 (50% Kickoff) · Balance ₦175,000 on launch",
  [PACKAGE_OPTIONS[1]]: "₦300,000 (50% Kickoff) · Balance ₦300,000 on launch",
  [PACKAGE_OPTIONS[2]]: "₦250,000 (50% Kickoff) · Balance ₦250,000 on launch",
  [PACKAGE_OPTIONS[3]]: "₦350,000 (50% Kickoff) · Includes 6 Months Free SEO",
  [PACKAGE_OPTIONS[4]]: "₦450,000 (50% Kickoff) · Includes 6 Months Free SEO",
};

const CORE_PACKAGES = [
  {
    id: "corporate",
    optionValue: PACKAGE_OPTIONS[0],
    name: "Corporate / Business Website",
    priceAmount: "350,000",
    billing: "One-Time Investment",
    badge: "B2B & Service Brands",
    summary: "Authoritative 5–15 page company website built to qualify leads.",
    featured: false,
    icon: Globe,
    features: [
      "Free 35-min strategy discovery & sitemap",
      "5 to 15 bespoke mobile-responsive pages",
      "Conversion copy structure & lead capture forms",
      "Foundational on-page SEO & clean URL architecture",
      "Google Analytics 4 & WhatsApp routing setup",
      "Full code & domain handover upon completion",
    ],
    ctaLabel: "Select Business Package",
  },
  {
    id: "ecommerce",
    optionValue: PACKAGE_OPTIONS[1],
    name: "Ecommerce Store",
    priceAmount: "600,000",
    billing: "One-Time Investment",
    badge: "Built to Sell 24/7",
    summary: "Complete automated retail storefront engineered for Naira checkouts.",
    featured: true,
    icon: ShoppingBag,
    features: [
      "Custom WooCommerce (WordPress) high-converting UX",
      "Paystack, Flutterwave & bank transfer integration",
      "Product catalog, inventory, shipping & promo rules",
      "Direct-response product & checkout copywriting",
      "Email automation (Mailchimp / FluentCRM) setup",
      "Meta Pixel, GA4 & ecommerce conversion tracking",
    ],
    ctaLabel: "Select Ecommerce Store",
  },
  {
    id: "redesign",
    optionValue: PACKAGE_OPTIONS[2],
    name: "Website Redesign",
    priceAmount: "500,000",
    billing: "One-Time Investment",
    badge: "Upgrade Existing Site",
    summary: "Eliminate slow mobile speed and turn stale traffic into pipeline.",
    featured: false,
    icon: Wrench,
    features: [
      "Full conversion, speed & UX diagnostic audit",
      "Clean design overhaul tailored to modern buyers",
      "Safe content migration & SEO URL redirect mapping",
      "Technical SEO structure & Core Web Vitals tune-up",
      "Strategic conversion-first content architecture",
      "Zero search traffic drop & full DNS transition",
    ],
    ctaLabel: "Select Website Redesign",
  },
];

const BUNDLE_PILLARS = [
  {
    heading: "01 · Conversion Build Foundation",
    items: [
      "Everything in Corporate (₦700k) or Ecommerce (₦900k)",
      "Custom mobile-first UI, Paystack & tracking pixels",
      "On-page SEO optimization for every site page",
      "Direct-response offer & lead-funnel architecture",
    ],
  },
  {
    heading: "02 · 6 Months Free SEO Engine",
    items: [
      "5 SEO-optimized blog articles written & published monthly",
      "Comprehensive buyer keyword research & mapping",
      "Ongoing technical SEO, indexing & speed maintenance",
      "Monthly performance reports & growth strategy calls",
    ],
  },
  {
    heading: "03 · Google Maps & AI Search",
    items: [
      "Google Business Profile setup & local map ranking",
      "Optimization for ChatGPT, Perplexity & AI Overviews",
      "Internal linking & high-authority backlink strategy",
      "Zero management fees for your first 6 full months",
    ],
  },
];

const OWNERSHIP_GUARANTEES = [
  {
    title: "Domain & Hosting in Your Name",
    desc: "Registered directly inside accounts you own and control — zero developer lock-in.",
    icon: Lock,
  },
  {
    title: "Paystack & Transfer Ready",
    desc: "Live Naira card, USSD & bank checkout flows configured cleanly with your KYC.",
    icon: CreditCard,
  },
  {
    title: "Zero Forced Retainers",
    desc: "Optional care plans only if you want them — or claim 6 months free with our Bundle.",
    icon: ShieldCheck,
  },
];

const SHOWCASE_BUILDS = [
  {
    client: "Marsan Bespoke Joinery",
    industry: "Luxury Architecture & Joinery",
    domain: "marsandbespokejoinery.com",
    outcomeBadge: "1.16K Organic Clicks · 220K+ Reach",
    result:
      "Built on WordPress & Elementor with local SEO architecture — driving 64.7K Search Console impressions and sustained showroom enquiries.",
    image: "/images/work/marsan-desktop.webp",
  },
  {
    client: "Mora Dental Clinic",
    industry: "Healthcare & Dental Practice",
    domain: "mora-dental.vercel.app",
    outcomeBadge: "Patient Booking Architecture",
    result:
      "Trust-first clinical experience with structured treatment pages and mobile-first visit-request flows.",
    image: "/images/work/mora-desktop.webp",
  },
  {
    client: "ORÉVA Residences",
    industry: "Hospitality & Serviced Apartments",
    domain: "oreva-residence.vercel.app",
    outcomeBadge: "Direct Stay Flow · 0% OTA Fees",
    result:
      "Luxury Lagos serviced apartments engineered with residence tier selectors to capture direct corporate reservations.",
    image: "/images/work/oreva-desktop.webp",
  },
  {
    client: "AI Tools Haven",
    industry: "SaaS & AI Software Directory",
    domain: "aitoolshaven.com",
    outcomeBadge: "1,200+ AI Tools · 100+ Categories",
    result:
      "High-speed programmatic directory engineered for Google organic discovery and side-by-side comparison UX.",
    image: "/images/work/aitoolshaven-desktop.webp",
  },
];

const CLIENT_REVIEWS = [
  {
    name: "Amaka Nwosu",
    company: "Zuri Botanicals",
    role: "Co-Founder · Ecommerce",
    initials: "AN",
    avatarBg: "bg-[#0F172A]",
    quote:
      "Combining our WooCommerce store upgrade with their SEO & Meta Ads brought 1.88M impressions and 7.51K organic clicks while lowering our ad cost per order.",
    location: "Verified Client · Lagos",
  },
  {
    name: "Ibrahim Danjuma",
    company: "SwiftHaul B2B Logistics",
    role: "Head of Growth · Logistics",
    initials: "ID",
    avatarBg: "bg-[#4353FF]",
    quote:
      "Having one team handle the landing page speed, SEO rankings, and Meta retargeting turned our website into a predictable B2B lead machine.",
    location: "Verified Client · Port Harcourt",
  },
  {
    name: "Funke Olawale",
    company: "Maison Kemi Home",
    role: "Founder · Ecommerce Retail",
    initials: "FO",
    avatarBg: "bg-emerald-600",
    quote:
      "No vague quotes or vanity reports. Every naira we spent was tied to real enquiries and orders, with fixed pricing published right up front.",
    location: "Verified Client · Lagos",
  },
];

const VERTICAL_LINKS = [
  { label: "Ecommerce SEO & Stores", href: "/ecommerce-seo-agency-nigeria" },
  { label: "Real Estate Web Design", href: "/real-estate-web-designer-nigeria" },
  { label: "Healthcare Web Design", href: "/healthcare-web-designer-nigeria" },
  { label: "Hospitality & Hotels", href: "/hospitality-web-designer-nigeria" },
];

const FAQS = [
  {
    q: "How does payment work?",
    a: "Every project is fixed price. We start once 50% is paid upfront, and the balance is due as agreed in your proposal.",
  },
  {
    q: "How long will my website take?",
    a: "Your exact timeline is set in your proposal after the discovery call. Typical projects take 3 to 5 weeks.",
  },
  {
    q: "Will I own my website?",
    a: "Yes. After handover, the website is yours. Care plans are optional if you want us to keep managing it.",
  },
  {
    q: "Can I accept payments from customers in Naira?",
    a: "Yes. Ecommerce stores include Paystack, Flutterwave and bank transfer integration.",
  },
  {
    q: "What happens after launch?",
    a: "You get a full handover. You can add an optional retainer care plan, or choose the SEO package and receive 6 months of free SEO management and maintenance.",
  },
  {
    q: "What is included in the discovery call?",
    a: "A free 35-minute conversation about your goals, your customers and the right package. No pressure, no obligation.",
  },
];

export default function WebDesignAgencyClient() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: pageProgress } = useScroll();
  const smoothProgress = useSpring(pageProgress, { stiffness: 180, damping: 28, restDelta: 0.001 });

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const desktopParallaxY = useTransform(heroScroll, [0, 1], [0, 18]);
  const mobileParallaxY = useTransform(heroScroll, [0, 1], [0, -24]);

  const [activePreviewId, setActivePreviewId] = useState(PREVIEW_SHOWCASE[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [selectedPackage, setSelectedPackage] = useState(PACKAGE_OPTIONS[0]);
  const [preferredSlot, setPreferredSlot] = useState("Flexible · Anytime Mon–Sat (WAT)");
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    websiteUrl: "",
    goals: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedBrief, setSubmittedBrief] = useState<{
    name: string;
    pkg: string;
    websiteUrl: string;
    goals: string;
    slot: string;
  } | null>(null);

  const activePreview =
    PREVIEW_SHOWCASE.find((item) => item.id === activePreviewId) || PREVIEW_SHOWCASE[0];

  const handleSelectPackage = (pkgOption: string) => {
    setSelectedPackage(pkgOption);
    setSubmittedBrief(null);
    const el = document.getElementById("proposal-form");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleProposalSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) return;
    setSubmitting(true);
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const subject = `[Web Design Proposal] ${selectedPackage}`;
      const messageBody = `Preferred Call Slot: ${preferredSlot}\nWebsite: ${formData.websiteUrl.trim() || "New build"}\nGoals: ${
        formData.goals.trim() || "Requesting discovery call & scope"
      }`;

      await Promise.allSettled([
        supabaseUrl && !supabaseUrl.includes("placeholder.supabase.co")
          ? supabase.from("contact_messages").insert([
              {
                name: formData.name.trim(),
                email: formData.email.trim(),
                phone: formData.phone.trim() || null,
                subject,
                message: messageBody,
                status: "new",
              },
            ])
          : Promise.resolve(),
        sendFormNotification({
          kind: "proposal",
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          subject,
          courseOrService: selectedPackage,
          message: messageBody,
          page: "/web-design-agency-lagos-nigeria",
        }),
      ]);
    } catch {
      // Keep confirmation flow resilient offline
    } finally {
      setSubmitting(false);
      setSubmittedBrief({
        name: formData.name.trim(),
        pkg: selectedPackage,
        websiteUrl: formData.websiteUrl.trim() || "None / New Build",
        goals: formData.goals.trim() || "Requesting fixed scope & timeline",
        slot: preferredSlot,
      });
      setFormData({ name: "", phone: "", email: "", websiteUrl: "", goals: "" });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#0B0F19] pb-20 md:pb-0 relative">
      {/* Magazine Issue Scroll Progress Rail */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress, transformOrigin: "0%" }}
        className="fixed top-20 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#4353FF] via-[#818CF8] to-[#10B981] z-40 pointer-events-none"
      />

      {/* ================================================================
          SECTION 1: EDITORIAL MASTHEAD HERO + PARALLAX STUDIO STAGE
      ================================================================ */}
      <section
        ref={heroRef}
        className="relative bg-[#4353FF] text-white pt-10 lg:pt-14 px-4 overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_50%_0%,rgba(255,255,255,0.18),transparent_65%)]"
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
        <PaperGrain opacityClass="opacity-[0.04]" />

        <div className="max-w-4xl mx-auto text-center flex flex-col items-center relative z-10 pb-10">
          {/* Editorial Issue Stamp */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
            className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-[#E0E7FF] mb-6 backdrop-blur-xs"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#6EE7B7] animate-pulse" />
            <span>01 / Overview · Lagos &amp; Global Web Studio</span>
          </motion.div>

          {/* Display Headline with Colored Signature Full Stop */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: EDITORIAL_EASE }}
            className="font-soro-display text-3xl sm:text-5xl lg:text-[58px] leading-[1.14] tracking-[-0.025em] !font-normal !text-[#E0E7FF] mb-5"
          >
            Websites Engineered to Turn Visitors{" "}
            <span className="inline-block rounded-2xl bg-white/12 border border-white/20 px-4 pt-1 pb-2.5 mt-1 text-white ring-1 ring-inset ring-white/20 leading-[1.08]">
              Into Paying Customers<span className="text-[#6EE7B7]">.</span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.14, ease: EDITORIAL_EASE }}
            className="text-base sm:text-lg text-white/85 leading-[1.65] mb-8 max-w-[56ch]"
          >
            Get a professionally designed website built to convert — fixed price, clear 3–5 week
            timeline, and a transparent process you understand before spending a naira.
          </motion.p>

          {/* Editorial Action Pills with Specular Glint & Arrow Swap */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: EDITORIAL_EASE }}
            className="flex flex-wrap items-center justify-center gap-3.5 mb-10"
          >
            <a
              href="#proposal-form"
              className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-full bg-white hover:bg-[#F7F9FF] text-[#4353FF] px-8 py-3.5 text-sm font-bold shadow-[0_16px_36px_rgba(11,15,25,0.24)] active:scale-[0.98] transition-all duration-300"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-[#4353FF]/10 to-transparent"
              />
              <span className="relative z-10">Get a Fixed-Price Proposal</span>
              <SwapArrow size={15} />
            </a>

            <a
              href={buildWhatsAppUrl(
                "2348138780514",
                "Hello Stephen Odido, I'd like to book a 35-minute discovery call for a web design project."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/45 bg-white/8 hover:bg-white/18 text-white px-7 py-3.5 text-sm font-bold active:scale-[0.98] transition-all duration-200 backdrop-blur-xs"
            >
              <MessageCircle size={15} />
              <span>Book via WhatsApp</span>
            </a>
          </motion.div>

          {/* Open Magazine Hairline Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: EDITORIAL_EASE }}
            className="w-full max-w-3xl grid grid-cols-2 sm:grid-cols-4 border-t border-white/25 pt-5 gap-y-4 sm:gap-y-0 sm:divide-x sm:divide-white/20"
          >
            {HERO_PILLARS.map((item) => (
              <div key={item.label} className="px-4 text-center">
                <div className="text-sm sm:text-base font-extrabold tracking-tight text-white tabular-nums">
                  {item.value}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#C7D2FE] mt-1 leading-tight">
                  {item.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Parallax Layered Studio Stage */}
        <motion.div
          style={{ y: desktopParallaxY }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3, ease: EDITORIAL_EASE }}
          className="max-w-4xl mx-auto relative z-10 mt-1"
        >
          <div className="relative rounded-t-2xl sm:rounded-t-3xl border-x border-t border-white/30 bg-[#0B0F19] p-1.5 sm:p-2 shadow-[0_36px_100px_-15px_rgba(11,15,25,0.58)]">
            <div className="bg-[#161D2F] px-4 py-2 rounded-t-xl flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <span className="text-[11px] font-semibold text-slate-300 tracking-wide truncate">
                Studio Issue · marsandbespokejoinery.com
              </span>
              <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-bold text-emerald-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                1.16K Organic Clicks · 220K+ Meta Reach
              </span>
            </div>
            <div className="relative w-full aspect-[16/7.2] bg-white overflow-hidden">
              <Image
                src="/images/work/marsan-desktop.webp"
                alt="Marsan Bespoke Joinery desktop build by ChyWeb Digital"
                fill
                priority
                unoptimized
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover object-top"
              />
            </div>

            {/* Parallax Mobile Viewport Frame cleanly seated inside horizon */}
            <motion.div
              style={{ y: mobileParallaxY }}
              className="hidden sm:flex flex-col absolute right-6 bottom-2.5 w-[132px] md:w-[152px] aspect-[9/17.6] rounded-[22px] border-[5px] border-[#0B0F19] bg-[#0B0F19] shadow-[0_28px_60px_rgba(11,15,25,0.52)] overflow-hidden"
            >
              <div className="h-3 shrink-0 flex items-center justify-center bg-[#0B0F19]">
                <span className="h-1 w-9 rounded-full bg-white/20" />
              </div>
              <div className="relative flex-1 w-full bg-white rounded-[14px] overflow-hidden">
                <Image
                  src="/images/work/marsan-mobile.webp"
                  alt="Marsan Bespoke Joinery mobile UI"
                  fill
                  priority
                  unoptimized
                  sizes="152px"
                  className="object-cover object-top"
                />
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* ================================================================
          SECTION 2: CLIENTS STRIP + DUAL-DEVICE STUDIO CRAFT STAGE
      ================================================================ */}
      <section className="w-full bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1290px] mx-auto px-[20px] pt-8 pb-7 text-center border-b border-[#F1F5F9]">
          <p className="text-[10px] font-bold tracking-[0.24em] text-[#94A3B8] uppercase m-0 mb-[10px]">
            Trusted Across High-Growth Brands
          </p>
          <div className="w-[36px] h-[2px] bg-[#CBD5E1] mx-auto mb-[22px]" />

          <div className="group flex flex-wrap items-center justify-center gap-[22px] sm:gap-[36px] max-w-[780px] mx-auto">
            {CLIENT_LOGOS.map((client) => {
              const isExternal = client.href.startsWith("http");
              if (isExternal) {
                return (
                  <a
                    key={client.name}
                    href={client.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={client.name}
                    className="flex flex-col items-center justify-center min-h-[34px] grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                  >
                    <Image
                      src={client.src}
                      alt={client.name}
                      width={client.width}
                      height={48}
                      unoptimized
                      className={`max-h-[42px] ${client.maxW} w-auto object-contain block`}
                    />
                  </a>
                );
              }
              return (
                <Link
                  key={client.name}
                  href={client.href}
                  prefetch={false}
                  title={client.name}
                  className="flex flex-col items-center justify-center min-h-[34px] grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300"
                >
                  <Image
                    src={client.src}
                    alt={client.name}
                    width={client.width}
                    height={48}
                    unoptimized
                    className={`max-h-[42px] ${client.maxW} w-auto object-contain block`}
                  />
                </Link>
              );
            })}
          </div>
        </div>

        {/* Interactive Dual-Device Craft Showcase */}
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-20 md:py-24">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#4353FF] mb-2">
                <Monitor size={13} />
                <span>02 / Studio Craft · Desktop &amp; Mobile</span>
              </span>
              <h2 className="font-soro-display text-3xl sm:text-[46px] leading-[1.06] tracking-[-0.025em] !font-normal text-[#0B0F19]">
                Live Production Systems Across Nigeria
                <span className="text-[#4353FF]">.</span>
              </h2>
            </div>

            <Link
              href="/student-work"
              prefetch={false}
              className="group inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] hover:text-[#4353FF] px-5 py-2.5 text-xs font-bold text-[#0B0F19] active:scale-[0.98] transition-all w-fit shrink-0"
            >
              <span>Full Portfolio &amp; Proofs</span>
              <ArrowUpRight
                size={13}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </div>

          {/* 5-Column Studio Project Selector Dock (Swipe Rail on Mobile, 5-Col on Desktop) */}
          <div className="flex overflow-x-auto snap-x snap-mandatory lg:grid lg:grid-cols-5 gap-1.5 p-1.5 rounded-2xl bg-[#F2F5FC] border border-[#DCE3F2] shadow-[inset_0_1px_2px_rgba(11,15,25,0.04)] mb-7">
            {PREVIEW_SHOWCASE.map((item, idx) => {
              const isActive = item.id === activePreview.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivePreviewId(item.id)}
                  className={`group relative min-w-[168px] shrink-0 snap-start lg:min-w-0 rounded-xl px-4 py-3 text-left transition-all duration-200 cursor-pointer flex items-center justify-between gap-2 ${
                    isActive
                      ? "text-white"
                      : "text-[#475569] hover:text-[#0B0F19] hover:bg-white/80 hover:-translate-y-0.5"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="showcaseTabPill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-[#4353FF] shadow-[0_10px_24px_-6px_rgba(67,83,255,0.55)]"
                    />
                  )}
                  <div className="relative z-10 min-w-0">
                    <span
                      className={`text-[10px] font-extrabold uppercase tracking-[0.14em] block ${
                        isActive ? "text-[#C7D2FE]" : "text-[#94A3B8]"
                      }`}
                    >
                      0{idx + 1} · {item.stack.split(" · ")[0]}
                    </span>
                    <span className="text-xs sm:text-sm font-bold truncate block mt-0.5">
                      {item.tab}
                    </span>
                  </div>
                  <span
                    className={`relative z-10 w-2 h-2 rounded-full shrink-0 transition-transform duration-300 ${
                      isActive
                        ? "bg-[#6EE7B7] scale-110"
                        : "bg-[#CBD5E1] group-hover:bg-[#4353FF]/50"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activePreview.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="rounded-3xl border border-[#DCE3F2] bg-gradient-to-br from-[#F7F9FF] via-white to-[#F2F5FC] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-11 items-center ring-1 ring-inset ring-white shadow-[0_24px_64px_-24px_rgba(11,15,25,0.12)]"
            >
              {/* Layered Desktop + Mobile Device Stage */}
              <div className="lg:col-span-7 relative pb-6 pr-3 sm:pr-8">
                <div className="group rounded-2xl border border-[#CBD5E1] bg-white overflow-hidden shadow-[0_26px_64px_-18px_rgba(11,15,25,0.22)]">
                  <div className="bg-[#EEF2F6] px-4 py-2.5 border-b border-[#E2E8F0] flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <span className="text-[11px] font-semibold text-[#64748B] truncate">
                      https://{activePreview.domain}
                    </span>
                  </div>
                  <div className="relative w-full aspect-[16/10] bg-white overflow-hidden">
                    <Image
                      src={activePreview.desktopImage}
                      alt={`${activePreview.tab} desktop capture`}
                      fill
                      unoptimized
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 660px"
                      className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    />
                  </div>
                </div>

                {/* Floating Mobile Viewport Frame */}
                <div className="hidden sm:flex flex-col absolute -bottom-1 right-0 w-[124px] md:w-[146px] aspect-[9/18.2] rounded-[24px] border-[5px] border-[#0B0F19] bg-[#0B0F19] shadow-[0_28px_60px_-12px_rgba(11,15,25,0.44)] overflow-hidden">
                  <div className="h-3.5 shrink-0 flex items-center justify-center bg-[#0B0F19]">
                    <span className="h-1.5 w-10 rounded-full bg-white/20" />
                  </div>
                  <div className="relative flex-1 w-full bg-white rounded-t-[14px] overflow-hidden">
                    <Image
                      src={activePreview.mobileImage}
                      alt={`${activePreview.tab} mobile responsive view`}
                      fill
                      unoptimized
                      loading="eager"
                      sizes="146px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="inline-block rounded-full bg-[#EEF0FF] border border-[#4353FF]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#4353FF]">
                      {activePreview.industry}
                    </span>
                    <span className="text-[11px] font-semibold text-[#64748B]">
                      {activePreview.stack}
                    </span>
                  </div>

                  <h3 className="font-soro-display text-3xl sm:text-[36px] tracking-[-0.02em] !font-normal text-[#0B0F19] mb-3">
                    {activePreview.tab}
                    <span className="text-[#4353FF]">.</span>
                  </h3>

                  <p className="inline-flex items-center gap-1.5 rounded-xl bg-[#ECFDF5] border border-[#10B981]/25 px-3.5 py-2 text-xs font-bold text-[#059669] mb-5">
                    <CheckCircle2 size={14} className="shrink-0" />
                    <span>{activePreview.outcome}</span>
                  </p>

                  <p className="text-sm sm:text-base text-[#475569] leading-[1.7] max-w-[46ch] mb-7">
                    {activePreview.summary}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={`https://${activePreview.domain}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-[#0B0F19] hover:bg-[#4353FF] text-white px-6 py-3 text-xs sm:text-sm font-bold active:scale-[0.98] transition-all duration-300"
                  >
                    <span>Visit Live Site</span>
                    <ExternalLink
                      size={13}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </a>
                  <a
                    href="#packages"
                    className="group inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] px-6 py-3 text-xs sm:text-sm font-bold text-[#0B0F19] active:scale-[0.98] transition-all"
                  >
                    <span>See Packages</span>
                    <SwapArrow size={13} />
                  </a>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Industry Specializations Bar */}
          <div className="mt-9 flex flex-wrap items-center justify-between gap-3 pt-6 border-t border-[#F1F5F9]">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#64748B]">
              Industry Specialties
            </span>
            <div className="flex flex-wrap gap-2">
              {VERTICAL_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  className="group inline-flex items-center gap-1 rounded-full border border-[#E2E8F0] bg-[#FAFAFA] hover:border-[#4353FF] hover:text-[#4353FF] px-3.5 py-1.5 text-xs font-semibold text-[#334155] transition-colors"
                >
                  <span>{item.label}</span>
                  <ArrowUpRight
                    size={12}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: BENCHMARK DIAGNOSTIC + PREMIUM COMPARISON LIST TABLE
      ================================================================ */}
      <section className="relative py-20 md:py-28 bg-[#F7F9FF] border-b border-[#E2E8F0] overflow-hidden">
        <PaperGrain opacityClass="opacity-[0.02]" />
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#4353FF] mb-2">
              <span>03 / Benchmark Diagnostic</span>
            </span>
            <h2 className="font-soro-display text-3xl sm:text-[46px] leading-[1.06] tracking-[-0.025em] !font-normal text-[#0B0F19] mb-4">
              Why Most Nigerian Business Websites Never Convert
              <span className="text-[#4353FF]">.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] leading-[1.7] max-w-[54ch]">
              Most founders already paid ₦150k+ for a website that sits invisible on Google, stalls
              on mobile data, and collects zero enquiries — here is the engineering gap we fix.
            </p>
          </div>

          {/* Upgraded 4-Column Conversion Audit Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
            {PAIN_POINTS.map((pain, idx) => {
              const Icon = pain.icon;
              return (
                <motion.div
                  key={pain.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: EDITORIAL_EASE }}
                  className="group relative rounded-2xl border border-[#E2E8F0] hover:border-[#4353FF]/40 bg-white p-6 ring-1 ring-inset ring-white shadow-[0_14px_34px_-18px_rgba(11,15,25,0.08)] hover:shadow-[0_24px_50px_-18px_rgba(67,83,255,0.18)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                >
                  {/* Top Subtle Warning-to-Brand Hairline Accent */}
                  <div
                    aria-hidden="true"
                    className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-rose-400/80 via-rose-300/60 to-[#4353FF]/70 opacity-75 group-hover:opacity-100 transition-opacity"
                  />

                  <div className="relative z-10">
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-rose-50 border border-rose-200/80 group-hover:bg-[#EEF0FF] group-hover:border-[#4353FF]/25 text-rose-500 group-hover:text-[#4353FF] flex items-center justify-center shrink-0 transition-colors">
                          <Icon size={17} />
                        </div>
                        <div className="min-w-0">
                          <span className="text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-rose-600 group-hover:text-[#4353FF] transition-colors block truncate">
                            {pain.tag}
                          </span>
                          <span className="text-[11px] font-bold text-[#0B0F19] block truncate">
                            {pain.leakMetric}
                          </span>
                        </div>
                      </div>
                      <span className="font-soro-display text-lg leading-none text-[#CBD5E1] group-hover:text-[#4353FF] transition-colors shrink-0 tabular-nums pt-0.5">
                        {pain.code}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-[#0B0F19] mb-2 leading-snug">
                      {pain.title}
                    </h3>
                    <p className="text-xs sm:text-[13px] text-[#475569] leading-[1.6] mb-5">
                      {pain.desc}
                    </p>
                  </div>

                  {/* Bottom Telemetry Leak Bar + Instant Fix Indicator */}
                  <div className="relative z-10 pt-4 border-t border-[#F1F5F9]">
                    <div className="w-full h-1.5 rounded-full bg-[#F1F5F9] overflow-hidden mb-3">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pain.severityPct}%` }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 0.7, delay: 0.1 + idx * 0.08, ease: EDITORIAL_EASE }}
                        className="h-full rounded-full bg-gradient-to-r from-rose-400 to-[#4353FF]"
                      />
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#059669]">
                      <CheckCircle2 size={13} className="shrink-0" />
                      <span className="truncate">{pain.fixText}</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Full-Width Editorial Comparison List Table */}
          <div className="rounded-3xl border border-[#4353FF]/25 bg-white overflow-hidden shadow-[0_28px_72px_-24px_rgba(67,83,255,0.18)] ring-1 ring-inset ring-white">
            {/* Table Banner Header */}
            <div className="px-6 sm:px-9 py-6 bg-gradient-to-r from-[#F5F7FF] via-white to-[#F7F9FF] border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4353FF] block mb-1">
                  Side-by-Side Value Breakdown
                </span>
                <h3 className="font-soro-display text-2xl sm:text-[32px] tracking-[-0.02em] !font-normal text-[#0B0F19]">
                  ChyWeb Agency vs. Cheap Freelancers
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#059669] bg-[#ECFDF5] border border-[#10B981]/30 px-3.5 py-1.5 rounded-full w-fit">
                <ShieldCheck size={14} />
                <span>Verified Engineering Spec</span>
              </span>
            </div>

            {/* Desktop Column Header Row */}
            <div className="hidden md:grid md:grid-cols-12 border-b border-[#E2E8F0] bg-[#FAFAFA] text-[10px] font-extrabold uppercase tracking-[0.18em]">
              <div className="md:col-span-4 px-8 py-4 text-[#64748B]">What Matters Most</div>
              <div className="md:col-span-4 px-7 py-4 bg-[#4353FF] text-white flex items-center justify-between">
                <span>ChyWeb Digital Agency</span>
                <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[9px] font-extrabold tracking-wider">
                  Recommended
                </span>
              </div>
              <div className="md:col-span-4 px-7 py-4 text-[#64748B]">Typical Cheap Freelancer</div>
            </div>

            {/* Interactive Table Rows */}
            <div className="divide-y divide-[#F1F5F9]">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.feature}
                  className="group grid grid-cols-1 md:grid-cols-12 items-stretch border-l-2 border-l-transparent hover:border-l-[#4353FF] hover:bg-[#FAFAFA]/80 transition-all duration-200"
                >
                  {/* Column 1: Criterion */}
                  <div className="md:col-span-4 px-6 sm:px-8 py-5 flex flex-col justify-center">
                    <span className="text-sm font-bold text-[#0B0F19] group-hover:text-[#4353FF] transition-colors block">
                      {row.feature}
                    </span>
                    <span className="text-xs text-[#64748B] mt-0.5 block">{row.why}</span>
                  </div>

                  {/* Column 2: Highlighted Winner */}
                  <div className="md:col-span-4 px-6 sm:px-7 py-5 bg-[#F5F7FF] group-hover:bg-[#EEF2FF]/90 border-y md:border-y-0 md:border-x border-[#4353FF]/15 flex items-start gap-2.5 transition-colors">
                    <span className="w-5 h-5 rounded-full bg-[#10B981]/15 text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={13} strokeWidth={2.75} />
                    </span>
                    <div>
                      <span className="md:hidden text-[10px] font-extrabold uppercase tracking-wider text-[#4353FF] block mb-0.5">
                        ChyWeb Digital Agency
                      </span>
                      <span className="text-xs sm:text-sm font-semibold text-[#0B0F19] leading-relaxed">
                        {row.chyweb}
                      </span>
                    </div>
                  </div>

                  {/* Column 3: Pitfall */}
                  <div className="md:col-span-4 px-6 sm:px-7 py-5 flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-rose-50 text-rose-500 flex items-center justify-center shrink-0 mt-0.5">
                      <X size={13} strokeWidth={2.5} />
                    </span>
                    <div>
                      <span className="md:hidden text-[10px] font-extrabold uppercase tracking-wider text-rose-500 block mb-0.5">
                        Typical Cheap Freelancer
                      </span>
                      <span className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                        {row.freelancer}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Table Action Footer */}
            <div className="px-6 sm:px-9 py-5 bg-[#F7F9FF] border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs sm:text-sm font-medium text-[#475569]">
                Build it properly once —{" "}
                <strong className="text-[#0B0F19]">zero double spending on rebuilds.</strong>
              </p>
              <a
                href="#packages"
                className="group relative overflow-hidden inline-flex items-center gap-2 rounded-full bg-[#0B0F19] hover:bg-[#4353FF] text-white px-5 py-2.5 text-xs font-bold active:scale-[0.98] transition-all duration-300"
              >
                <span>Compare Fixed Packages</span>
                <SwapArrow size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: EDITORIAL ARCHITECTURAL TIMELINE (04 / PROCESS)
      ================================================================ */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-16">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#4353FF] mb-2">
                <span>04 / Build Sprint Process</span>
              </span>
              <h2 className="font-soro-display text-3xl sm:text-[46px] leading-[1.06] tracking-[-0.025em] !font-normal text-[#0B0F19]">
                How We Build Your Website
                <span className="text-[#4353FF]">.</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#64748B] max-w-[44ch] leading-[1.65]">
              Five structured steps from 35-minute discovery to full asset ownership — zero hidden
              fees or endless revisions.
            </p>
          </div>

          <div className="relative">
            {/* Animated drawing horizontal gradient rail connecting sprint milestones */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.8, ease: EDITORIAL_EASE }}
              style={{ originX: 0 }}
              className="hidden lg:block absolute top-9 left-8 right-8 h-[2px] bg-gradient-to-r from-[#4353FF]/45 via-[#818CF8]/45 to-[#10B981]/55 z-0"
            />

            <div className="flex flex-col lg:grid lg:grid-cols-5 gap-4 relative z-10">
              {BUILD_STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: idx * 0.07, ease: EDITORIAL_EASE }}
                    className="group relative rounded-2xl border border-[#E2E8F0] hover:border-[#4353FF]/45 bg-[#FAFAFA] hover:bg-white p-5 ring-1 ring-inset ring-white shadow-[0_12px_30px_-18px_rgba(11,15,25,0.08)] hover:shadow-[0_24px_50px_-18px_rgba(67,83,255,0.18)] hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
                  >
                    {/* Top Cobalt-to-Emerald Hover Accent Bar */}
                    <div
                      aria-hidden="true"
                      className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-[#4353FF] to-[#10B981] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />

                    <div>
                      <div className="flex items-center justify-between gap-2 mb-5">
                        <span className="w-8 h-8 rounded-full bg-white border-2 border-[#4353FF] text-[#4353FF] group-hover:bg-[#4353FF] group-hover:text-white transition-colors duration-200 text-xs font-extrabold flex items-center justify-center shadow-xs tabular-nums">
                          {item.step}
                        </span>
                        <span className="rounded-full bg-white border border-[#E2E8F0] group-hover:border-[#4353FF]/30 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#64748B] group-hover:text-[#4353FF] transition-colors">
                          {item.cadence}
                        </span>
                      </div>

                      <div className="w-9 h-9 rounded-xl bg-[#EEF0FF] text-[#4353FF] flex items-center justify-center mb-3.5 group-hover:scale-105 transition-transform duration-200">
                        <Icon size={17} />
                      </div>

                      <h3 className="text-base font-bold text-[#0B0F19] mb-1.5">{item.title}</h3>
                      <p className="text-xs sm:text-[13px] text-[#475569] leading-[1.6] mb-5">
                        {item.desc}
                      </p>
                    </div>

                    <div className="pt-3.5 border-t border-[#E2E8F0]/80 flex items-center gap-1.5 text-[11px] font-bold text-[#059669]">
                      <CheckCircle2 size={13} className="shrink-0" />
                      <span>{item.deliverable}</span>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Sprint SLA Summary Strip */}
            <div className="mt-6 rounded-2xl border border-[#E2E8F0] bg-[#F7F9FF] px-6 py-4 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-semibold text-[#475569]">
                <span>
                  Typical Launch: <strong className="text-[#0B0F19]">3 – 5 Weeks</strong>
                </span>
                <span>
                  Milestone Billing: <strong className="text-[#0B0F19]">50% Upfront · 50% Launch</strong>
                </span>
              </div>
              <a
                href="#proposal-form"
                className="group inline-flex items-center gap-1.5 text-xs font-bold text-[#4353FF] hover:text-[#0B0F19] transition-colors"
              >
                <span>Start Step 01 Discovery</span>
                <ArrowRight
                  size={13}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 5: PACKAGES + BRIGHT ILLUMINATED BUNDLE + GUARANTEES
      ================================================================ */}
      <section
        id="packages"
        className="relative py-20 md:py-28 bg-[#F7F9FF] border-y border-[#E2E8F0] overflow-hidden"
      >
        <PaperGrain opacityClass="opacity-[0.02]" />
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#4353FF] mb-2">
              <CreditCard size={13} />
              <span>05 / Fixed Naira Investment</span>
            </span>
            <h2 className="font-soro-display text-3xl sm:text-[46px] leading-[1.06] tracking-[-0.025em] !font-normal text-[#0B0F19] mb-3">
              Choose Your Web Design Package
              <span className="text-[#4353FF]">.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#64748B] max-w-[50ch] mx-auto leading-[1.65]">
              Transparent one-time investments. Pick the exact build scope that fits your growth
              stage.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10 items-stretch">
            {CORE_PACKAGES.map((pkg) => {
              const Icon = pkg.icon;
              const innerCard = (
                <div
                  className={`h-full rounded-[22px] p-7 sm:p-8 flex flex-col justify-between bg-white ring-1 ring-inset ring-white ${
                    pkg.featured
                      ? ""
                      : "border border-[#E2E8F0] hover:border-[#4353FF]/45 shadow-[0_14px_34px_-16px_rgba(11,15,25,0.08)]"
                  } transition-all duration-300`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span
                        className={`rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] ${
                          pkg.featured
                            ? "bg-[#4353FF] text-white"
                            : "bg-[#EEF0FF] text-[#4353FF]"
                        }`}
                      >
                        {pkg.badge}
                      </span>
                      <div className="w-10 h-10 rounded-xl bg-[#F7F9FF] border border-[#E2E8F0] flex items-center justify-center text-[#4353FF]">
                        <Icon size={18} />
                      </div>
                    </div>

                    <h3 className="font-soro-display text-2xl tracking-[-0.015em] !font-normal text-[#0B0F19] mb-2">
                      {pkg.name}
                    </h3>
                    <p className="text-xs text-[#64748B] mb-5 min-h-[34px] leading-relaxed">
                      {pkg.summary}
                    </p>

                    <div className="pb-5 mb-6 border-b border-[#E2E8F0]">
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#64748B] block mb-2">
                        {pkg.billing}
                      </span>
                      <NairaAmount amount={pkg.priceAmount} />
                    </div>

                    <ul className="flex flex-col gap-3 mb-8">
                      {pkg.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2.5 text-sm text-[#334155]">
                          <Check size={16} className="text-[#059669] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectPackage(pkg.optionValue)}
                    className={`group relative overflow-hidden w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold active:scale-[0.98] transition-all duration-300 cursor-pointer ${
                      pkg.featured
                        ? "soro-primary-pill text-white"
                        : "bg-[#0B0F19] hover:bg-[#4353FF] text-white"
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/15 to-transparent"
                    />
                    <span className="relative z-10">{pkg.ctaLabel}</span>
                    <SwapArrow size={15} />
                  </button>
                </div>
              );

              return (
                <motion.div
                  key={pkg.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                  className={
                    pkg.featured
                      ? "rounded-3xl p-[1.5px] bg-gradient-to-br from-[#4353FF] via-[#7C8BFF] to-[#10B981] shadow-[0_28px_72px_-20px_rgba(67,83,255,0.28)]"
                      : ""
                  }
                >
                  {innerCard}
                </motion.div>
              );
            })}
          </div>

          {/* Illuminated Bright Gradient Frame: Best Value Bundle #4 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.48, ease: EDITORIAL_EASE }}
            className="rounded-3xl p-[1.5px] bg-gradient-to-br from-[#4353FF] via-[#7C8BFF] to-[#10B981] shadow-[0_28px_72px_-22px_rgba(67,83,255,0.22)] mb-10"
          >
            <div className="rounded-[22px] bg-gradient-to-br from-white via-[#F4F7FF] to-[#EAEFFF] text-[#0B0F19] p-7 sm:p-11 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#4353FF]/10 blur-[80px]"
              />

              <div className="relative z-10">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 mb-8 border-b border-[#4353FF]/15">
                  <div className="max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#4353FF] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.16em] text-white shadow-xs">
                        <Search size={12} />
                        <span>Best Value Bundle</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] border border-[#10B981]/35 px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#059669]">
                        Bonus: 6 Months Free SEO Management &amp; Maintenance
                      </span>
                    </div>
                    <h3 className="font-soro-display text-2xl sm:text-4xl tracking-[-0.02em] !font-normal text-[#0B0F19]">
                      Web Design + Full-Service SEO Optimization
                      <span className="text-[#4353FF]">.</span>
                    </h3>
                    <p className="text-sm text-[#475569] mt-2 leading-[1.65] max-w-[54ch]">
                      Launch a conversion website already engineered to rank on Google Search,
                      Google Maps, ChatGPT, and Perplexity — backed by 6 full months of
                      complimentary SEO content and maintenance.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col gap-4 shrink-0 rounded-2xl bg-white border border-[#4353FF]/20 p-5 shadow-[0_12px_28px_-14px_rgba(67,83,255,0.18)]">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#64748B] block mb-1">
                        Business Website + SEO
                      </span>
                      <NairaAmount
                        amount="700,000"
                        className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#0B0F19]"
                        symbolClass="text-base font-semibold text-[#64748B]"
                      />
                    </div>
                    <div className="sm:border-l lg:border-l-0 lg:border-t border-[#E2E8F0] sm:pl-5 lg:pl-0 lg:pt-3">
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#4353FF] block mb-1">
                        Ecommerce Website + SEO
                      </span>
                      <NairaAmount
                        amount="900,000"
                        className="text-2xl sm:text-3xl font-extrabold tracking-[-0.025em] text-[#4353FF]"
                        symbolClass="text-base font-semibold text-[#4353FF]/75"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-9">
                  {BUNDLE_PILLARS.map((pillar) => (
                    <div
                      key={pillar.heading}
                      className="rounded-2xl bg-white/90 border border-[#E2E8F0] ring-1 ring-inset ring-white p-5 shadow-[0_8px_20px_-14px_rgba(11,15,25,0.06)]"
                    >
                      <h4 className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-[#4353FF] mb-4">
                        {pillar.heading}
                      </h4>
                      <ul className="flex flex-col gap-3">
                        {pillar.items.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155] leading-relaxed"
                          >
                            <Check size={15} className="text-[#059669] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#4353FF]/15">
                  <p className="text-xs sm:text-sm font-semibold text-[#059669]">
                    Includes 6 months free ongoing technical SEO, 5 SEO blog posts/month &amp;
                    maintenance.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSelectPackage(PACKAGE_OPTIONS[3])}
                    className="group relative overflow-hidden soro-primary-pill inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <span className="relative z-10">Claim This Package &amp; Free 6 Months</span>
                    <SwapArrow size={15} />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Clean Hairline Ownership Assurance Strip */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            {OWNERSHIP_GUARANTEES.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="flex items-start gap-3.5 px-2">
                  <div className="w-9 h-9 rounded-full bg-white border border-[#CBD5E1] text-[#4353FF] flex items-center justify-center shrink-0">
                    <Icon size={16} />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0B0F19] mb-1">{item.title}</h4>
                    <p className="text-xs text-[#475569] leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 6: OUTCOMES GALLERY + MAGAZINE PULL-QUOTE REVIEWS
      ================================================================ */}
      <section id="projects" className="py-20 md:py-28 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#4353FF] mb-2">
                <span>06 / Client Outcomes &amp; Evidence</span>
              </span>
              <h2 className="font-soro-display text-3xl sm:text-[46px] leading-[1.06] tracking-[-0.025em] !font-normal text-[#0B0F19]">
                Real Businesses. Real Websites. Real Outcomes
                <span className="text-[#4353FF]">.</span>
              </h2>
            </div>
            <Link
              href="/student-work"
              prefetch={false}
              className="group inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] hover:text-[#4353FF] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0B0F19] active:scale-[0.98] transition-all w-fit shrink-0"
            >
              <span>Inspect Full Portfolio</span>
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-16">
            {SHOWCASE_BUILDS.map((project, idx) => (
              <motion.a
                key={project.client}
                href={`https://${project.domain}`}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EDITORIAL_EASE }}
                className="group rounded-3xl border border-[#E2E8F0] hover:border-[#4353FF]/40 bg-[#FAFAFA] overflow-hidden shadow-[0_14px_34px_-16px_rgba(11,15,25,0.08)] hover:shadow-[0_24px_54px_-18px_rgba(67,83,255,0.18)] flex flex-col transition-all duration-300"
              >
                <div className="bg-[#EEF2F6] px-4 py-2.5 border-b border-[#E2E8F0] flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                  </div>
                  <span className="text-[11px] font-semibold text-[#64748B] truncate">
                    {project.domain}
                  </span>
                </div>

                <div className="relative w-full aspect-[16/10] bg-white overflow-hidden">
                  <Image
                    src={project.image}
                    alt={`${project.client} website build by ChyWeb Digital`}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover object-top group-hover:scale-[1.035] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  />
                  {/* Frosted Glass Hover Overlay Pill */}
                  <span className="opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-[#0B0F19]/85 backdrop-blur-md text-white px-3.5 py-1.5 text-[11px] font-bold shadow-md">
                    <span>View Live Build</span>
                    <ArrowUpRight size={12} />
                  </span>
                </div>

                <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between bg-white">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className="inline-block rounded-full bg-[#EEF0FF] px-3 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#4353FF]">
                        {project.industry}
                      </span>
                      <span className="inline-block rounded-full bg-[#ECFDF5] border border-[#10B981]/25 px-3 py-0.5 text-[11px] font-bold text-[#059669]">
                        {project.outcomeBadge}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0B0F19] group-hover:text-[#4353FF] transition-colors mb-1.5">
                      {project.client}
                    </h3>
                    <p className="text-sm text-[#475569] leading-[1.65]">{project.result}</p>
                  </div>
                </div>
              </motion.a>
            ))}
          </div>

          {/* Magazine Pull-Quote Reviews */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#E2E8F0] pt-14">
            {CLIENT_REVIEWS.map((review) => (
              <div
                key={review.name}
                className="border-l-2 border-[#4353FF]/35 pl-5 flex flex-col justify-between"
              >
                <div>
                  <span
                    aria-hidden="true"
                    className="font-soro-display text-4xl leading-none text-[#4353FF]/35 block mb-2"
                  >
                    &ldquo;
                  </span>
                  <p className="text-[15px] text-[#1E293B] leading-[1.7] mb-6">
                    {review.quote}
                  </p>
                </div>
                <div className="flex items-center gap-3 pt-4 border-t border-[#F1F5F9]">
                  <div
                    className={`w-9 h-9 rounded-full ${review.avatarBg} text-white text-xs font-extrabold flex items-center justify-center shrink-0`}
                  >
                    {review.initials}
                  </div>
                  <div>
                    <strong className="text-xs font-bold text-[#0B0F19] block">
                      {review.name} · {review.company}
                    </strong>
                    <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#64748B]">
                      {review.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 7: COMMISSION PROPOSAL & 35-MIN DISCOVERY CALL
      ================================================================ */}
      <section
        id="proposal-form"
        className="relative py-20 md:py-28 bg-[#F7F9FF] border-t border-[#E2E8F0] overflow-hidden"
      >
        <PaperGrain opacityClass="opacity-[0.02]" />
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF0FF] border border-[#4353FF]/20 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#4353FF] mb-4">
              07 / Commission Brief · Free 35-Min Session
            </span>
            <h2 className="font-soro-display text-3xl sm:text-[44px] leading-[1.06] tracking-[-0.025em] !font-normal text-[#0B0F19] mb-4">
              Book Your 35-Minute Discovery Call
              <span className="text-[#4353FF]">.</span>
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-[1.7] mb-7 max-w-[46ch]">
              Tell us about your business — we recommend the right package, give you a fixed Naira
              price and timeline, and you decide if we are the right fit.
            </p>

            <div className="flex flex-col gap-3.5 mb-7">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 flex items-center gap-4 shadow-[0_6px_18px_-12px_rgba(11,15,25,0.06)]">
                <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-[#E2E8F0]">
                  <Image
                    src="/images/stephen-odido-headshot.webp"
                    alt="Stephen Odido — CTO & Web Architect"
                    fill
                    unoptimized
                    loading="eager"
                    sizes="56px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#4353FF] block">
                    Web Architecture &amp; Systems
                  </span>
                  <strong className="text-sm font-bold text-[#0B0F19] block">Stephen Odido</strong>
                  <span className="text-xs text-[#64748B]">CTO · Conversion &amp; AI Builds</span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 flex items-center gap-4 shadow-[0_6px_18px_-12px_rgba(11,15,25,0.06)]">
                <div className="relative w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-[#E2E8F0]">
                  <Image
                    src="/images/oko-david-headshot.webp"
                    alt="Oko David — Head of Marketing & SEO"
                    fill
                    unoptimized
                    loading="eager"
                    sizes="56px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#059669] block">
                    SEO &amp; Growth Retainers
                  </span>
                  <strong className="text-sm font-bold text-[#0B0F19] block">Oko David</strong>
                  <span className="text-xs text-[#64748B]">Head of Marketing · Search &amp; Ads</span>
                </div>
              </div>
            </div>

            <a
              href={buildWhatsAppUrl(
                "2348138780514",
                `Hello Stephen Odido, I'd like to discuss "${selectedPackage}" on a discovery call.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] hover:text-[#4353FF] px-6 py-3 text-xs sm:text-sm font-bold text-[#0B0F19] active:scale-[0.98] transition-all"
            >
              <MessageCircle size={15} className="text-[#4353FF]" />
              <span>Prefer Instant WhatsApp? Chat With CTO</span>
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-7 sm:p-10 ring-1 ring-inset ring-white shadow-[0_24px_60px_-20px_rgba(11,15,25,0.1)]">
              <div className="mb-6">
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4353FF] block mb-1">
                  Written Proposal Request
                </span>
                <h3 className="font-soro-display text-2xl sm:text-3xl tracking-[-0.015em] !font-normal text-[#0B0F19]">
                  Lock Your Fixed Scope &amp; Timeline
                  <span className="text-[#4353FF]">.</span>
                </h3>
              </div>

              {submittedBrief ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl border border-[#10B981]/30 bg-[#ECFDF5]/60 p-7 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-[#10B981] text-white flex items-center justify-center mx-auto mb-4">
                    <Check size={22} />
                  </div>
                  <h4 className="font-soro-display text-2xl !font-normal text-[#0B0F19] mb-2">
                    Brief Received, {submittedBrief.name}.
                  </h4>
                  <p className="text-sm text-[#334155] leading-relaxed max-w-md mx-auto mb-6">
                    We&apos;ve queued your request for <strong>{submittedBrief.pkg}</strong>{" "}
                    (Preferred Slot: <strong className="text-[#4353FF]">{submittedBrief.slot}</strong>).
                    Send this brief to Stephen Odido on WhatsApp to confirm immediately.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildWhatsAppUrl(
                        "2348138780514",
                        `Hello Stephen Odido, I just requested a Web Design proposal.\nName: ${submittedBrief.name}\nPackage: ${submittedBrief.pkg}\nPreferred Slot: ${submittedBrief.slot}\nExisting URL: ${submittedBrief.websiteUrl}\nGoals: ${submittedBrief.goals}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group soro-primary-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-bold text-white"
                    >
                      <MessageCircle size={15} />
                      <span>Book Call Slot on WhatsApp</span>
                      <SwapArrow size={14} />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedBrief(null)}
                      className="inline-flex items-center rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] px-5 py-3 text-xs sm:text-sm font-bold text-[#0B0F19] cursor-pointer"
                    >
                      Edit Brief
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleProposalSubmit} className="flex flex-col gap-4 text-sm">
                  <div>
                    <label
                      htmlFor="wd-package"
                      className="block text-xs font-bold text-[#334155] mb-1.5"
                    >
                      Selected Package
                    </label>
                    <div className="relative">
                      <select
                        id="wd-package"
                        value={selectedPackage}
                        onChange={(e) => setSelectedPackage(e.target.value)}
                        className="w-full appearance-none rounded-xl border border-[#CBD5E1] bg-[#FAFAFA] focus:bg-white focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15 pl-4 pr-10 py-3 text-sm font-semibold text-[#0B0F19] cursor-pointer"
                      >
                        {PACKAGE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        size={16}
                        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-[#4353FF]"
                      />
                    </div>
                    <p className="mt-2 inline-flex items-center gap-1.5 rounded-lg bg-[#EEF0FF]/80 border border-[#4353FF]/15 px-3 py-1 text-[11px] font-bold text-[#4353FF]">
                      <CheckCircle2 size={12} className="shrink-0 text-[#059669]" />
                      <span>{DEPOSIT_BY_PACKAGE[selectedPackage]}</span>
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="wd-name"
                        className="block text-xs font-bold text-[#334155] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="wd-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Chidi Okonkwo"
                        className="w-full rounded-xl border border-[#CBD5E1] bg-[#FAFAFA] focus:bg-white focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15 px-4 py-3 text-sm text-[#0B0F19]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="wd-phone"
                        className="block text-xs font-bold text-[#334155] mb-1.5"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="wd-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="0803 000 0000"
                        className="w-full rounded-xl border border-[#CBD5E1] bg-[#FAFAFA] focus:bg-white focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15 px-4 py-3 text-sm text-[#0B0F19]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="wd-email"
                        className="block text-xs font-bold text-[#334155] mb-1.5"
                      >
                        Business Email *
                      </label>
                      <input
                        id="wd-email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-[#CBD5E1] bg-[#FAFAFA] focus:bg-white focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15 px-4 py-3 text-sm text-[#0B0F19]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="wd-url"
                        className="block text-xs font-bold text-[#334155] mb-1.5"
                      >
                        Current Website (Optional)
                      </label>
                      <input
                        id="wd-url"
                        type="text"
                        value={formData.websiteUrl}
                        onChange={(e) => setFormData({ ...formData, websiteUrl: e.target.value })}
                        placeholder="https://yourbusiness.com"
                        className="w-full rounded-xl border border-[#CBD5E1] bg-[#FAFAFA] focus:bg-white focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15 px-4 py-3 text-sm text-[#0B0F19]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="wd-goals"
                      className="block text-xs font-bold text-[#334155] mb-1.5"
                    >
                      What Should This Website Achieve?
                    </label>
                    <textarea
                      id="wd-goals"
                      rows={3}
                      value={formData.goals}
                      onChange={(e) => setFormData({ ...formData, goals: e.target.value })}
                      placeholder="Briefly describe your business, key services or products, and target launch timing..."
                      className="w-full rounded-xl border border-[#CBD5E1] bg-[#FAFAFA] focus:bg-white focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15 px-4 py-3 text-sm text-[#0B0F19] resize-y"
                    />
                  </div>

                  <CallSlotPicker onChange={setPreferredSlot} label="Preferred 35-Min Discovery Call Slot (WAT)" />

                  <button
                    type="submit"
                    disabled={submitting}
                    className="group relative overflow-hidden soro-primary-pill w-full py-3.5 rounded-full text-white font-bold flex justify-center items-center gap-2 active:scale-[0.98] transition-all cursor-pointer disabled:opacity-70"
                  >
                    <Send size={15} />
                    <span>{submitting ? "Sending Request..." : "Book My Discovery Call"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 8: EDITORIAL HAIRLINE FAQ INDEX
      ================================================================ */}
      <section className="py-20 md:py-24 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#4353FF] mb-2">
              <span>08 / Clarity Index</span>
            </span>
            <h2 className="font-soro-display text-3xl sm:text-[42px] leading-[1.08] tracking-[-0.025em] !font-normal text-[#0B0F19]">
              Frequently Asked Questions
              <span className="text-[#4353FF]">.</span>
            </h2>
          </div>

          <div className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.q} className="transition-colors hover:bg-[#FAFAFA]/60">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full py-5 px-2 flex items-center justify-between gap-4 text-left cursor-pointer group"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="text-[11px] font-extrabold text-[#94A3B8] group-hover:text-[#4353FF] tabular-nums transition-colors">
                        0{idx + 1}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-[#0B0F19] group-hover:text-[#4353FF] transition-colors">
                        {item.q}
                      </span>
                    </div>
                    <Plus
                      size={18}
                      className={`text-[#4353FF] shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        isOpen ? "rotate-45" : ""
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: EDITORIAL_EASE }}
                        className="overflow-hidden"
                      >
                        <div className="pl-8 pr-4 pb-5 text-sm text-[#475569] leading-[1.7] max-w-[58ch]">
                          <p>{item.a}</p>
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
          MOBILE STICKY CONVERSION BAR
      ================================================================ */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-8px_24px_rgba(11,15,25,0.08)]">
        <div className="leading-tight">
          <span className="text-[10px] font-bold uppercase tracking-wider text-[#64748B] block">
            Fixed-Price Sites
          </span>
          <strong className="text-sm font-extrabold text-[#0B0F19]">From ₦350,000</strong>
        </div>
        <div className="flex items-center gap-2">
          <a
            href={buildWhatsAppUrl(
              "2348138780514",
              "Hello Stephen Odido, I want to discuss building a website for my business."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-[#CBD5E1] bg-white px-3.5 py-2 text-xs font-bold text-[#0B0F19]"
          >
            WhatsApp
          </a>
          <a
            href="#proposal-form"
            className="soro-primary-pill inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs font-bold text-white"
          >
            <span>Get Proposal</span>
            <ArrowRight size={12} />
          </a>
        </div>
      </div>
    </div>
  );
}
