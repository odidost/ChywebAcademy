"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart,
  Check,
  CheckCircle2,
  MapPin,
  Megaphone,
  Sparkles,
} from "lucide-react";
import FaqSection from "@/components/FaqSection";
import { CHYWEB_LOCATION } from "@/lib/location";

const TOPICS = [
  "Search Engine Optimization (SEO) & AI Search (GEO/AEO)",
  "Google Ads (Search & Display Networks)",
  "Meta Advertising (Facebook & Instagram Lead Funnels)",
  "LinkedIn Marketing for High-Ticket B2B Leads",
  "Email Campaign Setup & Automated Sequences",
  "Google Analytics 4 (GA4) Traffic & Attribution",
  "High-Converting Landing Page Copywriting",
  "Affiliate & Partner Campaign Setup",
  "Conversion Rate Optimization (CRO) Rules",
];

const MODULES = [
  {
    num: "Module 01",
    title: "Digital Marketing Foundations & Strategy",
    desc: "Understand marketing ecosystems, customer persona modeling, competitive research, and strategic funnel planning.",
  },
  {
    num: "Module 02",
    title: "Search Engine Optimization (SEO & AI Search)",
    desc: "Learn keyword mapping, on-page structure, internal linking, Google Maps local listings, and modern AI Search (GEO/AEO) visibility.",
  },
  {
    num: "Module 03",
    title: "Google Search & Display Advertising",
    desc: "Set up Google Ads Manager, research commercial intent bids, structure campaigns, and cut wasted search spend.",
  },
  {
    num: "Module 04",
    title: "Meta Ads (Facebook & Instagram Marketing)",
    desc: "Build custom and lookalike audiences, configure Meta Pixel conversion events, script direct-response ads, and scale cost per lead.",
  },
  {
    num: "Module 05",
    title: "B2B Lead Generation via LinkedIn",
    desc: "Optimize personal and company LinkedIn positioning, plan authority content networks, and run targeted outreach funnels.",
  },
  {
    num: "Module 06",
    title: "Email Marketing & Automation Flows",
    desc: "Design clean newsletter templates, write high-open subject lines, segment lists, and build automated lead-nurture workflows.",
  },
  {
    num: "Module 07",
    title: "Conversion Copywriting & Landing Pages",
    desc: "Master proven copywriting frameworks (AIDA, PAS) and page hierarchy that guides visitors to WhatsApp and form bookings.",
  },
  {
    num: "Module 08",
    title: "Analytics & Traffic Attribution (GA4)",
    desc: "Install GA4 tracking, configure conversion goal events, evaluate channel ROI, and assemble transparent executive dashboards.",
  },
  {
    num: "Module 09",
    title: "Affiliate & Creator Partnership Campaigns",
    desc: "Structure commission incentives, vet partner creators, monitor attribution links, and build scalable partner channels.",
  },
  {
    num: "Module 10",
    title: "Capstone Campaigns & Performance Audits",
    desc: "Plan, configure, audit, and defend a complete digital marketing campaign for a real Nigerian business before graduation.",
  },
];

const FAQS = [
  {
    question: "Who is this program designed for?",
    answer:
      "Entrepreneurs, career switchers, graduates, copywriters, and corporate marketing teams looking for practical, revenue-focused acquisition skills.",
  },
  {
    question: "Will I need an ad budget during training?",
    answer:
      "No. We walk through live sandbox configurations and real agency campaign breakdowns in class. Running live paid spend of your own is optional.",
  },
  {
    question: "Can I attend virtually or physically in Lagos?",
    answer:
      "Yes! Our Class Format is Virtual & Physical Class—join interactively live online or in person at 1 Molat Plaza, Gbetu New Road, Awoyaya, Ibeju-Lekki, Lagos.",
  },
];

export default function DigitalMarketingClient() {
  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#0B0F19]">
      {/* ================================================================
          SECTION 1: COBALT HERO HEADER
      ================================================================ */}
      <section className="relative overflow-hidden bg-[#4353FF] text-white pt-12 pb-14 sm:pt-16 sm:pb-16 border-b border-white/15">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff24_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-[480px] h-[260px] rounded-full bg-white/10 blur-3xl"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white mb-5 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#34D399]" />
              <span>Starts Friday, Jan 29, 2027 · Full Funnel Track</span>
            </div>

            <h1 className="font-soro-display text-3xl sm:text-5xl lg:text-[54px] !font-normal !text-white leading-[1.1] tracking-[-0.025em] mb-4">
              Digital Marketing Training Program
            </h1>
            <p className="text-base sm:text-lg text-[#E0E7FF] leading-relaxed mb-7 max-w-xl">
              Master the exact paid, organic, and AI search channels Nigerian
              and global brands use to acquire qualified leads and scale revenue.
            </p>

            <div className="flex flex-wrap gap-3 mb-6">
              <Link
                href="/enroll"
                prefetch={false}
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F7F8FC] text-[#0B0F19] px-7 py-3.5 text-sm font-extrabold shadow-lg transition-all"
              >
                <span>Register for Masterclass</span>
                <ArrowRight size={15} className="text-[#4353FF]" />
              </Link>
              <a
                href="#syllabus"
                className="inline-flex items-center gap-2 rounded-full bg-white/12 hover:bg-white/20 border border-white/25 text-white px-6 py-3.5 text-sm font-bold transition-all"
              >
                <span>View Syllabus</span>
              </a>
              <Link
                href="/digital-marketing-training-nigeria"
                prefetch={false}
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-3.5 text-sm font-bold transition-all"
              >
                <span>Nigeria Cohort Guide →</span>
              </Link>
            </div>

            <a
              href={CHYWEB_LOCATION.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 px-4 py-1.5 text-xs font-medium text-white mb-6 transition-colors"
            >
              <MapPin size={13} className="text-[#93C5FD] flex-shrink-0" />
              <span>{CHYWEB_LOCATION.fullAddress}</span>
            </a>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-5 border-t border-white/20">
              {[
                { label: "Class Format", value: "Virtual & Physical Class" },
                { label: "Duration", value: "10 Weeks" },
                { label: "Tuition", value: "From ₦80k / ₦150k" },
                { label: "Outcome", value: "Verified Certificate" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-center flex flex-col justify-center"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#E0E7FF]">
                    {s.label}
                  </div>
                  <div className="text-xs font-extrabold text-white mt-0.5">
                    {s.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Live Funnel Mockup */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl bg-[#0B0F19] border border-white/15 p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                  <span className="w-2.5 h-2.5 rounded-full bg-white/30" />
                </div>
                <span className="text-[10px] font-mono text-[#93C5FD]">
                  chyweb-growth-funnel
                </span>
              </div>

              <div className="space-y-2.5">
                <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 flex justify-between items-center text-xs">
                  <span className="text-slate-300">Campaign Reach</span>
                  <strong className="text-white">220,000+ Targeted</strong>
                </div>
                <div className="rounded-xl bg-[#4353FF]/25 border border-[#4353FF]/40 px-4 py-3 flex justify-between items-center text-xs">
                  <span className="text-[#E0E7FF]">Qualified Enquiries</span>
                  <strong className="text-white">1,381+ Conversations</strong>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 px-4 py-3 flex justify-between items-center text-xs">
                  <span className="text-slate-300">GA4 Attribution</span>
                  <strong className="text-[#93C5FD]">Verified ROAS</strong>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3 flex items-center gap-2">
                  <BarChart size={16} className="text-[#93C5FD]" />
                  <div>
                    <div className="text-[10px] text-slate-400">Stack</div>
                    <div className="text-xs font-bold text-white">
                      SEO + Meta + GA4
                    </div>
                  </div>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3 flex items-center gap-2">
                  <Megaphone size={16} className="text-[#93C5FD]" />
                  <div>
                    <div className="text-[10px] text-slate-400">Capstone</div>
                    <div className="text-xs font-bold text-white">
                      Live Portfolio
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: OVERVIEW & SKILLS COVERED
      ================================================================ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] border border-[#4353FF]/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-3">
              <Sparkles size={12} />
              <span>Course Overview</span>
            </span>
            <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal text-[#0B0F19] mb-4">
              Learn Execution, Not Outdated Slides
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-4">
              Over 10 structured weeks, you learn how to build full-funnel
              acquisition systems—combining search rankings, Meta &amp; Google
              advertising, conversion copywriting, and analytics reporting.
            </p>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6">
              Want to inspect student deliverables before enrolling? Explore our
              published campaigns and portfolios.
            </p>
            <Link
              href="/student-work"
              prefetch={false}
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#4353FF] hover:underline"
            >
              <span>Inspect Student &amp; Client Work</span>
              <ArrowRight size={14} />
            </Link>
          </div>

          <div className="lg:col-span-7 rounded-3xl bg-white border border-[#E2E8F0] p-7 sm:p-8 shadow-2xs">
            <h3 className="font-soro-display text-xl !font-normal text-[#0B0F19] mb-5">
              Core Skills Covered
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {TOPICS.map((t) => (
                <li
                  key={t}
                  className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]"
                >
                  <Check
                    size={15}
                    className="text-[#4353FF] flex-shrink-0 mt-0.5"
                  />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: 10-MODULE SYLLABUS
      ================================================================ */}
      <section
        id="syllabus"
        className="bg-white border-y border-[#E2E8F0] py-14 sm:py-18"
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] border border-[#4353FF]/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-3">
              <span>10-Week Syllabus</span>
            </span>
            <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal text-[#0B0F19]">
              Syllabus &amp; Core Modules
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MODULES.map((m) => (
              <div
                key={m.num}
                className="rounded-3xl bg-[#F7F8FC] border border-[#E2E8F0] p-6 hover:border-[#4353FF]/45 hover:bg-white transition-all"
              >
                <span className="inline-block text-[10.5px] font-extrabold uppercase tracking-wider text-[#4353FF] bg-[#EEF2FF] px-2.5 py-1 rounded-full mb-3">
                  {m.num}
                </span>
                <h3 className="font-soro-display text-xl !font-normal text-[#0B0F19] mb-2">
                  {m.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {m.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: FAQ & ENROLLMENT CTA
      ================================================================ */}
      <FaqSection
        faqs={FAQS}
        title="Frequently Asked Questions"
        subtitle="Clear answers about the Digital Marketing Training Program."
        whatsappMessage="Hello ChyWeb Academy, I have a question about the Digital Marketing Training Program."
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="rounded-3xl bg-[#4353FF] text-white p-8 sm:p-12 text-center shadow-xl">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider mb-4">
            <CheckCircle2 size={12} />
            <span>Cohort Starts Friday, Jan 29, 2027</span>
          </div>
          <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal !text-white mb-3">
            Build Practical Marketing Skills That Pay
          </h2>
          <p className="text-sm sm:text-base text-[#E0E7FF] max-w-xl mx-auto mb-7">
            Join virtually from anywhere or physically at {CHYWEB_LOCATION.shortAddress}.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              href="/enroll"
              prefetch={false}
              className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F7F8FC] text-[#0B0F19] px-7 py-3.5 text-sm font-extrabold shadow-md transition-all"
            >
              <span>Enroll in Masterclass (₦150,000)</span>
              <ArrowRight size={15} className="text-[#4353FF]" />
            </Link>
            <Link
              href="/pricing"
              prefetch={false}
              className="inline-flex items-center gap-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white px-6 py-3.5 text-sm font-bold transition-all"
            >
              <span>Compare Tuition Plans</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
