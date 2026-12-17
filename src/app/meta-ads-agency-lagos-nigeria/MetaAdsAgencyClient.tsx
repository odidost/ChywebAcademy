"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  CheckCircle2,
  FileCheck2,
  Flame,
  Info,
  Layout,
  MapPin,
  Maximize2,
  MessageCircle,
  PhoneCall,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";
import FaqSection from "@/components/FaqSection";
import CallSlotPicker from "@/components/CallSlotPicker";
import { supabase } from "@/lib/supabase";
import { CHYWEB_LOCATION } from "@/lib/location";
import { sendFormNotification } from "@/lib/notify";
import {
  DELIVERABLES,
  HIRED_BEFORE_PROBLEMS,
  META_FAQS,
  META_PACKAGES,
  META_PROOF_CARDS,
  PROCESS_STEPS,
  SELF_RUN_PROBLEMS,
} from "./metaAdsData";

const DELIVERABLE_ICONS = [Layout, Users, Target, PhoneCall, BarChart3];

export default function MetaAdsAgencyClient() {
  const [selectedPlan, setSelectedPlan] = useState<string>(
    "Free 30-Minute Ad Audit Call"
  );
  const [preferredSlot, setPreferredSlot] = useState<string>(
    "Flexible · Anytime Mon–Sat (WAT)"
  );
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    handleOrSite: "",
    goals: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedBrief, setSubmittedBrief] = useState<{
    name: string;
    plan: string;
    phone: string;
    slot: string;
  } | null>(null);
  const [lightboxProof, setLightboxProof] = useState<
    (typeof META_PROOF_CARDS)[number] | null
  >(null);

  const selectPackageAndScroll = (planLabel: string) => {
    setSelectedPlan(planLabel);
    setSubmittedBrief(null);
    const el = document.getElementById("audit-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleAuditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim()) return;
    setSubmitting(true);

    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const subject = `[Meta Ads Inquiry] ${selectedPlan}`;
      const messageBody = `Plan / Request: ${selectedPlan}\nPreferred Call Slot: ${preferredSlot}\nWebsite / IG Handle: ${
        formState.handleOrSite.trim() || "Not provided"
      }\nWhatsApp: ${formState.phone.trim() || "Not provided"}\nGoals: ${
        formState.goals.trim() || "Requesting 30-minute ad audit call"
      }`;

      await Promise.allSettled([
        supabaseUrl && !supabaseUrl.includes("placeholder.supabase.co")
          ? supabase.from("contact_messages").insert([
              {
                name: formState.name.trim(),
                email: formState.email.trim(),
                phone: formState.phone.trim() || null,
                subject,
                message: messageBody,
                status: "new",
              },
            ])
          : Promise.resolve(),
        sendFormNotification({
          kind: "proposal",
          name: formState.name.trim(),
          email: formState.email.trim(),
          phone: formState.phone.trim(),
          subject,
          courseOrService: selectedPlan,
          message: messageBody,
          page: "/meta-ads-agency-lagos-nigeria",
        }),
      ]);
    } catch {
      // Resilient fallback confirmation UI
    } finally {
      setSubmitting(false);
      setSubmittedBrief({
        name: formState.name.trim(),
        plan: selectedPlan,
        phone: formState.phone.trim(),
        slot: preferredSlot,
      });
      setFormState({
        name: "",
        email: "",
        phone: "",
        handleOrSite: "",
        goals: "",
      });
    }
  };

  const buildWhatsAppLink = (text: string) =>
    `https://wa.me/2349067623555?text=${encodeURIComponent(text)}`;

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
          className="pointer-events-none absolute -top-24 right-1/4 w-[520px] h-[280px] rounded-full bg-white/10 blur-3xl"
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white mb-5 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-[#34D399]" />
            <span>
              Paid Meta Ads Agency · Nigerian B2B &amp; E-Commerce Brands
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-soro-display text-3xl sm:text-5xl lg:text-[54px] !font-normal !text-white leading-[1.1] tracking-[-0.025em] mb-5 max-w-4xl"
          >
            Get 300+ qualified leads a month from Meta ads on Facebook and
            Instagram
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="text-base sm:text-lg text-[#E0E7FF] max-w-2xl leading-relaxed mb-7"
          >
            We build, launch, and manage Meta ads for Nigerian B2B and
            e-commerce brands. You get qualified leads and orders. We handle the
            creative copy, landing page, tracking, and daily optimisation.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.15 }}
            className="flex flex-wrap items-center justify-center gap-3.5 mb-7"
          >
            <button
              type="button"
              onClick={() =>
                selectPackageAndScroll("Free 30-Minute Ad Audit Call")
              }
              className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F7F8FC] text-[#0B0F19] px-7 py-3.5 text-sm font-extrabold shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>Book Audit Now</span>
              <ArrowRight size={15} className="text-[#4353FF]" />
            </button>

            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-full bg-white/12 hover:bg-white/20 border border-white/25 text-white px-6 py-3.5 text-sm font-bold backdrop-blur-md transition-all"
            >
              <span>Starter Plans (From ₦50,000)</span>
            </a>

            <a
              href={buildWhatsAppLink(
                "Hello ChyWeb Digital! I want to book a Meta Ads audit / campaign strategy call."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-3.5 text-sm font-bold transition-all"
            >
              <MessageCircle size={15} />
              <span>WhatsApp Desk</span>
            </a>
          </motion.div>

          <a
            href={CHYWEB_LOCATION.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 px-4 py-1.5 text-xs font-medium text-white mb-7 transition-colors"
          >
            <MapPin size={13} className="text-[#93C5FD] flex-shrink-0" />
            <span>Lagos Agency HQ · {CHYWEB_LOCATION.fullAddress}</span>
          </a>

          {/* 4-Item Quick Proof Strip */}
          <div className="w-full max-w-3xl grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-6 border-t border-white/20">
            {[
              { label: "Verified Proof", value: "220K+ Meta Reach" },
              { label: "Starter Audit", value: "₦50,000 One-Time" },
              { label: "Ownership", value: "Your Own Ad Account" },
              { label: "Lock-In", value: "No Long Contracts" },
            ].map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl border border-white/20 bg-white/10 px-3 py-2.5 text-center flex flex-col justify-center"
              >
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#E0E7FF]">
                  {spec.label}
                </div>
                <div className="text-xs sm:text-[13px] font-extrabold text-white mt-0.5">
                  {spec.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: DIAGNOSTIC ("Is your Meta ads money working as hard as you are?")
      ================================================================ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] border border-[#4353FF]/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-3">
            <Flame size={12} />
            <span>The Budget Leak Audit</span>
          </span>
          <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal text-[#0B0F19] leading-tight">
            Is your Meta ads money working as hard as you are?
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7 mb-8 items-stretch">
          {[
            {
              tag: "Scenario 01 · Self-Managed",
              title: "If you run ads yourself:",
              subtitle:
                "Why boosting posts drains Naira budget without predictable buyers.",
              problems: SELF_RUN_PROBLEMS,
              footerLabel: "Outcome: Rising cost per lead & weak Pixel signal",
              footerChip: "No Buying Intent",
              topBar: "from-[#4353FF] via-[#6366F1] to-[#4353FF]",
              glow: "bg-[#4353FF]/10",
              iconBox: "bg-[#EEF2FF] border-[#4353FF]/25 text-[#4353FF]",
              badgeText: "text-[#4353FF] bg-[#EEF2FF] border-[#4353FF]/25",
              rowBorder: "hover:border-[#4353FF]/40",
              bulletBg: "bg-[#4353FF] text-white",
              chipStyle: "bg-[#EEF2FF] text-[#4353FF] border-[#4353FF]/25",
            },
            {
              tag: "Scenario 02 · Past Vendor",
              title: "If you hired before:",
              subtitle:
                "Why generic agencies leave Nigerian buyers & follow-up unaddressed.",
              problems: HIRED_BEFORE_PROBLEMS,
              footerLabel: "Outcome: Unclear ROI & leads left without follow-up",
              footerChip: "Broken Follow-Up",
              topBar: "from-[#0B0F19] via-[#1E293B] to-[#4353FF]",
              glow: "bg-[#0B0F19]/8",
              iconBox: "bg-[#0B0F19] border-[#0B0F19] text-white",
              badgeText: "text-white bg-[#0B0F19] border-[#0B0F19]",
              rowBorder: "hover:border-[#0B0F19]/30",
              bulletBg: "bg-[#0B0F19] text-white",
              chipStyle: "bg-[#F1F5F9] text-[#0B0F19] border-[#CBD5E1]",
            },
          ].map((card, cardIdx) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: cardIdx * 0.08 }}
              className="group relative rounded-[26px] bg-white border border-[#E2E8F0] p-7 sm:p-8 shadow-[0_14px_38px_-20px_rgba(11,15,25,0.1)] hover:shadow-[0_24px_54px_-22px_rgba(11,15,25,0.16)] hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col justify-between"
            >
              {/* Top Accent Bar & Soft Corner Wash */}
              <div
                aria-hidden="true"
                className={`absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${card.topBar}`}
              />
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full ${card.glow} blur-2xl`}
              />

              <div className="relative z-10">
                {/* Card Header */}
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-[10.5px] font-extrabold uppercase tracking-wider mb-3 ${card.badgeText}`}
                    >
                      <span>{card.tag}</span>
                    </span>
                    <h3 className="font-soro-display text-2xl sm:text-[26px] !font-normal text-[#0B0F19] leading-tight">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#64748B] mt-1">
                      {card.subtitle}
                    </p>
                  </div>
                  <div
                    className={`w-11 h-11 rounded-2xl border flex items-center justify-center flex-shrink-0 ${card.iconBox}`}
                  >
                    <AlertCircle size={20} />
                  </div>
                </div>

                {/* Framed Leak Symptom Rows */}
                <ul className="space-y-2.5">
                  {card.problems.map((item, pIdx) => (
                    <li
                      key={item}
                      className={`rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]/90 ${card.rowBorder} px-4 py-3.5 flex items-center gap-3.5 transition-colors`}
                    >
                      <span
                        className={`w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0 text-[11px] font-extrabold ${card.bulletBg}`}
                      >
                        0{pIdx + 1}
                      </span>
                      <span className="text-sm font-medium text-[#1E293B] leading-snug">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Card Bottom Impact Summary */}
              <div className="relative z-10 pt-4 mt-6 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-semibold text-[#64748B]">
                  {card.footerLabel}
                </span>
                <span
                  className={`px-2.5 py-0.5 rounded-full border text-[10.5px] font-extrabold uppercase tracking-wider ${card.chipStyle}`}
                >
                  {card.footerChip}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* How We Fixed It Banner */}
        <div className="rounded-3xl bg-[#0B0F19] text-white p-7 sm:p-9 border border-white/10 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-12 -top-12 w-56 h-56 rounded-full bg-[#4353FF]/25 blur-3xl"
          />
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#93C5FD] mb-2">
              <CheckCircle2 size={14} />
              <span>How we fixed it</span>
            </div>
            <p className="font-soro-display text-xl sm:text-2xl !font-normal !text-white leading-snug">
              A full system: a sharp offer, direct-response copy, a landing page
              that converts, correct tracking, and a follow-up sequence that
              turns leads into customers.
            </p>
          </div>

          <button
            type="button"
            onClick={() =>
              selectPackageAndScroll("Free 30-Minute Ad Audit Call")
            }
            className="relative z-10 inline-flex items-center justify-center gap-2 rounded-full bg-[#4353FF] hover:bg-[#3242EE] px-6 py-3.5 text-xs sm:text-sm font-bold text-white flex-shrink-0 transition-colors cursor-pointer"
          >
            <span>Fix My Ad Funnel</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: 4-STEP SETUP PROCESS ("How We Set Up Your Meta Ads For You")
      ================================================================ */}
      <section className="bg-white border-y border-[#E2E8F0] py-14 sm:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-11">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] border border-[#4353FF]/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-3">
              <Zap size={12} />
              <span>Clear 4-Step Execution</span>
            </span>
            <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal text-[#0B0F19]">
              How We Set Up Your Meta Ads For You
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.num}
                className="rounded-3xl bg-[#F7F8FC] border border-[#E2E8F0] p-6 hover:border-[#4353FF]/50 hover:bg-white hover:shadow-lg transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#4353FF] text-white font-extrabold text-sm flex items-center justify-center mb-5 shadow-xs">
                    {step.num}
                  </div>
                  <h3 className="font-soro-display text-xl !font-normal text-[#0B0F19] mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: DELIVERABLES ("What You Get")
      ================================================================ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] border border-[#4353FF]/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-3">
              <Sparkles size={12} />
              <span>Full-Funnel Deliverables</span>
            </span>
            <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal text-[#0B0F19]">
              What You Get
            </h2>
          </div>
          <p className="text-sm text-[#64748B] max-w-md">
            Every engagement aligns ad creative, high-intent landing pages,
            Pixel/Conversion tracking, and transparent weekly numbers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {DELIVERABLES.map((item, idx) => {
            const Icon = DELIVERABLE_ICONS[idx % DELIVERABLE_ICONS.length];
            return (
              <div
                key={item.title}
                className={`rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-7 shadow-2xs hover:border-[#4353FF]/45 transition-all ${
                  idx === 4 ? "md:col-span-2 lg:col-span-1" : ""
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#EEF2FF] text-[#4353FF] flex items-center justify-center">
                    <Icon size={20} />
                  </div>
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#4353FF] bg-[#F7F8FC] border border-[#E2E8F0] px-2.5 py-1 rounded-full">
                    {item.tag}
                  </span>
                </div>
                <h3 className="font-soro-display text-xl !font-normal text-[#0B0F19] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            );
          })}

          {/* Bonus Ownership Card */}
          <div className="rounded-3xl bg-[#4353FF] text-white p-6 sm:p-7 flex flex-col justify-between shadow-lg">
            <div>
              <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/25 text-white flex items-center justify-center mb-4">
                <ShieldCheck size={20} />
              </div>
              <h3 className="font-soro-display text-xl !font-normal !text-white mb-2">
                100% Owned Ad Account &amp; Data
              </h3>
              <p className="text-xs sm:text-sm text-[#E0E7FF] leading-relaxed">
                Everything runs inside your own Meta Business Manager and ad
                account. You keep every Pixel signal, audience, and creative
                asset permanently.
              </p>
            </div>
            <div className="pt-4 mt-4 border-t border-white/20 text-xs font-bold text-white">
              Zero agency lock-in · Pay as you go
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 5: PROOF ("Results From Nigerian Brands")
      ================================================================ */}
      <section className="bg-white border-y border-[#E2E8F0] py-14 sm:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] border border-[#4353FF]/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-3">
              <TrendingUp size={12} />
              <span>Verified Ads Manager Exports</span>
            </span>
            <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal text-[#0B0F19] mb-2">
              Results From Nigerian Brands
            </h2>
            <p className="text-sm text-[#64748B]">
              Real campaign reach and WhatsApp messaging conversations delivered
              for Nigerian brands inside Meta Ads Manager. Click any export to
              inspect full-size.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {META_PROOF_CARDS.map((card) => (
              <button
                key={card.src}
                type="button"
                onClick={() => setLightboxProof(card)}
                className="group text-left rounded-3xl bg-[#F7F8FC] border border-[#E2E8F0] overflow-hidden hover:border-[#4353FF]/50 hover:shadow-xl transition-all cursor-pointer flex flex-col"
              >
                <div className="p-2 pb-0 w-full">
                  <div className="relative h-48 w-full rounded-2xl overflow-hidden bg-[#0B0F19]">
                    <img
                      src={card.src}
                      alt={card.title}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <span className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 text-[#0B0F19] flex items-center justify-center shadow-sm">
                      <Maximize2 size={13} />
                    </span>
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-1">
                      {card.tag}
                    </div>
                    <h3 className="font-soro-display text-lg !font-normal text-[#0B0F19] mb-1.5">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#64748B] leading-relaxed mb-3">
                      {card.detail}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#E2E8F0] text-xs font-extrabold text-[#4353FF]">
                    {card.metric}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 6: PRICING ("Our Affordable Meta Ads Package")
      ================================================================ */}
      <section id="pricing" className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18">
        <div className="text-center max-w-3xl mx-auto mb-11">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] border border-[#4353FF]/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-3">
            <span>Our Affordable Meta Ads Package</span>
          </span>
          <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal text-[#0B0F19] mb-2">
            Starter Plans: Simple pricing. Start where you need to.
          </h2>
          <p className="text-sm sm:text-base text-[#475569]">
            Begin with a diagnostic audit, let us build your full setup in 1
            week, or hand over daily management completely.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch mb-6">
          {META_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative transition-all ${
                pkg.featured
                  ? "bg-white border-2 border-[#4353FF] shadow-[0_24px_60px_-24px_rgba(67,83,255,0.3)]"
                  : "bg-white border border-[#E2E8F0] shadow-[0_14px_34px_-20px_rgba(11,15,25,0.08)]"
              }`}
            >
              {pkg.featured && (
                <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#4353FF] text-white text-[10px] font-extrabold uppercase tracking-widest shadow-sm">
                  {pkg.badge}
                </span>
              )}

              <div>
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-1">
                  {pkg.badge}
                </div>
                <h3 className="font-soro-display text-2xl !font-normal text-[#0B0F19] mb-2">
                  {pkg.tierName}
                </h3>
                <div className="flex items-baseline gap-1.5 mb-2">
                  <span className="text-4xl font-extrabold text-[#0B0F19] tracking-tight tabular-nums">
                    ₦{pkg.price}
                  </span>
                  <span className="text-xs font-semibold text-[#64748B]">
                    / {pkg.billing}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed pb-5 mb-5 border-b border-[#F1F5F9]">
                  {pkg.desc}
                </p>

                <ul className="space-y-3 mb-8">
                  {pkg.features.map((feat) => (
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

              <button
                type="button"
                onClick={() => selectPackageAndScroll(pkg.id)}
                className={`w-full inline-flex items-center justify-center gap-2 rounded-full py-3.5 px-6 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  pkg.featured
                    ? "bg-[#4353FF] hover:bg-[#3242EE] text-white shadow-md"
                    : "bg-[#F7F8FC] hover:bg-[#EEF2FF] border border-[#E2E8F0] hover:border-[#4353FF]/40 text-[#0B0F19] hover:text-[#4353FF]"
                }`}
              >
                <span>{pkg.ctaLabel}</span>
                <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>

        {/* Ad Spend Transparency Note */}
        <div className="rounded-2xl bg-[#EEF2FF] border border-[#4353FF]/25 px-5 py-3.5 text-center text-xs sm:text-sm font-bold text-[#0B0F19] flex items-center justify-center gap-2 max-w-xl mx-auto">
          <Info size={16} className="text-[#4353FF] flex-shrink-0" />
          <span>Note Pls: Ad spend is paid separately to Meta.</span>
        </div>
      </section>

      {/* ================================================================
          SECTION 7: FREE 30-MINUTE AD AUDIT BOOKING FORM
      ================================================================ */}
      <section
        id="audit-form"
        className="max-w-5xl mx-auto px-4 sm:px-6 pb-16 pt-4"
      >
        <div className="rounded-[28px] bg-white border border-[#E2E8F0] shadow-[0_24px_60px_-24px_rgba(11,15,25,0.12)] overflow-hidden grid grid-cols-1 lg:grid-cols-12">
          {/* Left Pitch Column */}
          <div className="lg:col-span-5 bg-[#0B0F19] text-white p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/20 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#93C5FD] mb-4">
                <FileCheck2 size={12} />
                <span>Free Strategy Session</span>
              </span>
              <h2 className="font-soro-display text-2xl sm:text-3xl !font-normal !text-white leading-tight mb-3">
                Book your free 30-minute ad audit call.
              </h2>
              <p className="text-sm text-[#CBD5E1] leading-relaxed mb-6">
                We review your current campaigns, find gaps in targeting, budget
                use, and conversion tracking, and show you what to fix first.
                You leave with a plan, whether you hire us or not.
              </p>

              <ul className="space-y-3 text-xs text-[#E2E8F0]">
                {[
                  "Targeting & creative hook teardown",
                  "Meta Pixel & conversion tracking audit",
                  "Landing page & WhatsApp lead-flow check",
                  "Clear action plan whether you hire us or not",
                ].map((pt) => (
                  <li key={pt} className="flex items-center gap-2">
                    <CheckCircle2
                      size={14}
                      className="text-[#34D399] flex-shrink-0"
                    />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 mt-6 border-t border-white/15">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#94A3B8] mb-1">
                Prefer WhatsApp Directly?
              </div>
              <a
                href={buildWhatsAppLink(
                  "Hello ChyWeb Digital! I'd like to book a free 30-minute Meta Ads audit call."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-[#93C5FD] transition-colors"
              >
                <span>Message +234 906 762 3555</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 p-7 sm:p-9">
            {submittedBrief ? (
              <div className="h-full flex flex-col justify-center items-center text-center py-6">
                <div className="w-14 h-14 rounded-2xl bg-[#ECFDF5] border border-[#059669]/20 text-[#059669] flex items-center justify-center mb-4">
                  <CheckCircle2 size={28} />
                </div>
                <h3 className="font-soro-display text-2xl !font-normal text-[#0B0F19] mb-2">
                  Audit Request Received, {submittedBrief.name}!
                </h3>
                <p className="text-sm text-[#475569] max-w-md leading-relaxed mb-6">
                  We have logged your request for{" "}
                  <strong className="text-[#0B0F19]">
                    {submittedBrief.plan}
                  </strong>{" "}
                  (Preferred Slot:{" "}
                  <strong className="text-[#4353FF]">
                    {submittedBrief.slot}
                  </strong>
                  ). Tap below to confirm your call on WhatsApp.
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <a
                    href={buildWhatsAppLink(
                      `Hello ChyWeb Digital! I just booked "${submittedBrief.plan}" (${submittedBrief.name}, ${submittedBrief.phone}). Preferred slot: ${submittedBrief.slot}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#4353FF] hover:bg-[#3242EE] px-6 py-3 text-sm font-bold text-white shadow-md transition-all"
                  >
                    <MessageCircle size={15} />
                    <span>Confirm Slot on WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedBrief(null)}
                    className="rounded-full border border-[#E2E8F0] px-5 py-3 text-xs font-bold text-[#475569] hover:text-[#0B0F19] cursor-pointer"
                  >
                    Submit Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleAuditSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1.5">
                    Selected Option / Package
                  </label>
                  <select
                    value={selectedPlan}
                    onChange={(e) => setSelectedPlan(e.target.value)}
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm font-semibold text-[#0B0F19] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
                  >
                    <option value="Free 30-Minute Ad Audit Call">
                      Free 30-Minute Ad Audit Call
                    </option>
                    {META_PACKAGES.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.id}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1.5">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) =>
                        setFormState({ ...formState, name: e.target.value })
                      }
                      placeholder="e.g. Tunde Adeyemi"
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0B0F19] placeholder:text-[#94A3B8] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1.5">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0B0F19] placeholder:text-[#94A3B8] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1.5">
                      WhatsApp Phone Number
                    </label>
                    <input
                      type="tel"
                      value={formState.phone}
                      onChange={(e) =>
                        setFormState({ ...formState, phone: e.target.value })
                      }
                      placeholder="+234 800 000 0000"
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0B0F19] placeholder:text-[#94A3B8] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1.5">
                      Website or Instagram Handle
                    </label>
                    <input
                      type="text"
                      value={formState.handleOrSite}
                      onChange={(e) =>
                        setFormState({
                          ...formState,
                          handleOrSite: e.target.value,
                        })
                      }
                      placeholder="https://... or @brandname"
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0B0F19] placeholder:text-[#94A3B8] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#334155] mb-1.5">
                    What are your monthly lead/order goals?
                  </label>
                  <textarea
                    rows={3}
                    value={formState.goals}
                    onChange={(e) =>
                      setFormState({ ...formState, goals: e.target.value })
                    }
                    placeholder="Share your product/service, monthly budget range, and current challenge..."
                    className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0B0F19] placeholder:text-[#94A3B8] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
                  />
                </div>

                <CallSlotPicker onChange={setPreferredSlot} />

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#4353FF] hover:bg-[#3242EE] disabled:opacity-60 text-white py-3.5 px-6 text-sm font-bold shadow-md transition-all cursor-pointer"
                >
                  <Send size={15} />
                  <span>
                    {submitting ? "Submitting Request..." : "Book Audit Now"}
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 8: FAQ SECTION
      ================================================================ */}
      <div className="pb-16">
        <FaqSection
          faqs={META_FAQS}
          title="Frequently Asked Questions"
          subtitle="Straightforward answers on onboarding, ad account ownership, reporting, and contracts."
          supportTitle="Need help choosing between Audit, Setup, and Done-for-You?"
          supportDesc="Message our Lagos Paid Ads desk directly on WhatsApp."
          whatsappMessage="Hello ChyWeb Digital, I have a question about your Meta Ads packages."
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 mt-4 text-center text-xs text-[#64748B]">
          Want to learn how to run Meta Ads yourself instead?{" "}
          <Link
            href="/digital-marketing-training-nigeria"
            prefetch={false}
            className="font-bold text-[#4353FF] hover:underline"
          >
            Explore Digital Marketing Training in Nigeria →
          </Link>
        </div>
      </div>

      {/* LIGHTBOX FOR PROOF EXPORTS */}
      <AnimatePresence>
        {lightboxProof && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxProof(null)}
            className="fixed inset-0 z-50 bg-[#0B0F19]/85 backdrop-blur-sm p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.96 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl border border-[#E2E8F0]"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2E8F0]">
                <div>
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF]">
                    {lightboxProof.tag}
                  </div>
                  <div className="text-base font-bold text-[#0B0F19]">
                    {lightboxProof.title} · {lightboxProof.metric}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxProof(null)}
                  aria-label="Close lightbox"
                  className="w-9 h-9 rounded-full bg-[#F7F8FC] border border-[#E2E8F0] flex items-center justify-center text-[#0B0F19] hover:bg-[#E2E8F0] cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="bg-[#0B0F19] p-4 max-h-[75vh] overflow-auto">
                <img
                  src={lightboxProof.src}
                  alt={lightboxProof.title}
                  className="w-full h-auto rounded-xl"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
