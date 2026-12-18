"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Compass,
  GraduationCap,
  Layers,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";

const WHATSAPP_DAVID_URL = `https://wa.me/2349067623555?text=${encodeURIComponent(
  "Hello Oko David, I read the About page on ChyWeb Digital and would like to discuss my growth strategy."
)}`;

const WHATSAPP_STEPHEN_URL = `https://wa.me/2348138780514?text=${encodeURIComponent(
  "Hello Stephen Odido, I read your CTO profile on ChyWeb Digital and would like to discuss a web or AI build."
)}`;

const STATS = [
  { value: "7+ Years", label: "Agency & SEO Experience" },
  { value: "1.88M+", label: "Verified Search Impressions" },
  { value: "220K+", label: "Meta Ads Client Reach" },
  { value: "10,000+", label: "Academy Learners Trained" },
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

const CORE_VALUES = [
  {
    title: "Results Before Theory",
    desc: "Both our agency deliverables and academy cohorts focus on measurable outcomes: faster sites, Google & AI rankings, and lower cost per enquiry.",
    icon: Target,
    motionProps: { scale: [1, 1.12, 1] },
  },
  {
    title: "AI-Native Execution",
    desc: "We integrate ChatGPT, Claude, GEO answer-engine optimization, and conversion automation directly into client pipelines and training labs.",
    icon: Compass,
    motionProps: { rotate: [0, 18, 0] },
  },
  {
    title: "Senior Accountability",
    desc: "Zero junior hand-offs after onboarding — our Marketing Head and CTO lead campaign strategy, systems engineering, and cohort feedback directly.",
    icon: Users,
    motionProps: { y: [0, -2.5, 0] },
  },
];

const TRUST_PILLARS = [
  {
    num: "01",
    title: "Direct Senior Leadership",
    desc: "Your project strategy and engineering stay directly with our Marketing Head & CTO from briefing through launch — never handed off to junior generalists.",
  },
  {
    num: "02",
    title: "Auditable Search & Ad Proof",
    desc: "1.88M+ Google Search impressions and 220K+ Meta Ads reach documented across healthcare, real estate, bespoke joinery, logistics, and hospitality.",
  },
  {
    num: "03",
    title: "Fixed Upfront Naira Pricing",
    desc: "Every website build (from ₦350k), SEO retainer, and Academy track carries clear published scope and pricing — zero hidden lock-in fees.",
  },
  {
    num: "04",
    title: "Battle-Tested Production Playbooks",
    desc: "Everything taught inside ChyWeb Academy (10,000+ learners) comes straight from live agency accounts running Next.js, WordPress, GA4 & Meta CAPI.",
  },
];

const ENGINE_PILLARS = [
  {
    title: "ChyWeb Digital Agency",
    tag: "Done-For-You Growth",
    desc: "Fixed-price conversion websites, e-commerce stores, Google & AI Search retainers, and ROI-tracked Meta Ads built for Nigerian & global brands.",
    points: [
      "Corporate websites from ₦350,000 & WooCommerce stores from ₦600,000",
      "Search Console, Google Maps & AI Overview optimization",
      "Full-funnel Meta Ads + WhatsApp lead routing",
    ],
    icon: Briefcase,
  },
  {
    title: "ChyWeb Academy",
    tag: "Practitioner Training",
    desc: "Hands-on cohorts teaching the exact agency playbook across Digital Marketing, SEO & AI Search, Web Design, and AI Productivity.",
    points: [
      "Live 10-week Masterclass, 5-week SEO & 4-week Paid Ads tracks",
      "Real client workflows, live labs & verified certification",
      "Portfolio capstone reviews by senior instructors",
    ],
    icon: GraduationCap,
  },
];

export default function AboutClient() {
  return (
    <div className="min-h-screen bg-white text-[#0B0F19]">
      {/* ================================================================
          SECTION 1: COBALT HERO + 4-METRIC STRIP (Matches Site Hero Standard)
      ================================================================ */}
      <section className="relative bg-[#4353FF] text-white pt-10 pb-12 lg:pt-14 lg:pb-16 px-4 overflow-hidden">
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
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/12 px-4 py-1 text-xs font-bold text-[#E0E7FF] mb-4"
          >
            <span className="w-2 h-2 rounded-full bg-[#6EE7B7] animate-pulse" />
            <span>About ChyWeb Digital · Agency &amp; Academy</span>
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-soro-display text-3xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-normal !font-normal !text-[#E0E7FF] mb-4"
          >
            We Build Growth Systems.{" "}
            <span className="text-white underline decoration-[#A5B4FC]/60 decoration-4 underline-offset-8">
              We Train Top Builders.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="text-base sm:text-lg text-white/85 leading-relaxed mb-7 max-w-2xl"
          >
            Headquartered in Lagos and serving brands worldwide, ChyWeb Digital pairs senior
            execution in Web Design, SEO &amp; Paid Meta Ads with practical, job-ready digital
            marketing education.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="flex flex-wrap items-center justify-center gap-3.5 mb-8"
          >
            <a
              href={WHATSAPP_DAVID_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F4F6FF] text-[#4353FF] px-8 py-3.5 text-sm font-bold shadow-[0_12px_28px_rgba(11,15,25,0.22)] hover:scale-[1.02] transition-all"
            >
              <MessageCircle size={16} />
              <span>Book a Free Call</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <Link
              href="/digital-marketing-training-nigeria"
              prefetch={false}
              className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 hover:bg-white/20 text-white px-7 py-3.5 text-sm font-bold transition-colors"
            >
              <span>Explore Academy Tracks</span>
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="w-full max-w-2xl grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-6 border-t border-white/20"
          >
            {STATS.map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -3 }}
                transition={{ duration: 0.18 }}
                className="rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-center backdrop-blur-xs hover:bg-white/15 transition-colors"
              >
                <div className="text-base sm:text-lg font-extrabold tracking-tight text-white tabular-nums">
                  {stat.value}
                </div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#E0E7FF] mt-0.5 leading-tight">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: CLIENTS WE'VE HELPED TO SUCCEED
      ================================================================ */}
      <section className="w-full bg-white border-b border-[#ebebeb]">
        <div className="max-w-[1290px] mx-auto px-[20px] pt-[18px] pb-[22px] text-center">
          <p className="text-[11px] font-semibold tracking-[2px] text-[#9aa3b2] uppercase m-0 mb-[8px]">
            Clients we&apos;ve helped to succeed
          </p>
          <div className="w-[36px] h-[2px] bg-[#c7cdd8] mx-auto mb-[22px]" />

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
                      height={34}
                      unoptimized
                      className={`h-[34px] w-auto ${client.maxW} object-contain`}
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
                    height={34}
                    unoptimized
                    className={`h-[34px] w-auto ${client.maxW} object-contain`}
                  />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: OUR STORY & TRUST ARCHITECTURE (Why Clients Trust ChyWeb Digital)
      ================================================================ */}
      <section className="py-16 md:py-22 bg-[#F7F9FF] border-b border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          {/* Narrative + 4-Pillar Trust Ledger */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start mb-14">
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#4353FF] mb-3">
                <Layers size={14} />
                <span>Our Story &amp; Track Record</span>
              </span>
              <h2 className="font-soro-display text-3xl sm:text-[42px] leading-[1.12] !font-normal text-[#0B0F19] mb-5">
                Built to Replace Disconnected Vendors With{" "}
                <span className="text-[#4353FF]">One Accountable Growth Team</span>
              </h2>
              <div className="space-y-4 text-[15px] sm:text-base text-[#475569] leading-relaxed">
                <p>
                  Over 7 years of auditing Nigerian business websites and ad accounts, we kept seeing
                  the same costly breakdown: founders hired one freelancer to design a site that
                  never ranked, paid a separate marketer chasing empty clicks, and still had no
                  reliable way to track which channel actually brought paying customers.
                </p>
                <p>
                  At the same time, ambitious learners finished theory-heavy digital courses unable
                  to set up a live Google Search Console property, configure Meta conversion tracking,
                  or write a landing page that converts.
                </p>
                <p className="text-[#0B0F19] font-medium">
                  ChyWeb Digital was built from Lagos to close both gaps at once — uniting senior
                  growth marketing (led by <strong>Oko David</strong>) and production web &amp; AI
                  engineering (led by <strong>Stephen Odido</strong>) into one transparent agency
                  and practitioner academy trusted across healthcare, real estate, hospitality,
                  joinery, and e-commerce.
                </p>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-3xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-[0_18px_40px_-16px_rgba(11,15,25,0.08)]">
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-[#F1F5F9]">
                <span className="text-xs font-bold uppercase tracking-widest text-[#4353FF]">
                  Why Businesses &amp; Learners Trust Us
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#059669] bg-[#ECFDF5] px-2.5 py-0.5 rounded-full">
                  <ShieldCheck size={13} />
                  Verified Execution
                </span>
              </div>
              <div className="space-y-4">
                {TRUST_PILLARS.map((pillar) => (
                  <div
                    key={pillar.num}
                    className="flex items-start gap-3.5 pb-4 last:pb-0 border-b last:border-b-0 border-[#F1F5F9]"
                  >
                    <span className="w-8 h-8 rounded-xl bg-[#EEF0FF] text-[#4353FF] text-xs font-extrabold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                      {pillar.num}
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-[15px] font-extrabold text-[#0B0F19] mb-1">
                        {pillar.title}
                      </h3>
                      <p className="text-xs sm:text-[13.5px] text-[#475569] leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
            {ENGINE_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="rounded-3xl border border-[#E2E8F0] bg-white p-7 sm:p-9 shadow-[0_18px_40px_-16px_rgba(11,15,25,0.08)] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="inline-block rounded-full bg-[#EEF0FF] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#4353FF]">
                        {pillar.tag}
                      </span>
                      <span className="w-10 h-10 rounded-xl bg-[#4353FF] text-white flex items-center justify-center">
                        <Icon size={18} />
                      </span>
                    </div>
                    <h3 className="font-soro-display text-2xl sm:text-[28px] !font-normal text-[#0B0F19] mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-6">
                      {pillar.desc}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-5 border-t border-[#F1F5F9]">
                    {pillar.points.map((pt) => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-[#334155]">
                        <Check size={16} className="text-[#4353FF] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>

          {/* 3 Core Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CORE_VALUES.map((v, idx) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="group rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-2xs hover:border-[#4353FF]/40 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#EEF0FF] group-hover:bg-[#4353FF] text-[#4353FF] group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                    <motion.span
                      className="inline-flex"
                      animate={v.motionProps}
                      transition={{
                        duration: 2.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: idx * 0.35,
                      }}
                    >
                      <Icon size={18} />
                    </motion.span>
                  </div>
                  <h3 className="text-base font-extrabold text-[#0B0F19] mb-2">{v.title}</h3>
                  <p className="text-sm text-[#475569] leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: EXECUTIVE LEADERSHIP DUO (Oko David + Stephen Odido)
      ================================================================ */}
      <section className="py-14 md:py-18 bg-[#ECFDF5]/65 border-b border-[#E2E8F0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-10">
          <div className="text-center max-w-xl mx-auto mb-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#059669] mb-2">
              <Sparkles size={13} />
              <span>Senior Leadership</span>
            </span>
            <h2 className="font-soro-display text-3xl sm:text-[40px] leading-[1.1] !font-normal text-[#0B0F19]">
              The Team Leading Your Growth
            </h2>
          </div>

          {/* Leadership 1: Oko David (Photo Left) */}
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
                  Marketing Head
                </span>
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-[22px] overflow-hidden border border-[#CBD5E1] bg-white shadow-[0_14px_32px_-12px_rgba(11,15,25,0.18)] group-hover:scale-[1.02] transition-transform duration-300">
                  <Image
                    src="/images/oko-david-headshot.webp"
                    alt="Oko David — Head of Marketing, SEO & AI Search Strategy at ChyWeb Digital"
                    fill
                    unoptimized
                    sizes="208px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>

            <div className="md:col-span-8">
              <h3 className="font-soro-display text-2xl sm:text-[34px] leading-[1.1] !font-normal text-[#0B0F19]">
                Hi, I&apos;m <span className="text-[#4353FF]">Oko David.</span>
              </h3>
              <p className="mt-1 text-sm font-bold text-[#059669]">
                Head of Marketing, SEO &amp; AI Search Strategy
              </p>
              <div className="mt-1.5 text-xs text-[#64748B] flex items-center gap-1.5">
                <MapPin size={12} className="text-[#4353FF]" />
                <span>Lagos, Nigeria · 7+ Years Experience</span>
              </div>
              <p className="mt-3 text-sm text-[#334155] leading-relaxed">
                With over 7 years directing organic growth, search optimization, and paid Meta
                acquisition across healthcare, joinery, EdTech, hospitality, and ecommerce, Oko
                David leads client growth strategy and serves as Senior Marketing Instructor at
                ChyWeb Academy.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={WHATSAPP_DAVID_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="soro-primary-pill inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-bold text-white"
                >
                  <span>Discuss Strategy</span>
                  <ArrowRight size={14} />
                </a>
                <a
                  href="https://docs.google.com/presentation/d/1KyvBl-ELEAerCbYDDa-px8qnggOlYUcx/edit?slide=id.p12#slide=id.p12"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0B0F19] transition-colors"
                >
                  <span>SEO Practice</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Leadership 2: Stephen Odido (Copy Left, Photo Right) */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="pt-8 border-t border-[#0B0F19]/10 grid grid-cols-1 md:grid-cols-12 gap-6 lg:gap-8 items-center"
          >
            <div className="md:col-span-8 order-2 md:order-1">
              <h3 className="font-soro-display text-2xl sm:text-[34px] leading-[1.1] !font-normal text-[#0B0F19]">
                Hi, I&apos;m <span className="text-[#4353FF]">Stephen Odido.</span>
              </h3>
              <p className="mt-1 text-sm font-bold text-[#059669]">
                Chief Technology Officer (CTO) &amp; Systems Architect
              </p>
              <div className="mt-1.5 text-xs text-[#64748B] flex items-center gap-1.5">
                <MapPin size={12} className="text-[#4353FF]" />
                <span>Lagos, Nigeria · Web &amp; AI Engineering</span>
              </div>
              <p className="mt-3 text-sm text-[#334155] leading-relaxed">
                Systems architect behind live builds including AI Tools Haven, Mora Dental, Nera Spa,
                Carethivo, and ORÉVA Residences. Engineers conversion-first Next.js &amp; WordPress
                platforms, Paystack/Flutterwave checkouts, and co-teaches technical execution at
                ChyWeb Academy.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={WHATSAPP_STEPHEN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="soro-primary-pill inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs sm:text-sm font-bold text-white"
                >
                  <span>Discuss Your Build</span>
                  <ArrowRight size={14} />
                </a>
                <a
                  href="https://docs.google.com/presentation/d/16MKpNZDsmSBWfDNQST2YfvIxNRTMAz_w/edit?usp=sharing&ouid=102164691056328297729&rtpof=true&sd=true"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0B0F19] transition-colors"
                >
                  <span>View Portfolio</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </div>

            <div className="md:col-span-4 order-1 md:order-2 flex flex-col items-center">
              <div className="relative group">
                <span className="-top-2.5 right-3 absolute z-20 rounded-full border border-[#0B0F19]/20 bg-[#0B0F19] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                  CTO · Systems
                </span>
                <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-[22px] overflow-hidden border border-[#CBD5E1] bg-white shadow-[0_14px_32px_-12px_rgba(11,15,25,0.18)] group-hover:scale-[1.02] transition-transform duration-300">
                  <Image
                    src="/images/stephen-odido-headshot.webp"
                    alt="Stephen Odido — Chief Technology Officer (CTO) at ChyWeb Digital"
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
          SECTION 5: TWO CONVERSION PATHS (Clean Light Architectural Band)
      ================================================================ */}
      <section className="py-16 md:py-22 bg-white border-t border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#4353FF] mb-2">
              <TrendingUp size={14} />
              <span>Start With ChyWeb Digital</span>
            </span>
            <h2 className="font-soro-display text-3xl sm:text-[42px] leading-[1.12] !font-normal text-[#0B0F19] mb-3">
              Two Ways to Work With Us
            </h2>
            <p className="text-sm sm:text-base text-[#64748B]">
              Partner directly with our senior agency team or train inside our next live cohort.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-[#E2E8F0] bg-[#F7F9FF] p-8 sm:p-10 shadow-[0_18px_40px_-16px_rgba(11,15,25,0.08)] flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-full bg-[#EEF0FF] border border-[#4353FF]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#4353FF] mb-4">
                  For Businesses &amp; Founders
                </span>
                <h3 className="font-soro-display text-2xl sm:text-3xl !font-normal text-[#0B0F19] mb-3">
                  Let Us Build &amp; Scale Your Growth System
                </h3>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-7">
                  Fixed transparent packages for conversion websites (₦350k), WooCommerce stores
                  (₦600k), monthly SEO &amp; AI search retainers, and ROI-tracked Meta Ads.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={WHATSAPP_DAVID_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="soro-primary-pill inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white"
                >
                  <span>Book Free Strategy Call</span>
                  <ArrowRight size={15} />
                </a>
                <Link
                  href="/pricing"
                  prefetch={false}
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] px-6 py-3.5 text-sm font-bold text-[#0B0F19] transition-colors"
                >
                  <span>View Packages</span>
                </Link>
              </div>
            </div>

            <div className="rounded-3xl border border-[#E2E8F0] bg-[#FAFAFA] p-8 sm:p-10 shadow-[0_18px_40px_-16px_rgba(11,15,25,0.08)] flex flex-col justify-between">
              <div>
                <span className="inline-block rounded-full bg-[#ECFDF5] border border-[#10B981]/25 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#059669] mb-4">
                  For Career Builders &amp; Teams
                </span>
                <h3 className="font-soro-display text-2xl sm:text-3xl !font-normal text-[#0B0F19] mb-3">
                  Join ChyWeb Academy &amp; Master Digital Skills
                </h3>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-7">
                  Train directly under our agency leadership in 4–10 week practical tracks covering
                  Digital Marketing, SEO, Paid Ads, WordPress &amp; AI workflows.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/enroll"
                  prefetch={false}
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B0F19] hover:bg-[#4353FF] px-7 py-3.5 text-sm font-bold text-white transition-colors shadow-sm"
                >
                  <span>Enroll Now</span>
                  <ArrowRight size={15} />
                </Link>
                <Link
                  href="/digital-marketing-training-nigeria"
                  prefetch={false}
                  className="inline-flex items-center gap-2 rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] px-6 py-3.5 text-sm font-bold text-[#0B0F19] transition-colors"
                >
                  <span>Inspect Curriculum</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
