"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  GraduationCap,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { CHYWEB_LOCATION } from "@/lib/location";
import { sendFormNotification } from "@/lib/notify";
import CallSlotPicker from "@/components/CallSlotPicker";

type InquiryCategory = "agency" | "academy" | "corporate";

const TOPICS_BY_CATEGORY: Record<InquiryCategory, string[]> = {
  agency: [
    "Corporate Website Build (from ₦350,000)",
    "WooCommerce / Online Store (from ₦600,000)",
    "SEO & AI Search Visibility Retainer",
    "Meta Ads & Paid Acquisition Campaign",
    "Real Estate / Healthcare / Hospitality Growth",
  ],
  academy: [
    "10-Week Digital Marketing Masterclass",
    "5-Week SEO & AI Search Programme",
    "4-Week Paid Ads (Google & Meta) Track",
    "Web Design (WordPress & Next.js) Training",
    "AI & Productivity Cohort / Installment Plan",
  ],
  corporate: [
    "In-House Team Digital Marketing Training",
    "Custom AI Workflow & Automation Build",
    "Agency Partnership / White-Label Inquiry",
    "Media, Speaking & General Press",
  ],
};

const CATEGORY_META: Record<
  InquiryCategory,
  { label: string; helper: string; placeholder: string; whatsappNumber: string; recipient: string }
> = {
  agency: {
    label: "Agency Project",
    helper: "Routed directly to Oko David (Growth) & Stephen Odido (Tech)",
    placeholder:
      "Tell us briefly about your business, website URL (if any), and the outcome or launch timeline you want...",
    whatsappNumber: "2349067623555",
    recipient: "ChyWeb Digital Agency Team",
  },
  academy: {
    label: "Academy Admissions",
    helper: "Routed to ChyWeb Academy Admissions Desk",
    placeholder:
      "Share your current experience level, preferred cohort mode (Physical Lagos or Live Online), and any questions on fees or instalments...",
    whatsappNumber: "2349067623555",
    recipient: "ChyWeb Academy Admissions",
  },
  corporate: {
    label: "Corporate / Partnership",
    helper: "Custom team workshops, multi-seat billing & AI systems",
    placeholder:
      "Tell us your team size, training focus or custom systems requirement, and preferred dates...",
    whatsappNumber: "2348138780514",
    recipient: "ChyWeb Digital Leadership",
  },
};

const HERO_STATS = [
  { value: "< 2 Hours", label: "WhatsApp Reply" },
  { value: "Mon – Sat", label: "9 AM – 6 PM WAT" },
  { value: "Lagos HQ", label: "Physical & Remote" },
  { value: "Direct Access", label: "Senior Leadership" },
];

const QUICK_FAQS = [
  {
    q: "How fast will I get a response after reaching out?",
    a: "WhatsApp inquiries during business hours (Mon–Sat, 9 AM–6 PM WAT) are answered in under 2 hours. Form and email submissions receive a same-day response from a senior lead.",
  },
  {
    q: "Can we meet in person in Lagos or over Google Meet?",
    a: `Yes. Visit our office at ${CHYWEB_LOCATION.fullAddress} or book a Google Meet/Zoom strategy session via WhatsApp or the form above.`,
  },
  {
    q: "Do you accept instalment payments for training or projects?",
    a: "Yes. Agency website builds follow milestone billing (deposit + launch balance), and ChyWeb Academy cohorts offer flexible 2-part instalment plans.",
  },
];

export default function ContactClient() {
  const [category, setCategory] = useState<InquiryCategory>("agency");
  const [preferredSlot, setPreferredSlot] = useState("Flexible · Anytime Mon–Sat (WAT)");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: TOPICS_BY_CATEGORY.agency[0],
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<{
    name: string;
    category: InquiryCategory;
    subject: string;
    message: string;
    slot: string;
  } | null>(null);
  const [copiedField, setCopiedField] = useState<"email" | "address" | null>(null);
  const [showCampusMap, setShowCampusMap] = useState(false);

  const handleCategoryChange = (next: InquiryCategory) => {
    setCategory(next);
    setFormData((prev) => ({
      ...prev,
      subject: TOPICS_BY_CATEGORY[next][0],
    }));
  };

  const handleCopyText = async (field: "email" | "address", value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2200);
    } catch {
      // Clipboard fallback ignored safely
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setSubmitting(true);
    try {
      const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
      const subject = `[${CATEGORY_META[category].label}] ${formData.subject}`;
      const fullMessage = `Preferred Call / Visit Slot: ${preferredSlot}\n\n${formData.message.trim()}`;

      await Promise.allSettled([
        supabaseUrl && !supabaseUrl.includes("placeholder.supabase.co")
          ? supabase.from("contact_messages").insert([
              {
                name: formData.name.trim(),
                email: formData.email.trim(),
                phone: formData.phone.trim() || null,
                subject,
                message: fullMessage,
                status: "new",
              },
            ])
          : Promise.resolve(),
        sendFormNotification({
          kind: category === "academy" ? "enrollment" : "contact",
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          subject,
          courseOrService: formData.subject,
          message: fullMessage,
          page: "/contact",
        }),
      ]);
    } catch {
      // Keep submission UX smooth even if optional Supabase insert is offline
    } finally {
      setSubmitting(false);
      setSubmittedRecord({
        name: formData.name.trim(),
        category,
        subject: formData.subject,
        message: formData.message.trim(),
        slot: preferredSlot,
      });
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: TOPICS_BY_CATEGORY[category][0],
        message: "",
      });
    }
  };

  const buildWhatsAppHref = (number: string, text: string) =>
    `https://wa.me/${number}?text=${encodeURIComponent(text)}`;

  return (
    <div className="min-h-screen bg-white text-[#0B0F19]">
      {/* ================================================================
          SECTION 1: COBALT HERO + RESPONSE SLA STRIP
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
            <span>Contact ChyWeb Digital · Agency &amp; Academy</span>
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.05 }}
            className="font-soro-display text-3xl sm:text-5xl lg:text-[56px] leading-[1.08] tracking-normal !font-normal !text-[#E0E7FF] mb-4"
          >
            Let&apos;s Talk Growth Systems.{" "}
            <span className="text-white underline decoration-[#A5B4FC]/60 decoration-4 underline-offset-8">
              Or Your Next Cohort.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="text-base sm:text-lg text-white/85 leading-relaxed mb-7 max-w-2xl"
          >
            Reach our Lagos team directly — whether you need a conversion website, SEO &amp; AI
            Search growth retainer, ROI-tracked Meta Ads, or seat details for our next live cohort.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.16 }}
            className="flex flex-wrap items-center justify-center gap-3.5 mb-8"
          >
            <a
              href={buildWhatsAppHref(
                "2349067623555",
                "Hello ChyWeb Digital, I would like to discuss a project or training cohort."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F4F6FF] text-[#4353FF] px-8 py-3.5 text-sm font-bold shadow-[0_12px_28px_rgba(11,15,25,0.22)] hover:scale-[1.02] transition-all"
            >
              <MessageCircle size={16} />
              <span>Chat on WhatsApp Now</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </a>

            <a
              href="#inquiry-form"
              className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-white/10 hover:bg-white/20 text-white px-7 py-3.5 text-sm font-bold transition-colors"
            >
              <span>Send Inquiry Brief</span>
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
            className="w-full max-w-2xl grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-6 border-t border-white/20"
          >
            {HERO_STATS.map((stat) => (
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
          SECTION 2: DIRECT ROUTING DESKS (AGENCY VS ACADEMY)
      ================================================================ */}
      <section className="py-12 md:py-14 bg-[#F7F9FF] border-b border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#4353FF] mb-1.5">
                <Sparkles size={13} />
                <span>Skip Waiting · Direct Routing</span>
              </span>
              <h2 className="font-soro-display text-2xl sm:text-[34px] leading-[1.12] !font-normal text-[#0B0F19]">
                Reach the Exact Team Desk You Need
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#64748B] max-w-md">
              Connect directly with our Marketing Head, CTO, or Academy Admissions Desk — zero
              automated call trees.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Desk 1: Agency Strategy & Web Engineering */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.38 }}
              className="rounded-3xl border border-[#E2E8F0] bg-white p-7 sm:p-8 shadow-[0_14px_34px_-16px_rgba(11,15,25,0.08)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF0FF] border border-[#4353FF]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#4353FF]">
                    <Briefcase size={12} />
                    For Businesses &amp; Founders
                  </span>
                  <span className="text-[11px] font-semibold text-[#64748B]">Fixed Naira Scope</span>
                </div>
                <h3 className="font-soro-display text-2xl !font-normal text-[#0B0F19] mb-2">
                  Agency Strategy &amp; Build Desk
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-6">
                  Speak with <strong className="whitespace-nowrap">Oko David</strong> (SEO &amp; Meta Ads growth) or{" "}
                  <strong className="whitespace-nowrap">Stephen Odido</strong>{" "}(Websites from ₦350k, WooCommerce from ₦600k &amp;
                  AI systems).
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppHref(
                    "2349067623555",
                    "Hello Oko David, I'd like to discuss an agency SEO, Meta Ads, or website growth project."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="soro-primary-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs sm:text-sm font-bold text-white"
                >
                  <span>Strategy (Oko David)</span>
                  <ArrowRight size={14} />
                </a>
                <a
                  href={buildWhatsAppHref(
                    "2348138780514",
                    "Hello Stephen Odido, I'd like to discuss building a website or custom AI workflow."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0B0F19] transition-colors"
                >
                  <span>Tech Build (Stephen Odido)</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </motion.div>

            {/* Desk 2: Academy Cohort Admissions */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.38, delay: 0.08 }}
              className="rounded-3xl border border-[#E2E8F0] bg-white p-7 sm:p-8 shadow-[0_14px_34px_-16px_rgba(11,15,25,0.08)] flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] border border-[#10B981]/25 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#059669]">
                    <GraduationCap size={12} />
                    For Learners &amp; Teams
                  </span>
                  <span className="text-[11px] font-semibold text-[#64748B]">4–10 Week Tracks</span>
                </div>
                <h3 className="font-soro-display text-2xl !font-normal text-[#0B0F19] mb-2">
                  ChyWeb Academy Admissions Desk
                </h3>
                <p className="text-sm text-[#475569] leading-relaxed mb-6">
                  Get next cohort start dates, Lagos classroom vs. live virtual details, instalment
                  schedules, or corporate multi-seat training rates.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppHref(
                    "2349067623555",
                    "Hello ChyWeb Academy Admissions, I have a question about upcoming training cohorts and fees."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B0F19] hover:bg-[#4353FF] px-5 py-2.5 text-xs sm:text-sm font-bold text-white transition-colors"
                >
                  <MessageCircle size={14} />
                  <span>Admissions WhatsApp</span>
                </a>
                <Link
                  href="/enroll"
                  prefetch={false}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0B0F19] transition-colors"
                >
                  <span>Reserve Cohort Seat</span>
                  <ArrowUpRight size={14} />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 3: CONTACT CHANNELS & SMART INQUIRY FORM
      ================================================================ */}
      <section id="inquiry-form" className="py-16 md:py-22 bg-white">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Official Channels & Onboarding Process */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="rounded-3xl border border-[#E2E8F0] bg-[#FAFAFA] p-7 sm:p-8 shadow-[0_14px_34px_-16px_rgba(11,15,25,0.06)]">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#E2E8F0]">
                <span className="text-xs font-bold uppercase tracking-wider text-[#4353FF]">
                  Official Contact Channels
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[11px] font-bold text-[#059669]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] animate-pulse" />
                  Active Desk
                </span>
              </div>

              <div className="flex flex-col gap-5">
                {/* Phone */}
                <div className="flex items-start gap-3.5">
                  <motion.div
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.4 }}
                    className="w-10 h-10 rounded-xl bg-[#EEF0FF] border border-[#4353FF]/15 flex items-center justify-center text-[#4353FF] shrink-0"
                  >
                    <Phone size={18} />
                  </motion.div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] block">
                      Phone &amp; WhatsApp Lines
                    </span>
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-0.5">
                      <a
                        href="tel:+2349067623555"
                        className="text-sm font-bold text-[#0B0F19] hover:text-[#4353FF] transition-colors"
                      >
                        0906 762 3555
                      </a>
                      <span className="text-[#CBD5E1]">·</span>
                      <a
                        href="tel:+2348138780514"
                        className="text-sm font-bold text-[#0B0F19] hover:text-[#4353FF] transition-colors"
                      >
                        0813 878 0514
                      </a>
                    </div>
                  </div>
                </div>

                {/* Email with Copy */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EEF0FF] border border-[#4353FF]/15 flex items-center justify-center text-[#4353FF] shrink-0">
                    <Mail size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] block">
                      Official Email
                    </span>
                    <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                      <a
                        href="mailto:chywebacademy@gmail.com"
                        className="text-sm font-bold text-[#0B0F19] hover:text-[#4353FF] transition-colors truncate"
                      >
                        chywebacademy@gmail.com
                      </a>
                      <button
                        type="button"
                        onClick={() => handleCopyText("email", "chywebacademy@gmail.com")}
                        className="inline-flex items-center gap-1 rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#475569] transition-colors cursor-pointer"
                      >
                        {copiedField === "email" ? (
                          <>
                            <Check size={11} className="text-[#059669]" />
                            <span className="text-[#059669]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={11} />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Headquarters */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EEF0FF] border border-[#4353FF]/15 flex items-center justify-center text-[#4353FF] shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] block">
                      Lagos Office &amp; Training Campus
                    </span>
                    <p className="text-sm font-bold text-[#0B0F19] mt-0.5 leading-snug">
                      {CHYWEB_LOCATION.fullAddress}
                    </p>
                    <p className="text-xs text-[#64748B] mt-1">
                      Physical executive strategy meetings &amp; hybrid academy sessions in Lagos,
                      plus remote delivery worldwide.
                    </p>
                    <div className="mt-2.5 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => handleCopyText("address", CHYWEB_LOCATION.fullAddress)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] px-2.5 py-1 text-[11px] font-semibold text-[#475569] transition-colors cursor-pointer"
                      >
                        {copiedField === "address" ? (
                          <>
                            <Check size={11} className="text-[#059669]" />
                            <span className="text-[#059669]">Address Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy size={11} />
                            <span>Copy Address</span>
                          </>
                        )}
                      </button>
                      <a
                        href={CHYWEB_LOCATION.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-[#EEF0FF] hover:bg-[#4353FF] text-[#4353FF] hover:text-white px-2.5 py-1 text-[11px] font-bold transition-colors"
                      >
                        <Navigation size={11} />
                        <span>Google Maps</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Hours & Campus Visit */}
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#EEF0FF] border border-[#4353FF]/15 flex items-center justify-center text-[#4353FF] shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] block">
                      Consultation &amp; Admissions Hours
                    </span>
                    <p className="text-sm font-bold text-[#0B0F19] mt-0.5">
                      Mon – Sat: 9:00 AM – 6:00 PM WAT
                    </p>
                    <a
                      href={CHYWEB_LOCATION.visitWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#059669] hover:underline"
                    >
                      <MessageCircle size={12} />
                      <span>Book an in-person office visit →</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Process Card + Lightweight Click-to-Load Campus Map */}
            <div className="rounded-3xl border border-[#E2E8F0] bg-[#F7F9FF] p-7 sm:p-8 shadow-[0_14px_34px_-16px_rgba(11,15,25,0.06)]">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#059669] mb-4">
                <ShieldCheck size={15} />
                <span>What Happens After You Reach Out</span>
              </div>
              <ol className="flex flex-col gap-4">
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#4353FF] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#0B0F19]">Direct Senior Review</p>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      Your brief goes straight to Oko David, Stephen Odido, or our Admissions Desk —
                      never an automated ticket queue.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#4353FF] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#0B0F19]">15-Minute Clarity Call or Audit</p>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      We review your current site, ad funnel, or career goal and give honest
                      recommendations before any invoice is issued.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-[#4353FF] text-white text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <div>
                    <p className="text-sm font-bold text-[#0B0F19]">Clear Scope or Cohort Seat</p>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      You receive upfront Naira pricing, timelines, and deliverables in writing —
                      zero hidden lock-in terms.
                    </p>
                  </div>
                </li>
              </ol>

              <div className="mt-6 pt-5 border-t border-[#E2E8F0]">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#4353FF] block">
                      Awoyaya Campus Landmark
                    </span>
                    <p className="text-xs font-semibold text-[#475569]">
                      {CHYWEB_LOCATION.landmark}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowCampusMap((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] px-3 py-1.5 text-[11px] font-bold text-[#0B0F19] transition-colors cursor-pointer"
                  >
                    <MapPin size={12} className="text-[#4353FF]" />
                    <span>{showCampusMap ? "Hide Map" : "Load Interactive Map"}</span>
                  </button>
                </div>

                {showCampusMap && (
                  <div className="mt-2 rounded-2xl overflow-hidden border border-[#CBD5E1] bg-white h-56">
                    <iframe
                      title="ChyWeb Digital & Academy — 1 Molat Plaza, Gbetu New Road, Awoyaya, Ibeju-Lekki"
                      src={CHYWEB_LOCATION.googleMapsEmbedUrl}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="w-full h-full border-0"
                    />
                  </div>
                )}

                <div className="mt-4 flex flex-wrap gap-4 text-xs font-bold">
                  <Link
                    href="/pricing"
                    prefetch={false}
                    className="inline-flex items-center gap-1 text-[#4353FF] hover:underline"
                  >
                    <span>Compare Agency Packages</span>
                    <ArrowUpRight size={13} />
                  </Link>
                  <Link
                    href="/student-work"
                    prefetch={false}
                    className="inline-flex items-center gap-1 text-[#0B0F19] hover:text-[#4353FF]"
                  >
                    <span>See Portfolio &amp; Student Work</span>
                    <ArrowUpRight size={13} />
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Smart Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E2E8F0] bg-white p-7 sm:p-10 shadow-[0_24px_60px_-20px_rgba(11,15,25,0.1)]">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-wider text-[#4353FF] block mb-1.5">
                  Send a Project or Cohort Brief
                </span>
                <h2 className="font-soro-display text-2xl sm:text-3xl !font-normal text-[#0B0F19]">
                  Tell Us What You Want to Achieve
                </h2>
              </div>

              {/* Category Switcher Tabs */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 p-1.5 rounded-2xl bg-[#F1F5F9] mb-6">
                {(["agency", "academy", "corporate"] as InquiryCategory[]).map((key) => {
                  const active = category === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => handleCategoryChange(key)}
                      className={`rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all cursor-pointer ${
                        active
                          ? "bg-white text-[#4353FF] shadow-sm border border-[#E2E8F0]"
                          : "text-[#64748B] hover:text-[#0B0F19]"
                      }`}
                    >
                      {CATEGORY_META[key].label}
                    </button>
                  );
                })}
              </div>

              <p className="text-xs font-medium text-[#64748B] mb-6 flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-[#059669] shrink-0" />
                <span>{CATEGORY_META[category].helper}</span>
              </p>

              {submittedRecord ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="rounded-2xl border border-[#10B981]/30 bg-[#ECFDF5]/60 p-7 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-[#10B981] text-white flex items-center justify-center mx-auto mb-4 shadow-sm">
                    <Check size={22} />
                  </div>
                  <h3 className="font-soro-display text-2xl !font-normal text-[#0B0F19] mb-2">
                    Thank you, {submittedRecord.name}!
                  </h3>
                  <p className="text-sm text-[#334155] leading-relaxed max-w-md mx-auto mb-6">
                    Your inquiry about <strong>{submittedRecord.subject}</strong>{" "}
                    (Preferred Slot: <strong className="text-[#4353FF]">{submittedRecord.slot}</strong>) has been logged
                    for {CATEGORY_META[submittedRecord.category].recipient}. Expect a reply within
                    one business day — or open this exact brief on WhatsApp for immediate chat.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={buildWhatsAppHref(
                        CATEGORY_META[submittedRecord.category].whatsappNumber,
                        `Hello ChyWeb Digital, I just submitted the contact form.\nName: ${submittedRecord.name}\nTopic: ${submittedRecord.subject}\nPreferred Slot: ${submittedRecord.slot}\nDetails: ${submittedRecord.message}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="soro-primary-pill inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs sm:text-sm font-bold text-white"
                    >
                      <MessageCircle size={15} />
                      <span>Send Brief via WhatsApp</span>
                      <ArrowRight size={14} />
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedRecord(null)}
                      className="inline-flex items-center rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] px-5 py-3 text-xs sm:text-sm font-bold text-[#0B0F19] transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5 text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-bold text-[#334155] mb-1.5"
                      >
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Chidi Okonkwo"
                        className="w-full rounded-xl border border-[#CBD5E1] bg-[#FAFAFA] focus:bg-white focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15 px-4 py-3 text-sm text-[#0B0F19] transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-bold text-[#334155] mb-1.5"
                      >
                        Phone / WhatsApp Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="e.g. 0803 000 0000"
                        className="w-full rounded-xl border border-[#CBD5E1] bg-[#FAFAFA] focus:bg-white focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15 px-4 py-3 text-sm text-[#0B0F19] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-bold text-[#334155] mb-1.5"
                    >
                      Email Address *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@company.com"
                      className="w-full rounded-xl border border-[#CBD5E1] bg-[#FAFAFA] focus:bg-white focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15 px-4 py-3 text-sm text-[#0B0F19] transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-bold text-[#334155] mb-1.5"
                    >
                      What Can We Help With?
                    </label>
                    <select
                      id="contact-subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full rounded-xl border border-[#CBD5E1] bg-[#FAFAFA] focus:bg-white focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15 px-4 py-3 text-sm font-medium text-[#0B0F19] transition-all cursor-pointer"
                    >
                      {TOPICS_BY_CATEGORY[category].map((topic) => (
                        <option key={topic} value={topic}>
                          {topic}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-bold text-[#334155] mb-1.5"
                    >
                      Project Details or Questions *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={CATEGORY_META[category].placeholder}
                      className="w-full rounded-xl border border-[#CBD5E1] bg-[#FAFAFA] focus:bg-white focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15 px-4 py-3 text-sm text-[#0B0F19] transition-all resize-y"
                    />
                  </div>

                  <CallSlotPicker onChange={setPreferredSlot} label="Preferred Call or Campus Visit Slot (WAT)" />

                  <button
                    type="submit"
                    disabled={submitting}
                    className="soro-primary-pill w-full py-3.5 rounded-full text-white font-bold flex justify-center items-center gap-2 transition-all cursor-pointer disabled:opacity-70"
                  >
                    <Send size={16} />
                    <span>{submitting ? "Sending Inquiry..." : "Submit Inquiry Brief"}</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 4: QUICK ANSWERS STRIP (Light Band Above Footer)
      ================================================================ */}
      <section className="py-14 md:py-16 bg-[#F7F9FF] border-t border-[#E2E8F0]">
        <div className="max-w-[1160px] mx-auto px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#4353FF] mb-1.5">
                <HelpCircle size={13} />
                <span>Quick Clarity</span>
              </span>
              <h2 className="font-soro-display text-2xl sm:text-[32px] !font-normal text-[#0B0F19]">
                Common Questions Before Calling
              </h2>
            </div>
            <Link
              href="/faq"
              prefetch={false}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#CBD5E1] bg-white hover:border-[#4353FF] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#0B0F19] transition-colors w-fit"
            >
              <span>Read All FAQs</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {QUICK_FAQS.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-[0_8px_24px_-12px_rgba(11,15,25,0.06)]"
              >
                <h3 className="text-sm font-bold text-[#0B0F19] mb-2">{item.q}</h3>
                <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
