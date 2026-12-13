"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BarChart3,
  BookOpen,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cpu,
  MapPin,
  Maximize2,
  MessageCircle,
  Play,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
  X,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { CHYWEB_LOCATION } from "@/lib/location";
import { sendFormNotification } from "@/lib/notify";

type WeekFilter = "all" | "foundation" | "growth";

interface ModuleTopic {
  title: string;
  badge?: string;
  preview?: string;
}

interface CurriculumModule {
  num: string;
  label: string;
  title: string;
  desc: string;
  group: WeekFilter[];
  topics: ModuleTopic[];
  deliverable: string;
}

const MODULES: CurriculumModule[] = [
  {
    num: "01",
    label: "Module 1 (Week 1)",
    title: "Fundamentals of SEO Marketing for Business",
    desc: "Understand how search engines crawl and rank websites, map commercial intent, and identify profitable keywords.",
    group: ["all", "foundation"],
    topics: [
      { title: "How search engines work" },
      { title: "SEO terminology and concepts" },
      { title: "Google ranking factors & White Hat vs. Black Hat SEO" },
      { title: "SEO trends and best practices for 2026" },
      {
        title: "Understanding search intent & profitable long-tail keywords",
        badge: "Live Lab",
        preview: "Research buyer-intent long-tail keywords in your niche and segment commercial vs informational queries.",
      },
      { title: "Competitor keyword analysis" },
      {
        title: "Building keyword strategies and keyword mapping",
        badge: "Framework",
        preview: "Assign target primary and secondary keyword clusters directly to your live site's URLs.",
      },
    ],
    deliverable:
      "Complete keyword strategy and URL mapping sheet built around one real target website.",
  },
  {
    num: "02",
    label: "Module 2 (Week 2)",
    title: "Technical SEO Optimization",
    desc: "Configure Search Console, GA4, indexing controls, schema markup, Core Web Vitals, WordPress SEO & crawler audits.",
    group: ["all", "foundation"],
    topics: [
      { title: "Yoast SEO configuration & WordPress SEO setup, plugins & speed" },
      { title: "Google Analytics (GA4) setup" },
      {
        title: "Google Search Console setup and webmaster tools",
        badge: "Live Lab",
        preview: "Verify site ownership in Search Console, submit clean XML sitemaps, and inspect live index coverage.",
      },
      { title: "Website crawling and indexing, XML sitemaps & Robots.txt" },
      { title: "Canonical tags, Schema markup, Mobile SEO, HTTPS & security" },
      { title: "Core Web Vitals & page speed optimization" },
      {
        title: "Manual SEO audit with Screaming Frog and site crawlers",
        badge: "Technical Audit",
        preview: "Crawl a live website to uncover broken links, redirect chains, missing titles & slow assets.",
      },
    ],
    deliverable:
      "Verified Search Console + GA4 telemetry and a prioritized Screaming Frog technical audit checklist.",
  },
  {
    num: "03",
    label: "Module 3 (Week 3)",
    title: "Content and Link Building",
    desc: "Write high-ranking pillar content aligned with EEAT, earn backlinks via Digital PR, and rank in Google Business Profile.",
    group: ["all", "growth"],
    topics: [
      { title: "Blog writing, SEO copywriting & content planning & freshness" },
      {
        title: "Topic clusters, pillar pages & EEAT guidelines",
        badge: "Content Lab",
        preview: "Outline and publish an authority pillar guide internally linked to commercial money pages.",
      },
      { title: "Link building strategies, guest posting & Digital PR" },
      { title: "Business directories, social SEO & backlink audits" },
      { title: "Competitor backlink analysis" },
      {
        title: "Local SEO: Google Business Profile, Maps ranking, citations & reviews",
        badge: "Local Lab",
        preview: "Optimize your Google Business Profile categories, citations & review velocity to capture Maps pack visibility.",
      },
    ],
    deliverable:
      "Published EEAT pillar article, competitor backlink gap map & Google Business Profile action plan.",
  },
  {
    num: "04",
    label: "Module 4 (Week 4)",
    title: "AI SEO & On-Page SEO",
    desc: "Master meta tags, heading structure, featured snippets, and optimize pages for ChatGPT, Perplexity, Gemini & AI Overviews.",
    group: ["all", "growth"],
    topics: [
      { title: "Title tags (meta titles), meta descriptions & header tags (H1–H6)" },
      { title: "URL structure, internal & external linking & Image SEO" },
      {
        title: "Featured snippets optimization",
        badge: "Live Lab",
        preview: "Structure concise definition blocks, bullet lists & FAQ answers engineered to capture zero-click snippets.",
      },
      { title: "AI-assisted content optimization (AI content generation vs. editing)" },
      {
        title: "Using ChatGPT and Claude for SEO tasks",
        badge: "AI Workflow",
        preview: "Run entity gap audits, schema JSON-LD generation & title CTR variations cleanly in ChatGPT & Claude.",
      },
      {
        title: "Preparing websites for AI search (GEO & AEO)",
        badge: "GEO / AEO",
        preview: "Format clear entity assertions and verifiable citations so AI engines reference your website directly.",
      },
    ],
    deliverable:
      "Fully optimized money pages tuned for Google On-Page SEO, Featured Snippets, and AI citation (GEO/AEO).",
  },
  {
    num: "05",
    label: "Module 5 (Week 5)",
    title: "Analytics and Reporting",
    desc: "Track rankings against baselines, produce client-grade Looker Studio reports, and price SEO retainers confidently.",
    group: ["all", "growth"],
    topics: [
      { title: "Tracking results in Google Analytics and Search Console" },
      {
        title: "Measuring results against your baseline",
        badge: "Reporting Lab",
        preview: "Compare pre- and post-training impressions, organic clicks, CTR, and average keyword positions.",
      },
      { title: "Client report templates & metrics" },
      {
        title: "Developing SEO proposals & pricing",
        badge: "Client Ready",
        preview: "Package monthly SEO retainers in NGN & USD using plain-English executive summaries and clear deliverables.",
      },
    ],
    deliverable:
      "Before-and-after SEO impact report plus a reusable monthly client proposal & pricing deck.",
  },
];

const SEARCH_PILLARS = [
  {
    tag: "SEO",
    title: "Search Engine Optimization",
    desc: "Improve your website so it ranks higher in Google's organic results and brings in leads and sales.",
    icon: Search,
    bg: "bg-[#F8FAFF]",
    iconClass: "bg-[#EEF0FF] text-[#4353FF]",
  },
  {
    tag: "GEO",
    title: "Generative Engine Optimization",
    desc: "Make your content easy for AI platforms such as ChatGPT, Gemini and Perplexity to find, understand and reference.",
    icon: Sparkles,
    bg: "bg-[#ECFDF5]/60",
    iconClass: "bg-[#ECFDF5] text-[#059669]",
  },
  {
    tag: "AEO",
    title: "Answer Engine Optimization",
    desc: "Give direct, clear answers so you appear in featured snippets, voice search and AI Overviews.",
    icon: Cpu,
    bg: "bg-[#F8FAFF]",
    iconClass: "bg-[#0B0F19] text-white",
  },
];

const DOES_THIS_SOUND_LIKE_YOU = [
  "You watch SEO videos but still don't know where to start",
  "Your website or business gets no traffic from Google",
  "You want to add SEO and AI search to your digital marketing skills",
  "You've taken courses that were all theory and no practice",
  "You are a business owner who wants to get more customers from Google",
  "You are a web designer who wants to add SEO skills and charge more",
  "You want to earn as an SEO expert, working remotely with big local and foreign brands",
];

const TOOL_CATEGORIES = [
  {
    title: "Google Suite",
    accent: "text-[#4353FF]",
    tools: [
      "Search Console",
      "GA4",
      "Keyword Planner",
      "Trends",
      "PageSpeed Insights",
      "Business Profile",
      "Tag Manager",
    ],
  },
  {
    title: "Research & Technical",
    accent: "text-[#059669]",
    tools: [
      "Ahrefs",
      "SEMrush",
      "Ubersuggest",
      "Screaming Frog",
      "GTmetrix",
      "Lighthouse",
    ],
  },
  {
    title: "AI & Content",
    accent: "text-[#7C3AED]",
    tools: [
      "ChatGPT",
      "Gemini",
      "Claude",
      "Perplexity",
      "Yoast SEO",
      "Rank Math",
      "Surfer SEO",
      "Looker Studio",
      "Canva",
    ],
  },
];

const MARQUEE_TOOLS = [
  { badge: "GSC", name: "Google Search Console", color: "bg-[#4353FF]" },
  { badge: "GA4", name: "Google Analytics 4", color: "bg-[#F59E0B]" },
  { badge: "AH", name: "Ahrefs & SEMrush", color: "bg-[#EA580C]" },
  { badge: "SF", name: "Screaming Frog", color: "bg-[#059669]" },
  { badge: "AI", name: "ChatGPT & Claude", color: "bg-[#7C3AED]" },
  { badge: "PX", name: "Perplexity & Gemini", color: "bg-[#0284C7]" },
  { badge: "RM", name: "Yoast & Rank Math", color: "bg-[#0B0F19]" },
  { badge: "LK", name: "Looker Studio", color: "bg-[#4353FF]" },
];

const TRAINER_STATS = [
  { value: "7+", label: "Years SEO experience" },
  { value: "45+", label: "Websites optimized" },
  { value: "300+", label: "Students trained" },
  { value: "500+", label: "Keywords ranked #1" },
];

const SEO_RESULTS_GALLERY = [
  {
    id: "gsc-growth",
    src: "/images/gsc-growth-performance.jpg",
    tag: "Google Search Console",
    title: "1.88M Impressions & 7.51K Organic Clicks",
    subtitle: "High-Growth Ecommerce & Content Scale · Nigeria",
    caption:
      "Category & product page optimization scaled search visibility to 1.88M impressions and 7.51K organic buyer clicks.",
  },
  {
    id: "fociskills",
    src: "/images/gsc-fociskills-performance.jpg",
    tag: "Page-One Rankings",
    title: "5.5% Organic CTR · Avg Position 6.3",
    subtitle: "fociskillsacademy.com · Within 90 Days",
    caption:
      "Technical cleanup + on-page restructuring pushed competitive Nigerian training terms onto page 1 within 90 days.",
  },
  {
    id: "marsan",
    src: "/images/work/marsan-gsc.jpg",
    tag: "Search Console Proof",
    title: "1.16K Organic Clicks · 64.7K Impressions",
    subtitle: "Marsan Bespoke Joinery · B2B Showroom SEO",
    caption:
      "Service architecture + keyword mapping built predictable organic showroom enquiries from high-intent searches.",
  },
  {
    id: "maps",
    src: "/images/hospitality_seo_maps.jpg",
    tag: "Google Maps & GBP",
    title: "Local SEO & Google Business Profile",
    subtitle: "Maps Pack Rankings, Citations & Direct Calls",
    caption:
      "Structured Google Business Profile setup, local keyword targeting & citation hygiene driving local discovery calls.",
  },
];

const REVIEWS = [
  {
    quote:
      "Combining their SEO & AI search workflows turned our website traffic around completely — scaling us to 1.88M organic impressions and 7.51K high-intent clicks while cutting paid ad dependency.",
    name: "Amaka Nwosu",
    role: "Co-Founder · Zuri Botanicals (Ecommerce Client)",
    outcome: "1.88M+ Organic Impressions",
    initials: "AN",
  },
  {
    quote:
      "The step-by-step live website practicals turned confusing SEO concepts and Search Console metrics into a clear weekly process I immediately used to rank my business and land remote SEO gigs.",
    name: "Tunde Olanrewaju",
    role: "SEO & Digital Marketing Graduate · Lagos",
    outcome: "Ranked Client Sites #1–3",
    initials: "TO",
  },
  {
    quote:
      "Technical audits, keyword mapping, and ChatGPT/Claude optimization made my agency web design services twice as valuable. I now bundle SEO retainers onto every client build.",
    name: "Chioma Nkem",
    role: "Web Designer & SEO Consultant",
    outcome: "Added Monthly SEO Retainers",
    initials: "CN",
  },
];

const PLANS = [
  {
    id: "Group" as const,
    planLabel: "Virtual SEO Training · Group Class",
    shortLabel: "Group · ₦25,000",
    price: "₦25,000",
    duration: "5 weeks",
    badge: "Fixed Schedule · Friday & Saturday",
    recommended: false,
    cta: "Enroll in Group Class · ₦25k",
    features: [
      "Live instructor-led classes every Friday & Saturday",
      "Practical SEO projects",
      "Weekly assignments & materials",
      "SEO tools training",
      "Q&A sessions",
      "Certificate of Completion",
    ],
  },
  {
    id: "One-on-One" as const,
    planLabel: "One-on-One SEO Training · Personalized Mentorship",
    shortLabel: "1-on-1 · ₦100,000",
    price: "₦100,000",
    duration: "5 weeks",
    badge: "RECOMMENDED",
    recommended: true,
    cta: "Enroll in 1-on-1 Mentorship · ₦100k",
    features: [
      "Personalized coaching & plan",
      "Flexible learning schedule",
      "Practical live-site projects",
      "Weekly feedback & guidance",
      "Premium direct mentorship",
      "Advanced SEO tools",
      "Certificate of Completion",
    ],
  },
  {
    id: "Corporate" as const,
    planLabel: "Corporate SEO Training · For Teams & Agencies",
    shortLabel: "Corporate · ₦350,000",
    price: "₦350,000",
    duration: "customized",
    badge: "For Teams & Agencies",
    recommended: false,
    cta: "Book Corporate Team Training · ₦350k",
    features: [
      "Team training (on-site or online)",
      "Customized curriculum",
      "Live workshops & practicals",
      "Company website SEO audit",
      "Company-focused strategies",
      "Post-training templates",
      "Certificates for participants",
    ],
  },
];

type PlanType = (typeof PLANS)[number]["id"];

const FAQS = [
  {
    q: "Is this course for beginners?",
    a: "Yes. The course runs from beginner to intermediate and starts with the fundamentals in Week 1.",
  },
  {
    q: "How are classes held?",
    a: "100% live online, every Friday at 4PM and Saturday at 11AM, starting Friday, January 29, 2027.",
  },
  {
    q: "Will I get a certificate?",
    a: "Yes, every student receives a Certificate of Completion.",
  },
  {
    q: "Group class or one-on-one?",
    a: "Group class is ₦25,000 with live sessions on a fixed schedule. One-on-One is ₦100,000 with personal coaching and a flexible schedule. Corporate training for teams and agencies is ₦350,000 and customized to your company.",
  },
  {
    q: "What is SEO?",
    a: "SEO is the process of improving a website's visibility on search engines like Google to increase organic traffic, leads and sales.",
  },
  {
    q: "I have another question",
    a: "Message us on WhatsApp at 0906 762 3555 and we will respond quickly.",
    hasWhatsApp: true,
  },
];

const HERO_STATS = [
  { label: "Duration", value: "5 Weeks" },
  { label: "Level", value: "Beginner–Interm." },
  { label: "Schedule", value: "Fri 4PM & Sat 11AM" },
  { label: "Class Format", value: "Virtual & Physical Class" },
];

export default function SeoTrainingClient() {
  const [weekFilter, setWeekFilter] = useState<WeekFilter>("all");
  const [openModuleIdx, setOpenModuleIdx] = useState<number | null>(0);
  const [expandAllModules, setExpandAllModules] = useState(false);
  const [openPreviewKey, setOpenPreviewKey] = useState<string | null>(null);

  const [lightboxResult, setLightboxResult] = useState<
    (typeof SEO_RESULTS_GALLERY)[number] | null
  >(null);

  const [reviewIdx, setReviewIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const [selectedPlan, setSelectedPlan] = useState<PlanType>("One-on-One");
  const [formState, setFormState] = useState({
    fullName: "",
    email: "",
    whatsapp: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [enrolledReceipt, setEnrolledReceipt] = useState<{
    fullName: string;
    email: string;
    whatsapp: string;
    plan: PlanType;
  } | null>(null);

  const [showStickyBar, setShowStickyBar] = useState(false);
  const [enrollInView, setEnrollInView] = useState(false);
  const [dismissSticky, setDismissSticky] = useState(false);
  const enrollSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => setShowStickyBar(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = enrollSectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        setEnrollInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const visibleModules =
    weekFilter === "all"
      ? MODULES
      : MODULES.filter((m) => m.group.includes(weekFilter));

  const totalTopicsCount = MODULES.reduce((acc, m) => acc + m.topics.length, 0);

  const activePlanObj =
    PLANS.find((p) => p.id === selectedPlan) ?? PLANS[1];

  const whatsappBaseUrl = "https://wa.me/2349067623555";
  const whatsappHeroUrl = `${whatsappBaseUrl}?text=${encodeURIComponent(
    "Hello Oko David, I want to enroll in the 5-Week SEO Training Course Masterclass (SEO, GEO, AEO, AI SEO) starting Friday, Jan 29, 2027."
  )}`;
  const whatsappSelectedUrl = `${whatsappBaseUrl}?text=${encodeURIComponent(
    `Hello Oko David, I want to enroll in ${activePlanObj.planLabel} (${activePlanObj.price}) starting Friday, Jan 29, 2027.`
  )}`;

  const handleSelectPlanAndScroll = (plan: PlanType) => {
    setSelectedPlan(plan);
    setEnrolledReceipt(null);
    const el = document.getElementById("enroll-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const handleEnrollSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.fullName.trim() || !formState.email.trim() || !formState.whatsapp.trim()) {
      return;
    }
    setSubmitting(true);
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const subject = `[SEO Masterclass Enrollment] ${activePlanObj.planLabel} (${activePlanObj.price})`;
      const messageBody = `Plan: ${selectedPlan}\nCohort: Friday, Jan 29, 2027\nWhatsApp: ${formState.whatsapp.trim()}`;

      await Promise.allSettled([
        supabaseUrl && !supabaseUrl.includes("placeholder.supabase.co")
          ? supabase.from("contact_messages").insert([
              {
                name: formState.fullName.trim(),
                email: formState.email.trim(),
                phone: formState.whatsapp.trim(),
                subject,
                message: messageBody,
                status: "new",
              },
            ])
          : Promise.resolve(),
        sendFormNotification({
          kind: "enrollment",
          name: formState.fullName.trim(),
          email: formState.email.trim(),
          phone: formState.whatsapp.trim(),
          subject,
          courseOrService: `SEO Training — ${activePlanObj.planLabel} (${activePlanObj.price})`,
          classFormat: "Virtual & Physical Class",
          message: messageBody,
          page: "/seo-training-lagos-nigeria",
        }),
      ]);
    } catch {
      // Keep confirmation state resilient offline
    } finally {
      setSubmitting(false);
      setEnrolledReceipt({
        fullName: formState.fullName.trim(),
        email: formState.email.trim(),
        whatsapp: formState.whatsapp.trim(),
        plan: selectedPlan,
      });
      setFormState({ fullName: "", email: "", whatsapp: "" });
    }
  };

  const toggleModule = (idx: number) => {
    if (expandAllModules) {
      setExpandAllModules(false);
      setOpenModuleIdx(idx);
      return;
    }
    setOpenModuleIdx((prev) => (prev === idx ? null : idx));
  };

  const activeReview = REVIEWS[reviewIdx];

  return (
    <div className="min-h-screen bg-[#F7F9FF] text-[#0B0F19]">
      {/* ================================================================
          SECTION 1: COBALT HERO (COHORT URGENCY + STATS + CTA)
      ================================================================ */}
      <section className="relative pt-10 pb-12 lg:pt-14 lg:pb-16 bg-[#4353FF] text-white overflow-hidden">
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

        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center flex flex-col items-center relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 rounded-full border border-amber-300/40 bg-amber-400/15 px-4 py-1 text-[11px] font-extrabold uppercase tracking-wider text-amber-100 mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-[#6EE7B7] animate-pulse" />
            <span>Next Cohort Starts Friday, Jan 29, 2027 · Limited Seats</span>
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-soro-display text-3xl sm:text-5xl lg:text-[58px] leading-[1.08] tracking-normal !font-normal !text-white mb-4"
          >
            SEO Training Course Masterclass{" "}
            <span className="inline-block rounded-2xl border border-white/25 bg-white/14 px-3.5 py-0.5 text-[#E0E7FF] backdrop-blur-xs mt-1 sm:mt-0">
              (SEO, GEO, AEO, AI SEO)
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="text-base sm:text-lg text-white/90 leading-relaxed mb-5 max-w-2xl"
          >
            Learn SEO live online in 5 weeks and turn it into more customers, higher rates or a
            remote career. You&apos;ll improve one real website for Google and AI search, with
            hands-on guidance from an expert who has optimized 45+ websites.
          </motion.p>

          {/* Trainer Attribution & Lagos Campus Pill */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="flex flex-col items-center gap-2.5 mb-7"
          >
            <a
              href="#trainer"
              className="inline-flex items-center gap-2.5 rounded-full bg-white/12 border border-white/20 px-4 py-1.5 text-xs sm:text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <span className="w-6 h-6 rounded-full bg-white text-[#4353FF] font-extrabold text-[10px] flex items-center justify-center">
                OD
              </span>
              <span>Taught by Oko David Egbodor, Lead Instructor</span>
            </a>

            <a
              href={CHYWEB_LOCATION.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3.5 py-1 text-[11px] sm:text-xs font-semibold text-[#E0E7FF] hover:bg-white/20 hover:text-white transition-colors"
            >
              <MapPin size={13} className="text-[#6EE7B7] shrink-0" />
              <span>{CHYWEB_LOCATION.fullAddress}</span>
            </a>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-3.5 mb-8"
          >
            <a
              href="#enroll"
              className="group inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F4F6FF] text-[#4353FF] px-8 py-3.5 text-sm font-bold shadow-[0_12px_28px_rgba(11,15,25,0.22)] hover:scale-[1.02] transition-all"
            >
              <span>Enroll Now</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href={whatsappHeroUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 hover:bg-white/20 text-white px-7 py-3.5 text-sm font-bold transition-colors"
            >
              <MessageCircle size={15} />
              <span>Enroll on WhatsApp</span>
            </a>
          </motion.div>

          {/* 4-Item Course Fact Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="w-full max-w-2xl grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-6 border-t border-white/20"
          >
            {HERO_STATS.map((spec) => (
              <motion.div
                key={spec.label}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                className="rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-center backdrop-blur-xs hover:bg-white/15 transition-colors flex flex-col justify-center"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#E0E7FF]">
                  {spec.label}
                </div>
                <div className="text-xs sm:text-[13px] font-extrabold text-white mt-0.5">
                  {spec.value}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: WHY LEARN SEO NOW? (68% + 90%+ STATS & SEO/GEO/AEO)
      ================================================================ */}
      <section className="py-14 md:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <span className="inline-block rounded-full border border-[#4353FF]/25 bg-[#EEF0FF] px-3.5 py-1 text-xs font-extrabold text-[#4353FF] mb-3">
                The Search Shift · Google + AI Search
              </span>
              <h2 className="font-soro-display text-3xl sm:text-[42px] leading-[1.08] !font-normal text-[#0B0F19]">
                Why learn{" "}
                <span className="underline decoration-[#4353FF]/50 decoration-4 underline-offset-8">
                  SEO now?
                </span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                Search is changing. People now get answers from Google AI Overviews, ChatGPT,
                Gemini and Perplexity. This course covers Google organic search and AI search
                visibility together:
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFF] px-5 py-4">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#4353FF] tabular-nums">
                  68%
                </div>
                <div className="text-xs font-semibold text-[#475569] mt-0.5 max-w-[170px]">
                  of online experiences begin with a search engine
                </div>
              </div>
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#ECFDF5]/60 px-5 py-4">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#059669] tabular-nums">
                  90%+
                </div>
                <div className="text-xs font-semibold text-[#475569] mt-0.5 max-w-[170px]">
                  of users never go past page one of Google
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {SEARCH_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.tag}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  whileHover={{ y: -4 }}
                  className={`group rounded-2xl border border-[#E2E8F0] p-7 shadow-[0_14px_34px_-16px_rgba(11,15,25,0.1)] hover:border-[#4353FF]/45 transition-all flex flex-col justify-between ${pillar.bg}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="rounded-full bg-white border border-[#E2E8F0] px-3 py-0.5 text-xs font-extrabold text-[#4353FF]">
                        {pillar.tag}
                      </span>
                      <span
                        className={`w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${pillar.iconClass}`}
                      >
                        <Icon size={18} />
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-[#0B0F19] mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">{pillar.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: DOES THIS SOUND LIKE YOU? (7 SELF-QUALIFICATION CHECKS)
      ================================================================ */}
      <section className="py-14 md:py-18 bg-[#4353FF] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-9">
            <span className="inline-block rounded-full border border-white/25 bg-white/10 px-3.5 py-1 text-xs font-bold text-[#E0E7FF] mb-3">
              Practical Live-Site Mentorship
            </span>
            <h2 className="font-soro-display text-3xl sm:text-[42px] leading-[1.08] !font-normal text-white">
              Does this sound like you?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {DOES_THIS_SOUND_LIKE_YOU.map((item, idx) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.04 }}
                className={`rounded-2xl bg-white p-4.5 shadow-md flex items-start gap-3 text-[#0B0F19] ${
                  idx === DOES_THIS_SOUND_LIKE_YOU.length - 1 ? "md:col-span-2" : ""
                }`}
              >
                <span className="w-6 h-6 rounded-full bg-[#EEF0FF] text-[#4353FF] flex items-center justify-center shrink-0 mt-0.5">
                  <Check size={14} strokeWidth={2.75} />
                </span>
                <span className="text-sm font-semibold leading-snug">{item}</span>
              </motion.div>
            ))}
          </div>

          <div className="mt-7 rounded-2xl border border-white/25 bg-white/12 px-5 py-4 text-center text-sm sm:text-base font-semibold text-white backdrop-blur-xs">
            This is a hands-on masterclass. You work on a real website, step by step, with live
            guidance every week.
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: INTERACTIVE 5-WEEK MASTERCLASS CURRICULUM
      ================================================================ */}
      <section id="curriculum" className="py-16 md:py-22 bg-[#F7F9FF] border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4353FF]/25 bg-[#EEF0FF] px-3.5 py-1 text-xs font-bold text-[#4353FF]">
              5 Weeks · Hands-On Live Masterclass
            </span>

            <h2 className="mt-3.5 font-soro-display text-[32px] sm:text-[42px] leading-[1.08] tracking-normal !font-normal text-[#0B0F19]">
              What you will learn:{" "}
              <span className="underline decoration-[#4353FF]/50 decoration-4 underline-offset-8">
                a 5-week live SEO masterclass
              </span>
            </h2>

            <p className="mt-2.5 text-base text-[#475569]">
              Inspect each weekly module below and click any badge to see the exact practical
              workflow you complete.
            </p>
          </div>

          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-white border border-[#E2E8F0] shadow-2xs w-fit">
              {[
                { key: "all" as const, label: "All 5 Weeks" },
                { key: "foundation" as const, label: "Weeks 1–2 (Core & Tech)" },
                { key: "growth" as const, label: "Weeks 3–5 (Links, AI & Reporting)" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => {
                    setWeekFilter(tab.key);
                    setOpenModuleIdx(0);
                    setExpandAllModules(false);
                  }}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                    weekFilter === tab.key
                      ? "bg-[#4353FF] text-white"
                      : "text-[#475569] hover:text-[#0B0F19] hover:bg-[#F8FAFC]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setExpandAllModules((prev) => !prev)}
              className="text-xs font-extrabold text-[#4353FF] hover:underline cursor-pointer whitespace-nowrap w-fit"
            >
              {expandAllModules
                ? "Collapse modules"
                : `Expand all ${visibleModules.length} visible modules`}
            </button>
          </div>

          <div className="mb-7 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1 text-xs font-bold text-[#0B0F19]">
              <BookOpen size={13} className="text-[#4353FF]" />
              <span>{totalTopicsCount} core syllabus topics</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1 text-xs font-bold text-[#0B0F19]">
              <Rocket size={13} className="text-[#4353FF]" />
              <span>1 real website improved live</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1 text-xs font-bold text-[#059669]">
              <Award size={13} className="text-[#059669]" />
              <span>Certificate of Completion</span>
            </span>
          </div>

          <div className="space-y-3">
            {visibleModules.map((mod, idx) => {
              const isOpen = expandAllModules || openModuleIdx === idx;
              return (
                <div
                  key={mod.num}
                  className={`overflow-hidden rounded-2xl border bg-white transition-all ${
                    isOpen
                      ? "border-[#0B0F19] shadow-[0_18px_38px_-14px_rgba(11,15,25,0.18)]"
                      : "border-[#E2E8F0] shadow-2xs hover:border-[#4353FF]/45"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleModule(idx)}
                    aria-expanded={isOpen}
                    className={`group flex w-full items-center gap-4 px-5 py-4 text-left transition-colors duration-200 cursor-pointer ${
                      isOpen
                        ? "bg-[#0B0F19] text-white"
                        : "bg-white text-[#0B0F19] hover:bg-[#F8FAFF]"
                    }`}
                  >
                    <span
                      className={`shrink-0 grid h-10 w-10 place-items-center rounded-full text-sm font-extrabold tabular-nums transition-colors ${
                        isOpen
                          ? "bg-[#4353FF] text-white"
                          : "bg-[#EEF0FF] text-[#4353FF] group-hover:bg-[#4353FF] group-hover:text-white"
                      }`}
                    >
                      {mod.num}
                    </span>

                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-2.5">
                        <span
                          className={`text-xs font-bold uppercase tracking-wider ${
                            isOpen ? "text-[#93A4FF]" : "text-[#4353FF]"
                          }`}
                        >
                          {mod.label}
                        </span>
                        <span
                          className={`font-soro-display text-lg sm:text-[19px] leading-tight !font-normal ${
                            isOpen ? "text-white" : "text-[#0B0F19]"
                          }`}
                        >
                          {mod.title}
                        </span>
                      </div>
                      <p
                        className={`mt-1 text-xs sm:text-[13.5px] truncate ${
                          isOpen ? "text-slate-300" : "text-[#64748B]"
                        }`}
                      >
                        {mod.desc}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span
                        className={`hidden sm:block text-xs font-semibold tabular-nums ${
                          isOpen ? "text-slate-400" : "text-[#64748B]"
                        }`}
                      >
                        {mod.topics.length} topics
                      </span>
                      <span
                        className={`grid h-8 w-8 place-items-center rounded-full border transition-colors ${
                          isOpen
                            ? "border-white/20 bg-white/10 text-white"
                            : "border-[#E2E8F0] bg-[#F8FAFC] text-[#0B0F19]"
                        }`}
                      >
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.24, ease: "easeOut" }}
                        className="bg-white overflow-hidden"
                      >
                        <ul className="divide-y divide-[#F1F5F9] border-t border-[#E2E8F0]">
                          {mod.topics.map((topic, tIdx) => {
                            const hasPreview = Boolean(topic.preview);
                            const previewKey = `${mod.num}-${tIdx}`;
                            const previewOpen = openPreviewKey === previewKey;
                            const topicNum = String(tIdx + 1).padStart(2, "0");

                            return (
                              <li
                                key={topic.title}
                                className={`transition-colors ${
                                  topic.badge ? "bg-[#F8FAFF]" : "bg-white hover:bg-[#F8FAFC]"
                                }`}
                              >
                                <div className="flex items-center gap-3 px-5 py-3">
                                  <span
                                    className={`shrink-0 grid h-8 w-8 place-items-center rounded-full border text-xs transition-transform ${
                                      topic.badge
                                        ? "bg-[#4353FF] border-[#4353FF] text-white hover:scale-110"
                                        : "bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B]"
                                    }`}
                                  >
                                    {topic.badge ? (
                                      <Play size={12} fill="currentColor" className="ml-0.5" />
                                    ) : (
                                      <Check size={14} strokeWidth={2.5} />
                                    )}
                                  </span>

                                  <span className="shrink-0 text-xs font-extrabold text-[#4353FF] w-5 text-right tabular-nums">
                                    {topicNum}
                                  </span>

                                  <span
                                    className={`flex-1 min-w-0 text-sm leading-snug ${
                                      topic.badge
                                        ? "font-semibold text-[#0B0F19]"
                                        : "font-medium text-[#334155]"
                                    }`}
                                  >
                                    {topic.title}
                                  </span>

                                  {topic.badge && (
                                    <button
                                      type="button"
                                      onClick={() =>
                                        hasPreview &&
                                        setOpenPreviewKey((prev) =>
                                          prev === previewKey ? null : previewKey
                                        )
                                      }
                                      className={`shrink-0 rounded-full border border-[#4353FF]/30 bg-[#EEF0FF] hover:bg-[#4353FF] hover:text-white px-2.5 py-0.5 text-[11px] font-bold text-[#4353FF] whitespace-nowrap transition-colors ${
                                        hasPreview ? "cursor-pointer" : "cursor-default"
                                      }`}
                                    >
                                      {topic.badge}
                                      {hasPreview ? (previewOpen ? " −" : " +") : ""}
                                    </button>
                                  )}
                                </div>

                                <AnimatePresence initial={false}>
                                  {hasPreview && previewOpen && (
                                    <motion.div
                                      initial={{ height: 0, opacity: 0 }}
                                      animate={{ height: "auto", opacity: 1 }}
                                      exit={{ height: 0, opacity: 0 }}
                                      transition={{ duration: 0.18 }}
                                      className="overflow-hidden"
                                    >
                                      <div className="px-5 pb-3 pl-20 text-xs text-[#475569] bg-[#EEF0FF]/40 border-t border-[#E2E8F0]/60 pt-2">
                                        <strong className="text-[#4353FF]">Lab Outcome:</strong>{" "}
                                        {topic.preview}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </li>
                            );
                          })}

                          <li className="flex items-start gap-3 bg-[#EEF0FF]/60 px-5 py-3.5 border-t border-[#E2E8F0]">
                            <motion.span
                              animate={{ y: [0, -2, 0], rotate: [-4, 4, -4] }}
                              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                              className="shrink-0 grid h-8 w-8 place-items-center rounded-full bg-[#4353FF] text-white mt-0.5"
                            >
                              <Rocket size={14} />
                            </motion.span>
                            <span className="shrink-0 text-xs font-bold text-[#4353FF] w-5 text-right mt-1">
                              ★
                            </span>
                            <div className="flex-1 min-w-0">
                              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] block mb-0.5">
                                Weekly live project deliverable
                              </span>
                              <span className="text-sm font-semibold text-[#0B0F19] leading-snug block">
                                {mod.deliverable}
                              </span>
                            </div>
                          </li>
                        </ul>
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
          SECTION 5: TOOLS YOU WILL USE (MARQUEE + 3 PILLAR GROUPS)
      ================================================================ */}
      <section className="py-4 bg-[#EEF0FF]/70 border-b border-[#E2E8F0] overflow-hidden">
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex shrink-0 pl-6">
            <span className="rounded-full border border-[#4353FF]/25 bg-white px-4 py-1.5 text-xs font-extrabold text-[#0B0F19] shadow-2xs whitespace-nowrap">
              tools you&apos;ll use ↓
            </span>
          </div>

          <div className="flex overflow-hidden select-none w-full gap-3">
            <div className="animate-marquee flex gap-3">
              {MARQUEE_TOOLS.map((tool) => (
                <span
                  key={tool.name}
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-4 py-1.5 text-xs font-bold text-[#0B0F19] shadow-2xs whitespace-nowrap"
                >
                  <span
                    className={`w-5 h-5 rounded-full ${tool.color} text-white text-[9px] font-extrabold flex items-center justify-center`}
                  >
                    {tool.badge}
                  </span>
                  <span>{tool.name}</span>
                </span>
              ))}
            </div>
            <div className="animate-marquee flex gap-3" aria-hidden="true">
              {MARQUEE_TOOLS.map((tool) => (
                <span
                  key={`dup-${tool.name}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white px-4 py-1.5 text-xs font-bold text-[#0B0F19] shadow-2xs whitespace-nowrap"
                >
                  <span
                    className={`w-5 h-5 rounded-full ${tool.color} text-white text-[9px] font-extrabold flex items-center justify-center`}
                  >
                    {tool.badge}
                  </span>
                  <span>{tool.name}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-18 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="mb-9">
            <h2 className="font-soro-display text-3xl sm:text-[38px] leading-[1.1] !font-normal text-[#0B0F19]">
              Tools you{" "}
              <span className="underline decoration-[#4353FF]/50 decoration-4 underline-offset-8">
                will use
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TOOL_CATEGORIES.map((cat) => (
              <div
                key={cat.title}
                className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFF] p-6 shadow-2xs"
              >
                <div className={`text-xs font-extrabold uppercase tracking-wider mb-3 ${cat.accent}`}>
                  {cat.title}
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.tools.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-[#CBD5E1] bg-white px-3 py-1 text-xs font-bold text-[#0B0F19]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 6: MEET YOUR SEO TRAINER (#trainer, Mint Surface)
      ================================================================ */}
      <section id="trainer" className="py-14 md:py-18 bg-[#ECFDF5]/65 border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
          >
            <div className="md:col-span-4 flex flex-col items-center">
              <div className="relative group">
                <div className="relative w-52 h-52 sm:w-56 sm:h-56 rounded-[24px] overflow-hidden border border-[#CBD5E1] bg-white shadow-[0_18px_38px_-14px_rgba(11,15,25,0.2)] group-hover:scale-[1.02] transition-transform duration-300">
                  <Image
                    src="/images/oko-david-headshot.webp"
                    alt="Oko David Egbodor — Lead SEO Instructor"
                    fill
                    unoptimized
                    sizes="224px"
                    className="object-cover object-top"
                  />
                  <span className="top-3 left-3 absolute z-20 rounded-full border border-white/25 bg-[#4353FF]/95 backdrop-blur-md px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                    Lead SEO Instructor
                  </span>
                </div>
              </div>
            </div>

            <div className="md:col-span-8">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#059669] block mb-1.5">
                Meet Your SEO Trainer
              </span>
              <h2 className="font-soro-display text-2xl sm:text-[36px] leading-[1.1] !font-normal text-[#0B0F19]">
                Oko David Egbodor ·{" "}
                <span className="text-[#4353FF]">Lead SEO Instructor</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#334155] leading-relaxed">
                Digital Marketing and SEO Expert with over 7 years of experience helping
                businesses improve their online visibility, rank higher on Google, and generate
                more leads through proven SEO strategies.
              </p>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {TRAINER_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-3 shadow-2xs"
                  >
                    <div className="text-xl font-extrabold text-[#4353FF] tabular-nums">
                      {stat.value}
                    </div>
                    <div className="text-[11px] font-semibold text-[#475569] leading-snug mt-0.5">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          SECTION 7: REAL SEO RESULTS (4 CLICKABLE VERIFIED SCREENSHOTS)
      ================================================================ */}
      <section className="py-16 md:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#ECFDF5] px-3.5 py-1 text-xs font-bold text-[#059669] mb-3">
                <BarChart3 size={12} />
                <span>Verified Proof · Search Console &amp; Maps</span>
              </span>
              <h2 className="font-soro-display text-3xl sm:text-[42px] leading-[1.08] !font-normal text-[#0B0F19]">
                Real SEO{" "}
                <span className="underline decoration-[#4353FF]/50 decoration-4 underline-offset-8">
                  results.
                </span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#475569] max-w-md">
              Screenshots from websites we have optimized—click any card to inspect full traffic
              growth and Search Console trends.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SEO_RESULTS_GALLERY.map((shot, idx) => (
              <motion.button
                key={shot.id}
                type="button"
                onClick={() => setLightboxResult(shot)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="group rounded-2xl border border-[#E2E8F0] bg-[#F8FAFF] overflow-hidden text-left shadow-[0_14px_34px_-16px_rgba(11,15,25,0.1)] hover:border-[#4353FF]/45 transition-all cursor-pointer"
              >
                <div className="relative aspect-[16/9] w-full bg-[#0B0F19] overflow-hidden border-b border-[#E2E8F0]">
                  <Image
                    src={shot.src}
                    alt={`${shot.title} — ${shot.subtitle}`}
                    fill
                    unoptimized
                    sizes="(max-width: 768px) 100vw, 560px"
                    className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                  />
                  <span className="top-3 left-3 absolute rounded-full bg-[#0B0F19]/85 backdrop-blur-md border border-white/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                    {shot.tag}
                  </span>
                  <span className="bottom-3 right-3 absolute rounded-full bg-white/95 text-[#0B0F19] px-2.5 py-1 text-[11px] font-bold inline-flex items-center gap-1 shadow-sm">
                    <Maximize2 size={11} />
                    <span>Zoom</span>
                  </span>
                </div>

                <div className="p-5 sm:p-6">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#4353FF]">
                    {shot.subtitle}
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0B0F19] mt-1">
                    {shot.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed mt-1.5">
                    {shot.caption}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 8: WHAT OUR STUDENTS AND CLIENTS SAY
      ================================================================ */}
      <section className="py-14 md:py-20 bg-[#F7F9FF] border-b border-[#E2E8F0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block rounded-full border border-[#4353FF]/25 bg-white px-3.5 py-1 text-xs font-extrabold text-[#4353FF] mb-3.5">
            Verified Outcomes · Students &amp; Clients
          </span>
          <h2 className="font-soro-display text-3xl sm:text-[42px] leading-[1.1] !font-normal text-[#0B0F19]">
            What our students and{" "}
            <span className="underline decoration-[#4353FF]/50 decoration-4 underline-offset-8">
              clients say.
            </span>
          </h2>

          <div className="mt-9 relative max-w-xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview.name}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="rounded-3xl border border-[#E2E8F0] bg-white p-7 sm:p-9 text-left shadow-[0_20px_45px_-16px_rgba(11,15,25,0.12)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1 text-[#F59E0B]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <span className="rounded-full bg-[#ECFDF5] border border-[#10B981]/30 px-3 py-0.5 text-[11px] font-bold text-[#059669]">
                    {activeReview.outcome}
                  </span>
                </div>

                <p className="text-base sm:text-[17px] font-medium text-[#0B0F19] leading-relaxed mb-6">
                  &ldquo;{activeReview.quote}&rdquo;
                </p>

                <div className="flex items-center gap-3 pt-4 border-t border-[#E2E8F0]">
                  <span className="w-10 h-10 rounded-full bg-[#4353FF] text-white text-xs font-extrabold flex items-center justify-center">
                    {activeReview.initials}
                  </span>
                  <div>
                    <div className="text-sm font-extrabold text-[#0B0F19]">
                      {activeReview.name}
                    </div>
                    <div className="text-xs text-[#64748B] font-medium">
                      {activeReview.role}
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setReviewIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length)}
              aria-label="Previous review"
              className="hidden sm:flex absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#E2E8F0] bg-white hover:border-[#4353FF] hover:text-[#4353FF] items-center justify-center shadow-sm cursor-pointer transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => setReviewIdx((i) => (i + 1) % REVIEWS.length)}
              aria-label="Next review"
              className="hidden sm:flex absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#E2E8F0] bg-white hover:border-[#4353FF] hover:text-[#4353FF] items-center justify-center shadow-sm cursor-pointer transition-colors"
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2">
            {REVIEWS.map((r, i) => (
              <button
                key={r.name}
                type="button"
                onClick={() => setReviewIdx(i)}
                aria-label={`View review ${i + 1}`}
                className={`h-2.5 rounded-full transition-all cursor-pointer ${
                  reviewIdx === i ? "w-6 bg-[#4353FF]" : "w-2.5 bg-[#CBD5E1]"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 9: CHOOSE YOUR TRAINING + INLINE ENROLLMENT FORM (#enroll)
      ================================================================ */}
      <section
        id="enroll"
        ref={enrollSectionRef}
        className="relative py-16 md:py-24 bg-[#0B0F19] text-white overflow-hidden"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[820px] h-[360px] bg-[radial-gradient(ellipse_at_center,rgba(67,83,255,0.28),transparent_70%)]"
        />
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold text-[#93A4FF] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
              <span>Starts Friday, Jan 29, 2027 · Choose Your Format</span>
            </span>

            <h2 className="font-soro-display text-3xl sm:text-5xl leading-[1.1] !font-normal text-white">
              Choose your training and{" "}
              <span className="underline decoration-[#4353FF] decoration-4 underline-offset-8">
                enroll.
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              Select Group Class (₦25,000), Personalized One-on-One (₦100,000), or Corporate Team
              Training (₦350,000) below.
            </p>
          </div>

          {/* 3-Card Pricing Plans Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12 items-stretch">
            {PLANS.map((plan) => {
              const isSelected = selectedPlan === plan.id;
              return (
                <div
                  key={plan.id}
                  className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all border ${
                    plan.recommended
                      ? "bg-[#121B35] border-[#4353FF] shadow-[0_24px_60px_-16px_rgba(67,83,255,0.45)]"
                      : "bg-white/5 border-white/15 hover:border-white/30"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className={`rounded-full px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${
                          plan.recommended
                            ? "bg-[#4353FF] text-white"
                            : "bg-white/10 text-[#93A4FF]"
                        }`}
                      >
                        {plan.badge}
                      </span>
                      <span className="text-xs font-bold text-slate-300">{plan.duration}</span>
                    </div>

                    <h3 className="text-lg font-extrabold text-white leading-snug">
                      {plan.planLabel}
                    </h3>

                    <div className="mt-4 pb-4 mb-5 border-b border-white/15 flex items-baseline gap-2">
                      <span className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                        {plan.price}
                      </span>
                      <span className="text-xs text-slate-400">({plan.duration})</span>
                    </div>

                    <ul className="space-y-2.5 mb-7">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2.5 text-xs sm:text-[13.5px] text-slate-200"
                        >
                          <Check size={15} className="text-[#10B981] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSelectPlanAndScroll(plan.id)}
                    className={`w-full rounded-full py-3.5 px-5 text-xs sm:text-sm font-extrabold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                      isSelected || plan.recommended
                        ? "bg-[#4353FF] hover:bg-[#3242EE] text-white shadow-lg"
                        : "bg-white/10 hover:bg-white/20 text-white border border-white/25"
                    }`}
                  >
                    <span>{plan.cta}</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Inline Enrollment Form Card */}
          <div
            id="enroll-form"
            className="max-w-2xl mx-auto rounded-[26px] p-[1px] bg-gradient-to-br from-[#4353FF]/75 via-white/20 to-[#10B981]/60 shadow-[0_30px_80px_-20px_rgba(67,83,255,0.45)]"
          >
            <div className="rounded-[25px] bg-[#0F1629]/95 p-6 sm:p-9 backdrop-blur-md">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-5 mb-6 border-b border-white/15">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#93A4FF]">
                    Reserve Cohort Seat · Friday, Jan 29, 2027
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                    Complete Your SEO Masterclass Registration
                  </h3>
                </div>
                <span className="rounded-full bg-[#10B981]/15 border border-[#10B981]/30 px-3 py-1 text-xs font-extrabold text-[#6EE7B7] tabular-nums">
                  {activePlanObj.price}
                </span>
              </div>

              {enrolledReceipt ? (
                <div className="rounded-2xl bg-[#ECFDF5]/10 border border-[#10B981]/40 p-6 text-left">
                  <div className="flex items-center gap-2.5 text-[#6EE7B7] font-extrabold text-base mb-2">
                    <UserCheck size={18} />
                    <span>Seat Reserved for {enrolledReceipt.fullName}!</span>
                  </div>
                  <p className="text-sm text-slate-200 leading-relaxed mb-4">
                    We recorded your registration for{" "}
                    <strong>{activePlanObj.planLabel}</strong> ({activePlanObj.price}). Tap below
                    to confirm your payment receipt &amp; onboarding schedule directly on WhatsApp.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`${whatsappBaseUrl}?text=${encodeURIComponent(
                        `Hello Oko David, I just registered on the site.\nName: ${enrolledReceipt.fullName}\nPlan: ${enrolledReceipt.plan}\nEmail: ${enrolledReceipt.email}\nWhatsApp: ${enrolledReceipt.whatsapp}`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#10B981] hover:bg-[#059669] px-6 py-3 text-xs sm:text-sm font-extrabold text-white transition-colors"
                    >
                      <MessageCircle size={15} />
                      <span>Confirm on WhatsApp Now</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setEnrolledReceipt(null)}
                      className="rounded-full border border-white/25 px-5 py-3 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
                    >
                      Register another seat
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleEnrollSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="seo-full-name"
                        className="block text-xs font-bold text-slate-200 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="seo-full-name"
                        type="text"
                        required
                        value={formState.fullName}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, fullName: e.target.value }))
                        }
                        placeholder="e.g. Chinedu Okafor"
                        className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#4353FF] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="seo-email"
                        className="block text-xs font-bold text-slate-200 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="seo-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder="you@domain.com"
                        className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#4353FF] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="seo-whatsapp"
                        className="block text-xs font-bold text-slate-200 mb-1.5"
                      >
                        WhatsApp Number *
                      </label>
                      <input
                        id="seo-whatsapp"
                        type="tel"
                        required
                        value={formState.whatsapp}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, whatsapp: e.target.value }))
                        }
                        placeholder="0803 000 0000"
                        className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-sm text-white placeholder:text-slate-400 focus:border-[#4353FF] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="seo-plan"
                        className="block text-xs font-bold text-slate-200 mb-1.5"
                      >
                        Plan *
                      </label>
                      <div className="relative">
                        <select
                          id="seo-plan"
                          value={selectedPlan}
                          onChange={(e) => setSelectedPlan(e.target.value as PlanType)}
                          className="w-full appearance-none rounded-xl border border-white/20 bg-[#151E38] px-4 py-3 pr-10 text-sm font-semibold text-white focus:border-[#4353FF] focus:outline-none cursor-pointer"
                        >
                          {PLANS.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.shortLabel} ({p.duration})
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={16}
                          className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-300"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#4353FF] hover:bg-[#3242EE] disabled:opacity-60 px-7 py-3.5 text-sm font-extrabold text-white shadow-lg transition-colors cursor-pointer"
                    >
                      <span>{submitting ? "Reserving Seat..." : "Enroll Now"}</span>
                      <ArrowRight size={15} />
                    </button>

                    <a
                      href={whatsappSelectedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 px-6 py-3.5 text-sm font-bold text-white transition-colors"
                    >
                      <MessageCircle size={15} />
                      <span>Enroll on WhatsApp</span>
                    </a>
                  </div>

                  <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1.5">
                      <ShieldCheck size={14} className="text-[#10B981]" />
                      <span>Lagos Campus: {CHYWEB_LOCATION.shortAddress}</span>
                    </span>
                    <a
                      href={whatsappSelectedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold text-[#6EE7B7] hover:underline"
                    >
                      WhatsApp us on 0906 762 3555
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 10: FREQUENTLY ASKED QUESTIONS (#faq)
      ================================================================ */}
      <section id="faq" className="py-14 md:py-20 bg-[#F7F9FF]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="inline-block rounded-full border border-[#4353FF]/25 bg-white px-3.5 py-1 text-xs font-extrabold text-[#4353FF] mb-3.5">
              FAQ
            </span>
            <h2 className="font-soro-display text-3xl sm:text-[42px] leading-[1.1] !font-normal text-[#0B0F19]">
              Frequently asked{" "}
              <span className="underline decoration-[#4353FF]/50 decoration-4 underline-offset-8">
                questions.
              </span>
            </h2>
          </div>

          <div className="space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              const numLabel = String(idx + 1).padStart(2, "0");
              return (
                <div
                  key={faq.q}
                  className="rounded-2xl border border-[#E2E8F0] bg-white shadow-2xs overflow-hidden hover:border-[#4353FF]/35 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="text-xs font-extrabold text-[#4353FF] tabular-nums shrink-0">
                        {numLabel}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-[#0B0F19]">
                        {faq.q}
                      </span>
                    </div>
                    <span className="w-7 h-7 rounded-full border border-[#E2E8F0] bg-[#F8FAFC] flex items-center justify-center text-sm font-bold text-[#4353FF] shrink-0">
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 pb-5 pt-3 border-t border-[#F1F5F9] text-sm text-[#475569] leading-relaxed bg-[#FAFBFF]">
                          <p>{faq.a}</p>
                          {faq.hasWhatsApp && (
                            <a
                              href={whatsappHeroUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-3 inline-flex items-center gap-2 rounded-full bg-[#4353FF] hover:bg-[#3242EE] px-4 py-2 text-xs font-extrabold text-white transition-colors"
                            >
                              <MessageCircle size={13} />
                              <span>Enroll on WhatsApp</span>
                            </a>
                          )}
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
          IMAGE LIGHTBOX FOR REAL SEO RESULTS
      ================================================================ */}
      <AnimatePresence>
        {lightboxResult && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxResult(null)}
            className="fixed inset-0 z-50 bg-[#0B0F19]/85 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full rounded-3xl bg-white overflow-hidden shadow-2xl border border-[#E2E8F0]"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[#E2E8F0]">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#4353FF]">
                    {lightboxResult.subtitle}
                  </span>
                  <h4 className="text-base font-extrabold text-[#0B0F19]">
                    {lightboxResult.title}
                  </h4>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxResult(null)}
                  aria-label="Close proof modal"
                  className="w-8 h-8 rounded-full border border-[#E2E8F0] flex items-center justify-center text-[#475569] hover:text-[#0B0F19] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="relative aspect-[16/9] w-full bg-[#0B0F19]">
                <Image
                  src={lightboxResult.src}
                  alt={lightboxResult.title}
                  fill
                  unoptimized
                  sizes="900px"
                  className="object-contain"
                />
              </div>
              <div className="px-5 py-3.5 bg-[#F8FAFF] text-xs sm:text-sm text-[#475569]">
                {lightboxResult.caption}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================================================================
          STICKY BOTTOM ENROLLMENT BAR (Hidden inside #enroll)
      ================================================================ */}
      <AnimatePresence>
        {showStickyBar && !dismissSticky && !enrollInView && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed bottom-4 left-4 right-4 z-40 max-w-2xl mx-auto"
          >
            <div className="rounded-2xl bg-[#0B0F19]/95 backdrop-blur-md border border-white/15 px-4 py-3 shadow-[0_16px_40px_rgba(11,15,25,0.35)] flex items-center justify-between gap-3 text-white">
              <div className="min-w-0">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#93A4FF] truncate">
                  Starts Fri, Jan 29, 2027 · Limited Seats
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-white truncate">
                  SEO Training Masterclass · From ₦25,000
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href="#enroll"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#4353FF] hover:bg-[#3242EE] px-4 py-2 text-xs font-bold text-white transition-colors"
                >
                  <span>Enroll Now</span>
                  <ArrowRight size={13} />
                </a>
                <a
                  href={whatsappHeroUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Enroll on WhatsApp"
                  className="hidden sm:inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 px-3.5 py-2 text-xs font-bold text-white transition-colors"
                >
                  <MessageCircle size={13} />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={() => setDismissSticky(true)}
                  aria-label="Dismiss enrollment bar"
                  className="p-1.5 rounded-full text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X size={14} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
