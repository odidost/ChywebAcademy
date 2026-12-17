"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Building,
  Check,
  CheckCircle2,
  Globe,
  HeartPulse,
  Layers,
  Lock,
  MapPin,
  Megaphone,
  MessageCircle,
  Monitor,
  PhoneCall,
  Search,
  Send,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import FaqSection from "@/components/FaqSection";
import CallSlotPicker from "@/components/CallSlotPicker";
import HealthcareAuditModal from "@/components/HealthcareAuditModal";
import HealthcareVisibilityChecker from "@/components/HealthcareVisibilityChecker";
import HealthcareClusterNav from "@/components/HealthcareClusterNav";
import HealthcareMobileStickyBar from "@/components/HealthcareMobileStickyBar";
import { CHYWEB_LOCATION } from "@/lib/location";
import { sendFormNotification } from "@/lib/notify";
import { supabase } from "@/lib/supabase";
import {
  CLINICAL_EXECUTION_ADVANTAGES,
  CLINICAL_PROCESS_STEPS,
  GENERIC_AGENCY_RISKS,
  HEALTHCARE_FACILITY_TYPES,
  HEALTHCARE_FAQS,
  HEALTHCARE_PACKAGES,
  HEALTHCARE_SEARCH_TICKER,
  HEALTHCARE_SERVICES,
  LIVE_APPOINTMENTS,
} from "./healthcareData";

const SERVICE_ICONS = [Globe, Search, Megaphone, MapPin, Share2];
const FACILITY_ICONS = [HeartPulse, Building, Activity];

function PaperGrain() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-[0.035] mix-blend-overlay"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
      }}
    />
  );
}

function NairaPrice({
  amount,
  dark = false,
}: {
  amount: string;
  dark?: boolean;
}) {
  return (
    <div
      className={`inline-flex items-start tabular-nums tracking-[-0.025em] ${
        dark ? "text-white" : "text-[#141C4D]"
      }`}
    >
      <span
        className={`text-base font-bold mr-1 mt-1 ${
          dark ? "text-[#93C5FD]" : "text-[#64748B]"
        }`}
      >
        ₦
      </span>
      <span className="text-[32px] font-extrabold leading-none">{amount}</span>
    </div>
  );
}

export default function HealthcareMarketingClient() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalService, setModalService] = useState(
    "Healthcare Digital Marketing Audit"
  );
  const [currentNotificationIndex, setCurrentNotificationIndex] = useState(0);
  const [moraView, setMoraView] = useState<"desktop" | "treatments" | "mobile">(
    "desktop"
  );

  const [selectedPlan, setSelectedPlan] = useState<string>(
    "Free Clinical Visibility Audit"
  );
  const [preferredSlot, setPreferredSlot] = useState<string>(
    "Flexible · Anytime Mon–Sat (WAT)"
  );
  const [formState, setFormState] = useState({
    name: "",
    facilityName: "",
    facilityType: "Specialist / Private Clinic",
    email: "",
    phone: "",
    cityOrSite: "",
    goals: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedBrief, setSubmittedBrief] = useState<{
    name: string;
    facility: string;
    plan: string;
    phone: string;
    slot: string;
  } | null>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentNotificationIndex(
        (prev) => (prev + 1) % LIVE_APPOINTMENTS.length
      );
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const openAudit = (service = "Healthcare Digital Marketing Audit") => {
    setModalService(service);
    setIsModalOpen(true);
  };

  const selectPackageAndScroll = (planLabel: string) => {
    setSelectedPlan(planLabel);
    setSubmittedBrief(null);
    const el = document.getElementById("audit-form");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const buildWhatsAppLink = (text: string) =>
    `https://wa.me/2349067623555?text=${encodeURIComponent(text)}`;

  const handleAuditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formState.name.trim() ||
      !formState.email.trim() ||
      !formState.facilityName.trim()
    ) {
      return;
    }
    setSubmitting(true);

    const facilityDisplay = `${formState.facilityName.trim()} (${formState.facilityType})`;
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const subject = `[Healthcare Marketing] ${selectedPlan}`;
      const messageBody = `Package / Audit: ${selectedPlan}\nFacility: ${facilityDisplay}\nPreferred Call Slot: ${preferredSlot}\nCity / Website: ${
        formState.cityOrSite.trim() || "Not provided"
      }\nWhatsApp: ${formState.phone.trim() || "Not provided"}\nGoals: ${
        formState.goals.trim() || "Requesting confidential clinical visibility audit"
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
          name: `${formState.name.trim()} — ${formState.facilityName.trim()}`,
          email: formState.email.trim(),
          phone: formState.phone.trim(),
          subject,
          courseOrService: selectedPlan,
          message: messageBody,
          page: "/healthcare-digital-marketing-nigeria",
        }),
      ]);
    } catch {
      // Fall back gracefully to confirmation panel
    } finally {
      setSubmitting(false);
      setSubmittedBrief({
        name: formState.name.trim(),
        facility: formState.facilityName.trim(),
        plan: selectedPlan,
        phone: formState.phone.trim(),
        slot: preferredSlot,
      });
      setFormState({
        name: "",
        facilityName: "",
        facilityType: "Specialist / Private Clinic",
        email: "",
        phone: "",
        cityOrSite: "",
        goals: "",
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#141C4D]">
      {/* ================================================================
          SECTION 1: COBALT FLAGSHIP HERO
      ================================================================ */}
      <section className="relative overflow-hidden bg-[#4353FF] text-white pt-10 pb-12 sm:pt-12 sm:pb-16 border-b border-white/15">
        <PaperGrain />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff24_1px,transparent_1px)] [background-size:24px_24px] opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-[540px] h-[280px] rounded-full bg-white/10 blur-3xl"
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="inline-flex flex-wrap items-center justify-center gap-2 rounded-full bg-white/15 border border-white/25 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white mb-4 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>ChyWeb Healthcare Growth</span>
            <span className="text-white/40">|</span>
            <span className="text-[#DBEAFE] inline-flex items-center gap-1">
              <ShieldCheck size={12} />
              <span>NDPA &amp; PCN 2026 Compliant</span>
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-soro-display text-3xl sm:text-5xl lg:text-[52px] !font-normal !text-white leading-[1.08] tracking-[-0.025em] mb-3.5 max-w-4xl text-balance"
          >
            Healthcare Digital Marketing Across Lagos, Nigeria
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="text-base sm:text-lg font-semibold text-[#DBEAFE] mb-2.5 max-w-2xl"
          >
            Get found by patients searching for urgent and specialist care right now.
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14 }}
            className="text-sm text-[#E0E7FF] max-w-2xl leading-relaxed mb-6"
          >
            Built for Nigerian clinics, multi-department hospitals, and licensed
            pharmacies across Lagos, Abuja, Port Harcourt, and nationwide—engineered
            for patient trust, Google Maps 3-Pack discovery, and regulatory safety.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.18 }}
            className="flex flex-wrap items-center justify-center gap-3 mb-5"
          >
            <button
              type="button"
              onClick={() =>
                selectPackageAndScroll("Free Clinical Visibility Audit")
              }
              className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F7F8FC] text-[#141C4D] px-7 py-3 text-sm font-extrabold shadow-lg hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>Book a Free Clinical Audit</span>
              <ArrowRight size={15} className="text-[#4353FF]" />
            </button>

            <a
              href="#pricing"
              className="inline-flex items-center gap-2 rounded-full bg-white/12 hover:bg-white/20 border border-white/25 text-white px-6 py-3 text-sm font-bold backdrop-blur-md transition-all"
            >
              <span>Packages From ₦500,000</span>
            </a>

            <a
              href={buildWhatsAppLink(
                "Hello ChyWeb Digital! I represent a healthcare facility in Nigeria and want to audit our patient search visibility."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white px-5 py-3 text-sm font-bold transition-all"
            >
              <PhoneCall size={15} className="text-[#93C5FD]" />
              <span>WhatsApp: {CHYWEB_LOCATION.phoneDisplay}</span>
            </a>
          </motion.div>

          <a
            href={CHYWEB_LOCATION.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 px-4 py-1.5 text-xs font-medium text-white mb-6 transition-colors"
          >
            <MapPin size={13} className="text-[#93C5FD] flex-shrink-0" />
            <span>Lagos Agency HQ &middot; {CHYWEB_LOCATION.fullAddress}</span>
          </a>

          {/* 4-Item Quick Proof Strip */}
          <div className="w-full max-w-4xl grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-5 border-t border-white/20 mb-7">
            {[
              { label: "National Reach", value: "109M+ Online NG" },
              { label: "E-Pharmacy Rules", value: "PCN 2026 Aligned" },
              { label: "Patient Privacy", value: "NDPA Safe Forms" },
              { label: "One-Time Build", value: "30 Days Done-For-You" },
            ].map((spec) => (
              <div
                key={spec.label}
                className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-center flex flex-col justify-center"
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

          {/* Interactive Patient Discovery Cockpit Showcase */}
          <div className="w-full max-w-5xl rounded-[28px] overflow-hidden shadow-2xl border border-white/30 bg-[#1B258F] text-left">
            <div className="bg-[#182182] px-4 sm:px-6 py-2.5 border-b border-white/15 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 text-white/75 text-[11px] font-mono border border-white/10">
                <Lock size={11} className="text-emerald-400" />
                <span>chyweb.com.ng/healthcare/patient-discovery-cockpit</span>
              </div>
              <div className="flex items-center gap-2 text-[11px] font-bold text-emerald-300 bg-emerald-500/15 px-2.5 py-1 rounded-full border border-emerald-500/25">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span>Patient Discovery Live</span>
              </div>
            </div>

            <div className="relative p-5 sm:p-7 bg-gradient-to-br from-[#2332D0] via-[#1D289E] to-[#162080]">
              <PaperGrain />
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                <div className="lg:col-span-7 space-y-3">
                  <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#93C5FD]">
                    Local Google 3-Pack &middot; Symptom Intent &middot; AI Overviews
                  </div>
                  <h2 className="font-soro-display text-2xl sm:text-[28px] !font-normal !text-white leading-tight">
                    Guiding worried patients to your doctors when every minute counts.
                  </h2>
                  <p className="text-xs sm:text-sm text-[#E0E7FF] leading-relaxed">
                    Patients rarely type your hospital&apos;s legal name first—they search symptoms, emergency hours, and &ldquo;near me&rdquo; maps pins.
                  </p>
                  {/* Calm In-Cockpit Search Intent Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {HEALTHCARE_SEARCH_TICKER.slice(0, 3).map((q) => (
                      <span
                        key={q}
                        className="inline-flex items-center gap-1.5 rounded-full bg-white/10 border border-white/15 px-2.5 py-1 text-[10.5px] font-medium text-white/90"
                      >
                        <Search size={10} className="text-[#93C5FD]" />
                        <span>&ldquo;{q}&rdquo;</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-3">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentNotificationIndex}
                      initial={{ opacity: 0, y: -12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ duration: 0.3 }}
                      className="rounded-2xl bg-[#4353FF] border border-white/25 p-4 text-white shadow-lg"
                    >
                      <div className="flex items-center justify-between gap-2 text-[10px] font-extrabold uppercase tracking-wider text-[#DBEAFE] mb-1">
                        <span>{LIVE_APPOINTMENTS[currentNotificationIndex].status}</span>
                        <span className="font-mono text-white/80">
                          {LIVE_APPOINTMENTS[currentNotificationIndex].time}
                        </span>
                      </div>
                      <div className="text-sm font-extrabold text-white">
                        {LIVE_APPOINTMENTS[currentNotificationIndex].title}
                      </div>
                      <div className="text-[11px] text-[#E0E7FF] mt-0.5">
                        {LIVE_APPOINTMENTS[currentNotificationIndex].facility}
                      </div>
                      <div className="mt-2 pt-2 border-t border-white/15 flex items-center justify-between text-[10px] font-bold text-emerald-300">
                        <span>Source: {LIVE_APPOINTMENTS[currentNotificationIndex].channel}</span>
                        <span>Confirmed</span>
                      </div>
                    </motion.div>
                  </AnimatePresence>

                  <div className="rounded-2xl bg-white/8 border border-white/15 p-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center text-[#93C5FD]">
                        <Star size={14} className="fill-[#93C5FD]" />
                      </div>
                      <div>
                        <div className="text-xs font-extrabold text-white">
                          Maps + AEO Visibility
                        </div>
                        <div className="text-[10px] text-[#DBEAFE]/80">
                          Google 3-Pack &amp; AI Assistants
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-emerald-300">
                      4–8 Weeks
                    </span>
                  </div>
                </div>
              </div>

              {/* Clean Divided Porcelain Metrics Dock */}
              <div className="relative z-10 mt-5 rounded-2xl bg-white border border-slate-200 grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0] items-center text-[#141C4D] overflow-hidden shadow-md">
                <div className="p-3.5 sm:p-4">
                  <span className="text-[10px] text-[#4353FF] font-extrabold block uppercase tracking-wider mb-0.5">
                    Nigerian Web Market
                  </span>
                  <strong className="text-base sm:text-lg font-extrabold text-[#141C4D] font-mono">
                    109M+ Users
                  </strong>
                  <span className="text-[10px] text-[#64748B] font-semibold block mt-0.5">
                    2026 digital patient base
                  </span>
                </div>

                <div className="p-3.5 sm:p-4">
                  <span className="text-[10px] text-[#4353FF] font-extrabold block uppercase tracking-wider mb-0.5">
                    Local Maps Focus
                  </span>
                  <strong className="text-base sm:text-lg font-extrabold text-[#141C4D] font-mono">
                    Google 3-Pack
                  </strong>
                  <span className="text-[10px] text-[#64748B] font-semibold block mt-0.5">
                    Urgent &ldquo;near me&rdquo; search
                  </span>
                </div>

                <div className="p-3.5 sm:p-4">
                  <span className="text-[10px] text-[#4353FF] font-extrabold block uppercase tracking-wider mb-0.5">
                    Regulatory Posture
                  </span>
                  <strong className="text-base sm:text-lg font-extrabold text-[#141C4D] font-mono">
                    NDPA &amp; PCN
                  </strong>
                  <span className="text-[10px] text-[#64748B] font-semibold block mt-0.5">
                    2026 E-Pharmacy aligned
                  </span>
                </div>

                <div className="col-span-2 sm:col-span-1 p-3 sm:p-3.5 bg-[#F8FAFF]">
                  <button
                    type="button"
                    onClick={() => openAudit("Healthcare Marketing Audit")}
                    className="w-full py-3 px-4 rounded-xl bg-[#4353FF] hover:bg-[#3242EE] text-white font-bold text-xs sm:text-sm shadow-sm transition-all cursor-pointer flex items-center justify-center gap-2"
                  >
                    <span>Claim Audit</span>
                    <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: DIGITAL SHIFT & ARCHITECTURAL BENTO STRIP
      ================================================================ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E2E8F0] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] shadow-2xs mb-3">
            <Users size={12} />
            <span>01 / Nigerian Digital Healthcare Shift</span>
          </span>
          <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal text-[#141C4D] leading-tight mb-4">
            Patients are searching for care online—whether your facility shows up or not
          </h2>
          <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
            DataReportal&apos;s Digital 2026 report places Nigeria&apos;s internet
            population at around <strong>109 million people</strong>, backed by
            over <strong>142 million active internet subscriptions</strong> recorded
            by the NCC. Coupled with the{" "}
            <strong>Electronic Pharmacy Regulations 2026</strong>{" "}
            permitting online consultations and licensed dispensing, digital
            discovery is now the front door to Nigeria&apos;s healthcare market.
          </p>
        </div>

        {/* Single Architectural 3-Column Bento Strip */}
        <div className="rounded-[28px] bg-white border border-[#E2E8F0] shadow-[0_14px_40px_-24px_rgba(20,28,77,0.12)] grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0] mb-12 overflow-hidden">
          {[
            {
              fig: "FIG 01",
              stat: "2026 Regs",
              title: "Electronic Pharmacy Laws",
              desc: "Formally permitting prescriptions and dispensing tied to online consultations under PCN registration frameworks.",
              accent: "text-[#4353FF]",
            },
            {
              fig: "FIG 02",
              stat: "142M+ Lines",
              title: "Mobile-First Care Discovery",
              desc: "Patients verify clinic hours, read doctor credentials, and tap call buttons directly from Google Maps on mobile.",
              accent: "text-emerald-600",
            },
            {
              fig: "FIG 03",
              stat: "200M+ Pop",
              title: "Africa's Largest Care Market",
              desc: "Local search and AI answer engines increasingly decide which specialist hospital gets booked first.",
              accent: "text-[#2332D0]",
            },
          ].map((card) => (
            <div key={card.title} className="p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#64748B] mb-2">
                  {card.fig}
                </div>
                <div className={`text-2xl font-extrabold font-mono ${card.accent} mb-2`}>
                  {card.stat}
                </div>
                <h3 className="font-soro-display text-xl !font-normal text-[#141C4D] mb-2">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {card.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Contrasting 2-Card Editorial Comparison (Slate vs Cobalt White) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7 mb-8 items-stretch">
          {/* Card 01: Cool Slate Wash for Vendor Risks */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35 }}
            className="relative rounded-[28px] bg-[#F1F4FA] border border-[#CBD5E1] p-7 sm:p-8 overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#2332D0] text-white text-[10.5px] font-extrabold uppercase tracking-wider mb-3">
                    Scenario 01 &middot; Generic Vendors
                  </span>
                  <h3 className="font-soro-display text-2xl !font-normal text-[#141C4D] leading-tight">
                    Why retail tactics fail clinics:
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] mt-1">
                    Treating a hospital or pharmacy like an e-commerce store creates regulatory exposure.
                  </p>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-[#2332D0] text-white flex items-center justify-center flex-shrink-0">
                  <AlertCircle size={20} />
                </div>
              </div>

              <ul className="space-y-2.5">
                {GENERIC_AGENCY_RISKS.map((item, idx) => (
                  <li
                    key={item}
                    className="rounded-2xl bg-white border border-[#E2E8F0] px-4 py-3.5 flex items-center gap-3.5"
                  >
                    <span className="w-6 h-6 rounded-lg bg-[#2332D0] text-white flex items-center justify-center flex-shrink-0 text-[11px] font-extrabold">
                      0{idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#1E293B] leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 mt-6 border-t border-[#CBD5E1]/70 flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#475569]">
                Outcome: Wasted budget &amp; license risk
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#2332D0] text-white text-[10px] font-extrabold uppercase tracking-wider">
                Compliance Exposure
              </span>
            </div>
          </motion.div>

          {/* Card 02: Pure White + Cobalt Top Bar for ChyWeb Clinical Standard */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="relative rounded-[28px] bg-white border border-[#4353FF]/30 p-7 sm:p-8 shadow-[0_18px_46px_-22px_rgba(67,83,255,0.22)] overflow-hidden flex flex-col justify-between"
          >
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-1.5 bg-[#4353FF]"
            />
            <div>
              <div className="flex items-start justify-between gap-4 mb-5">
                <div>
                  <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#EEF2FF] border border-[#4353FF]/25 text-[#4353FF] text-[10.5px] font-extrabold uppercase tracking-wider mb-3">
                    Scenario 02 &middot; ChyWeb Standard
                  </span>
                  <h3 className="font-soro-display text-2xl !font-normal text-[#141C4D] leading-tight">
                    How we build patient acquisition:
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] mt-1">
                    Accurate clinical messaging, NDPA safeguards, and high-intent search capture.
                  </p>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-[#EEF2FF] border border-[#4353FF]/25 text-[#4353FF] flex items-center justify-center flex-shrink-0">
                  <ShieldCheck size={20} />
                </div>
              </div>

              <ul className="space-y-2.5">
                {CLINICAL_EXECUTION_ADVANTAGES.map((item, idx) => (
                  <li
                    key={item}
                    className="rounded-2xl bg-[#F8FAFF] border border-[#4353FF]/15 px-4 py-3.5 flex items-center gap-3.5"
                  >
                    <span className="w-6 h-6 rounded-lg bg-[#4353FF] text-white flex items-center justify-center flex-shrink-0 text-[11px] font-extrabold">
                      0{idx + 1}
                    </span>
                    <span className="text-xs sm:text-sm font-medium text-[#141C4D] leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 mt-6 border-t border-[#F1F5F9] flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-[#475569]">
                Outcome: Qualified bookings with zero compliance drift
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#EEF2FF] text-[#4353FF] border border-[#4353FF]/25 text-[10px] font-extrabold uppercase tracking-wider">
                NDPA &amp; PCN Safe
              </span>
            </div>
          </motion.div>
        </div>

        {/* Real Healthcare Client Trust Anchor (Porcelain Restraint Bar) */}
        <div className="rounded-[28px] bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-[0_14px_40px_-24px_rgba(20,28,77,0.12)] flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl px-4 py-3 flex items-center justify-center w-fit flex-shrink-0">
              <Image
                src="/images/clients/pinecrest-healthcare.webp"
                alt="Pine Crest Healthcare Ltd."
                width={110}
                height={48}
                unoptimized
                className="h-9 w-auto object-contain"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>Live Healthcare Client Delivery</span>
              </div>
              <h3 className="font-soro-display text-xl sm:text-2xl !font-normal text-[#141C4D]">
                Trusted by Pine Crest Healthcare Ltd.
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] mt-1 max-w-2xl">
                We architect credible, patient-ready healthcare web platforms and
                search infrastructure designed for trust from the very first tap.
              </p>
            </div>
          </div>

          <a
            href="https://pinecrestng.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2332D0] hover:bg-[#4353FF] px-6 py-3 text-xs sm:text-sm font-bold text-white flex-shrink-0 transition-colors shadow-sm"
          >
            <span>Inspect Pine Crest Live</span>
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Interactive Clinical UX Concept Showcase: Mora Dental */}
        <div
          id="mora-showcase"
          className="mt-6 rounded-[28px] bg-white border border-[#E2E8F0] shadow-[0_18px_46px_-22px_rgba(20,28,77,0.12)] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center"
        >
          <div className="lg:col-span-5 p-7 sm:p-9 space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] border border-[#4353FF]/20 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-3">
                <span>Clinical UX Concept &middot; Interactive Reference</span>
              </div>
              <h3 className="font-soro-display text-2xl sm:text-[26px] !font-normal text-[#141C4D] leading-tight mb-2">
                Mora Dental Clinic: Built-to-Convert Patient Flow
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                Inspect how we structure specialist clinic websites for anxious
                mobile patients—clear treatment navigation, calm clinical
                hierarchy, and a multi-step visit-request flow.
              </p>
            </div>

            {/* Interactive View Switcher */}
            <div>
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-[#64748B] mb-2">
                Switch Concept View
              </div>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "desktop" as const, label: "Desktop", icon: Monitor },
                  { id: "treatments" as const, label: "Treatments", icon: Layers },
                  { id: "mobile" as const, label: "Mobile Flow", icon: Smartphone },
                ].map((tab) => {
                  const TabIcon = tab.icon;
                  const active = moraView === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setMoraView(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? "bg-[#4353FF] text-white shadow-sm"
                          : "bg-[#F7F8FC] text-[#475569] border border-[#E2E8F0] hover:border-[#4353FF]/40"
                      }`}
                    >
                      <TabIcon size={13} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <a
                href="https://mora-dental.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#4353FF] hover:bg-[#3242EE] px-5 py-3 text-xs font-bold text-white shadow-sm transition-colors"
              >
                <span>Open Live Demo</span>
                <ArrowUpRight size={14} />
              </a>

              <button
                type="button"
                onClick={() =>
                  selectPackageAndScroll(
                    "Clinic Growth (₦650,000 One-Time · 30 Days Done-For-You)"
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F8FC] hover:bg-[#EEF2FF] border border-[#E2E8F0] px-5 py-3 text-xs font-bold text-[#141C4D] transition-colors cursor-pointer"
              >
                <span>Build This for Your Clinic</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>

          {/* Edge-to-Edge Framed Showcase Surface (Zero Double-Chrome) */}
          <div className="lg:col-span-7 bg-[#F4F6FB] border-t lg:border-t-0 lg:border-l border-[#E2E8F0] p-4 sm:p-6">
            <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-white shadow-lg">
              <AnimatePresence mode="wait">
                <motion.div
                  key={moraView}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.22 }}
                  className="flex items-center justify-center bg-white"
                >
                  {moraView === "desktop" && (
                    <Image
                      src="/images/work/mora-desktop.webp"
                      alt="Mora Dental Clinic desktop homepage showcase"
                      width={1200}
                      height={750}
                      unoptimized
                      className="w-full h-auto max-h-[380px] object-cover object-top"
                    />
                  )}
                  {moraView === "treatments" && (
                    <Image
                      src="/images/work/mora-treatments.webp"
                      alt="Mora Dental Clinic treatments grid interface"
                      width={1200}
                      height={750}
                      unoptimized
                      className="w-full h-auto max-h-[380px] object-cover object-top"
                    />
                  )}
                  {moraView === "mobile" && (
                    <div className="py-5 px-4 bg-[#F8FAFC] w-full flex justify-center">
                      <Image
                        src="/images/work/mora-mobile.webp"
                        alt="Mora Dental Clinic mobile booking responsive view"
                        width={520}
                        height={820}
                        unoptimized
                        className="h-[340px] w-auto object-contain rounded-2xl border border-[#E2E8F0] shadow-md"
                      />
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: OUR 5 CLINICAL GROWTH SERVICES (PURE WHITE BAND)
      ================================================================ */}
      <section className="bg-white border-y border-[#E2E8F0] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] border border-[#4353FF]/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-3">
                <Sparkles size={12} />
                <span>02 / Full-Funnel Clinical Services</span>
              </span>
              <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal text-[#141C4D]">
                Our Healthcare Digital Marketing Services
              </h2>
            </div>
            <p className="text-sm text-[#64748B] max-w-md">
              Ethical, clinical-grade patient acquisition systems built strictly
              within Nigerian medical and pharmacy regulations.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {HEALTHCARE_SERVICES.map((svc, idx) => {
              const Icon = SERVICE_ICONS[idx % SERVICE_ICONS.length];
              return (
                <motion.div
                  key={svc.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="group rounded-[26px] bg-[#F8FAFC] border border-[#E2E8F0] p-7 hover:bg-white hover:border-[#4353FF]/45 hover:shadow-[0_14px_34px_-18px_rgba(67,83,255,0.22)] transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-11 h-11 rounded-2xl bg-white border border-[#E2E8F0] text-[#4353FF] flex items-center justify-center group-hover:bg-[#4353FF] group-hover:text-white group-hover:border-[#4353FF] transition-colors">
                        <Icon size={20} />
                      </div>
                      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#475569] bg-white border border-[#E2E8F0] px-2.5 py-1 rounded-full">
                        {svc.highlight}
                      </span>
                    </div>
                    <h3 className="font-soro-display text-xl !font-normal text-[#141C4D] mb-2">
                      {svc.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {svc.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}

            {/* 6th Highlight Card: Compliance Guarantee */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.3, delay: 0.25 }}
              className="rounded-[26px] bg-[#4353FF] text-white p-7 flex flex-col justify-between shadow-lg relative overflow-hidden"
            >
              <PaperGrain />
              <div className="relative z-10">
                <div className="w-11 h-11 rounded-2xl bg-white/15 border border-white/25 text-white flex items-center justify-center mb-5">
                  <ShieldCheck size={20} />
                </div>
                <h3 className="font-soro-display text-xl !font-normal !text-white mb-2">
                  NDPA &amp; NAFDAC Safeguards
                </h3>
                <p className="text-xs sm:text-sm text-[#E0E7FF] leading-relaxed">
                  Patient data stays separated from clinical records, inquiry forms
                  carry clear NDPA notices, and zero prescription-drug ads put
                  your license at risk.
                </p>
              </div>
              <div className="relative z-10 pt-4 mt-4 border-t border-white/20 text-xs font-bold text-white">
                Built for Nigerian health governance
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: WHO WE WORK WITH + DIAGNOSTIC (SOFT INDIGO CANVAS)
      ================================================================ */}
      <section className="bg-[#EFF3FD]/70 border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#4353FF]/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] shadow-2xs mb-3">
              <Building size={12} />
              <span>03 / Facility Specialisations</span>
            </span>
            <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal text-[#141C4D] mb-2">
              Who We Work With
            </h2>
            <p className="text-sm text-[#475569]">
              Specialised digital growth systems tailored to how each Nigerian
              care provider operates.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
            {HEALTHCARE_FACILITY_TYPES.map((item, idx) => {
              const Icon = FACILITY_ICONS[idx % FACILITY_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="rounded-[26px] bg-white border border-[#E2E8F0] p-7 shadow-2xs hover:border-[#4353FF]/50 hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-11 h-11 rounded-2xl bg-[#EEF2FF] text-[#4353FF] flex items-center justify-center">
                        <Icon size={20} />
                      </div>
                      <span className="text-[10px] font-mono font-bold text-[#4353FF] bg-[#EEF2FF] px-2.5 py-1 rounded-full border border-[#4353FF]/20">
                        {item.badge}
                      </span>
                    </div>
                    <h3 className="font-soro-display text-xl !font-normal text-[#141C4D] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#F1F5F9] text-[11px] font-bold text-[#4353FF]">
                    Focus: {item.metrics}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Interactive Facility Visibility Checker */}
          <div id="diagnostic">
            <HealthcareVisibilityChecker onOpenAudit={openAudit} />
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 5: 4-STEP CONNECTED CLINICAL LAUNCH ROADMAP
      ================================================================ */}
      <section className="bg-white border-b border-[#E2E8F0] py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] border border-[#4353FF]/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-3">
              <Zap size={12} />
              <span>04 / Clinical Execution Roadmap</span>
            </span>
            <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal text-[#141C4D]">
              How We Launch Your Patient Acquisition Engine
            </h2>
          </div>

          <div className="relative">
            {/* Desktop connecting hairline */}
            <div
              aria-hidden="true"
              className="hidden lg:block absolute top-11 left-12 right-12 h-px bg-[#E2E8F0] z-0"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 relative z-10">
              {CLINICAL_PROCESS_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="group rounded-[26px] bg-[#F8FAFC] border border-[#E2E8F0] p-6 hover:border-[#4353FF]/50 hover:bg-white hover:shadow-md transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#2332D0] group-hover:bg-[#4353FF] text-white font-extrabold text-sm flex items-center justify-center mb-5 shadow-xs transition-colors">
                    {step.num}
                  </div>
                  <h3 className="font-soro-display text-xl !font-normal text-[#141C4D] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 6: ONE-TIME CLINICAL PACKAGES (500K · 650K · 800K · 550K)
      ================================================================ */}
      <section
        id="pricing"
        className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-20"
      >
        <div className="text-center max-w-3xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E2E8F0] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] shadow-2xs mb-3">
            <TrendingUp size={12} />
            <span>05 / One-Time Payment &middot; 30 Days Done-For-You</span>
          </span>
          <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal text-[#141C4D] mb-2">
            Healthcare Digital Marketing Packages in Nigeria
          </h2>
          <p className="text-sm text-[#475569]">
            One-time payment covering a full 30-day Done-For-You build, launch &amp;
            optimisation sprint—zero forced monthly retainers, 100% asset ownership.
          </p>
        </div>

        {/* Transparent Billing & Ad Spend Ownership Notice */}
        <div className="max-w-4xl mx-auto mb-9 rounded-2xl bg-[#EEF2FF] border border-[#4353FF]/25 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs sm:text-[13px] text-[#141C4D]">
          <div className="flex items-start sm:items-center gap-2.5">
            <ShieldCheck size={17} className="text-[#4353FF] flex-shrink-0 mt-0.5 sm:mt-0" />
            <span>
              <strong>Ad Spend Is Separate:</strong> Your advertising budget is{" "}
              <strong>paid directly to your own Meta or Google Ads account</strong>
              —we never mark up or hold your ad budget.
            </span>
          </div>
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-[#4353FF]/20 text-[10.5px] font-extrabold uppercase tracking-wider text-[#4353FF] whitespace-nowrap w-fit">
            100% Ad Account Ownership
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 mb-8 items-stretch">
          {HEALTHCARE_PACKAGES.map((pkg, pkgIdx) => {
            const isFeatured = pkg.highlight;
            const shortCtas = [
              "Choose Starter",
              "Choose Growth",
              "Choose Hospital",
              "Choose Pharmacy",
            ];
            return (
              <div
                key={pkg.id}
                className={`rounded-[28px] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden transition-all ${
                  isFeatured
                    ? "bg-gradient-to-b from-[#4353FF] via-[#3444EB] to-[#2332D0] text-white border border-[#4353FF] ring-4 ring-[#4353FF]/10 shadow-[0_24px_54px_-18px_rgba(67,83,255,0.4)]"
                    : "bg-white text-[#141C4D] border border-[#E2E8F0] shadow-2xs hover:border-[#4353FF]/45 hover:shadow-md"
                }`}
              >
                {isFeatured && <PaperGrain />}
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-1.5 min-h-[22px]">
                    <div
                      className={`text-xs font-extrabold uppercase tracking-wider ${
                        isFeatured ? "text-[#DBEAFE]" : "text-[#4353FF]"
                      }`}
                    >
                      {pkg.name}
                    </div>
                    {"badge" in pkg && pkg.badge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-white/20 border border-white/30 text-white text-[9.5px] font-extrabold uppercase tracking-wider whitespace-nowrap">
                        Popular
                      </span>
                    )}
                  </div>
                  <div
                    className={`text-xs mb-4 ${
                      isFeatured ? "text-[#E0E7FF]" : "text-[#64748B]"
                    }`}
                  >
                    {pkg.bestFor}
                  </div>

                  <NairaPrice amount={pkg.price} dark={isFeatured} />

                  <div
                    className={`text-[11px] font-semibold mt-1.5 mb-4 ${
                      isFeatured ? "text-[#DBEAFE]" : "text-[#64748B]"
                    }`}
                  >
                    {pkg.period}
                  </div>

                  <p
                    className={`text-xs pb-4 mb-4 border-b leading-relaxed ${
                      isFeatured
                        ? "text-[#E0E7FF] border-white/20"
                        : "text-[#475569] border-[#F1F5F9]"
                    }`}
                  >
                    {pkg.desc}
                  </p>

                  <ul className="space-y-2.5 mb-6">
                    {pkg.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2 text-xs ${
                          isFeatured ? "text-white" : "text-[#1E293B]"
                        }`}
                      >
                        <Check
                          size={14}
                          className={`flex-shrink-0 mt-0.5 ${
                            isFeatured ? "text-[#DBEAFE]" : "text-[#4353FF]"
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => selectPackageAndScroll(pkg.id)}
                  className={`relative z-10 w-full py-3 px-4 rounded-full font-bold text-xs flex items-center justify-center gap-2 whitespace-nowrap transition-all cursor-pointer ${
                    isFeatured
                      ? "bg-white hover:bg-[#F7F8FC] text-[#2332D0] shadow-md font-extrabold"
                      : "bg-[#F7F8FC] hover:bg-[#EEF2FF] text-[#141C4D] border border-[#E2E8F0]"
                  }`}
                >
                  <span>{shortCtas[pkgIdx] || `Choose ${pkg.name}`}</span>
                  <ArrowRight size={13} />
                </button>
              </div>
            );
          })}
        </div>

        {/* Clean Two-Column Companion Bar */}
        <div className="rounded-[26px] bg-white border border-[#E2E8F0] shadow-2xs grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#E2E8F0]">
          <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#4353FF]">
                Standalone Diagnostic
              </span>
              <h3 className="font-soro-display text-lg !font-normal text-[#141C4D] mt-0.5">
                Deep Clinical Marketing Audit (One-Time)
              </h3>
              <p className="text-xs text-[#475569] mt-1">
                48-hour full inspection of Google Maps 3-Pack, SEO gaps &amp; NDPA posture.
              </p>
              <div className="text-[#141C4D] font-mono font-extrabold text-base mt-2">
                ₦150,000{" "}
                <span className="text-xs font-sans font-semibold text-[#64748B]">
                  one-time (credited if you upgrade)
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                selectPackageAndScroll(
                  "Deep Clinical Marketing Audit (₦150,000 One-Time)"
                )
              }
              className="px-5 py-3 rounded-full bg-[#F7F8FC] hover:bg-[#EEF2FF] border border-[#E2E8F0] text-[#141C4D] text-xs font-bold transition-all cursor-pointer flex-shrink-0"
            >
              Book Audit
            </button>
          </div>

          <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-700">
                Optional Post-Launch Care
              </span>
              <h3 className="font-soro-display text-lg !font-normal text-[#141C4D] mt-0.5">
                Ongoing Monthly Ads &amp; SEO Care
              </h3>
              <p className="text-xs text-[#475569] mt-1">
                Need ChyWeb Digital to manage weekly Google Ads, Maps updates &amp; content after launch?
              </p>
              <div className="text-emerald-700 font-mono font-extrabold text-base mt-2">
                Optional Retainer{" "}
                <span className="text-xs font-sans font-semibold text-[#64748B]">
                  · Scoped post-launch
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() =>
                selectPackageAndScroll("Optional Monthly Retainer Support")
              }
              className="px-5 py-3 rounded-full bg-[#F7F8FC] hover:bg-[#EEF2FF] border border-[#E2E8F0] text-[#141C4D] text-xs font-bold transition-all cursor-pointer flex-shrink-0"
            >
              Discuss Care Plan
            </button>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 7: CONFIDENTIAL CLINICAL AUDIT & BOOKING FORM
      ================================================================ */}
      <section
        id="audit-form"
        className="bg-[#EEF2FF]/50 border-y border-[#E2E8F0] py-16 sm:py-20"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="rounded-[32px] bg-white border border-[#E2E8F0] overflow-hidden shadow-[0_24px_60px_-24px_rgba(11,15,25,0.18)] grid grid-cols-1 lg:grid-cols-12">
            {/* Left Royal Blue Summary Panel */}
            <div className="lg:col-span-5 bg-gradient-to-br from-[#4353FF] via-[#3444EB] to-[#1D289E] text-white p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 border border-white/25 text-white text-[10.5px] font-extrabold uppercase tracking-wider mb-4">
                  <ShieldCheck size={12} />
                  <span>Confidential Clinical Review</span>
                </div>
                <h2 className="font-soro-display text-2xl sm:text-3xl !font-normal !text-white leading-tight mb-3">
                  Stop losing nearby patients to facilities that simply show up first
                </h2>
                <p className="text-xs sm:text-sm text-[#E0E7FF] leading-relaxed mb-6">
                  Share your facility name and location. We&apos;ll inspect your
                  Google Maps 3-Pack presence, mobile booking speed, and NDPA/PCN
                  readiness—with zero obligation.
                </p>

                <div className="space-y-2.5 text-xs">
                  {[
                    "Google Maps 3-Pack district ranking check",
                    "Symptom & urgent query gap snapshot",
                    "NDPA consent & 2026 E-Pharmacy review",
                    "30-day Done-For-You launch & ad budget plan",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 text-white/90"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-[#93C5FD] flex-shrink-0"
                      />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/15 space-y-2.5 text-xs text-slate-300">
                <a
                  href={CHYWEB_LOCATION.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2 hover:text-white transition-colors"
                >
                  <MapPin
                    size={14}
                    className="text-[#93C5FD] flex-shrink-0 mt-0.5"
                  />
                  <span>{CHYWEB_LOCATION.fullAddress}</span>
                </a>
                <a
                  href={buildWhatsAppLink(
                    "Hello ChyWeb Digital! I want to request a confidential healthcare visibility audit."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-bold text-[#93C5FD] hover:text-white transition-colors"
                >
                  <MessageCircle size={14} />
                  <span>Direct Desk: {CHYWEB_LOCATION.phoneDisplay}</span>
                </a>
              </div>
            </div>

            {/* Right Interactive Booking Form */}
            <div className="lg:col-span-7 p-7 sm:p-9 bg-white">
              {submittedBrief ? (
                <div className="text-center py-8 space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#EEF2FF] text-[#4353FF] flex items-center justify-center mx-auto">
                    <CheckCircle2 size={28} />
                  </div>
                  <h3 className="font-soro-display text-2xl !font-normal text-[#141C4D]">
                    Audit Brief Received, {submittedBrief.name}
                  </h3>
                  <p className="text-sm text-[#475569] max-w-md mx-auto leading-relaxed">
                    We have logged your request for{" "}
                    <strong className="text-[#141C4D]">
                      {submittedBrief.facility}
                    </strong>{" "}
                    ({submittedBrief.plan}) &middot; Preferred Slot:{" "}
                    <strong className="text-[#4353FF]">
                      {submittedBrief.slot}
                    </strong>
                    . Confirm instantly on WhatsApp below if urgent.
                  </p>
                  <div className="flex flex-wrap gap-3 justify-center pt-2">
                    <a
                      href={buildWhatsAppLink(
                        `Hello ChyWeb Digital! I just booked "${submittedBrief.plan}" for ${submittedBrief.facility} (${submittedBrief.name}, ${submittedBrief.phone}). Preferred slot: ${submittedBrief.slot}.`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-[#4353FF] hover:bg-[#3242EE] px-6 py-3 text-sm font-bold text-white shadow-md transition-all"
                    >
                      <MessageCircle size={15} />
                      <span>Confirm on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedBrief(null)}
                      className="rounded-full border border-[#E2E8F0] px-5 py-3 text-xs font-bold text-[#475569] hover:text-[#141C4D] cursor-pointer"
                    >
                      Submit Another Facility
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleAuditSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1.5">
                      Selected Audit / One-Time Package
                    </label>
                    <select
                      value={selectedPlan}
                      onChange={(e) => setSelectedPlan(e.target.value)}
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm font-semibold text-[#141C4D] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
                    >
                      <option value="Free Clinical Visibility Audit">
                        Free Clinical Visibility Audit
                      </option>
                      {HEALTHCARE_PACKAGES.map((p) => (
                        <option key={p.id} value={p.id}>
                          {p.id}
                        </option>
                      ))}
                      <option value="Deep Clinical Marketing Audit (₦150,000 One-Time)">
                        Deep Clinical Marketing Audit (₦150,000 One-Time)
                      </option>
                      <option value="Optional Monthly Retainer Support">
                        Optional Monthly Retainer Support
                      </option>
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
                        placeholder="e.g. Dr. Chinedu Okafor"
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#141C4D] placeholder:text-[#94A3B8] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1.5">
                        Facility / Clinic / Pharmacy Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.facilityName}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            facilityName: e.target.value,
                          })
                        }
                        placeholder="e.g. St. Nicholas Clinic"
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#141C4D] placeholder:text-[#94A3B8] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1.5">
                        Facility Category
                      </label>
                      <select
                        value={formState.facilityType}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            facilityType: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#141C4D] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
                      >
                        <option value="Specialist / Private Clinic">
                          Specialist / Private Clinic
                        </option>
                        <option value="Multi-Department Hospital">
                          Multi-Department Hospital
                        </option>
                        <option value="Community / E-Pharmacy (2026)">
                          Community / E-Pharmacy (2026)
                        </option>
                        <option value="Diagnostic / Lab Centre">
                          Diagnostic / Lab Centre
                        </option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState({ ...formState, email: e.target.value })
                        }
                        placeholder="admin@clinic.com.ng"
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#141C4D] placeholder:text-[#94A3B8] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1.5">
                        WhatsApp / Direct Phone
                      </label>
                      <input
                        type="tel"
                        value={formState.phone}
                        onChange={(e) =>
                          setFormState({ ...formState, phone: e.target.value })
                        }
                        placeholder="+234 800 000 0000"
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#141C4D] placeholder:text-[#94A3B8] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-[#334155] mb-1.5">
                        City / District &amp; Website URL
                      </label>
                      <input
                        type="text"
                        value={formState.cityOrSite}
                        onChange={(e) =>
                          setFormState({
                            ...formState,
                            cityOrSite: e.target.value,
                          })
                        }
                        placeholder="Lekki Phase 1 · https://..."
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#141C4D] placeholder:text-[#94A3B8] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#334155] mb-1.5">
                      Primary Specialties &amp; Growth Priority
                    </label>
                    <textarea
                      rows={2}
                      value={formState.goals}
                      onChange={(e) =>
                        setFormState({ ...formState, goals: e.target.value })
                      }
                      placeholder="e.g. Pediatrics, Dental, or Google Maps 3-Pack rankings in Ikeja..."
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#141C4D] placeholder:text-[#94A3B8] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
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
                      {submitting
                        ? "Submitting Confidential Brief..."
                        : "Request Free Clinical Visibility Audit"}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 8: FAQs & HEALTHCARE CLUSTER SUITE
      ================================================================ */}
      <div className="bg-white pt-10 pb-6">
        <FaqSection
          title="Frequently Asked Questions: Healthcare Digital Marketing in Nigeria"
          subtitle="Clear answers regarding medical advertising compliance, NDPA patient privacy, and one-time pricing."
          faqs={HEALTHCARE_FAQS}
          supportTitle="Need direct guidance for a hospital, clinic, or pharmacy?"
          supportDesc="Message our Lagos Healthcare Growth desk privately on WhatsApp."
          whatsappMessage="Hello ChyWeb Digital, I have a question about compliant healthcare marketing in Nigeria."
        />
      </div>

      <div className="bg-white">
        <HealthcareClusterNav
          currentPath="/healthcare-digital-marketing-nigeria"
          onOpenAuditModal={openAudit}
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-20 md:pb-12 text-center text-xs text-[#64748B]">
          Looking for custom patient-booking web engineering?{" "}
          <Link
            href="/web-design-agency-lagos-nigeria"
            prefetch={false}
            className="font-bold text-[#4353FF] hover:underline"
          >
            Explore ChyWeb Web Design Agency Lagos &rarr;
          </Link>
        </div>
      </div>

      <HealthcareMobileStickyBar
        onOpenAudit={() => openAudit("Healthcare Mobile Audit")}
        ctaText="Free Clinical Audit"
      />

      <HealthcareAuditModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        defaultService={modalService}
        defaultFacilityType="Private Clinic / Specialist Practice"
      />
    </div>
  );
}
