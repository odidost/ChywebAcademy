"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Info,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import { CHYWEB_LOCATION } from "@/lib/location";

type ProgramKey = "web-design" | "seo" | "digital-marketing";

interface PricingTier {
  title: string;
  price: string;
  sublabel: string;
  desc: string;
  features: string[];
  featured?: boolean;
  ctaText: string;
  href: string;
}

const PROGRAM_PRICING: Record<
  ProgramKey,
  {
    label: string;
    duration: string;
    syllabusHref: string;
    tiers: PricingTier[];
  }
> = {
  "web-design": {
    label: "Web Design & AI Dev (10 Weeks)",
    duration: "10 Weeks · 4 Real Builds",
    syllabusHref: "/web-design-training-lagos-nigeria",
    tiers: [
      {
        title: "Group Cohort",
        price: "₦120,000",
        sublabel: "Installment option available (2 parts)",
        desc: "Live virtual or physical sessions at Molat Plaza, Awoyaya with weekly graded projects and capstone review.",
        featured: true,
        features: [
          "Full 10-week AI-powered curriculum",
          "Antigravity IDE, Next.js, Supabase & Vercel",
          "4 complete portfolio projects",
          "HD session recordings & code templates",
          "Verified Certificate (70%+ capstone)",
        ],
        ctaText: "Reserve Group Seat",
        href: "/enroll",
      },
      {
        title: "1-on-1 Mentorship",
        price: "₦250,000",
        sublabel: "Flexible scheduling + private code reviews",
        desc: "Direct private coaching with Stephen Odido & Oko David tailored around your exact pace or business build.",
        features: [
          "Everything in Group Cohort",
          "Dedicated private mentorship schedule",
          "Live debugging of your real client builds",
          "Freelance proposal & pricing coaching",
          "Priority WhatsApp review support",
        ],
        ctaText: "Enroll 1-on-1 Track",
        href: "/enroll",
      },
      {
        title: "Corporate Team Training",
        price: "₦450,000",
        sublabel: "Per organization / up to 6 staff",
        desc: "Upskill your internal product, design, or tech team to ship modern web applications with AI acceleration.",
        features: [
          "Custom company use-case workshops",
          "Virtual or on-site Lagos delivery",
          "Internal stack & deployment setup",
          "Team assessments & performance rubrics",
          "Certificates for every team member",
        ],
        ctaText: "Book Corporate Cohort",
        href: "/contact",
      },
    ],
  },
  seo: {
    label: "SEO, GEO & AI SEO (5 Weeks)",
    duration: "5 Weeks · Fri 4PM & Sat 11AM",
    syllabusHref: "/seo-training-lagos-nigeria",
    tiers: [
      {
        title: "Group Class",
        price: "₦25,000",
        sublabel: "Starts Friday, Jan 29, 2027",
        desc: "Work step-by-step on one live website alongside the cohort—mastering technical SEO, Google Maps, and GEO/AEO.",
        featured: true,
        features: [
          "5 weeks of live practical SEO training",
          "Keyword, Schema & Search Console setup",
          "AI Overviews & ChatGPT Citation frameworks",
          "Weekly hands-on assignments",
          "Certificate of Completion",
        ],
        ctaText: "Join SEO Group (₦25k)",
        href: "/enroll",
      },
      {
        title: "One-on-One Private SEO",
        price: "₦100,000",
        sublabel: "Personal site walkthroughs",
        desc: "Direct private SEO mentorship with Oko David Egbodor applied directly to your business or client domain.",
        features: [
          "Private sessions around your schedule",
          "Live audit & optimization of your own site",
          "Competitor gap & link strategy blueprint",
          "Direct WhatsApp & Loom feedback",
          "Certificate of Completion",
        ],
        ctaText: "Book 1-on-1 SEO (₦100k)",
        href: "/enroll",
      },
      {
        title: "Corporate SEO Training",
        price: "₦350,000",
        sublabel: "Marketing & content teams",
        desc: "Equip your entire marketing, editorial, or growth team with an internal repeatable SEO & AI Search SOP.",
        features: [
          "Tailored to your industry & domain",
          "Full live site SEO & schema audit included",
          "Content brief & editorial templates",
          "Online or on-site Lagos workshops",
          "Certificates for all participants",
        ],
        ctaText: "Book Corporate SEO (₦350k)",
        href: "/contact",
      },
    ],
  },
  "digital-marketing": {
    label: "Digital Marketing (4–10 Weeks)",
    duration: "4–10 Weeks · 10 Real Labs",
    syllabusHref: "/digital-marketing-training-nigeria",
    tiers: [
      {
        title: "Core Foundation Track",
        price: "₦80,000",
        sublabel: "Essential acquisition & paid ads",
        desc: "Focused hands-on sprint covering Meta Ads, Google Search setup, conversion landing pages, and reporting.",
        features: [
          "Live virtual & Lagos campus access",
          "Naira ad budgeting & Meta Pixel tracking",
          "Weekly graded lab assignments",
          "Verified Certificate of Completion",
        ],
        ctaText: "Enroll Foundation (₦80k)",
        href: "/enroll",
      },
      {
        title: "Full Masterclass (10 Weeks)",
        price: "₦150,000",
        sublabel: "2-month installment option supported",
        desc: "Complete 10-week full-funnel program combining SEO, Paid Ads, Copywriting, AI Search, and Portfolio Defense.",
        featured: true,
        features: [
          "All 10 practical digital marketing modules",
          "Live campaign builds & ad account critiques",
          "Custom SEO + Ads toolkits & checklists",
          "Direct Q&A with Oko David",
          "Verified Digital Certificate + Alumni access",
        ],
        ctaText: "Join Full Masterclass (₦150k)",
        href: "/enroll",
      },
      {
        title: "Corporate Growth Team",
        price: "₦350,000",
        sublabel: "Agency & in-house teams",
        desc: "Custom full-funnel performance marketing workshop tailored to your brand's KPIs and customer acquisition goals.",
        features: [
          "Custom syllabus matched to brand KPIs",
          "Domain SEO & ad funnel audit included",
          "Flexible Virtual or Lagos HQ workshops",
          "Certificates for every participant",
        ],
        ctaText: "Inquire Corporate Plan",
        href: "/contact",
      },
    ],
  },
};

export default function PricingClient() {
  const [activeProgram, setActiveProgram] =
    useState<ProgramKey>("web-design");
  const activeData = PROGRAM_PRICING[activeProgram];

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#0B0F19]">
      {/* ================================================================
          SECTION 1: COBALT PRICING HERO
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

        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white mb-5 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#34D399]" />
            <span>Transparent Tuition · No Hidden Subscriptions</span>
          </div>

          <h1 className="font-soro-display text-4xl sm:text-5xl lg:text-[54px] !font-normal !text-white leading-[1.1] tracking-[-0.025em] mb-4 max-w-3xl">
            Simple, Transparent Cohort Tuition
          </h1>

          <p className="text-base sm:text-lg text-[#E0E7FF] max-w-2xl leading-relaxed mb-6">
            Select a training track below to compare Group Cohorts, 1-on-1
            Private Mentorship, and Corporate Team rates. Next cohort opens{" "}
            <strong className="text-white">Friday, Jan 29, 2027</strong>.
          </p>

          <a
            href={CHYWEB_LOCATION.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 px-4 py-1.5 text-xs font-medium text-white transition-colors"
          >
            <MapPin size={13} className="text-[#93C5FD] flex-shrink-0" />
            <span>{CHYWEB_LOCATION.fullAddress}</span>
          </a>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: INTERACTIVE PROGRAM PRICING MATRIX
      ================================================================ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Track Selector Pills */}
        <div className="flex flex-col items-center gap-4 mb-10">
          <div className="inline-flex flex-wrap justify-center gap-2 p-1.5 rounded-full bg-white border border-[#E2E8F0] shadow-2xs">
            {(Object.keys(PROGRAM_PRICING) as ProgramKey[]).map((key) => {
              const active = activeProgram === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveProgram(key)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    active
                      ? "bg-[#4353FF] text-white shadow-sm"
                      : "text-[#475569] hover:text-[#0B0F19]"
                  }`}
                >
                  {PROGRAM_PRICING[key].label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-[#64748B] font-semibold">
            <span className="inline-flex items-center gap-1.5">
              <Calendar size={13} className="text-[#4353FF]" />
              Starts Friday, Jan 29, 2027
            </span>
            <span>·</span>
            <span>Class Format: Virtual &amp; Physical Class</span>
            <span>·</span>
            <Link
              href={activeData.syllabusHref}
              prefetch={false}
              className="inline-flex items-center gap-1 text-[#4353FF] font-bold hover:underline"
            >
              <span>Inspect Track Syllabus</span>
              <ArrowUpRight size={13} />
            </Link>
          </div>
        </div>

        {/* 3-Column Tier Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12 items-stretch">
          {activeData.tiers.map((tier) => (
            <div
              key={tier.title}
              className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative transition-all ${
                tier.featured
                  ? "bg-white border-2 border-[#4353FF] shadow-[0_24px_60px_-24px_rgba(67,83,255,0.3)]"
                  : "bg-white border border-[#E2E8F0] shadow-[0_14px_34px_-20px_rgba(11,15,25,0.08)]"
              }`}
            >
              {tier.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#4353FF] text-white text-[10px] font-extrabold uppercase tracking-widest shadow-sm">
                  Most Popular Choice
                </span>
              )}

              <div>
                <h2 className="font-soro-display text-2xl !font-normal text-[#0B0F19] mb-1">
                  {tier.title}
                </h2>
                <div className="text-xs font-semibold text-[#4353FF] mb-4">
                  {tier.sublabel}
                </div>
                <div className="text-4xl font-extrabold text-[#0B0F19] tracking-tight mb-3">
                  {tier.price}
                </div>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-6 pb-6 border-b border-[#F1F5F9]">
                  {tier.desc}
                </p>

                <ul className="space-y-3 mb-8">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-[#334155]"
                    >
                      <Check
                        size={15}
                        className="text-[#4353FF] flex-shrink-0 mt-0.5"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href={tier.href}
                prefetch={false}
                className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-xs sm:text-sm font-bold transition-all ${
                  tier.featured
                    ? "bg-[#4353FF] hover:bg-[#3242EE] text-white shadow-md"
                    : "bg-[#F7F8FC] hover:bg-[#EEF2FF] border border-[#E2E8F0] hover:border-[#4353FF]/40 text-[#0B0F19] hover:text-[#4353FF]"
                }`}
              >
                <span>{tier.ctaText}</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          ))}
        </div>

        {/* Installment & Guarantee Notice */}
        <div className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xs">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="w-11 h-11 rounded-2xl bg-[#ECFDF5] text-[#059669] flex items-center justify-center flex-shrink-0">
              <ShieldCheck size={22} />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#059669] mb-1">
                <CheckCircle2 size={12} />
                <span>Flexible Installments &amp; Custom Team Quotes</span>
              </div>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Need a 2-part installment split on 10-week tracks or customized
                physical team workshops at{" "}
                <strong className="text-[#0B0F19]">
                  {CHYWEB_LOCATION.shortAddress}
                </strong>
                ? Speak directly with admissions on WhatsApp.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/2349067623555?text=Hello%20ChyWeb%20Academy!%20I%20would%20like%20to%20ask%20about%20tuition%20or%20installment%20plans%20for%20the%20Jan%2029%2C%202027%20cohort."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#0B0F19] hover:bg-[#4353FF] text-white px-6 py-3.5 text-xs sm:text-sm font-bold transition-colors flex-shrink-0"
          >
            <MessageCircle size={15} />
            <span>Ask Admissions on WhatsApp</span>
          </a>
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#64748B]">
          <Info size={14} className="text-[#4353FF]" />
          <span>
            Looking for Digital Agency Website or SEO retainers instead?{" "}
            <Link
              href="/web-design-agency-lagos-nigeria"
              prefetch={false}
              className="font-bold text-[#4353FF] hover:underline"
            >
              Explore Agency Packages
            </Link>
          </span>
        </div>
      </section>
    </div>
  );
}
