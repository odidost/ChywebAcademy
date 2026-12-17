"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Code,
  Cpu,
  MapPin,
  Sparkles,
  Zap,
} from "lucide-react";
import FaqSection from "@/components/FaqSection";
import { CHYWEB_LOCATION } from "@/lib/location";

const AI_TOOLS = [
  {
    name: "ChatGPT (OpenAI)",
    desc: "Master structured prompt frameworks for strategy drafts, client briefs, scripting, and rapid data synthesis.",
    icon: Sparkles,
  },
  {
    name: "Claude (Anthropic)",
    desc: "Use deep context windows for long-form SEO articles, copywriting refinement, and complex codebase reasoning.",
    icon: Cpu,
  },
  {
    name: "Google Gemini",
    desc: "Accelerate Workspace workflows, research summaries, and multimodal creative generation.",
    icon: Zap,
  },
  {
    name: "Perplexity AI",
    desc: "Run verifiable source-backed market research, competitor breakdowns, and citation audits in minutes.",
    icon: Sparkles,
  },
  {
    name: "Antigravity & Cursor IDE",
    desc: "Prototype, refactor, and ship clean HTML, CSS, React, and automation scripts 10x faster with AI co-piloting.",
    icon: Code,
  },
  {
    name: "Zapier & Workflow Pipelines",
    desc: "Connect AI prompts to Gmail, Google Sheets, CRM forms, and instant notification workflows.",
    icon: Zap,
  },
];

const MODULES = [
  {
    num: "Module 01",
    title: "Generative AI Ecosystems & Model Selection",
    desc: "Understand context windows, reasoning models, and how to pick the right AI stack for marketing, research, or software tasks.",
  },
  {
    num: "Module 02",
    title: "Advanced Prompt Engineering Frameworks",
    desc: "Build repeatable role, constraint, few-shot, and chain-of-thought prompt packages instead of vague one-liners.",
  },
  {
    num: "Module 03",
    title: "AI Copywriting & Multi-Channel Content",
    desc: "Draft landing pages, email drips, and campaign copy that preserves brand voice without generic AI fluff.",
  },
  {
    num: "Module 04",
    title: "Deep Research & Competitive Synthesis",
    desc: "Turn 6 hours of industry and competitor benchmarking into structured executive briefs.",
  },
  {
    num: "Module 05",
    title: "AI-Assisted Web Prototyping",
    desc: "Build functional landing pages and internal tools inside Antigravity / Cursor with human verification.",
  },
  {
    num: "Module 06",
    title: "Workflow Automation & Client Security",
    desc: "Wire practical automations while safeguarding client confidentiality, API keys, and accuracy standards.",
  },
];

const FAQS = [
  {
    question: "Do I need a coding background to learn AI tools?",
    answer:
      "No. This 4-week track is built for non-technical marketers, founders, writers, and professionals alongside beginners exploring AI prototyping.",
  },
  {
    question: "Are paid AI subscriptions mandatory before starting?",
    answer:
      "No. Free tiers cover core class demonstrations cleanly, and we show exactly where paid upgrades create ROI.",
  },
];

export default function AiProductivityClient() {
  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#0B0F19]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#4353FF] text-white pt-12 pb-14 sm:pt-16 sm:pb-16 border-b border-white/15">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff24_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider mb-5">
              <Sparkles size={12} />
              <span>4-Week AI Track · Starts Friday, Jan 29, 2027</span>
            </div>

            <h1 className="font-soro-display text-3xl sm:text-5xl lg:text-[54px] !font-normal !text-white leading-[1.1] tracking-[-0.025em] mb-4">
              AI &amp; Productivity Acceleration Course
            </h1>
            <p className="text-base sm:text-lg text-[#E0E7FF] leading-relaxed mb-7 max-w-xl">
              Master prompt engineering, automated research, high-converting
              copy workflows, and AI-assisted web prototyping with human QA.
            </p>

            <div className="flex flex-wrap gap-3 mb-6">
              <Link
                href="/enroll"
                prefetch={false}
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F7F8FC] text-[#0B0F19] px-7 py-3.5 text-sm font-extrabold shadow-lg transition-all"
              >
                <span>Join AI Cohort (₦80,000)</span>
                <ArrowRight size={15} className="text-[#4353FF]" />
              </Link>
              <a
                href="#tools"
                className="inline-flex items-center gap-2 rounded-full bg-white/12 hover:bg-white/20 border border-white/25 text-white px-6 py-3.5 text-sm font-bold transition-all"
              >
                <span>Explore AI Stack</span>
              </a>
            </div>

            <a
              href={CHYWEB_LOCATION.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 px-4 py-1.5 text-xs font-medium text-white mb-6 transition-colors"
            >
              <MapPin size={13} className="text-[#93C5FD]" />
              <span>{CHYWEB_LOCATION.fullAddress}</span>
            </a>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-5 border-t border-white/20">
              {[
                { label: "Class Format", value: "Virtual & Physical Class" },
                { label: "Duration", value: "4 Weeks" },
                { label: "Tuition", value: "₦80,000" },
                { label: "Level", value: "No Code Needed" },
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

          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl bg-[#0B0F19] border border-white/15 p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[11px] font-mono text-[#93C5FD]">
                  prompt-workflow-system.md
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#4353FF]/25 text-[#93C5FD] text-[10px] font-bold">
                  Verified Output
                </span>
              </div>
              <div className="space-y-2.5 font-mono text-xs">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3 text-slate-300">
                  &gt; Role: Senior Growth &amp; Code Copilot
                </div>
                <div className="rounded-xl bg-[#4353FF]/25 border border-[#4353FF]/40 p-3 text-[#E0E7FF]">
                  Research + Landing Brief + Workflow Pipeline Ready
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* AI TOOLS + MODULES */}
      <section id="tools" className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] border border-[#4353FF]/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-3">
            <span>Modern AI Stack</span>
          </span>
          <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal text-[#0B0F19]">
            AI Tools You Will Master
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {AI_TOOLS.map((t) => {
            const Icon = t.icon;
            return (
              <div
                key={t.name}
                className="rounded-3xl bg-white border border-[#E2E8F0] p-6 shadow-2xs"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#4353FF] flex items-center justify-center mb-4">
                  <Icon size={18} />
                </div>
                <h3 className="font-soro-display text-lg !font-normal text-[#0B0F19] mb-2">
                  {t.name}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {t.desc}
                </p>
              </div>
            );
          })}
        </div>

        <div className="text-center max-w-2xl mx-auto mb-9">
          <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal text-[#0B0F19]">
            Core Curriculum Modules
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MODULES.map((m) => (
            <div
              key={m.num}
              className="rounded-3xl bg-white border border-[#E2E8F0] p-6 hover:border-[#4353FF]/45 transition-colors"
            >
              <span className="inline-block text-[10.5px] font-extrabold uppercase tracking-wider text-[#4353FF] bg-[#EEF2FF] px-2.5 py-1 rounded-full mb-3">
                {m.num}
              </span>
              <h3 className="font-soro-display text-lg !font-normal text-[#0B0F19] mb-2">
                {m.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <FaqSection
        faqs={FAQS}
        title="Frequently Asked Questions"
        subtitle="Common questions about the AI & Productivity track."
        whatsappMessage="Hello ChyWeb Academy, I have a question about the AI & Productivity course."
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="rounded-3xl bg-[#4353FF] text-white p-8 sm:p-12 text-center shadow-xl">
          <h2 className="font-soro-display text-3xl !font-normal !text-white mb-3">
            Supercharge Your Work Output in 4 Weeks
          </h2>
          <p className="text-sm sm:text-base text-[#E0E7FF] max-w-xl mx-auto mb-6">
            Enroll for the Friday, Jan 29, 2027 cohort — Virtual &amp; Lagos
            campus options available.
          </p>
          <Link
            href="/enroll"
            prefetch={false}
            className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F7F8FC] text-[#0B0F19] px-7 py-3.5 text-sm font-extrabold shadow-md transition-all"
          >
            <span>Register for AI Course (₦80,000)</span>
            <ArrowRight size={15} className="text-[#4353FF]" />
          </Link>
        </div>
      </section>
    </div>
  );
}
