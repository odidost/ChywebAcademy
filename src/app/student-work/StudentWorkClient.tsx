"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Globe,
  Laptop,
  Layers,
  MessageCircle,
  Monitor,
  Palette,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Users,
  X,
  ZoomIn,
} from "lucide-react";
import FaqSection from "@/components/FaqSection";

type ViewMode = "desktop" | "mobile" | "section";

interface ShowcaseProject {
  id: string;
  tabLabel: string;
  title: string;
  domain: string;
  url: string;
  category: string;
  headline: string;
  summary: string;
  outcome: string;
  skills: string[];
  views: {
    desktop: { src: string; label: string };
    mobile: { src: string; label: string };
    section?: { src: string; label: string };
  };
}

const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "marsan",
    tabLabel: "Marsan Joinery",
    title: "Marsan Bespoke Joinery",
    domain: "marsandbespokejoinery.com",
    url: "https://marsandbespokejoinery.com/",
    category: "Client Website • SEO • Meta Ads",
    headline: "Bespoke kitchen & wardrobe showroom built for organic search and leads",
    summary:
      "Built on WordPress and Elementor with local search architecture and Meta awareness campaigns—generating 1.16K organic clicks and 64.7K Search Console impressions over 12 months at position 7.2.",
    outcome: "1.16K Organic Clicks • 64.7K Impr. • 220K+ Meta Reach",
    skills: ["WordPress & Elementor", "Technical & Local SEO", "Meta Ads Funnel"],
    views: {
      desktop: { src: "/images/work/marsan-desktop.webp", label: "Desktop Homepage" },
      mobile: { src: "/images/work/marsan-mobile.webp", label: "Mobile Responsive" },
      section: { src: "/images/work/marsan-services.webp", label: "Services Page" },
    },
  },
  {
    id: "mora",
    tabLabel: "Mora Dental",
    title: "Mora Dental Clinic",
    domain: "mora-dental.vercel.app",
    url: "https://mora-dental.vercel.app/",
    category: "Healthcare Web Showcase",
    headline: "Trust-first dental experience with multi-step patient enquiry UX",
    summary:
      "Demonstrates the exact conversion structure taught in our Web Design and CRO modules: reassuring clinical hierarchy, structured treatment pages, and a frictionless mobile visit-request flow.",
    outcome: "Cobalt & Porcelain Identity • Interactive Visit Flow",
    skills: ["Modern Web UX", "Conversion Copywriting", "Local Clinic SEO"],
    views: {
      desktop: { src: "/images/work/mora-desktop.webp", label: "Desktop Homepage" },
      mobile: { src: "/images/work/mora-mobile.webp", label: "Mobile Responsive" },
      section: { src: "/images/work/mora-treatments.webp", label: "Treatments Grid" },
    },
  },
  {
    id: "nera",
    tabLabel: "Nera Spa",
    title: "Nera Spa · Rayfield, Jos",
    domain: "nera-spa.vercel.app",
    url: "https://nera-spa.vercel.app/",
    category: "Wellness & Booking UX",
    headline: "Editorial spa showcase with interactive WhatsApp slot reservation",
    summary:
      "Shows students how service businesses eliminate endless DM price-checking: transparent ritual menus, sensory preference selection, and direct WhatsApp concierge booking.",
    outcome: "Interactive Booking Drawer • Direct WhatsApp Sync",
    skills: ["Landing Page Architecture", "WhatsApp Funnel UX", "Mobile-First Layout"],
    views: {
      desktop: { src: "/images/work/nera-desktop.webp", label: "Desktop Homepage" },
      mobile: { src: "/images/work/nera-mobile.webp", label: "Mobile Responsive" },
      section: { src: "/images/work/nera-treatments.webp", label: "Rituals Menu" },
    },
  },
  {
    id: "oreva",
    tabLabel: "ORÉVA Residences",
    title: "ORÉVA Residences",
    domain: "oreva-residence.vercel.app",
    url: "https://oreva-residence.vercel.app/",
    category: "Hospitality Direct-Booking UX",
    headline: "Luxury Lagos serviced apartments engineered for 0% OTA commissions",
    summary:
      "Teaches high-ticket hospitality digital marketing: curated suite photography, residence tier selectors, neighbourhood SEO positioning, and direct stay-request pathways.",
    outcome: "Direct Stay Flow • Zero Third-Party OTA Fees",
    skills: ["Hospitality Positioning", "CRO & Stay Funnel", "AI Search / GEO"],
    views: {
      desktop: { src: "/images/work/oreva-desktop.webp", label: "Desktop Homepage" },
      mobile: { src: "/images/work/oreva-mobile.webp", label: "Mobile Responsive" },
      section: { src: "/images/work/oreva-apartments.webp", label: "Residences Selector" },
    },
  },
  {
    id: "aitoolshaven",
    tabLabel: "AI Tools Haven",
    title: "AI Tools Haven",
    domain: "aitoolshaven.com",
    url: "https://aitoolshaven.com/",
    category: "Owned Digital Product",
    headline: "Compare 1,200+ AI tools built for programmatic search & side-by-side discovery",
    summary:
      "ChyWeb's newly redesigned owned product used inside our AI and SEO cohorts to teach programmatic category architecture, side-by-side comparison UX, and organic search scale.",
    outcome: "1,200+ Listed AI Tools • 13 Versus Matchups • 100+ Categories",
    skills: ["Programmatic SEO", "AI Workflows", "Directory Architecture"],
    views: {
      desktop: { src: "/images/work/aitoolshaven-desktop.webp", label: "Desktop Homepage" },
      mobile: { src: "/images/work/aitoolshaven-mobile.webp", label: "Mobile Responsive" },
      section: { src: "/images/work/aitoolshaven-section.webp", label: "Side-by-Side Matchups" },
    },
  },
];

const HERO_STATS = [
  {
    value: "Virtual + Global",
    label: "Live Zoom / Meet Cohorts",
    valueColor: "text-[#D9FF3F]",
    barColor: "bg-[#D9FF3F]",
  },
  {
    value: "WAT + Replays",
    label: "Same-Day HD Recordings",
    valueColor: "text-[#06D6A0]",
    barColor: "bg-[#06D6A0]",
  },
  {
    value: "4 Deliverables",
    label: "Built Before Graduation",
    valueColor: "text-white",
    barColor: "bg-[#38BDF8]",
  },
  {
    value: "₦150,000",
    label: "Or ₦85k × 2 Installments",
    valueColor: "text-[#D9FF3F]",
    barColor: "bg-[#D9FF3F]",
  },
];

const EVIDENCE_CARDS = [
  {
    src: "/images/work/marsan-gsc.jpg",
    tag: "Google Search Console • 12 Months",
    title: "Marsan Bespoke Joinery — 1.16K Organic Clicks",
    metrics: "64.7K impressions • 1.8% CTR • Avg position 7.2",
    lesson: "Technical SEO audits, keyword mapping, and Search Console diagnostics.",
  },
  {
    src: "/images/gsc-growth-performance.jpg",
    tag: "Google Search Console • 3 Months",
    title: "Organic Search Scale — 1.88M Impressions",
    metrics: "7.51K clicks • 1.88M impressions • Avg position 7.1",
    lesson: "Category architecture, schema markup, and AI search (GEO/AEO) visibility.",
  },
  {
    src: "/images/meta-ads-conversations-1381.jpg",
    tag: "Meta Ads Manager • Messaging",
    title: "1,381 Messaging Conversations Started",
    metrics: "₦1,024.88 per conversation • ₦1,415,359.20 ad spend",
    lesson: "Meta Pixel events, audience segmentation, and WhatsApp lead funnels.",
  },
  {
    src: "/images/meta-ads-marsan-reach.jpg",
    tag: "Meta Ads Manager • Brand Reach",
    title: "220,149 People Reached Across Meta",
    metrics: "537,340 impressions • 2.44 frequency • ₦1,977,309.73 spend",
    lesson: "Budget allocation, creative testing, and transparent client reporting.",
  },
];

interface BrandSocialShowcase {
  id: string;
  tabLabel: string;
  brandName: string;
  tagline: string;
  category: string;
  logoSrc: string;
  logoAlt: string;
  accentHex: string;
  bioQuote: string;
  typography: string;
  socialChannels: {
    platform: string;
    handle: string;
    url: string;
  }[];
  palette: {
    name: string;
    role: string;
    hex: string;
    lightText?: boolean;
  }[];
  guideHighlights: string[];
  deliverablesTag: string;
  gallery: {
    id: string;
    title: string;
    format: string;
    caption: string;
    src: string;
    aspect: "portrait" | "square" | "landscape";
  }[];
}

const BRAND_SOCIAL_SHOWCASES: BrandSocialShowcase[] = [
  {
    id: "carethivo-brand",
    tabLabel: "Carethivo",
    brandName: "Carethivo",
    tagline: "Better systems. Better care.",
    category: "Healthtech Brand System • Multi-Channel Social Plan",
    logoSrc: "/images/work/brands/carethivo-plum.svg",
    logoAlt: "Carethivo Brand Logo",
    accentHex: "#582C65",
    bioQuote:
      "Hospital management platform under development for Nigerian facilities. Connected workflows across reception, clinical records, pharmacy, and labs.",
    typography: "Manrope + Inter • Plum & Stone 1080×1350 Carousels",
    socialChannels: [
      {
        platform: "Facebook Page",
        handle: "CarethivoMedicalSystems",
        url: "https://web.facebook.com/CarethivoMedicalSystems/",
      },
    ],
    palette: [
      { name: "Carethivo Plum", role: "Primary Brand", hex: "#582C65", lightText: true },
      { name: "Clinical Stone", role: "Warm Canvas", hex: "#F4F2F0", lightText: false },
      { name: "Ink Charcoal", role: "Editorial Text", hex: "#242126", lightText: true },
      { name: "Soft Lavender", role: "Highlight Tint", hex: "#DED3E2", lightText: false },
    ],
    guideHighlights: [
      "30-day B2B launch calendar mapping 6 hospital buying-committee roles (Owner, Medical Director, Finance, Admin, Ops, IT)",
      "5-slide editorial carousel framework engineered for Facebook, LinkedIn document posts, Instagram & WhatsApp Status",
      "Transparent evidence-first messaging guidelines separating prototypes from verified workflows",
    ],
    deliverablesTag: "30-Day Plan • 16 Carousels • 3 Video Scripts • Vector Kit",
    gallery: [
      {
        id: "carethivo-brand-tile",
        title: "Brand Identity Card",
        format: "Brand System • Square",
        caption: "Carethivo Plum & Stone identity positioning hospitals, pharmacies, and labs.",
        src: "/images/work/brands/carethivo-brand-card.webp",
        aspect: "square",
      },
      {
        id: "carethivo-p1-1",
        title: "Post 01 — Hook Slide",
        format: "Carousel 01/07 • 1080×1350",
        caption: "\"How much did we collect today?\" — Owner-focused close-of-day reconciliation hook.",
        src: "/images/work/brands/carethivo-post1-01.webp",
        aspect: "portrait",
      },
      {
        id: "carethivo-p1-2",
        title: "Post 01 — Finance Lens",
        format: "Carousel 02/07 • 1080×1350",
        caption: "Distinguishing billed services vs. cashier receipts with synthetic hospital figures.",
        src: "/images/work/brands/carethivo-post1-02.webp",
        aspect: "portrait",
      },
      {
        id: "carethivo-p1-7",
        title: "Post 01 — DM Preview CTA",
        format: "Carousel 07/07 • Conversion",
        caption: "Closing CTA card inviting hospital leaders to request an honest workflow walkthrough.",
        src: "/images/work/brands/carethivo-post1-04.webp",
        aspect: "portrait",
      },
      {
        id: "carethivo-d1-1",
        title: "Day 01 — Patient Journey",
        format: "Carousel 01/06 • 1080×1350",
        caption: "\"A patient comes in once. How many times does her story get retold?\"",
        src: "/images/work/brands/carethivo-day1-01.webp",
        aspect: "portrait",
      },
      {
        id: "carethivo-d1-3",
        title: "Day 01 — Lab Handover",
        format: "Carousel 04/06 • 1080×1350",
        caption: "Cross-department handover sequence from clinical request to lab record.",
        src: "/images/work/brands/carethivo-day1-02.webp",
        aspect: "portrait",
      },
    ],
  },
  {
    id: "chyweb-brand",
    tabLabel: "Chyweb Digital",
    brandName: "Chyweb Digital",
    tagline: "Websites, SEO & AI-era growth built to convert.",
    category: "Agency & Academy Brand • 28-Day Facebook Growth System",
    logoSrc: "/logo.png",
    logoAlt: "Chyweb Academy Logo",
    accentHex: "#0D58D3",
    bioQuote:
      "ChyWeb teaches practical, AI-powered digital skills and helps businesses grow online through fast websites, Google SEO, Meta Ads, and consistent social systems.",
    typography: "Plus Jakarta Sans + Inter • Photographic Panels & Navy/Gold Hierarchy",
    socialChannels: [
      {
        platform: "Facebook Page",
        handle: "Chyweb Official Page",
        url: "https://web.facebook.com/profile.php?id=61587223290026",
      },
    ],
    palette: [
      { name: "Deep Navy", role: "Headings & Trust", hex: "#111D56", lightText: true },
      { name: "Royal CTA Blue", role: "Action & Links", hex: "#0D58D3", lightText: true },
      { name: "Warm White", role: "Primary Canvas", hex: "#F8F7F3", lightText: false },
      { name: "Signal Gold", role: "Accent Rules", hex: "#F5BD4C", lightText: false },
    ],
    guideHighlights: [
      "Complete 28-day Facebook Launch & Agency calendar pairing Page Setup (Bio, About, Pinned Post & Services) with engagement tracking",
      "Weekly 3-1-1 publishing rhythm: 3 educational carousel/video lessons, 1 proof post, and 1 service or cohort WhatsApp offer",
      "Consistent visual art direction with warm-white typography panels over photographic work environments & instructor posts",
    ],
    deliverablesTag: "28-Day Pack • 4 Carousels • Excel Tracker • Brand Guide",
    gallery: [
      {
        id: "chyweb-seo-era",
        title: "SEO for the AI Era Flyer",
        format: "Campaign Creative • Square",
        caption: "Lead campaign creative highlighting GEO, AEO, and AI Overview search skills.",
        src: "/images/work/brands/chyweb-ai-seo-flyer.webp",
        aspect: "square",
      },
      {
        id: "chyweb-fb-cover",
        title: "Agency Facebook Cover",
        format: "Page Banner • Widescreen",
        caption: "Brand cover artwork presenting Chyweb Digital's core web & SEO services.",
        src: "/images/work/brands/chyweb-facebook-cover.webp",
        aspect: "landscape",
      },
      {
        id: "chyweb-d01",
        title: "Day 01 — Instructor Intro",
        format: "Social Post • Portrait",
        caption: "Personal authority kickoff post with direct WhatsApp lead qualification CTA.",
        src: "/images/work/brands/chyweb-day-01.webp",
        aspect: "portrait",
      },
      {
        id: "chyweb-d02",
        title: "Day 02 — What Is SEO?",
        format: "5-Slide Carousel • Cover",
        caption: "High-contrast educational carousel breaking down search visibility in 5 slides.",
        src: "/images/work/brands/chyweb-day-02-slide-01.webp",
        aspect: "portrait",
      },
      {
        id: "chyweb-d15",
        title: "Day 15 — Website Checklist",
        format: "Photo Panel Carousel • 01/05",
        caption: "Clean white editorial panel overlaid on workspace photography for conversion checklists.",
        src: "/images/work/brands/chyweb-day-15-slide-01.webp",
        aspect: "portrait",
      },
      {
        id: "chyweb-d24",
        title: "Day 24 — Business SEO Offer",
        format: "Client Acquisition Post",
        caption: "B2B post connecting clear website pages and search content to real enquiries.",
        src: "/images/work/brands/chyweb-day-24.webp",
        aspect: "portrait",
      },
    ],
  },
  {
    id: "aitoolshaven-brand",
    tabLabel: "AI Tools Haven",
    brandName: "AI Tools Haven",
    tagline: "The human-curated AI tools directory.",
    category: "SaaS Brand Kit • Multi-Platform Social & Editorial Guide",
    logoSrc: "/images/work/brands/aitoolshaven-logo.svg",
    logoAlt: "AI Tools Haven Logo",
    accentHex: "#6366F1",
    bioQuote:
      "Compare 1,200+ AI tools, explore verified alternatives, and choose what fits your task, budget, and workflow across 100+ categories.",
    typography: "Clean Tech Sans • Gradient A-Mark & I-Mark Dual-Stem System",
    socialChannels: [
      {
        platform: "Facebook",
        handle: "AIToolsHaven",
        url: "https://web.facebook.com/AIToolsHaven",
      },
      {
        platform: "X (Twitter)",
        handle: "@aitoolshaven",
        url: "https://x.com/aitoolshaven",
      },
      {
        platform: "YouTube",
        handle: "@Aitoolshaven",
        url: "https://www.youtube.com/@Aitoolshaven",
      },
    ],
    palette: [
      { name: "Cyan Energy", role: "A-Mark Start", hex: "#22D3EE", lightText: false },
      { name: "Electric Indigo", role: "A-Mark End", hex: "#6366F1", lightText: true },
      { name: "Vibrant Amber", role: "I-Mark Start", hex: "#F59E0B", lightText: false },
      { name: "Pulse Rose", role: "CTA & Accent", hex: "#F43F5E", lightText: true },
      { name: "Midnight Slate", role: "Dark Surface", hex: "#0F172A", lightText: true },
    ],
    guideHighlights: [
      "Complete public Media Kit & Brand System: vector SVG logos (light, inverted dark, stacked, icon), copyable color tokens & partner embed badges",
      "Cross-channel footprint across Facebook, X (@aitoolshaven), and YouTube (@Aitoolshaven) linked into organic search distribution",
      "Editorial & social content framework enforcing clear H2 scannability, real pricing comparisons, and actionable CTAs",
    ],
    deliverablesTag: "Media Kit • 4 Vector Logos • 3 Social Channels • SEO Content Guide",
    gallery: [
      {
        id: "ath-home",
        title: "Redesigned Brand Hero",
        format: "Product Identity • Desktop UI",
        caption: "Clean white canvas pairing Pulse Rose focus badge with quick-jump search and 1,200+ tool index.",
        src: "/images/work/brands/aitoolshaven-brand-home.webp",
        aspect: "landscape",
      },
      {
        id: "ath-featured",
        title: "Side-by-Side Comparison Grid",
        format: "Product Showcase • UI Cards",
        caption: "Structured matchup cards (ChatGPT vs Claude, Cursor vs Copilot) built for organic & social shares.",
        src: "/images/work/brands/aitoolshaven-featured-social.webp",
        aspect: "landscape",
      },
      {
        id: "ath-editorial",
        title: "Official Media Kit & Brand System",
        format: "Brand Guidelines • /media-kit",
        caption: "Public SVG logo packages, copyable color tokens, typography rules, and founder badge assets.",
        src: "/images/work/brands/aitoolshaven-post-feature.webp",
        aspect: "landscape",
      },
    ],
  },
];

const CAPSTONE_STEPS = [
  {
    step: "01",
    title: "Live Conversion Website",
    sub: "Web Design & Landing Pages",
    desc: "Build and publish a responsive business site or landing page on WordPress/Elementor or modern frameworks—never just slide decks.",
  },
  {
    step: "02",
    title: "Technical & AI Search Audit",
    sub: "SEO, GEO & Analytics",
    desc: "Produce a full keyword map, on-page structure, Google Business Profile plan, and Search Console / GA4 setup.",
  },
  {
    step: "03",
    title: "Brand, Social & Ads System",
    sub: "Content Guides, Meta & Google Ads",
    desc: "Build a social content calendar, carousel visual direction, AIDA/PAS ad copy, pixel tracking, and full-funnel campaign plan.",
  },
  {
    step: "04",
    title: "Reviewed Capstone Deck",
    sub: "Portfolio & Certificate",
    desc: "Package your website, SEO audit, and campaign plan into a portfolio case study reviewed by Oko David & Stephen Odido.",
  },
];

const STUDENT_REVIEWS = [
  {
    name: "Tunde Olanrewaju",
    role: "Junior SEO Specialist • Remote UK Agency",
    location: "London, UK (Virtual Cohort)",
    initials: "TO",
    avatarBg: "bg-[#2258FF]",
    quote:
      "I joined virtually from the UK with zero marketing background. Oko David walked us through real Search Console audits and keyword mapping step by step—my capstone audit became the portfolio piece that landed my remote role.",
    outcome: "Career Transition • Zero Prior Experience",
  },
  {
    name: "Adaeze Mbachu",
    role: "Digital Marketing Graduate",
    location: "Toronto, Canada (Virtual Cohort)",
    initials: "AM",
    avatarBg: "bg-[#312E60]",
    quote:
      "I worried about the 5-hour time difference joining from Canada while working full time. Every live Zoom session was recorded in HD the same day, and weekly Q&A plus WhatsApp feedback meant I never fell behind.",
    outcome: "Studied Outside Nigeria • Flexible Replays",
  },
  {
    name: "Chioma Nwosu",
    role: "Founder • Online Boutique",
    location: "Lagos, Nigeria (Live Cohort)",
    initials: "CN",
    avatarBg: "bg-emerald-600",
    quote:
      "I used to boost Instagram posts blindly and waste budget. Learning proper Meta Pixel events, audience targeting, and landing page copywriting turned my ad ROI positive and generated ₦3.5M in tracked sales.",
    outcome: "₦3.5M in Tracked Meta Ads Sales",
  },
  {
    name: "Ibrahim Abdul",
    role: "Web Designer & SEO Consultant",
    location: "Abuja, Nigeria (Virtual Cohort)",
    initials: "IA",
    avatarBg: "bg-slate-800",
    quote:
      "Adding WordPress web design and conversion copywriting from Stephen and David's classes transformed my freelance business. I went from ₦20k logo jobs to closing ₦350k corporate website contracts.",
    outcome: "₦350k+ Average Client Contracts",
  },
  {
    name: "Ngozi Chukwuemeka",
    role: "Marketing Consultant",
    location: "Manchester, UK (Virtual Cohort)",
    initials: "NC",
    avatarBg: "bg-indigo-600",
    quote:
      "I asked to inspect their real agency websites and campaign proof before paying because I've seen too many shallow courses. Seeing live builds and getting honest feedback on my assignments made enrolling easy.",
    outcome: "Built 2 Live Portfolio Projects",
  },
  {
    name: "Damilola Adeyinka",
    role: "Growth Marketer",
    location: "Lagos / Remote Hybrid",
    initials: "DA",
    avatarBg: "bg-[#4338CA]",
    quote:
      "Support didn't end at graduation. When I got my first paid client SEO audit two months later, I shared my draft in the alumni group and got practical notes that helped me deliver confidently.",
    outcome: "Ongoing Alumni Mentorship",
  },
];

const WORK_FAQS = [
  {
    question: "Do you take virtual students outside Nigeria?",
    answer:
      "Yes. All ChyWeb Academy cohorts run via live interactive Zoom / Google Meet sessions, and every class is recorded in HD and uploaded to your student folder. Students regularly attend from the UK, Canada, the US, Europe, and across Africa.",
  },
  {
    question: "What time zone are live classes in, and what if I miss a session?",
    answer:
      "Live classes run on West Africa Time (WAT / GMT+1), which works cleanly for UK/European hours and morning/afternoon schedules in North America. If work or time zones overlap, you receive full HD replays plus direct WhatsApp & weekly Q&A feedback on your projects.",
  },
  {
    question: "Are the websites and brand campaigns shown here real builds?",
    answer:
      "Yes. Marsan Bespoke Joinery, Mora Dental, Nera Spa, ORÉVA Residences, AI Tools Haven, Carethivo, and Chyweb Digital are real websites, brand identities, and live social media systems engineered by ChyWeb's founders (Stephen Odido & Oko David). Inside the Academy, you learn with these exact frameworks.",
  },
  {
    question: "What work will I graduate with to show employers or clients?",
    answer:
      "Every Masterclass student completes four practical deliverables before graduation: a live responsive website/landing page, a technical & AI search (SEO/GEO) audit, a structured Meta/Google Ads campaign plan, and an instructor-reviewed capstone case study.",
  },
  {
    question: "How do I pay tuition if I live outside Nigeria?",
    answer:
      "Tuition for the 10-week Digital Marketing Masterclass is ₦150,000 one-time or two monthly installments of ₦85,000. If you are paying from abroad (GBP, USD, EUR, or CAD), message admissions on WhatsApp (+234 906 762 3555) for an international card or transfer option.",
  },
  {
    question: "Can I book a quick walkthrough call before enrolling?",
    answer:
      "Yes. You can download our 17-page ChyWeb Digital Portfolio PDF right on this page or message us on WhatsApp to schedule a free 15–30 minute Google Meet call to inspect sample work and confirm the right cohort for you.",
  },
];

function VerifiedBadge() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      aria-label="Verified Graduate"
      className="flex-shrink-0"
    >
      <circle cx="12" cy="12" r="10" fill="#2258FF" />
      <path
        d="M8 12.2l2.6 2.6 5.4-5.4"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function StudentWorkClient() {
  const [activeId, setActiveId] = useState<string>(SHOWCASE_PROJECTS[0].id);
  const [viewMode, setViewMode] = useState<ViewMode>("desktop");
  const [activeBrandId, setActiveBrandId] = useState<string>(
    BRAND_SOCIAL_SHOWCASES[0].id
  );
  const [activeSlideIdx, setActiveSlideIdx] = useState<number>(0);
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [lightbox, setLightbox] = useState<{ src: string; label: string } | null>(null);

  const activeProject =
    SHOWCASE_PROJECTS.find((p) => p.id === activeId) ?? SHOWCASE_PROJECTS[0];

  const activeBrand =
    BRAND_SOCIAL_SHOWCASES.find((b) => b.id === activeBrandId) ??
    BRAND_SOCIAL_SHOWCASES[0];
  const activeCreative =
    activeBrand.gallery[activeSlideIdx] ?? activeBrand.gallery[0];

  const activeAsset =
    viewMode === "section" && activeProject.views.section
      ? activeProject.views.section
      : activeProject.views[viewMode === "mobile" ? "mobile" : "desktop"];

  const whatsappBase = "https://wa.me/2349067623555";
  const whatsappWalkthrough = `${whatsappBase}?text=${encodeURIComponent(
    "Hello ChyWeb Academy, I reviewed your Work & Student Outcomes page. I'd like a quick walkthrough before enrolling."
  )}`;
  const whatsappIntl = `${whatsappBase}?text=${encodeURIComponent(
    "Hello ChyWeb Academy, I'm outside Nigeria and would like details on virtual class times and international payment."
  )}`;

  const handleSelectProject = (id: string) => {
    setActiveId(id);
    setViewMode("desktop");
  };

  const handleSelectBrand = (id: string) => {
    setActiveBrandId(id);
    setActiveSlideIdx(0);
  };

  const handleCopyHex = (hex: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => { });
    }
    setCopiedHex(hex);
    setTimeout(() => {
      setCopiedHex((prev) => (prev === hex ? null : prev));
    }, 1800);
  };

  return (
    <div className="bg-white text-[#0b0f19]">
      {/* ================================================================
          SECTION 1: HERO (Clean Royal-Indigo Editorial Band matching Home)
      ================================================================ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#120f2d] via-[#211c52] to-[#312E60] text-white pt-24 pb-20 md:pt-28 md:pb-24">
        <div
          aria-hidden="true"
          className="absolute -top-32 left-1/4 w-[520px] h-[520px] rounded-full bg-[#2258FF]/25 blur-[140px] pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-32 right-1/6 w-[440px] h-[440px] rounded-full bg-[#06D6A0]/15 blur-[140px] pointer-events-none"
        />

        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-[780px] mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#D9FF3F] text-xs font-bold tracking-wide mb-6">
              <Sparkles size={13} />
              <span>ChyWeb Academy • Portfolio, Capstones &amp; Global Virtual Cohorts</span>
            </span>

            <h1 className="text-[34px] sm:text-[48px] md:text-[56px] leading-[1.08] tracking-[-0.03em] font-extrabold !text-white mb-5">
              See Our Real Work &amp;{" "}
              <span className="text-[#D9FF3F]">Student Outcomes</span> Before You Enroll
            </h1>

            <p className="text-base sm:text-xl text-white/80 leading-relaxed max-w-[680px] mx-auto mb-9 font-normal">
              Inspect the live websites, brand identities, social media campaigns, and verified
              Google Search &amp; Meta Ads proof we build—plus the 4 deliverables every student
              graduates with.
            </p>

            {/* Clean Dual Primary CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4 mb-5">
              <Link
                href="/enroll"
                prefetch={false}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#2258FF] via-[#4F46E5] to-[#2258FF] animate-soro-shine text-white font-semibold text-sm sm:text-base shadow-[0_12px_32px_rgba(34,88,255,0.45)] hover:scale-[1.02] transition-transform"
              >
                <span>Enroll in Virtual Cohort</span>
                <ArrowRight size={16} />
              </Link>

              <a
                href={whatsappWalkthrough}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/12 hover:bg-white/20 text-white border border-white/25 font-semibold text-sm sm:text-base transition-colors"
              >
                <MessageCircle size={17} />
                <span>Book 15-Min Walkthrough</span>
              </a>
            </div>

            <div className="mb-12">
              <a
                href="/chyweb-digital-portfolio.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/75 hover:text-[#D9FF3F] transition-colors underline underline-offset-4"
              >
                <Download size={13} />
                <span>Or download the 17-page ChyWeb Digital Portfolio (PDF)</span>
              </a>
            </div>
          </div>

          {/* 4-Card Glass Stat Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {HERO_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl bg-white/[0.09] hover:bg-white/[0.14] border border-white/15 p-5 sm:p-6 text-center backdrop-blur-sm transition-all"
              >
                <div className={`text-xl sm:text-2xl font-extrabold tracking-tight mb-1 ${stat.valueColor}`}>
                  {stat.value}
                </div>
                <div className="text-[11px] font-semibold uppercase tracking-widest text-white/80">
                  {stat.label}
                </div>
                <div className={`mt-3 h-1 w-9 mx-auto rounded-full ${stat.barColor}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: INTERACTIVE BUILT WEBSITES STAGE
      ================================================================ */}
      <section id="live-projects" className="scroll-mt-24 py-20 md:py-24 bg-[#F4F6FF] border-b border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="max-w-[760px] mx-auto text-center mb-10">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#2258FF] mb-2.5">
              Live Builds &amp; Teaching Case Studies
            </span>
            <h2 className="text-[30px] sm:text-[42px] leading-[1.15] tracking-[-0.03em] font-bold text-[#0b0f19] mb-3">
              Websites Built With the Exact Playbook We Teach
            </h2>
            <p className="text-sm sm:text-base text-[#4a5565] leading-relaxed">
              Every project below is live. Select any build to inspect its{" "}
              <strong className="text-[#0b0f19]">Desktop</strong>,{" "}
              <strong className="text-[#0b0f19]">Mobile</strong>, or{" "}
              <strong className="text-[#0b0f19]">Inner Section</strong> layout—or open the live URL
              yourself.
            </p>
          </div>

          {/* Clean Project Selector Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
            {SHOWCASE_PROJECTS.map((proj) => {
              const isSelected = proj.id === activeId;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => handleSelectProject(proj.id)}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${isSelected
                      ? "bg-gradient-to-r from-[#312E60] to-[#4338CA] text-[#D9FF3F] shadow-md"
                      : "bg-white hover:bg-[#E8ECFF] text-[#364153] border border-[#E2E8F0]"
                    }`}
                >
                  {proj.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Master Stage Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeProject.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="bg-white rounded-3xl border border-[#E2E8F0] shadow-xs overflow-hidden grid grid-cols-1 lg:grid-cols-12"
            >
              {/* Left Info Column */}
              <div className="lg:col-span-5 p-7 sm:p-9 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#2258FF]">
                      {activeProject.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#06D6A0]/15 text-[#047857] text-[11px] font-bold">
                      Live Site
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0b0f19] tracking-tight mb-2">
                    {activeProject.title}
                  </h3>
                  <p className="text-sm font-semibold text-[#312E60] mb-4">
                    {activeProject.headline}
                  </p>
                  <p className="text-sm text-[#4a5565] leading-relaxed mb-6">
                    {activeProject.summary}
                  </p>

                  {/* Outcome Strip */}
                  <div className="rounded-xl bg-[#F4F6FF] border border-[#2258FF]/15 px-4 py-3 mb-6">
                    <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#64748b] mb-0.5">
                      Verified Result / Architecture
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-[#0b0f19]">
                      {activeProject.outcome}
                    </span>
                  </div>

                  {/* Skills Taught */}
                  <div className="mb-8">
                    <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#64748b] mb-2">
                      Skills You Practice in Class
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {activeProject.skills.map((skill) => (
                        <span
                          key={skill}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#364153]"
                        >
                          <Check size={12} className="text-[#2258FF]" />
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={activeProject.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#2258FF] hover:bg-[#1040e6] text-white text-xs sm:text-sm font-bold transition-colors"
                  >
                    <span>Visit {activeProject.domain}</span>
                    <ArrowUpRight size={15} />
                  </a>
                  <Link
                    href="/enroll"
                    prefetch={false}
                    className="text-xs font-bold text-[#312E60] hover:text-[#2258FF] underline underline-offset-4"
                  >
                    Learn this stack →
                  </Link>
                </div>
              </div>

              {/* Right Browser / Mobile Stage */}
              <div className="lg:col-span-7 bg-[#F8FAFC] p-5 sm:p-7 flex flex-col justify-between">
                {/* Browser Top Bar + Device Switcher */}
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2.5 mb-4">
                  <div className="flex items-center gap-2 min-w-0">
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    </div>
                    <a
                      href={activeProject.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#364153] hover:text-[#2258FF] bg-white border border-[#E2E8F0] px-2.5 py-1 rounded-lg max-w-[200px] sm:max-w-[230px] truncate"
                    >
                      <span className="truncate">{activeProject.domain}</span>
                      <ExternalLink size={11} className="flex-shrink-0" />
                    </a>
                  </div>

                  <div className="inline-flex items-center gap-1 bg-white border border-[#E2E8F0] p-1 rounded-full flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => setViewMode("desktop")}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${viewMode === "desktop"
                          ? "bg-[#2258FF] text-white"
                          : "text-[#364153] hover:text-[#0b0f19]"
                        }`}
                    >
                      <Monitor size={12} />
                      <span>Desktop</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("mobile")}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${viewMode === "mobile"
                          ? "bg-[#2258FF] text-white"
                          : "text-[#364153] hover:text-[#0b0f19]"
                        }`}
                    >
                      <Smartphone size={12} />
                      <span>Mobile</span>
                    </button>
                    {activeProject.views.section && (
                      <button
                        type="button"
                        onClick={() => setViewMode("section")}
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer ${viewMode === "section"
                            ? "bg-[#2258FF] text-white"
                            : "text-[#364153] hover:text-[#0b0f19]"
                          }`}
                      >
                        <Layers size={12} />
                        <span>{activeProject.views.section.label}</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Clean Frame Viewport */}
                <button
                  type="button"
                  onClick={() =>
                    setLightbox({
                      src: activeAsset.src,
                      label: `${activeProject.title} — ${activeAsset.label}`,
                    })
                  }
                  className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#EEF2FF] group cursor-zoom-in flex items-center justify-center"
                >
                  {viewMode === "mobile" ? (
                    <div className="h-[90%] aspect-[9/19] rounded-[24px] bg-[#0F172A] p-2 shadow-2xl border border-slate-700 flex items-center justify-center">
                      <img
                        src={activeAsset.src}
                        alt={`${activeProject.title} mobile view`}
                        className="w-full h-full object-cover object-top rounded-[16px]"
                      />
                    </div>
                  ) : (
                    <img
                      src={activeAsset.src}
                      alt={`${activeProject.title} — ${activeAsset.label}`}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.015] transition-transform duration-300"
                    />
                  )}
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0b0f19]/80 text-white text-[11px] font-semibold backdrop-blur-sm">
                    <ZoomIn size={12} />
                    <span>Expand Full Screen</span>
                  </span>
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: BRAND IDENTITY & SOCIAL MEDIA MANAGEMENT SHOWCASE
      ================================================================ */}
      <section id="brand-social-work" className="scroll-mt-24 py-20 md:py-24 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="max-w-[780px] mx-auto text-center mb-10">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-widest text-[#2258FF] mb-2.5">
              <Palette size={13} />
              <span>Brand Systems &amp; Live Social Pages</span>
            </span>
            <h2 className="text-[30px] sm:text-[42px] leading-[1.15] tracking-[-0.03em] font-bold text-[#0b0f19] mb-3">
              Brand Identities, Content Guides &amp; Live Social Pages We Manage
            </h2>
            <p className="text-sm sm:text-base text-[#4a5565] leading-relaxed">
              Great marketing starts before the first ad runs. Explore how we build cohesive visual
              identities, 30-day content calendars, and live social channels across{" "}
              <strong className="text-[#0b0f19]">Carethivo</strong>,{" "}
              <strong className="text-[#0b0f19]">Chyweb Digital</strong>, and{" "}
              <strong className="text-[#0b0f19]">AI Tools Haven</strong>.
            </p>
          </div>

          {/* Brand Switcher Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
            {BRAND_SOCIAL_SHOWCASES.map((brand) => {
              const isSelected = brand.id === activeBrandId;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => handleSelectBrand(brand.id)}
                  className={`inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold cursor-pointer ${isSelected
                      ? "bg-[#312E60] text-[#D9FF3F] shadow-md border border-[#312E60]"
                      : "bg-[#F4F6FF] hover:bg-[#E8ECFF] text-[#364153] border border-[#E2E8F0]"
                    }`}
                >
                  <span
                    className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${isSelected ? "ring-2 ring-white/80" : "border border-black/15"
                      }`}
                    style={{ backgroundColor: brand.accentHex }}
                  />
                  <span>{brand.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Active Brand Workbench Card */}
          <motion.div
            key={activeBrand.id}
            initial={{ opacity: 0.4, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.16 }}
            className="rounded-3xl border border-[#E2E8F0] bg-[#FAFBFD] shadow-xs overflow-hidden"
          >
            {/* Top Brand Identity & Live Links Strip */}
            <div className="px-6 sm:px-8 py-5 bg-white border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 min-w-0">
                <div className="flex-shrink-0">
                  <img
                    src={activeBrand.logoSrc}
                    alt={activeBrand.logoAlt}
                    className="h-9 sm:h-10 w-auto max-w-[160px] object-contain rounded-lg"
                  />
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#2258FF]">
                    {activeBrand.category}
                  </div>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[#0b0f19] leading-snug">
                    {activeBrand.brandName}{" "}
                    <span className="font-semibold text-[#4a5565] text-sm sm:text-base">
                      — {activeBrand.tagline}
                    </span>
                  </h3>
                </div>
              </div>

              {/* Live Social Links */}
              <div className="flex flex-wrap items-center gap-2">
                {activeBrand.socialChannels.map((ch) => (
                  <a
                    key={ch.url}
                    href={ch.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F4F6FF] hover:bg-[#2258FF] text-[#312E60] hover:text-white border border-[#2258FF]/20 text-xs font-bold transition-colors"
                  >
                    <Share2 size={12} />
                    <span>{ch.platform}</span>
                    <ExternalLink size={11} />
                  </a>
                ))}
              </div>
            </div>

            {/* Main 12-Col Body */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left Column: Bio, Color Palette, Strategy & Guide */}
              <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
                <div className="space-y-6">
                  {/* Social Bio & Positioning */}
                  <div className="rounded-2xl bg-[#F4F6FF] border border-[#2258FF]/15 p-4">
                    <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#64748b] mb-1.5">
                      Official Page Bio &amp; Positioning
                    </span>
                    <p className="text-xs sm:text-sm text-[#0b0f19] leading-relaxed font-medium">
                      &ldquo;{activeBrand.bioQuote}&rdquo;
                    </p>
                    <div className="mt-2.5 pt-2.5 border-t border-[#E2E8F0] text-[11px] font-semibold text-[#312E60]">
                      {activeBrand.typography}
                    </div>
                  </div>

                  {/* Interactive Color Swatches */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#64748b]">
                        Brand Color Tokens (Click to Copy)
                      </span>
                      {copiedHex && (
                        <span className="text-[11px] font-bold text-[#047857]">
                          Copied {copiedHex}
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-2.5">
                      {activeBrand.palette.map((swatch) => (
                        <button
                          key={swatch.hex}
                          type="button"
                          onClick={() => handleCopyHex(swatch.hex)}
                          className="group flex items-center gap-2.5 p-2 rounded-xl border border-[#E2E8F0] hover:border-[#2258FF]/40 bg-[#FAFBFD] text-left transition-all cursor-pointer"
                          title={`Copy ${swatch.hex}`}
                        >
                          <span
                            className="w-8 h-8 rounded-lg border border-black/10 flex-shrink-0 flex items-center justify-center"
                            style={{ backgroundColor: swatch.hex }}
                          >
                            {copiedHex === swatch.hex ? (
                              <Check
                                size={13}
                                className={swatch.lightText ? "text-white" : "text-[#0b0f19]"}
                              />
                            ) : (
                              <Copy
                                size={11}
                                className={`opacity-0 group-hover:opacity-90 transition-opacity ${swatch.lightText ? "text-white" : "text-[#0b0f19]"
                                  }`}
                              />
                            )}
                          </span>
                          <span className="min-w-0">
                            <span className="block text-xs font-bold text-[#0b0f19] truncate">
                              {swatch.name}
                            </span>
                            <span className="block text-[10px] font-mono text-[#64748b] truncate">
                              {swatch.hex} • {swatch.role}
                            </span>
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Social Content Strategy & Cadence */}
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-mono font-bold uppercase tracking-wider text-[#64748b] mb-2.5">
                      <Calendar size={11} className="text-[#2258FF]" />
                      <span>Social Guide &amp; Content Architecture</span>
                    </span>
                    <ul className="space-y-2.5">
                      {activeBrand.guideHighlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[#364153] leading-relaxed"
                        >
                          <Check
                            size={14}
                            className="text-[#2258FF] flex-shrink-0 mt-0.5"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom Deliverables Tag */}
                <div className="mt-6 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-[#312E60]">
                    {activeBrand.deliverablesTag}
                  </span>
                  <Link
                    href="/enroll"
                    prefetch={false}
                    className="text-xs font-bold text-[#2258FF] hover:underline"
                  >
                    Learn brand &amp; social systems →
                  </Link>
                </div>
              </div>

              {/* Right Column: Live Creative Stage + Slide Filmstrip */}
              <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between bg-[#F4F6FF]/60">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#312E60]">
                      {activeCreative.format}
                    </span>
                    <span className="text-[11px] font-semibold text-[#64748b]">
                      Creative {activeSlideIdx + 1} of {activeBrand.gallery.length}
                    </span>
                  </div>

                  {/* Large Preview Canvas */}
                  <button
                    type="button"
                    onClick={() =>
                      setLightbox({
                        src: activeCreative.src,
                        label: `${activeBrand.brandName} — ${activeCreative.title}`,
                      })
                    }
                    className="relative w-full h-[360px] sm:h-[430px] rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#0F172A]/[0.03] group cursor-zoom-in flex items-center justify-center p-3 mb-3"
                  >
                    <img
                      src={activeCreative.src}
                      alt={`${activeBrand.brandName} — ${activeCreative.title}`}
                      className="max-h-full max-w-full object-contain rounded-xl shadow-md group-hover:scale-[1.015] transition-transform duration-300"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0b0f19]/80 text-white text-[11px] font-semibold backdrop-blur-sm">
                      <ZoomIn size={12} />
                      <span>Inspect Creative</span>
                    </span>
                  </button>

                  {/* Active Creative Caption */}
                  <div className="bg-white rounded-xl border border-[#E2E8F0] px-4 py-3 mb-4">
                    <div className="text-xs font-bold text-[#0b0f19]">
                      {activeCreative.title}
                    </div>
                    <p className="text-xs text-[#4a5565] mt-0.5">
                      {activeCreative.caption}
                    </p>
                  </div>
                </div>

                {/* Selectable Filmstrip Thumbnails */}
                <div>
                  <span className="block text-[10px] font-mono font-bold uppercase tracking-wider text-[#64748b] mb-2">
                    Switch Creative / Carousel Slide
                  </span>
                  <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                    {activeBrand.gallery.map((item, idx) => {
                      const isActiveThumb = idx === activeSlideIdx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveSlideIdx(idx)}
                          className={`rounded-xl overflow-hidden border text-left transition-all cursor-pointer bg-white ${isActiveThumb
                              ? "border-[#2258FF] ring-2 ring-[#2258FF]/25 shadow-xs"
                              : "border-[#E2E8F0] hover:border-[#2258FF]/40 opacity-80 hover:opacity-100"
                            }`}
                        >
                          <div className="aspect-[4/4] w-full bg-[#F8FAFC] overflow-hidden flex items-center justify-center">
                            <img
                              src={item.src}
                              alt={item.title}
                              loading="lazy"
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                          <div className="px-1.5 py-1 text-[10px] font-bold text-[#0b0f19] truncate bg-white">
                            {item.title.replace(/^Day \d+ — |^Post \d+ — /, "")}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: VERIFIED SEARCH & META ADS PROOF
      ================================================================ */}
      <section className="py-20 md:py-24 bg-[#F4F6FF] border-b border-[#E2E8F0]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="max-w-[700px] mx-auto text-center mb-12">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#2258FF] mb-2.5">
              Measurable Campaign &amp; SEO Dashboards
            </span>
            <h2 className="text-[30px] sm:text-[40px] leading-[1.15] tracking-[-0.03em] font-bold text-[#0b0f19] mb-3">
              Verified Search Console &amp; Meta Ads Proof
            </h2>
            <p className="text-sm sm:text-base text-[#4a5565]">
              Unedited reporting snapshots used in class to teach analytics, keyword positioning,
              and paid campaign attribution. Click any dashboard to inspect full-size.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EVIDENCE_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] p-5 sm:p-6 flex flex-col justify-between hover:border-[#2258FF]/35 transition-colors"
              >
                <div>
                  <span className="inline-block text-[10px] font-mono font-bold uppercase tracking-wider text-[#2258FF] mb-3">
                    {card.tag}
                  </span>

                  <button
                    type="button"
                    onClick={() => setLightbox({ src: card.src, label: card.title })}
                    className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-[#E2E8F0] bg-white mb-4 group cursor-zoom-in block"
                  >
                    <img
                      src={card.src}
                      alt={card.title}
                      loading="lazy"
                      className="w-full h-full object-contain p-1 group-hover:scale-[1.01] transition-transform duration-300"
                    />
                    <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0b0f19]/80 text-white text-[10px] font-semibold">
                      <ZoomIn size={11} />
                      <span>Inspect</span>
                    </span>
                  </button>

                  <h3 className="text-lg font-bold text-[#0b0f19] mb-1">{card.title}</h3>
                  <p className="text-xs font-semibold text-[#312E60] mb-3">{card.metrics}</p>
                </div>

                <p className="text-xs text-[#64748b] pt-3 border-t border-[#E2E8F0]">
                  <strong className="text-[#0b0f19]">Covered in class:</strong> {card.lesson}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 5: STUDENT CAPSTONE DELIVERABLES
      ================================================================ */}
      <section className="py-20 md:py-24 bg-white border-b border-[#ebebeb]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="max-w-[700px] mx-auto text-center mb-12">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#2258FF] mb-2.5">
              What Students Graduate With
            </span>
            <h2 className="text-[30px] sm:text-[40px] leading-[1.15] tracking-[-0.03em] font-bold text-[#0b0f19] mb-3">
              Four Real Deliverables in Your Portfolio
            </h2>
            <p className="text-sm sm:text-base text-[#4a5565]">
              You don&apos;t finish with theory alone. Every student builds these four assets under
              direct instructor review.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAPSTONE_STEPS.map((item) => (
              <div
                key={item.step}
                className="bg-white rounded-2xl border border-[#E2E8F0] p-6 flex flex-col justify-between hover:border-[#2258FF]/40 transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-extrabold text-[#2258FF]">
                      {item.step}
                    </span>
                    <span className="text-[11px] font-semibold text-[#64748b]">{item.sub}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0b0f19] mb-2">{item.title}</h3>
                  <p className="text-sm text-[#4a5565] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 5: VIRTUAL TRAINING OUTSIDE NIGERIA
      ================================================================ */}
      <section className="relative py-20 md:py-24 bg-gradient-to-br from-[#312E60] via-[#3A357A] to-[#4338CA] text-white overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-80 h-80 bg-[#2258FF]/25 blur-[120px] rounded-full pointer-events-none"
        />
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-[#D9FF3F] mb-3">
              <Globe size={14} />
              <span>Virtual Cohorts • Outside Nigeria Welcome</span>
            </span>
            <h2 className="text-[30px] sm:text-[40px] leading-[1.15] tracking-[-0.03em] font-bold !text-white mb-4">
              Joining Virtually From the UK, US, Canada or Europe?
            </h2>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-8">
              Yes—we train international and diaspora students every cohort. Join live via Zoom or
              Google Meet, or pair live weekly Q&amp;A with same-day HD replays around your work
              hours.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="rounded-2xl bg-white/[0.10] border border-white/15 p-4 backdrop-blur-sm">
                <Laptop size={17} className="text-[#D9FF3F] mb-2" />
                <div className="text-sm font-bold text-white mb-1">Interactive Live Classes</div>
                <p className="text-xs text-white/80 leading-relaxed">
                  Screen-shared walkthroughs, live audits, and direct Q&amp;A.
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.10] border border-white/15 p-4 backdrop-blur-sm">
                <Clock size={17} className="text-[#D9FF3F] mb-2" />
                <div className="text-sm font-bold text-white mb-1">WAT + Same-Day Replays</div>
                <p className="text-xs text-white/80 leading-relaxed">
                  GMT+1 schedule with HD recordings for every time zone.
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.10] border border-white/15 p-4 backdrop-blur-sm">
                <Users size={17} className="text-[#D9FF3F] mb-2" />
                <div className="text-sm font-bold text-white mb-1">1-on-1 Project Notes</div>
                <p className="text-xs text-white/80 leading-relaxed">
                  Submit your links and campaigns for direct trainer feedback.
                </p>
              </div>
              <div className="rounded-2xl bg-white/[0.10] border border-white/15 p-4 backdrop-blur-sm">
                <ShieldCheck size={17} className="text-[#D9FF3F] mb-2" />
                <div className="text-sm font-bold text-white mb-1">International Payment</div>
                <p className="text-xs text-white/80 leading-relaxed">
                  Pay in Naira or request international card/transfer support.
                </p>
              </div>
            </div>

            <a
              href={whatsappIntl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#D9FF3F] hover:underline"
            >
              <MessageCircle size={15} />
              <span>Ask admissions about your time zone or international payment →</span>
            </a>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-white text-[#0b0f19] p-7 sm:p-8 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4 mb-5">
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#2258FF] block">
                    10-Week Flagship Cohort
                  </span>
                  <h3 className="text-2xl font-extrabold text-[#0b0f19]">
                    Digital Marketing Masterclass
                  </h3>
                </div>
                <span className="px-3 py-1 rounded-full bg-[#06D6A0]/15 text-[#047857] text-xs font-extrabold">
                  Virtual Open
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div className="rounded-2xl bg-[#F4F6FF] p-4 border border-[#E2E8F0]">
                  <span className="text-[11px] font-bold text-[#64748b] block mb-1">
                    One-Time Tuition
                  </span>
                  <strong className="text-2xl font-extrabold text-[#0b0f19]">₦150,000</strong>
                </div>
                <div className="rounded-2xl bg-[#F4F6FF] p-4 border border-[#E2E8F0]">
                  <span className="text-[11px] font-bold text-[#64748b] block mb-1">
                    2-Month Plan
                  </span>
                  <strong className="text-2xl font-extrabold text-[#0b0f19]">₦85,000/mo</strong>
                </div>
              </div>

              <ul className="space-y-2.5 text-sm text-[#364153] mb-6">
                {[
                  "SEO, Google Ads, Meta Ads, LinkedIn B2B, Email & GA4",
                  "AI Search (AEO/GEO) & Conversion Copywriting workflows",
                  "Direct feedback on your live website & capstone campaign",
                  "Verified digital certificate + alumni mentorship group",
                ].map((line) => (
                  <li key={line} className="flex items-start gap-2.5">
                    <Check size={16} className="text-[#2258FF] flex-shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/enroll"
                  prefetch={false}
                  className="flex-1 text-center py-3.5 px-5 rounded-xl bg-[#2258FF] hover:bg-[#1040e6] text-white font-bold text-sm transition-colors"
                >
                  Enroll Now →
                </Link>
                <Link
                  href="/digital-marketing"
                  prefetch={false}
                  className="flex-1 text-center py-3.5 px-5 rounded-xl bg-[#F4F6FF] hover:bg-[#E8ECFF] text-[#312E60] font-bold text-sm transition-colors"
                >
                  View Full Syllabus
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 6: VERIFIED GRADUATE REVIEWS (Soro-Style Clean Masonry)
      ================================================================ */}
      <section className="py-20 md:py-24 bg-white border-b border-[#ebebeb]">
        <div className="max-w-[1140px] mx-auto px-4 sm:px-6">
          <div className="text-center space-y-3 mb-12">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#2258FF]">
              Graduate Reviews
            </span>
            <h2 className="text-[30px] md:text-[42px] leading-[1.15] tracking-[-0.03em] font-bold text-black">
              Heard Directly From Past Students
            </h2>
            <p className="text-sm sm:text-base text-[#666] max-w-xl mx-auto">
              Real experiences from virtual diaspora students, beginners, freelancers, and
              business owners across our cohorts.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {STUDENT_REVIEWS.map((r) => (
              <div
                key={r.name}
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
                      <div className="text-xs text-[#777] truncate">{r.role}</div>
                    </div>
                  </div>
                  <p className="text-sm text-[#4a5565] leading-relaxed mb-4">
                    &ldquo;{r.quote}&rdquo;
                  </p>
                </div>

                <div className="pt-3 border-t border-[#f3f4f6] flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-medium text-[#99a1af] truncate">{r.location}</span>
                  <span className="font-bold text-[#2258FF] flex-shrink-0">{r.outcome}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 7: FAQ
      ================================================================ */}
      <FaqSection
        faqs={WORK_FAQS}
        title="Questions Before You Enroll"
        subtitle="Clear answers about virtual learning outside Nigeria, inspecting work samples, tuition plans, and graduation deliverables."
        supportTitle="Have a question before joining?"
        supportDesc="Our admissions team responds within minutes on WhatsApp."
        whatsappMessage="Hello ChyWeb Academy, I reviewed your Work & Student Outcomes page and have a question before enrolling."
      />

      {/* ================================================================
          SECTION 8: CLEAN CLOSING CTA
      ================================================================ */}
      <section className="py-16 md:py-20 bg-[#120f2d] text-white">
        <div className="max-w-[920px] mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-[28px] sm:text-[38px] leading-[1.15] tracking-[-0.03em] font-bold !text-white mb-4">
            Ready to Build Real Marketing &amp; Web Skills?
          </h2>
          <p className="text-sm sm:text-base text-white/75 max-w-xl mx-auto mb-8">
            Reserve your spot in the next virtual or Lagos cohort, or chat with us on WhatsApp to
            confirm your schedule.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/enroll"
              prefetch={false}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#2258FF] hover:bg-[#1040e6] text-white font-semibold text-sm transition-colors"
            >
              <span>Complete Enrollment</span>
              <ArrowRight size={16} />
            </Link>
            <a
              href={whatsappWalkthrough}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#D9FF3F] hover:bg-[#ccfa20] text-[#0b0f19] font-bold text-sm transition-colors"
            >
              <MessageCircle size={16} />
              <span>Chat on WhatsApp (0906 762 3555)</span>
            </a>
          </div>
        </div>
      </section>

      {/* ================================================================
          ZOOM LIGHTBOX MODAL
      ================================================================ */}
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
                <span className="text-xs sm:text-sm font-bold text-[#0b0f19]">
                  {lightbox.label}
                </span>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-[#0b0f19] cursor-pointer"
                  aria-label="Close preview"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="relative w-full h-[65vh] min-h-[340px] max-h-[680px] bg-[#F8FAFC] flex items-center justify-center p-4">
                <img
                  src={lightbox.src}
                  alt={lightbox.label}
                  className="max-h-full max-w-full object-contain rounded-lg"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
