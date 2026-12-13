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
  Code2,
  Cpu,
  Layers,
  MapPin,
  Maximize2,
  MessageCircle,
  Play,
  Rocket,
  ShieldCheck,
  Sparkles,
  Star,
  UserCheck,
  X,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { CHYWEB_LOCATION } from "@/lib/location";
import { sendFormNotification } from "@/lib/notify";

type TrackFilter = "all" | "frontend" | "fullstack";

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
  assignment: string;
}

const MODULES: CurriculumModule[] = [
  {
    num: "01",
    label: "Module 01",
    title: "Introduction to Modern Web Design",
    desc: "Understand web architecture, domains, hosting, frontend vs backend, and ChyWeb Digital's AI-powered workflow.",
    tracks: ["all", "frontend"],
    topics: [
      { title: "Introduction to the web design industry" },
      { title: "Web design versus web development" },
      { title: "How the internet and websites work" },
      { title: "Domains, DNS, hosting, servers and browsers" },
      { title: "Frontend versus backend" },
      { title: "Website categories and business applications" },
      {
        title: "Understanding professional website development workflows",
        badge: "Core Lab",
        preview:
          "Analyse three professional websites and map their navigation, design system, functionality, and target audience.",
      },
      { title: "Introduction to AI-powered website development" },
      {
        title: "Introduction to the course technology stack",
        badge: "Stack Overview",
        preview:
          "Connect ChatGPT, Google Antigravity IDE, HTML5/CSS3/JS, Git/GitHub, Vercel & Supabase in one workflow.",
      },
    ],
    project:
      "Analyse three professional websites and identify their structure, navigation, design system, functionality and target audience.",
    assignment:
      "Create a website analysis report and select a business for a website project.",
  },
  {
    num: "02",
    label: "Module 02",
    title: "UI/UX Design, Research and Website Planning",
    desc: "Plan conversion-driven user journeys, personas, sitemaps, wireframes, and mobile-first interfaces before writing code.",
    tracks: ["all", "frontend"],
    topics: [
      { title: "UI and UX fundamentals" },
      { title: "User research and customer personas" },
      { title: "Client requirements gathering & competitor website analysis" },
      {
        title: "Website sitemaps, information architecture & page hierarchy",
        badge: "Framework",
        preview:
          "Map clear page hierarchy and navigation flows for a clinic, hotel, spa, or professional service business.",
      },
      { title: "User journeys, conversion pathways & content planning" },
      {
        title: "Wireframing & website navigation",
        badge: "Core Lab",
        preview:
          "Plan a complete homepage wireframe focusing on conversion flow, visual spacing, and alignment.",
      },
      { title: "Visual hierarchy, spacing, alignment & mobile-first design" },
      { title: "Design references and inspiration" },
    ],
    project:
      "Plan a complete website for a dental clinic, hotel, spa or professional service company.",
    assignment: "Create a website brief, sitemap and homepage wireframe.",
  },
  {
    num: "03",
    label: "Module 03",
    title: "AI-Assisted Web Design and Prompt Engineering",
    desc: "Engineer structured technical prompts in ChatGPT and Antigravity IDE while preventing unintended regressions and inspecting generated code.",
    tracks: ["all", "frontend"],
    topics: [
      { title: "Introduction to ChatGPT for web development" },
      { title: "Understanding AI coding assistants & effective prompt engineering" },
      {
        title: "Writing detailed website development instructions & technical briefs",
        badge: "AI Workflow",
        preview:
          "Convert raw business requirements into structured technical briefs that eliminate vague AI outputs.",
      },
      { title: "Using screenshots and visual references" },
      { title: "Generating website copy, content, structures and components" },
      { title: "Breaking projects into manageable tasks" },
      {
        title: "Understanding AI-generated code & iterative prompting",
        badge: "Core Lab",
        preview:
          "Inspect generated markup line-by-line, run controlled visual modifications, and debug broken sections.",
      },
      { title: "Controlled design modifications, debugging & troubleshooting" },
      { title: "Preventing unintended changes to existing projects" },
    ],
    project:
      "Create a complete development brief and prompt package for a five-page website, then implement it using Antigravity.",
    assignment: "Submit a professional website prompt package.",
  },
  {
    num: "04",
    label: "Module 04",
    title: "Frontend Development With Antigravity IDE",
    desc: "Build multi-page websites using Antigravity IDE, semantic HTML5, CSS3, JavaScript, and reusable section components.",
    tracks: ["all", "frontend"],
    topics: [
      { title: "Setting up Antigravity IDE, interface & project folders" },
      {
        title: "HTML fundamentals, CSS fundamentals & JavaScript fundamentals",
        badge: "Core Lab",
        preview:
          "Inspect project folders/files and structure clean HTML, CSS, and JS architecture inside Antigravity IDE.",
      },
      { title: "Reusable sections: navigation bars, hero sections & service grids" },
      { title: "Feature grids, testimonials, FAQs, contact sections & footers" },
      { title: "Images, icons & multi-page website structures" },
      {
        title: "Live preview and development workflow",
        badge: "Live Lab",
        preview:
          "Assemble a complete 5-page business website with working local previews and clean asset paths.",
      },
    ],
    project: "Build a complete five-page business website.",
    assignment: "Submit a working business website.",
  },
  {
    num: "05",
    label: "Module 05",
    title: "Advanced UI Design, Responsiveness and Animations",
    desc: "Transform layouts with crisp typography, colour systems, CSS Flexbox & Grid, animations, accessibility, and multi-device polish.",
    tracks: ["all", "frontend"],
    topics: [
      { title: "Professional typography, colour systems & branding" },
      {
        title: "CSS Flexbox, CSS Grid & responsive layouts (desktop, tablet, mobile)",
        badge: "Live Lab",
        preview:
          "Engineer responsive Flexbox/Grid sections with zero horizontal overflow across desktop, tablet, and mobile.",
      },
      { title: "Mobile navigation, image optimisation & cropping" },
      {
        title: "Animations, transitions, hover effects & scroll micro-interactions",
        badge: "Core Lab",
        preview:
          "Add restrained scroll reveals, hover states, and polished buttons/cards that elevate perceived craft.",
      },
      { title: "Professional cards, buttons, layouts & design consistency" },
      { title: "Accessibility fundamentals & visual quality control" },
    ],
    project: "Transform a basic business website into a premium, responsive website.",
    assignment: "Submit desktop and mobile versions.",
  },
  {
    num: "06",
    label: "Module 06",
    title: "JavaScript, Interactivity and Website Functionality",
    desc: "Bring interfaces alive with DOM manipulation, interactive navigation, validation, filtering, booking flows, WhatsApp & API calls.",
    tracks: ["all", "fullstack"],
    topics: [
      { title: "JavaScript fundamentals: variables, functions, conditions & events" },
      {
        title: "DOM manipulation, interactive navigation & dropdown menus",
        badge: "Core Lab",
        preview:
          "Wire dynamic dropdowns, mobile drawers, and live filter states with clean JavaScript event handlers.",
      },
      { title: "Form validation, search, filtering, accordions & FAQs" },
      { title: "Image sliders, galleries, modals and popups" },
      {
        title: "Booking forms, WhatsApp integration & email enquiry workflows",
        badge: "Live Lab",
        preview:
          "Build an interactive booking or enquiry system with client-side validation and WhatsApp routing.",
      },
      { title: "API fundamentals & frontend-to-backend communication" },
    ],
    project: "Build an interactive booking or enquiry system.",
    assignment: "Add at least five functional interactive features to an existing website.",
  },
  {
    num: "07",
    label: "Module 07",
    title: "Backend Development, Databases and Authentication",
    desc: "Connect frontend apps to Supabase Postgres databases, CRUD workflows, authentication, admin dashboards, and Row Level Security.",
    tracks: ["all", "fullstack"],
    topics: [
      { title: "Frontend and backend architecture & database fundamentals" },
      { title: "Tables, records, relationships & Supabase project setup" },
      {
        title: "Connecting websites to databases & CRUD operations",
        badge: "Live Lab",
        preview:
          "Create booking tables in Supabase and wire form submissions directly to live database reads/writes.",
      },
      {
        title: "User registration, login, authentication & user roles",
        badge: "Live Lab",
        preview:
          "Implement session-protected admin login for managing bookings and client submissions safely.",
      },
      { title: "Admin dashboards & saving/retrieving form submissions" },
      { title: "Row Level Security (RLS), environment variables & API key protection" },
      { title: "Database troubleshooting" },
    ],
    project:
      "Build an appointment management application with database-backed bookings, authentication and an admin dashboard.",
    assignment: "Submit a functional database-powered web application.",
  },
  {
    num: "08",
    label: "Module 08",
    title: "GitHub, Deployment, Hosting and Domains",
    desc: "Master Git version control, GitHub workflows, Vercel automatic deployments, production builds, custom domains, DNS & SSL.",
    tracks: ["all", "fullstack"],
    topics: [
      { title: "Website hosting, deployment & introduction to Git" },
      {
        title: "GitHub repositories, commits, pushes, pulls & version control",
        badge: "Core Lab",
        preview:
          "Connect Antigravity IDE to GitHub, manage clean commits, and recover safely using version control.",
      },
      {
        title: "Vercel deployment, GitHub auto-deploys & preview deployments",
        badge: "Live Lab",
        preview:
          "Connect a GitHub repository to Vercel, configure environment variables, and ship a production build.",
      },
      { title: "Production builds, build errors & troubleshooting" },
      { title: "Custom domain configuration, DNS records & SSL / HTTPS" },
      { title: "Managing production environment variables" },
    ],
    project:
      "Deploy a completed website through GitHub and Vercel and connect a custom domain.",
    assignment: "Submit a working public website URL.",
  },
  {
    num: "09",
    label: "Module 09",
    title: "Website Optimisation, SEO, Security and Quality Assurance",
    desc: "Audit live websites for speed, Core Web Vitals, technical SEO, Google Search Console, GA4 analytics, accessibility & security.",
    tracks: ["all", "fullstack"],
    topics: [
      { title: "Cross-browser testing, responsive testing & website QA" },
      {
        title: "Website speed, image compression & Core Web Vitals",
        badge: "Core Lab",
        preview:
          "Audit image sizes, loading priorities, and layout shift to bring mobile performance scores into green.",
      },
      {
        title: "Technical SEO: meta tags, heading hierarchy, semantic HTML & URLs",
        badge: "Live Lab",
        preview:
          "Verify internal links, XML sitemaps, robots.txt, Google Search Console & GA4 telemetry setup.",
      },
      { title: "XML sitemaps, robots.txt, Search Console & Google Analytics" },
      { title: "Contact form testing, accessibility & website security" },
      { title: "Broken links, error handling, maintenance & backups" },
    ],
    project: "Conduct a comprehensive website audit and correct identified issues.",
    assignment:
      "Submit a website audit report with screenshots and documented improvements.",
  },
  {
    num: "10",
    label: "Module 10",
    title: "Professional Projects, Portfolio and Freelancing",
    desc: "Launch profitable agency & freelance operations—pricing quotations, proposals, case studies, handover, retainers & capstone defence.",
    tracks: ["all", "fullstack"],
    topics: [
      { title: "Website design business models & profitable niches" },
      { title: "Finding potential clients, communication & client briefing" },
      {
        title: "Website proposals, pricing, quotations & managing revisions",
        badge: "Framework",
        preview:
          "Draft a fixed-scope client proposal, NGN/USD quotation, timeline, and revision policy.",
      },
      { title: "Project timelines, onboarding, handover & maintenance retainers" },
      { title: "Portfolio development & website case studies" },
      {
        title: "Client project presentation & final capstone defence",
        badge: "Capstone",
        preview:
          "Present your deployed capstone application as a client-ready pitch covering architecture, UX & ROI.",
      },
    ],
    project:
      "Present a completed capstone project as a professional client presentation.",
    assignment:
      "Submit a portfolio, project proposal, quotation and final website presentation.",
  },
];

const HERO_STATS = [
  { label: "Duration", value: "10 Weeks" },
  { label: "Level", value: "Beginner–Interm." },
  { label: "Projects", value: "4 Real Builds" },
  { label: "Class Format", value: "Virtual & Physical Class" },
];

const WHY_PILLARS = [
  {
    tag: "UI/UX & Frontend",
    title: "Modern Architecture & Styling",
    desc: "Master wireframing, visual hierarchy, semantic HTML5, Flexbox/Grid CSS3, JavaScript interactivity, and mobile-first UX.",
    icon: Code2,
    bg: "bg-[#F8FAFF]",
    iconClass: "bg-[#EEF0FF] text-[#4353FF]",
  },
  {
    tag: "AI Engineering",
    title: "ChatGPT + Antigravity IDE",
    desc: "Turn business briefs into structured code inside Google Antigravity IDE while inspecting, debugging, and owning every line.",
    icon: Sparkles,
    bg: "bg-[#ECFDF5]/60",
    iconClass: "bg-[#ECFDF5] text-[#059669]",
  },
  {
    tag: "Full-Stack Launch",
    title: "Supabase, GitHub & Vercel",
    desc: "Build real authentication, Postgres booking dashboards, custom DNS/SSL domains, and launch fast sites ready to bill ₦350k+.",
    icon: Cpu,
    bg: "bg-[#F8FAFF]",
    iconClass: "bg-[#0B0F19] text-white",
  },
];

const DOES_THIS_SOUND_LIKE_YOU = [
  "You watch coding or WordPress tutorials on YouTube but still can't ship a live client site",
  "Your pages break on mobile phones or score poorly on PageSpeed & Core Web Vitals",
  "You want to master AI-assisted web development cleanly without blindly copy-pasting broken code",
  "You've taken theory classes that never covered GitHub, Vercel, custom domains, or Supabase backends",
  "You are a business owner who wants to build & manage modern conversion websites in-house",
  "You want to add full-stack interactive websites, booking apps & SEO to charge higher rates",
  "You want a verified portfolio with 4 deployed projects to land Nigerian or remote international clients",
];

const TOOL_CATEGORIES = [
  {
    title: "AI & Planning",
    accent: "text-[#4353FF]",
    tools: [
      "ChatGPT",
      "Google Antigravity IDE",
      "Prompt Engineering",
      "UI/UX Wireframing",
      "Chrome DevTools",
    ],
  },
  {
    title: "Frontend & Version Control",
    accent: "text-[#059669]",
    tools: [
      "HTML5",
      "CSS3 (Flexbox & Grid)",
      "JavaScript",
      "Responsive Design",
      "Git & GitHub",
    ],
  },
  {
    title: "Backend, Cloud & QA",
    accent: "text-[#7C3AED]",
    tools: [
      "Supabase (Postgres & Auth)",
      "Vercel",
      "DNS & SSL Domains",
      "Core Web Vitals",
      "Search Console & GA4",
    ],
  },
];

const MARQUEE_TOOLS = [
  { badge: "AG", name: "Google Antigravity IDE", color: "bg-[#4353FF]" },
  { badge: "AI", name: "ChatGPT Prompting", color: "bg-[#7C3AED]" },
  { badge: "H5", name: "HTML5 & CSS3 Grid", color: "bg-[#EA580C]" },
  { badge: "JS", name: "JavaScript Interactivity", color: "bg-[#F59E0B]" },
  { badge: "SB", name: "Supabase Auth & DB", color: "bg-[#059669]" },
  { badge: "GH", name: "Git & GitHub", color: "bg-[#0B0F19]" },
  { badge: "VC", name: "Vercel Deployment", color: "bg-[#0284C7]" },
  { badge: "CW", name: "Core Web Vitals & SEO", color: "bg-[#10B981]" },
];

const TRAINER_STATS = [
  { value: "7+ Yrs", label: "Web & Product Engineering" },
  { value: "45+", label: "Client Systems Built" },
  { value: "4", label: "Mandatory Live Projects" },
  { value: "98/100", label: "Target Core Web Vitals" },
];

const WEB_RESULTS_GALLERY = [
  {
    id: "marsan",
    src: "/images/work/marsan-desktop.webp",
    tag: "Corporate B2B Website",
    title: "Marsan Bespoke Joinery · Desktop + Mobile",
    subtitle: "marsandbespokejoinery.com · Architecture & Joinery",
    caption:
      "Bespoke responsive showroom built for high-ticket residential leads—generating 1.16K organic clicks and 220K+ reach.",
  },
  {
    id: "aitoolshaven",
    src: "/images/work/aitoolshaven-desktop.webp",
    tag: "Full-Stack Directory App",
    title: "AI Tools Haven · 1,200+ Tool Pages",
    subtitle: "aitoolshaven.com · Dynamic Filter & Search UX",
    caption:
      "Programmatic SaaS directory with structured categories, comparison views, database filtering, and fast Google indexing.",
  },
  {
    id: "ecommerce-checkout",
    src: "/images/ecommerce_real_checkout.jpg",
    tag: "Naira Checkout Flow",
    title: "Conversion Storefront & Booking Flows",
    subtitle: "Paystack · Bank Transfer · Mobile First UX",
    caption:
      "Low-friction mobile ordering and appointment confirmation experiences designed specifically for Nigerian buyers.",
  },
  {
    id: "marsan-services",
    src: "/images/work/marsan-services.webp",
    tag: "Service Grid & Lead UI",
    title: "Conversion Service Sections & Inquiry Paths",
    subtitle: "Clean Typography · Responsive Cards · Fast Load",
    caption:
      "Component-driven service architecture engineered for visual clarity, scannable hierarchy, and instant WhatsApp routing.",
  },
];

const REVIEWS = [
  {
    quote:
      "Before ChyWeb Academy I struggled with messy layouts that broke on mobile. Learning clean design grids, JavaScript interactivity, and deployment helped me deliver my first ₦400,000 corporate website right after cohort graduation.",
    name: "Damilola Adeyemi",
    role: "Web Designer & Developer · Lagos",
    outcome: "Closed First ₦400k Client Site",
    initials: "DA",
  },
  {
    quote:
      "Understanding Supabase databases, GitHub workflows, and Vercel deployments gave me massive confidence. I moved from basic static templates to shipping interactive client booking apps.",
    name: "Chinedu Eze",
    role: "Full-Stack Freelancer · Abuja",
    outcome: "Launched 4 Client Builds",
    initials: "CE",
  },
  {
    quote:
      "Stephen's engineering critiques and David's proposal/pricing playbook showed me how to use AI tools responsibly—inspecting the code, passing Core Web Vitals, and pitching local and remote clients.",
    name: "Zainab Bello",
    role: "Agency Web Developer",
    outcome: "Hired at Lagos Digital Studio",
    initials: "ZB",
  },
];

const PLANS = [
  {
    id: "Online Live Cohort" as const,
    planLabel: "AI-Powered Web Design · Online Live Cohort",
    shortLabel: "Online Live · ₦120,000",
    price: "₦120,000",
    installment: "or 2 × ₦60,000 installments",
    duration: "10 weeks",
    badge: "Most Popular · 10 Modules",
    recommended: false,
    cta: "Enroll in Live Cohort · ₦120k",
    features: [
      "All 10 AI-Powered Web Design & Dev modules",
      "ChatGPT, Antigravity IDE, HTML/CSS/JS & Supabase",
      "GitHub version control & live Vercel deployments",
      "4 mandatory portfolio projects + weekly code reviews",
      "Pay in full or 2 flexible installments",
      "Verified Certificate upon 70%+ capstone pass",
    ],
  },
  {
    id: "Lagos Hybrid Studio" as const,
    planLabel: "Lagos Hybrid + Digital Marketing Combo",
    shortLabel: "Hybrid / Combo · ₦150,000",
    price: "₦150,000",
    installment: "or 2 × ₦75,000 installments",
    duration: "10 weeks",
    badge: "RECOMMENDED · SAVE ₦30K+",
    recommended: true,
    cta: "Enroll in Combo / Hybrid · ₦150k",
    features: [
      "Full 10-week Web Design & Development track",
      "Plus Google SEO, Maps, AEO/GEO & Paid Ads mastery",
      "Lagos in-person studio critique + live online sessions",
      "Priority database & Supabase booking app mentorship",
      "Agency client proposal & NGN/USD pricing templates",
      "Dual capability: build websites AND drive client traffic",
    ],
  },
  {
    id: "Corporate Team" as const,
    planLabel: "Corporate Web & AI Engineering · Teams",
    shortLabel: "Corporate · ₦350,000",
    price: "₦350,000",
    installment: "customized team billing",
    duration: "customized",
    badge: "For Teams & Agencies",
    recommended: false,
    cta: "Book Corporate Team Training · ₦350k",
    features: [
      "On-site Lagos or private online team training",
      "Customized curriculum around your company tech stack",
      "Hands-on Antigravity IDE & AI workflow workshops",
      "Live company website & Core Web Vitals QA audit",
      "Reusable team SOPs, prompt playbooks & templates",
      "Certificates & assessment scoring for every participant",
    ],
  },
];

type PlanType = (typeof PLANS)[number]["id"];

const FAQS = [
  {
    q: "Do I need prior coding experience to join Web Design Training?",
    a: "No prior coding experience is needed. The programme starts from beginner fundamentals in Week 1—how the web works, HTML5, CSS3, and UI/UX planning—and progresses step by step into JavaScript, Supabase, GitHub, and Vercel.",
  },
  {
    q: "What tools will I learn to build websites with?",
    a: "You master the 8-tool modern workflow: ChatGPT, Google Antigravity IDE, HTML5, CSS3 (Flexbox & Grid), JavaScript, Git & GitHub, Vercel deployment, and Supabase (Postgres databases, authentication & admin dashboards).",
  },
  {
    q: "Will I build real websites and graduate with a portfolio?",
    a: "Yes. Students complete four mandatory live projects: a Business Landing Page, a 5+ Page Multi-Page Website, a Supabase-backed Booking/Appointment Web App, and an independently deployed Final Capstone defended live.",
  },
  {
    q: "How are classes delivered and how is certification graded?",
    a: `Classes run across 10 practical weeks—online live across Nigeria or via Lagos hybrid sessions at ${CHYWEB_LOCATION.fullAddress}. Passing score is 70% across weekly assignments, 4 practical projects, and your capstone defence (70–79% Credit, 80–89% Excellent, 90–100% Distinction).`,
  },
  {
    q: "How much is tuition and can I pay in installments?",
    a: "Tuition for the 10-week AI-Powered Web Design & Development cohort is ₦120,000 (payable in full or in 2 flexible ₦60,000 installments). You can also bundle SEO & Paid Growth for ₦150,000 or book Corporate Team training at ₦350,000.",
  },
  {
    q: "I have another question about the cohort or curriculum",
    a: "Message our admissions desk on WhatsApp at 0906 762 3555 and we will guide you on the right plan and upcoming cohort schedule.",
    hasWhatsApp: true,
  },
];

export default function WebDesignTrainingClient() {
  const [trackFilter, setTrackFilter] = useState<TrackFilter>("all");
  const [openModuleIdx, setOpenModuleIdx] = useState<number | null>(0);
  const [expandAllModules, setExpandAllModules] = useState(false);
  const [openPreviewKey, setOpenPreviewKey] = useState<string | null>(null);

  const [lightboxResult, setLightboxResult] = useState<
    (typeof WEB_RESULTS_GALLERY)[number] | null
  >(null);

  const [reviewIdx, setReviewIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  const [selectedPlan, setSelectedPlan] = useState<PlanType>("Online Live Cohort");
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
    const onScroll = () => setShowStickyBar(window.scrollY > 750);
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
    trackFilter === "all"
      ? MODULES
      : MODULES.filter((m) => m.tracks.includes(trackFilter));

  const totalTopicsCount = MODULES.reduce((acc, m) => acc + m.topics.length, 0);

  const activePlanObj =
    PLANS.find((p) => p.id === selectedPlan) ?? PLANS[0];

  const whatsappBaseUrl = "https://wa.me/2349067623555";
  const whatsappHeroUrl = `${whatsappBaseUrl}?text=${encodeURIComponent(
    "Hello Stephen & Oko David, I want to enroll in the 10-Week AI-Powered Web Design & Development Training at ChyWeb Academy."
  )}`;
  const whatsappSelectedUrl = `${whatsappBaseUrl}?text=${encodeURIComponent(
    `Hello Stephen & Oko David, I want to enroll in ${activePlanObj.planLabel} (${activePlanObj.price}) at ChyWeb Academy.`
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
      const subject = `[Web Design Training] ${activePlanObj.planLabel} (${activePlanObj.price})`;
      const messageBody = `Plan: ${selectedPlan}\nTrack: 10-Week AI-Powered Web Design\nCohort: Friday, Jan 29, 2027\nWhatsApp: ${formState.whatsapp.trim()}`;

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
          courseOrService: `AI-Powered Web Design Training — ${activePlanObj.planLabel} (${activePlanObj.price})`,
          classFormat: "Virtual & Physical Class",
          message: messageBody,
          page: "/web-design-training-lagos-nigeria",
        }),
      ]);
    } catch {
      // Resilient confirmation fallback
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

  const handleTrackFilterChange = (nextFilter: TrackFilter) => {
    setTrackFilter(nextFilter);
    setOpenModuleIdx(0);
    setExpandAllModules(false);
  };

  const activeReview = REVIEWS[reviewIdx];

  return (
    <div className="min-h-screen bg-[#F7F9FF] text-[#0B0F19]">
      {/* ================================================================
          SECTION 1: COBALT HERO + STATS + FLUSH STUDIO STAGE
      ================================================================ */}
      <section className="relative pt-10 pb-0 lg:pt-14 bg-[#4353FF] text-white overflow-hidden">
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
            <span>10-Week Cohort Starts Friday, Jan 29, 2027 · Limited Seats</span>
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-soro-display text-3xl sm:text-5xl lg:text-[58px] leading-[1.08] tracking-normal !font-normal !text-white mb-4"
          >
            AI-Powered Web Design Training{" "}
            <span className="inline-block rounded-2xl border border-white/25 bg-white/14 px-3.5 py-0.5 text-[#E0E7FF] backdrop-blur-xs mt-1 sm:mt-0">
              Lagos, Nigeria.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="text-base sm:text-lg text-white/90 leading-relaxed mb-5 max-w-2xl"
          >
            Learn UI/UX, ChatGPT, Google Antigravity IDE, HTML5, CSS3, JavaScript, Supabase,
            GitHub &amp; Vercel in 10 hands-on weeks. Build and deploy 4 real client-ready
            websites and web applications—from landing pages to booking apps.
          </motion.p>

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
                SO
              </span>
              <span>Taught by Stephen Odido &amp; Oko David · ChyWeb Digital</span>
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
              <span>Enroll Now · From ₦120k</span>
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

        {/* Flush Hero Studio Browser Stage */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.3 }}
          className="max-w-4xl mx-auto px-4 sm:px-6 mt-9 relative z-10"
        >
          <div className="relative rounded-t-3xl border border-b-0 border-white/20 bg-[#0B0F19] p-2.5 sm:p-3.5 shadow-[0_32px_70px_-15px_rgba(11,15,25,0.5)]">
            <div className="flex items-center justify-between px-3 py-2 border-b border-white/10 mb-2">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]/85" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/85" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]/85" />
                <span className="ml-2 text-[11px] font-semibold text-slate-300 hidden sm:inline">
                  Antigravity IDE + Next.js / HTML5 · Deployed on Vercel
                </span>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/30 px-2.5 py-0.5 text-[10px] font-bold text-[#6EE7B7]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                98/100 Speed · Live SSL
              </span>
            </div>

            <div className="relative aspect-[16/8.2] sm:aspect-[16/7] w-full rounded-xl overflow-hidden bg-slate-900">
              <Image
                src="/images/work/marsan-desktop.webp"
                alt="Responsive desktop website built using ChyWeb Academy design engineering standards"
                fill
                unoptimized
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover object-top"
              />

              <div className="hidden sm:block absolute right-4 bottom-2.5 w-[132px] md:w-[152px] aspect-[9/16] rounded-[20px] border-[3px] border-[#0B0F19] bg-[#0B0F19] shadow-2xl overflow-hidden">
                <Image
                  src="/images/work/marsan-mobile.webp"
                  alt="Mobile responsive preview engineered in Web Design Training"
                  fill
                  unoptimized
                  sizes="152px"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ================================================================
          SECTION 2: WHY LEARN AI-POWERED WEB DESIGN NOW?
      ================================================================ */}
      <section className="py-14 md:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="max-w-xl">
              <span className="inline-block rounded-full border border-[#4353FF]/25 bg-[#EEF0FF] px-3.5 py-1 text-xs font-extrabold text-[#4353FF] mb-3">
                Modern Web Craft · Beginner to Full-Stack
              </span>
              <h2 className="font-soro-display text-3xl sm:text-[42px] leading-[1.08] !font-normal text-[#0B0F19]">
                Why learn AI-powered{" "}
                <span className="underline decoration-[#4353FF]/50 decoration-4 underline-offset-8">
                  web design now?
                </span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                Clients no longer pay for fragile drag-and-drop guesswork. AI accelerates coding—yet
                businesses hire builders who understand UI/UX, inspect code, wire Supabase backends
                and deploy reliably on Vercel.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 shrink-0">
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFF] px-5 py-4">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#4353FF] tabular-nums">
                  4 Projects
                </div>
                <div className="text-xs font-semibold text-[#475569] mt-0.5 max-w-[175px]">
                  Landing page to full Supabase web app deployed live
                </div>
              </div>
              <div className="rounded-2xl border border-[#E2E8F0] bg-[#ECFDF5]/60 px-5 py-4">
                <div className="text-2xl sm:text-3xl font-extrabold text-[#059669] tabular-nums">
                  ₦350k+
                </div>
                <div className="text-xs font-semibold text-[#475569] mt-0.5 max-w-[175px]">
                  Typical Nigerian corporate website scope value
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {WHY_PILLARS.map((pillar, idx) => {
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
              Project-Based Engineering Mentorship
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
            This is a hands-on 10-week studio programme. You build, debug, and deploy 4 real
            projects with weekly feedback—zero blind copy-and-paste.
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: INTERACTIVE 10-WEEK CURRICULUM (MODULES 01–10)
      ================================================================ */}
      <section id="curriculum" className="py-16 md:py-22 bg-[#F7F9FF] border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="mb-7">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#4353FF]/25 bg-[#EEF0FF] px-3.5 py-1 text-xs font-bold text-[#4353FF]">
              10 Core Modules · AI-Powered Programme
            </span>

            <h2 className="mt-3.5 font-soro-display text-[32px] sm:text-[42px] leading-[1.08] tracking-normal !font-normal text-[#0B0F19]">
              What you will learn:{" "}
              <span className="underline decoration-[#4353FF]/50 decoration-4 underline-offset-8">
                10-week live curriculum
              </span>
            </h2>

            <p className="mt-2.5 text-base text-[#475569]">
              Filter by phase or expand any module and click a badge to inspect lab outcomes and
              graded deliverables.
            </p>
          </div>

          <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-white border border-[#E2E8F0] shadow-2xs w-fit">
              {[
                { key: "all" as const, label: "All 10 Modules" },
                { key: "frontend" as const, label: "UI, AI & Frontend (01–05)" },
                { key: "fullstack" as const, label: "JS, Backend & Launch (06–10)" },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleTrackFilterChange(tab.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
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
              <span>{totalTopicsCount} core syllabus lessons</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1 text-xs font-bold text-[#0B0F19]">
              <Rocket size={13} className="text-[#4353FF]" />
              <span>10 practical labs · 4 projects</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1 text-xs font-bold text-[#0B0F19]">
              <Layers size={13} className="text-[#4353FF]" />
              <span>70% passing · Credit / Excellent / Distinction</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white px-3.5 py-1 text-xs font-bold text-[#059669]">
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
                                Practical Lab &amp; Module Assignment
                              </span>
                              <span className="text-sm font-semibold text-[#0B0F19] leading-snug block">
                                Practical: {mod.project}
                              </span>
                              <span className="text-xs font-medium text-[#475569] leading-snug block mt-1">
                                <strong className="text-[#0B0F19]">Assignment:</strong>{" "}
                                {mod.assignment}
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
          SECTION 5: TOOLS YOU WILL USE (MARQUEE + 3 PILLAR CARDS)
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
          SECTION 6: MEET YOUR INSTRUCTORS (#trainer, Mint Surface)
      ================================================================ */}
      <section id="trainer" className="py-14 md:py-18 bg-[#ECFDF5]/65 border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
          {/* Instructor 1: Stephen Odido */}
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
                    src="/images/stephen-odido-headshot.webp"
                    alt="Stephen Odido — Lead Web Engineering & AI Instructor"
                    fill
                    unoptimized
                    sizes="224px"
                    className="object-cover object-[50%_15%] scale-[1.12]"
                  />
                  <span className="top-3 left-3 absolute z-20 rounded-full border border-white/25 bg-[#4353FF]/95 backdrop-blur-md px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                    Lead Web Architect
                  </span>
                </div>
              </div>
            </div>

            <div className="md:col-span-8">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#059669] block mb-1.5">
                Meet Your Instructors
              </span>
              <h2 className="font-soro-display text-2xl sm:text-[36px] leading-[1.1] !font-normal text-[#0B0F19]">
                Stephen Odido ·{" "}
                <span className="text-[#4353FF]">Web Architecture &amp; AI Instructor</span>
              </h2>
              <p className="mt-3 text-sm sm:text-base text-[#334155] leading-relaxed">
                CTO and full-stack architect behind 45+ client platforms across Nigeria and abroad.
                Leads Modules 03–08—teaching prompt engineering in Antigravity IDE, semantic
                HTML5/CSS3/JS, Supabase backends, GitHub workflows, and production Vercel launches.
              </p>

              <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
                {TRAINER_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-xl border border-[#CBD5E1] bg-white px-3.5 py-3 shadow-2xs"
                  >
                    <div className="text-lg font-extrabold text-[#4353FF] tabular-nums">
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

          {/* Instructor 2: Oko David */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="pt-8 border-t border-[#0B0F19]/10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
          >
            <div className="md:col-span-8 order-2 md:order-1">
              <h3 className="font-soro-display text-2xl sm:text-[32px] leading-[1.1] !font-normal text-[#0B0F19]">
                Oko David ·{" "}
                <span className="text-[#4353FF]">UI Strategy, SEO &amp; Client Closing</span>
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#334155] leading-relaxed">
                Growth &amp; SEO strategist with 7+ years scaling organic leads. Leads Modules
                01–02 &amp; 09–10—making sure every website you design ranks cleanly on Google,
                passes technical QA, and closes ₦350k+ local or global retainers.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  "UI Research & Sitemaps",
                  "Technical SEO & Search Console",
                  "Proposals, Pricing & Freelancing",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#CBD5E1] bg-white px-3 py-1 text-[11px] font-bold text-[#0B0F19]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="md:col-span-4 order-1 md:order-2 flex flex-col items-center">
              <div className="relative group">
                <div className="relative w-44 h-44 sm:w-48 sm:h-48 rounded-[22px] overflow-hidden border border-[#CBD5E1] bg-white shadow-[0_18px_38px_-14px_rgba(11,15,25,0.2)] group-hover:scale-[1.02] transition-transform duration-300">
                  <Image
                    src="/images/oko-david-headshot.webp"
                    alt="Oko David — UI Strategy, Technical SEO & Client Acquisition Instructor"
                    fill
                    unoptimized
                    sizes="192px"
                    className="object-cover object-top"
                  />
                  <span className="top-3 right-3 absolute z-20 rounded-full border border-white/20 bg-[#0B0F19]/90 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                    Co-Instructor
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          SECTION 7: REAL WEB DESIGN RESULTS (4 CLICKABLE PROOF SCREENSHOTS)
      ================================================================ */}
      <section className="py-16 md:py-20 bg-white border-b border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#10B981]/30 bg-[#ECFDF5] px-3.5 py-1 text-xs font-bold text-[#059669] mb-3">
                <BarChart3 size={12} />
                <span>Verified Proof · Production Launches</span>
              </span>
              <h2 className="font-soro-display text-3xl sm:text-[42px] leading-[1.08] !font-normal text-[#0B0F19]">
                Real web design{" "}
                <span className="underline decoration-[#4353FF]/50 decoration-4 underline-offset-8">
                  results.
                </span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[#475569] max-w-md">
              Production interfaces we have engineered and launched—click any card to inspect
              layout, hierarchy, and conversion architecture.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {WEB_RESULTS_GALLERY.map((shot, idx) => (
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
                    className="object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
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
                  <h3 className="text-lg font-extrabold text-[#0B0F19] mt-1">{shot.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed mt-1.5">{shot.caption}</p>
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
            Verified Outcomes · Graduates &amp; Builders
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
          SECTION 9: CHOOSE YOUR TRAINING + INLINE REGISTRATION FORM (#enroll)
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
              <span>10-Week Programme · Choose Your Track</span>
            </span>

            <h2 className="font-soro-display text-3xl sm:text-5xl leading-[1.1] !font-normal text-white">
              Choose your training and{" "}
              <span className="underline decoration-[#4353FF] decoration-4 underline-offset-8">
                enroll.
              </span>
            </h2>
            <p className="mt-3 text-sm sm:text-base text-slate-300">
              Select Online Live Cohort (₦120,000), Hybrid + Marketing Combo (₦150,000), or
              Corporate Team Training (₦350,000) below.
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

                    <div className="mt-4 pb-4 mb-5 border-b border-white/15">
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl sm:text-4xl font-extrabold text-white tabular-nums">
                          {plan.price}
                        </span>
                        <span className="text-xs text-slate-400">({plan.duration})</span>
                      </div>
                      <div className="text-[11px] font-semibold text-[#93A4FF] mt-1">
                        {plan.installment}
                      </div>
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
                    Reserve Your Seat · Starts Friday, Jan 29, 2027
                  </span>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white mt-0.5">
                    Complete Your Web Design Registration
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
                    to confirm your payment schedule &amp; Antigravity IDE onboarding via WhatsApp.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <a
                      href={`${whatsappBaseUrl}?text=${encodeURIComponent(
                        `Hello Stephen & Oko David, I just registered on the site.\nName: ${enrolledReceipt.fullName}\nPlan: ${enrolledReceipt.plan}\nEmail: ${enrolledReceipt.email}\nWhatsApp: ${enrolledReceipt.whatsapp}`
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
                        htmlFor="wd-full-name"
                        className="block text-xs font-bold text-slate-200 mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="wd-full-name"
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
                        htmlFor="wd-email"
                        className="block text-xs font-bold text-slate-200 mb-1.5"
                      >
                        Email Address *
                      </label>
                      <input
                        id="wd-email"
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
                        htmlFor="wd-whatsapp"
                        className="block text-xs font-bold text-slate-200 mb-1.5"
                      >
                        WhatsApp Number *
                      </label>
                      <input
                        id="wd-whatsapp"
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
                        htmlFor="wd-plan"
                        className="block text-xs font-bold text-slate-200 mb-1.5"
                      >
                        Plan *
                      </label>
                      <div className="relative">
                        <select
                          id="wd-plan"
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
          IMAGE LIGHTBOX FOR REAL WEB DESIGN RESULTS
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
                  Starts Fri, Jan 29, 2027 · Lagos &amp; Online
                </div>
                <div className="text-xs sm:text-sm font-extrabold text-white truncate">
                  Web Design Training Lagos · ₦120,000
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
