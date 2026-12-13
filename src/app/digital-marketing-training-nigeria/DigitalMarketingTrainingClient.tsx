"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  CreditCard,
  Layers,
  MessageCircle,
  Play,
  Rocket,
  Send,
  ShieldCheck,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import { CHYWEB_LOCATION } from "@/lib/location";

type TrackFilter = "all" | "seo" | "ads";

interface CurriculumTopic {
  title: string;
  badge?: string;
  preview?: string;
}

interface CurriculumModule {
  num: string;
  label: string;
  title: string;
  desc: string;
  tracks: TrackFilter[];
  topics: CurriculumTopic[];
  project: string;
}

const MODULES: CurriculumModule[] = [
  {
    num: "01",
    label: "Module 01",
    title: "Introduction to Digital Marketing",
    desc: "Understand how Nigerian and global businesses attract, nurture, and convert buyers online.",
    tracks: ["all"],
    topics: [
      { title: "Introduction to digital marketing & customer acquisition" },
      {
        title: "Core digital marketing channels & buyer journeys",
        badge: "Core Lab",
        preview: "Map a buyer awareness-to-purchase journey across Search, Social, and WhatsApp for a live brand.",
      },
      { title: "Customer funnel architecture (awareness to sale)" },
      { title: "Audience behaviour & Nigerian buyer psychology" },
      {
        title: "Digital marketing strategy fundamentals",
        badge: "Framework",
        preview: "Audit competitor positioning and define measurable CPA & lead benchmarks.",
      },
      { title: "Emerging marketing trends & high-income opportunities" },
    ],
    project:
      "Map a complete end-to-end customer acquisition funnel and channel roadmap for a target brand or client niche.",
  },
  {
    num: "02",
    label: "Module 02",
    title: "Search Engine Optimization (SEO) & AI Search",
    desc: "Learn how websites rank on Google Search, Google Maps, and AI answer engines like ChatGPT.",
    tracks: ["all", "seo"],
    topics: [
      {
        title: "Commercial vs informational keyword research",
        badge: "Live Lab",
        preview: "Build a high-intent Nigerian keyword spreadsheet with search volume, difficulty & buyer intent.",
      },
      { title: "Search intent & SERP competitor mapping" },
      { title: "On-page SEO: titles, headers, internal links & schema" },
      { title: "Technical SEO fundamentals (Core Web Vitals & indexing)" },
      { title: "Local SEO & Google Business Profile ranking" },
      {
        title: "Content optimization for AI Overviews & ChatGPT (GEO)",
        badge: "AI Workflow",
        preview: "Structure entity-rich FAQ & comparison sections cited directly by ChatGPT & Google AI Overviews.",
      },
      { title: "SEO tools, Search Console & monthly client reporting" },
      { title: "AI-powered SEO research & briefing pipelines" },
    ],
    project:
      "Execute a full technical & keyword SEO audit in Google Search Console and publish a search-ready page brief.",
  },
  {
    num: "03",
    label: "Module 03",
    title: "Content Marketing & Conversion Copywriting",
    desc: "Create persuasive copy and authority articles that rank in search and convert visitors into enquiries.",
    tracks: ["all", "seo"],
    topics: [
      { title: "Topic cluster & editorial content strategy" },
      { title: "High-retention SEO blog & pillar article writing" },
      {
        title: "Direct-response conversion copywriting frameworks",
        badge: "Core Lab",
        preview: "Draft headlines, objection-crushing blocks & CTA hooks tested on real Nigerian landing pages.",
      },
      { title: "Landing page wireframe & headline optimization" },
      { title: "Brand storytelling that builds buyer trust" },
      {
        title: "AI-assisted content drafting without generic fluff",
        badge: "AI Workflow",
        preview: "Use structured brand-voice prompts with human editing workflows that pass client quality checks.",
      },
      { title: "Editorial calendar & distribution workflows" },
    ],
    project:
      "Write a complete conversion-ready landing page plus a 1,500-word SEO pillar article backed by real keyword data.",
  },
  {
    num: "04",
    label: "Module 04",
    title: "Social Media Marketing & Community Growth",
    desc: "Build high-engagement social channels that feed directly into WhatsApp and website leads.",
    tracks: ["all"],
    topics: [
      { title: "Platform-specific social media strategy (IG, LinkedIn, TikTok, X)" },
      { title: "Short-form video & carousel content production" },
      {
        title: "Organic audience growth & hook engineering",
        badge: "Core Lab",
        preview: "Create a 14-day short-form & carousel hook bank calibrated for follower-to-DM enquiries.",
      },
      { title: "Engagement tactics & DM-to-WhatsApp lead handoff" },
      { title: "Multi-channel campaign scheduling & management" },
      { title: "Social analytics & retention optimization" },
      { title: "Community building around high-ticket offers" },
    ],
    project:
      "Build a 30-day multi-platform content and DM conversion playbook engineered for consistent inbound enquiries.",
  },
  {
    num: "05",
    label: "Module 05",
    title: "Paid Advertising (Google Ads & Meta Ads)",
    desc: "Launch, track, and optimize paid ad campaigns focused on cost per qualified lead and ROAS.",
    tracks: ["all", "ads"],
    topics: [
      { title: "Google Ads account & keyword match-type setup" },
      {
        title: "High-intent Google Search advertising",
        badge: "Live Lab",
        preview: "Structure exact/phrase ad groups, negative keyword lists & conversion-focused extensions.",
      },
      { title: "Display & YouTube remarketing fundamentals" },
      {
        title: "Meta Ads (Facebook & Instagram) campaign architecture",
        badge: "Live Lab",
        preview: "Configure Lead & Click-to-WhatsApp campaigns inside Ads Manager with split-tested hooks.",
      },
      { title: "Audience targeting, lookalikes & creative testing" },
      { title: "Bid strategy, ROAS & weekly campaign optimization" },
      { title: "Nigerian Naira ad budgeting, billing & scaling rules" },
      { title: "Meta Pixel, Conversions API & click-to-WhatsApp tracking" },
    ],
    project:
      "Configure a live Meta Ads & Google Search campaign inside Ads Manager with pixel events and CPA guardrails.",
  },
  {
    num: "06",
    label: "Module 06",
    title: "Email Marketing & Lead Automation",
    desc: "Capture leads, nurture prospects automatically, and maximize customer lifetime value.",
    tracks: ["all"],
    topics: [
      { title: "Lifecycle email marketing & offer strategy" },
      { title: "High-converting lead magnets & list building" },
      {
        title: "Broadcast & launch campaign creation",
        badge: "Core Lab",
        preview: "Build a segmented email broadcast + subject line A/B test ready for launch week.",
      },
      { title: "Automated welcome, cart & follow-up sequences" },
      { title: "Audience tagging & behavioural segmentation" },
      { title: "Deliverability, open-rate & CTR optimization" },
      { title: "Customer retention & repeat purchase flows" },
    ],
    project:
      "Design and launch a 5-part automated onboarding and sales sequence connected to a website lead-capture form.",
  },
  {
    num: "07",
    label: "Module 07",
    title: "AI Marketing Tools & Prompt Engineering",
    desc: "Multiply execution speed using ChatGPT, Claude, and modern AI marketing automation.",
    tracks: ["all"],
    topics: [
      {
        title: "Structured prompt engineering for marketers",
        badge: "AI Workflow",
        preview: "Turn repeatable campaign tasks (ad variations, content briefs, audit summaries) into 1-click prompts.",
      },
      { title: "AI workflows for ad copy, briefs & research" },
      { title: "AI-driven competitor & persona intelligence" },
      { title: "Automated reporting summaries & SOP creation" },
      {
        title: "Brand voice calibration across AI assistants",
        badge: "AI Workflow",
        preview: "Build custom voice instructions so AI drafts sound indistinguishable from senior agency copy.",
      },
      { title: "Ethical QA, fact-checking & editorial polish" },
    ],
    project:
      "Create a reusable prompt library and automated campaign planning toolkit you can deploy for any agency client.",
  },
  {
    num: "08",
    label: "Module 08",
    title: "WordPress Website & Landing Page Design",
    desc: "Build fast, mobile-first business websites and sales landing pages that convert paid and organic traffic.",
    tracks: ["all", "ads"],
    topics: [
      { title: "Domain, hosting & clean WordPress installation" },
      { title: "High-converting site & navigation architecture" },
      {
        title: "Landing page building for ad campaigns",
        badge: "Live Lab",
        preview: "Build a mobile-first campaign landing page wired to WhatsApp & GA4 conversion events.",
      },
      { title: "Mobile speed, UX hierarchy & SEO-friendly design" },
      { title: "WhatsApp buttons, forms & analytics embeds" },
      { title: "Backups, security & routine site maintenance" },
    ],
    project:
      "Build and publish a responsive multi-section business website complete with lead forms and SEO metadata.",
  },
  {
    num: "09",
    label: "Module 09",
    title: "Analytics, GA4 & Performance Tracking",
    desc: "Measure what actually generates revenue and deliver clear, data-backed client reports.",
    tracks: ["all", "seo", "ads"],
    topics: [
      { title: "Setting revenue & enquiry KPIs that matter" },
      {
        title: "Google Analytics 4 (GA4) setup & event tracking",
        badge: "Core Lab",
        preview: "Configure custom form submission & WhatsApp button click conversion events in GA4.",
      },
      { title: "Traffic source attribution & UTM tagging" },
      { title: "Form submit, call & WhatsApp click tracking" },
      { title: "Building executive-ready client dashboards" },
      { title: "Data-driven CRO & weekly campaign iteration" },
    ],
    project:
      "Instrument GA4 + Search Console telemetry on a live site and produce a clean 1-page client performance report.",
  },
  {
    num: "10",
    label: "Module 10",
    title: "Capstone Projects, Freelancing & Certification",
    desc: "Ship portfolio proof, price your digital marketing services confidently, and earn verified certification.",
    tracks: ["all"],
    topics: [
      {
        title: "End-to-end client campaign capstone sprint",
        badge: "Capstone",
        preview: "Assemble your finished website, SEO audit, and ad funnel into an agency-grade portfolio case study.",
      },
      { title: "Live campaign launch & David + Stephen strategy review" },
      { title: "Packaging services, retainers & pricing in NGN/USD" },
      { title: "Client acquisition, proposals & portfolio presentation" },
      { title: "Final practical assessment & feedback" },
      {
        title: "Verified ChyWeb Academy Certification",
        badge: "Graduate",
        preview: "Earn your verifiable graduate credential upon capstone approval by our senior instructors.",
      },
    ],
    project:
      "Present your completed capstone portfolio — live site, SEO audit, and ad plan — to earn verified certification.",
  },
];

const HOW_STEPS = [
  {
    num: "01",
    title: "Pick Your Track & Reserve Seat",
    desc: "Choose the 10-week Masterclass, 5-week SEO track, or 4-week Paid Ads sprint and register online.",
    icon: MousePointerIcon,
    bg: "bg-[#F8FAFF]",
    iconClass: "bg-[#EEF0FF] text-[#4353FF]",
  },
  {
    num: "02",
    title: "Confirm Tuition & Unlock Toolkits",
    desc: "Flexible bank transfer or online payment starting from ₦80k — onboarding and checklists arrive immediately.",
    icon: CreditCard,
    bg: "bg-[#ECFDF5]/60",
    iconClass: "bg-[#ECFDF5] text-[#059669]",
  },
  {
    num: "03",
    title: "Join Live Classes & Mentorship",
    desc: "Attend online cohorts from anywhere or Lagos hybrid sessions with direct Q&A from David & Stephen.",
    icon: Send,
    bg: "bg-[#F8FAFF]",
    iconClass: "bg-[#EEF0FF] text-[#4353FF]",
  },
  {
    num: "04",
    title: "Ship Real Campaigns & Graduate",
    desc: "Publish a live site, Google Search audit, and tracked Meta funnel ready for clients and employers.",
    icon: Rocket,
    bg: "bg-[#FAFAFA]",
    iconClass: "bg-[#0B0F19] text-white",
  },
];

function MousePointerIcon() {
  return <ArrowRight size={15} className="-rotate-45" />;
}

const STEP_ICON_MOTION = [
  { x: [0, 2, 0], y: [0, -2, 0] },
  { rotate: [0, -6, 6, 0] },
  { x: [0, 3, 0], y: [0, -2, 0] },
  { y: [0, -3, 0], rotate: [-4, 4, -4] },
];

const WHY_ICON_MOTION = [
  { rotate: [0, 18, 0] },
  { y: [0, -2.5, 0] },
  { x: [0, 1.5, 0], y: [0, -2.5, 0] },
  { scale: [1, 1.16, 1], rotate: [0, 12, 0] },
  { scale: [1, 1.08, 1] },
  { rotate: [-4, 4, -4] },
];

const TOOLS_MASTERED = [
  { badge: "G", name: "Google Search Console", color: "bg-[#4353FF]" },
  { badge: "GA", name: "Google Analytics 4", color: "bg-[#F59E0B]" },
  { badge: "M", name: "Meta Ads Manager", color: "bg-[#0284C7]" },
  { badge: "Ad", name: "Google Ads", color: "bg-[#059669]" },
  { badge: "AI", name: "ChatGPT & Claude", color: "bg-[#7C3AED]" },
  { badge: "S", name: "SEMrush & Ahrefs", color: "bg-[#EA580C]" },
  { badge: "W", name: "WordPress", color: "bg-[#0B0F19]" },
  { badge: "PX", name: "Meta Pixel & CAPI", color: "bg-[#4353FF]" },
  { badge: "EM", name: "Email Automation", color: "bg-[#059669]" },
  { badge: "WA", name: "WhatsApp Funnels", color: "bg-[#10B981]" },
];

const WHY_REASONS = [
  {
    title: "100% Practical Execution",
    desc: "No dry slide theory — every week centers on hands-on labs inside real ad accounts, websites, and SEO consoles.",
    icon: <Clock size={17} />,
  },
  {
    title: "Build Real Campaign Proof",
    desc: "Graduate with a published WordPress conversion site, a technical SEO audit, an AI content workflow, and a live Meta funnel.",
    icon: <Layers size={17} />,
  },
  {
    title: "Client & Agency Monetization",
    desc: "Module 10 trains you on pricing retainers in NGN & USD, writing winning proposals, and landing your first paying clients.",
    icon: <TrendingUp size={17} />,
  },
  {
    title: "Google + AI Search (GEO)",
    desc: "Go beyond old keywords — master how Nigerian businesses rank across Google Search, Maps, AI Overviews, and ChatGPT.",
    icon: <Sparkles size={17} />,
  },
  {
    title: "Online & Lagos Hybrid Access",
    desc: "Join live interactive sessions online from anywhere in Nigeria or attend in-person cohort guidance in Lagos.",
    icon: <Users size={17} />,
  },
  {
    title: "Senior Co-Instructor Feedback",
    desc: "Oko David and Stephen Odido personally review your keyword audits, landing pages, and ad setups every week.",
    icon: <Briefcase size={17} />,
  },
];

const REVIEWS = [
  {
    quote:
      "The AI tools integration completely changed how I write conversion copy and run keyword research. I secured my first freelance retainer before even completing the 10-week Masterclass.",
    name: "Tunde Olanrewaju",
    role: "Digital Marketing Graduate",
    outcome: "Landed First Paid Retainer",
    initials: "TO",
  },
  {
    quote:
      "The step-by-step live labs turned confusing SEO metrics and funnel setup into a repeatable system I immediately applied to generate steady leads for my own business.",
    name: "Chioma Nkem",
    role: "Business Owner & Designer",
    outcome: "Scaled Organic Search Leads",
    initials: "CN",
  },
  {
    quote:
      "Launching live Meta Ads and Google Search campaigns during class gave me real confidence. Today I manage paid lead funnels cleanly for both local and international clients.",
    name: "Ibrahim Audu",
    role: "Freelance Growth Consultant",
    outcome: "Managing International Ad Accounts",
    initials: "IA",
  },
];

const FAQS = [
  {
    q: "Who can join this digital marketing training in Nigeria?",
    a: "Anyone ready to build a practical high-income skill — beginners, graduates, freelancers, business owners, and marketing professionals across Nigeria or remotely online.",
  },
  {
    q: "Do I need prior marketing or tech experience?",
    a: "Zero prior experience required. Module 01 walks step by step through core marketing fundamentals before ramping up into live SEO audits, WordPress builds, and paid ad setups.",
  },
  {
    q: "How are classes delivered — online or physical?",
    a: `You can join our live instructor-led online cohorts from any state in Nigeria or opt into our Lagos hybrid sessions at ${CHYWEB_LOCATION.fullAddress} with direct mentorship, project feedback, and downloadable toolkits.`,
  },
  {
    q: "How long does the training take?",
    a: "Choose the track that fits your goals: 4 weeks for Paid Advertising (₦80,000), 5 weeks for SEO Training (₦100,000), or 10 weeks for the complete Digital Marketing Masterclass (₦150,000).",
  },
  {
    q: "Will I work on real projects and get a certificate?",
    a: "Yes. Every module includes an end-of-module practical deliverable — and finishing your final capstone campaign earns your verified ChyWeb Academy certificate.",
  },
  {
    q: "Can I split tuition or pitch this for my company team?",
    a: "Yes. Learners can pay in full or across 2 flexible installments, and organizations can request custom group upskilling rates directly via WhatsApp admissions.",
  },
];

const TUITION_TRACKS = [
  {
    id: "masterclass",
    name: "Full Digital Marketing Masterclass",
    tag: "Best Value · 10 Weeks",
    valueAnchor: "₦180k+ value separate · Save ₦30,000+",
    price: "₦150,000",
    sub: "Our complete flagship curriculum covering SEO, Paid Ads, WordPress websites, AI workflows, and client monetization.",
    included: [
      "All 10 modules (67 lessons + 10 practical labs)",
      "Live Google Ads, Meta Pixel & Search Console setup",
      "Finished WordPress & portfolio capstone project",
      "Co-mentorship by Oko David & Stephen Odido",
    ],
  },
  {
    id: "seo",
    name: "SEO & AI Search (GEO) Track",
    tag: "5 Weeks · Online",
    valueAnchor: "Specialist Search Track",
    price: "₦100,000",
    sub: "Focused mastery of keyword research, technical audits, local rankings, conversion copywriting, and AI Overviews.",
    included: [
      "Core Search modules (Modules 02, 03 & 09)",
      "Technical SEO & Search Console audit templates",
      "ChatGPT & AI Overview GEO content playbooks",
      "GA4 ranking telemetry & verified certificate",
    ],
  },
  {
    id: "ads",
    name: "Paid Advertising (Google & Meta)",
    tag: "4 Weeks · Online / Hybrid",
    valueAnchor: "Fast Lead-Generation Sprint",
    price: "₦80,000",
    sub: "Execution-first sprint covering Search Ads, Meta Ads Manager, landing page funnels, Pixel/CAPI, and CPA control.",
    included: [
      "Paid Growth modules (Modules 05, 08 & 09)",
      "Meta Pixel, CAPI & Click-to-WhatsApp setup",
      "High-converting WordPress landing page lab",
      "Nigerian Naira budgeting rules & certificate",
    ],
  },
];

export default function DigitalMarketingTrainingClient() {
  const [trackFilter, setTrackFilter] = useState<TrackFilter>("all");
  const [openModuleIdx, setOpenModuleIdx] = useState<number | null>(0);
  const [expandAllModules, setExpandAllModules] = useState(false);
  const [openPreviewKey, setOpenPreviewKey] = useState<string | null>(null);

  const [reviewIdx, setReviewIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [selectedTrackId, setSelectedTrackId] = useState("masterclass");

  const [showStickyBar, setShowStickyBar] = useState(false);
  const [dismissSticky, setDismissSticky] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowStickyBar(window.scrollY > 520);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visibleModules =
    trackFilter === "all"
      ? MODULES
      : MODULES.filter((m) => m.tracks.includes(trackFilter));

  const activeTrack =
    TUITION_TRACKS.find((t) => t.id === selectedTrackId) ?? TUITION_TRACKS[0];

  const totalTopicsCount = MODULES.reduce((acc, m) => acc + m.topics.length, 0);

  const toggleModule = (idx: number) => {
    if (expandAllModules) {
      setExpandAllModules(false);
      setOpenModuleIdx(idx);
      return;
    }
    setOpenModuleIdx((prev) => (prev === idx ? null : idx));
  };

  const handleTrackFilterChange = (nextFilter: TrackFilter) => {
    setTrackFilter(nextFilter);
    setOpenModuleIdx(0);
    setExpandAllModules(false);
  };

  const nextReview = () => setReviewIdx((i) => (i + 1) % REVIEWS.length);
  const prevReview = () => setReviewIdx((i) => (i - 1 + REVIEWS.length) % REVIEWS.length);

  const whatsappEnrollUrl = `https://wa.me/2349067623555?text=${encodeURIComponent(
    `Hello David & Stephen, I want to enroll in the ${activeTrack.name} (${activeTrack.price}) at ChyWeb Academy.`
  )}`;

  const syllabusWhatsAppUrl = `https://wa.me/2349067623555?text=${encodeURIComponent(
    "Hello ChyWeb Academy team, I have a question about the Digital Marketing Training syllabus."
  )}`;

  const activeReview = REVIEWS[reviewIdx];

  return (
    <div className="min-h-screen bg-[#F7F9FF] text-[#0B0F19]">
      {/* ================================================================
          SECTION 1: CENTERED HERO + QUICK-FACT DECISION STRIP (#4353FF Cobalt Match)
      ================================================================ */}
      <section className="relative pt-10 pb-12 lg:pt-14 lg:pb-16 bg-[#4353FF] text-white overflow-hidden">
        {/* Soft Zenith Glow & Architectural Grid (Matches Homepage Hero) */}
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
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1 text-xs font-bold text-[#E0E7FF] mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-[#6EE7B7] animate-pulse" />
            <span>Cohort Enrolling Now · Online &amp; Lagos Hybrid</span>
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-soro-display text-4xl sm:text-5xl lg:text-[62px] leading-[1.06] tracking-normal !font-normal !text-[#E0E7FF] mb-4"
          >
            Digital Marketing{" "}
            <span className="text-white underline decoration-[#A5B4FC]/60 decoration-4 underline-offset-8">
              Mastery
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="text-base sm:text-lg text-white/85 leading-relaxed mb-6 max-w-2xl"
          >
            Nigerian businesses and global brands need marketers who actually deliver leads.
            Master practical SEO, AI Search (GEO), Paid Meta &amp; Google Ads, and WordPress
            conversion funnels in 10 hands-on weeks.
          </motion.p>

          {/* Student Proof Stack */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="flex items-center justify-center gap-3 mb-7"
          >
            <div className="flex -space-x-2">
              {["TO", "CN", "IA", "+10K"].map((initials, i) => (
                <span
                  key={initials}
                  className={`w-8 h-8 rounded-full ring-2 ring-[#4353FF] flex items-center justify-center font-bold text-[10px] ${
                    i === 3
                      ? "bg-[#0B0F19] text-white"
                      : "bg-white text-[#4353FF]"
                  }`}
                >
                  {initials}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold text-white/90">
              <span className="w-2 h-2 rounded-full bg-[#6EE7B7] animate-pulse" />
              <span>10,000+ learners trained</span>
            </div>
          </motion.div>

          {/* Primary & Secondary CTA Row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="flex flex-wrap items-center justify-center gap-3.5 mb-8"
          >
            <Link
              href="/enroll"
              prefetch={false}
              className="group inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F4F6FF] text-[#4353FF] px-8 py-3.5 text-sm font-bold shadow-[0_12px_28px_rgba(11,15,25,0.22)] hover:scale-[1.02] transition-all"
            >
              <span>Enroll Now · From ₦80k</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href="#curriculum"
              className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 hover:bg-white/20 text-white px-7 py-3.5 text-sm font-bold transition-colors"
            >
              <span>Course Curriculum</span>
            </a>
          </motion.div>

          {/* 4-Item Quick-Fact Decision Strip */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="w-full max-w-2xl grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-6 border-t border-white/20"
          >
            {[
              { label: "Class Format", value: "Virtual & Physical Class" },
              { label: "Duration", value: "4–10 Weeks" },
              { label: "Practice", value: "10 Real Labs" },
              { label: "Outcome", value: "Verified Certificate" },
            ].map((spec) => (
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
          SECTION 2: HOW IT WORKS (Architectural Elevated Cards)
      ================================================================ */}
      <section id="how" className="py-14 md:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="mb-10 max-w-xl">
            <h2 className="font-soro-display text-3xl sm:text-[42px] leading-[1.08] !font-normal text-[#0B0F19]">
              How It{" "}
              <span className="underline decoration-[#4353FF]/50 decoration-4 underline-offset-8">
                Works.
              </span>
            </h2>
            <p className="mt-2.5 text-base font-medium text-[#4353FF]">
              Start executing real marketing campaigns from week one
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_STEPS.map((step, idx) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  whileHover={{ y: -4 }}
                  className={`group rounded-2xl border border-[#E2E8F0] p-6 shadow-[0_14px_34px_-16px_rgba(11,15,25,0.1)] hover:border-[#4353FF]/45 transition-all flex flex-col justify-between ${step.bg}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-sm font-extrabold text-[#4353FF] tabular-nums">
                        {step.num}
                      </span>
                      <span
                        className={`w-9 h-9 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform ${step.iconClass}`}
                      >
                        <motion.span
                          className="inline-flex"
                          animate={STEP_ICON_MOTION[idx % STEP_ICON_MOTION.length]}
                          transition={{
                            duration: 2.6,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: idx * 0.35,
                          }}
                        >
                          <Icon size={16} />
                        </motion.span>
                      </span>
                    </div>
                    <h3 className="text-[17px] font-extrabold text-[#0B0F19] leading-snug mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {step.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: TOOLS YOU'LL MASTER MARQUEE STRIP
      ================================================================ */}
      <section className="py-4 bg-[#EEF0FF]/70 border-b border-[#E2E8F0] overflow-hidden">
        <div className="flex items-center gap-4">
          <div className="hidden sm:flex shrink-0 pl-6">
            <span className="rounded-full border border-[#4353FF]/25 bg-white px-4 py-1.5 text-xs font-extrabold text-[#0B0F19] shadow-2xs whitespace-nowrap">
              tools you&apos;ll master ↓
            </span>
          </div>

          <div className="flex overflow-hidden select-none w-full gap-3">
            <div className="animate-marquee flex gap-3">
              {TOOLS_MASTERED.map((tool) => (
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
              {TOOLS_MASTERED.map((tool) => (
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

      {/* ================================================================
          SECTION 4: WHY ENROLL? (Cobalt #4353FF Showcase + Clean Elevated Cards)
      ================================================================ */}
      <section className="py-16 md:py-22 bg-[#4353FF]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#E0E7FF] block mb-2">
              Why ChyWeb Academy
            </span>
            <h2 className="font-soro-display text-3xl sm:text-[44px] leading-[1.08] !font-normal text-white">
              Why Enroll?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_REASONS.map((reason, idx) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -5 }}
                className="group rounded-2xl border border-white/15 bg-white p-7 shadow-[0_18px_38px_-12px_rgba(11,15,25,0.22)] flex flex-col items-start transition-shadow"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EEF0FF] group-hover:bg-[#4353FF] text-[#4353FF] group-hover:text-white flex items-center justify-center mb-5 transition-colors">
                  <motion.span
                    className="inline-flex"
                    animate={WHY_ICON_MOTION[idx % WHY_ICON_MOTION.length]}
                    transition={{
                      duration: 2.8,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.3,
                    }}
                  >
                    {reason.icon}
                  </motion.span>
                </div>
                <h3 className="text-lg font-extrabold text-[#0B0F19] mb-2">
                  {reason.title}
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed">
                  {reason.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 5: INTERACTIVE COURSE CURRICULUM + TRACK FILTERING & LAB PREVIEWS
      ================================================================ */}
      <section id="curriculum" className="py-16 md:py-22 bg-[#F7F9FF] border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4353FF]/25 bg-[#EEF0FF] px-3.5 py-1 text-xs font-bold text-[#4353FF]">
              10 Core Modules · AI-Integrated
            </span>

            <h2 className="mt-3.5 font-soro-display text-[34px] sm:text-[44px] leading-[1.08] tracking-normal !font-normal text-[#0B0F19]">
              Course{" "}
              <span className="underline decoration-[#4353FF]/50 decoration-4 underline-offset-8">
                Curriculum
              </span>
            </h2>

            <p className="mt-2.5 text-base text-[#475569]">
              Filter by learning track or inspect any module and click a lab badge to preview what
              you build.
            </p>
          </div>

          {/* Track Filter Bar + Metrics + Expand All */}
          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-white border border-[#E2E8F0] shadow-2xs w-fit">
              {[
                { key: "all" as const, label: "Masterclass (All 10)" },
                { key: "seo" as const, label: "SEO Focus (Mod 02, 03, 09)" },
                { key: "ads" as const, label: "Paid Ads Focus (Mod 05, 08, 09)" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleTrackFilterChange(tab.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    trackFilter === tab.key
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
              className="text-xs font-extrabold text-[#4353FF] hover:underline cursor-pointer w-fit"
            >
              {expandAllModules
                ? "Collapse modules"
                : `Expand all ${visibleModules.length} visible modules`}
            </button>
          </div>

          <div className="mb-7 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1 text-xs font-bold text-[#0B0F19]">
              <BookOpen size={13} className="text-[#4353FF]" />
              <span>{totalTopicsCount} lessons total</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1 text-xs font-bold text-[#0B0F19]">
              <Rocket size={13} className="text-[#4353FF]" />
              <span>10 practical labs</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1 text-xs font-bold text-[#0B0F19]">
              <Sparkles size={13} className="text-[#4353FF]" />
              <span>Click any Play Lab for deliverables</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1 text-xs font-bold text-[#0B0F19]">
              <Award size={13} className="text-[#059669]" />
              <span>Verified certificate</span>
            </span>
          </div>

          <div id="modules" className="space-y-3">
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
                        {mod.topics.length} lessons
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
                                End-of-module practical deliverable
                              </span>
                              <span className="text-sm font-semibold text-[#0B0F19] leading-snug block">
                                {mod.project}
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
          SECTION 6: COMPACT ALTERNATING INSTRUCTORS (David Left + Stephen Right)
      ================================================================ */}
      <section id="instructors" className="py-10 md:py-14 bg-[#ECFDF5]/65 border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
          {/* Instructor 1: Oko David (Image LEFT) */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center"
          >
            <div className="md:col-span-4 flex flex-col items-center">
              <div className="relative group">
                <span className="-top-2.5 left-3 absolute z-20 rounded-full border border-[#4353FF]/30 bg-[#4353FF] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                  Lead Instructor
                </span>
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-[22px] overflow-hidden border border-[#CBD5E1] bg-white shadow-[0_14px_32px_-12px_rgba(11,15,25,0.18)] group-hover:scale-[1.02] transition-transform duration-300">
                  <Image
                    src="/images/oko-david-headshot.webp"
                    alt="Oko David — Lead Digital Marketing, SEO & Paid Ads Instructor"
                    fill
                    unoptimized
                    sizes="208px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="md:col-span-8">
              <h2 className="font-soro-display text-2xl sm:text-[34px] leading-[1.1] !font-normal text-[#0B0F19]">
                Hi, I&apos;m <span className="text-[#4353FF]">Oko David.</span>
              </h2>
              <p className="mt-1 text-sm font-bold text-[#059669]">
                Lead Digital Marketing, SEO &amp; Paid Ads Instructor
              </p>
              <p className="mt-2.5 text-sm text-[#334155] leading-relaxed">
                With over 7+ years helping Nigerian and international brands grow organic traffic,
                lower cost per lead, and scale profitable ad accounts, I lead Modules 01–06 &amp;
                09–10 — teaching practical SEO, Google &amp; AI Search (GEO), Copywriting, Meta
                Ads, and client retainer pitching.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {[
                  "Leads: SEO, Paid Ads & Strategy",
                  "Copywriting & Funnels",
                  "1.88M+ Search Impressions",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#CBD5E1] bg-white px-3 py-0.5 text-[11px] font-bold text-[#0B0F19]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Instructor 2: Stephen Odido (Text LEFT, Image RIGHT) */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="pt-8 border-t border-[#0B0F19]/10 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center"
          >
            <div className="md:col-span-8 order-2 md:order-1">
              <h2 className="font-soro-display text-2xl sm:text-[34px] leading-[1.1] !font-normal text-[#0B0F19]">
                Hi, I&apos;m <span className="text-[#4353FF]">Stephen Odido.</span>
              </h2>
              <p className="mt-1 text-sm font-bold text-[#059669]">
                Web Design, Conversion Funnels &amp; AI Marketing Instructor
              </p>
              <p className="mt-2.5 text-sm text-[#334155] leading-relaxed">
                As lead web &amp; product architect behind live Nigerian client systems, I teach
                how high-converting digital campaigns come together technically — covering WordPress
                website &amp; landing page builds (Module 08), AI marketing workflows (Module 07),
                WhatsApp automation, and conversion tracking.
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {[
                  "Leads: WordPress, AI & Tracking",
                  "Conversion Funnel Builds",
                  "Pixel & Lead Automation",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#CBD5E1] bg-white px-3 py-0.5 text-[11px] font-bold text-[#0B0F19]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href="/enroll"
                  prefetch={false}
                  className="soro-primary-pill inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-bold text-white"
                >
                  <span>Enroll Now</span>
                  <ArrowRight size={14} />
                </Link>
                <a
                  href={syllabusWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0B0F19] transition-colors"
                >
                  <MessageCircle size={14} className="text-[#4353FF]" />
                  <span>Ask about syllabus</span>
                </a>
              </div>
            </div>

            <div className="md:col-span-4 order-1 md:order-2 flex flex-col items-center">
              <div className="relative group">
                <span className="-top-2.5 right-3 absolute z-20 rounded-full border border-[#0B0F19]/20 bg-[#0B0F19] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                  Co-Instructor
                </span>
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-[22px] overflow-hidden border border-[#CBD5E1] bg-white shadow-[0_14px_32px_-12px_rgba(11,15,25,0.18)] group-hover:scale-[1.02] transition-transform duration-300">
                  <Image
                    src="/images/stephen-odido-headshot.webp"
                    alt="Stephen Odido — Web Design, Conversion Funnels & AI Marketing Instructor"
                    fill
                    unoptimized
                    sizes="208px"
                    className="object-cover object-[50%_15%] scale-[1.12]"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          SECTION 7: OUTCOME-DRIVEN GRADUATE REVIEWS CAROUSEL
      ================================================================ */}
      <section id="reviews" className="py-14 md:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block rounded-full border border-[#4353FF]/25 bg-[#EEF0FF] px-3.5 py-1 text-xs font-extrabold text-[#4353FF] mb-3.5">
            Verified Outcomes · 4.9 / 5 Rating
          </span>
          <h2 className="font-soro-display text-3xl sm:text-[42px] leading-[1.1] !font-normal text-[#0B0F19]">
            Don&apos;t take our{" "}
            <span className="underline decoration-[#4353FF]/50 decoration-4 underline-offset-8">
              word
            </span>{" "}
            for it.
          </h2>
          <p className="mt-2.5 text-base font-medium text-[#475569]">
            10,000+ trained · Real graduates applying ChyWeb workflows cleanly
          </p>

          {/* Elevated Animated Review Card */}
          <div className="mt-9 relative max-w-xl mx-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeReview.name}
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -18 }}
                transition={{ duration: 0.22, ease: "easeOut" }}
                className="rounded-3xl border border-[#E2E8F0] bg-[#F8FAFF] p-7 sm:p-9 text-left shadow-[0_20px_45px_-16px_rgba(11,15,25,0.12)]"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1 text-[#F59E0B]">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <motion.span
                        key={i}
                        initial={{ scale: 0.85, opacity: 0.6 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: i * 0.05 }}
                        className="inline-flex"
                      >
                        <Star size={15} fill="currentColor" />
                      </motion.span>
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
              onClick={prevReview}
              aria-label="Previous review"
              className="hidden sm:flex absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border border-[#E2E8F0] bg-white hover:border-[#4353FF] hover:text-[#4353FF] items-center justify-center shadow-sm cursor-pointer transition-colors"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={nextReview}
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
          SECTION 8: NUMBERED ACCORDION FAQ ("Questions? Answers.")
      ================================================================ */}
      <section id="faq" className="py-14 md:py-20 bg-[#F7F9FF] border-b border-[#E2E8F0]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10">
            <span className="inline-block rounded-full border border-[#4353FF]/25 bg-white px-3.5 py-1 text-xs font-extrabold text-[#4353FF] mb-3.5">
              FAQ
            </span>
            <h2 className="font-soro-display text-3xl sm:text-[42px] leading-[1.1] !font-normal text-[#0B0F19]">
              Questions?{" "}
              <span className="underline decoration-[#4353FF]/50 decoration-4 underline-offset-8">
                Answers.
              </span>
            </h2>
            <p className="mt-2.5 text-base text-[#475569]">
              Everything you need to know before joining the next cohort
            </p>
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
                          {faq.a}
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
          SECTION 9: HIGH-TRUST TUITION & CHECKOUT SECTION (#0B0F19 Obsidian)
      ================================================================ */}
      <section id="enroll" className="py-18 md:py-24 bg-[#0B0F19] text-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-bold text-[#93A4FF] mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
            <span>Cohort Registration Live</span>
          </span>

          <h2 className="font-soro-display text-3xl sm:text-5xl leading-[1.1] !font-normal text-white">
            Ready to learn{" "}
            <span className="underline decoration-[#4353FF] decoration-4 underline-offset-8">
              digital marketing?
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-300">
            Select your track below — lock in your seat online or start directly via WhatsApp
          </p>

          {/* Compact Track Switcher */}
          <div className="mt-7 inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-2xl bg-white/10 border border-white/15">
            {TUITION_TRACKS.map((track) => (
              <button
                key={track.id}
                type="button"
                onClick={() => setSelectedTrackId(track.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  selectedTrackId === track.id
                    ? "bg-[#4353FF] text-white shadow-sm"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                {track.id === "masterclass"
                  ? "Masterclass (10 Wks)"
                  : track.id === "seo"
                    ? "SEO Track (5 Wks)"
                    : "Paid Ads (4 Wks)"}
              </button>
            ))}
          </div>

          {/* Upgraded Animated Checkout Card with Checklist + Price Anchor */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTrack.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="mt-6 rounded-3xl border border-white/15 bg-white/5 p-6 sm:p-9 backdrop-blur-xs text-left"
            >
              <div className="flex flex-wrap items-start justify-between gap-3 pb-5 mb-5 border-b border-white/15">
                <div>
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#93A4FF]">
                    {activeTrack.tag}
                  </div>
                  <h3 className="text-xl font-extrabold text-white mt-0.5">
                    {activeTrack.name}
                  </h3>
                  <span className="inline-block mt-2 rounded-md bg-[#10B981]/15 border border-[#10B981]/30 px-2.5 py-0.5 text-[11px] font-bold text-[#6EE7B7]">
                    {activeTrack.valueAnchor}
                  </span>
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white tabular-nums">
                  {activeTrack.price}
                </div>
              </div>

              <p className="text-xs sm:text-sm text-slate-300 mb-5">
                {activeTrack.sub}
              </p>

              {/* 4-Bullet Track Deliverables Checklist */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-7">
                {activeTrack.included.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-200">
                    <Check size={15} className="text-[#10B981] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col sm:flex-row gap-3">
                <Link
                  href="/enroll"
                  prefetch={false}
                  className="group flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#4353FF] hover:bg-[#3242EE] px-7 py-3.5 text-sm font-extrabold text-white shadow-lg transition-colors"
                >
                  <span>Claim my seat — {activeTrack.price}</span>
                  <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href={whatsappEnrollUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 hover:bg-white/20 px-6 py-3.5 text-sm font-bold text-white transition-colors"
                >
                  <MessageCircle size={15} />
                  <span>WhatsApp Admissions</span>
                </a>
              </div>

              {/* Trust & Installment Reassurance */}
              <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-center sm:justify-between gap-2 text-[11px] text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <motion.span
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 2.4, repeat: Infinity }}
                    className="inline-flex"
                  >
                    <ShieldCheck size={13} className="text-[#10B981]" />
                  </motion.span>
                  <span>Pay in full or 2 flexible installments</span>
                </span>
                <span>
                  Lagos Campus: {CHYWEB_LOCATION.shortAddress} · Desk: 0906 762 3555
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ================================================================
          SCROLL-TRIGGERED STICKY ENROLLMENT BAR
      ================================================================ */}
      <AnimatePresence>
        {showStickyBar && !dismissSticky && (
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
                  Cohort Open · Online &amp; Lagos
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-white truncate">
                  Digital Marketing Mastery · From ₦80k
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <Link
                  href="/enroll"
                  prefetch={false}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#4353FF] hover:bg-[#3242EE] px-4 py-2 text-xs font-bold text-white transition-colors"
                >
                  <span>Enroll Now</span>
                  <ArrowRight size={13} />
                </Link>
                <a
                  href={whatsappEnrollUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Chat on WhatsApp"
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
