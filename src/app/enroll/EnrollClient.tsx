"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Laptop,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { supabase } from "@/lib/supabase";
import { CHYWEB_LOCATION } from "@/lib/location";
import { sendFormNotification } from "@/lib/notify";

interface CourseOption {
  name: string;
  price: string;
  duration: string;
  badge: string;
  syllabusHref: string;
}

const COURSES: CourseOption[] = [
  {
    name: "AI-Powered Web Design & Development (10 Weeks)",
    price: "From ₦120,000",
    duration: "10 Weeks · 4 Real Builds",
    badge: "Flagship Tech",
    syllabusHref: "/web-design-training-lagos-nigeria",
  },
  {
    name: "SEO, GEO, AEO & AI SEO Masterclass (5 Weeks)",
    price: "From ₦25,000",
    duration: "5 Weeks · Fri & Sat",
    badge: "Most Accessible",
    syllabusHref: "/seo-training-lagos-nigeria",
  },
  {
    name: "Digital Marketing Mastery (4–10 Weeks)",
    price: "From ₦80,000",
    duration: "4–10 Weeks · 10 Real Labs",
    badge: "Full Funnel",
    syllabusHref: "/digital-marketing-training-nigeria",
  },
  {
    name: "AI & Productivity Acceleration (4 Weeks)",
    price: "₦80,000",
    duration: "4 Weeks · Prompt & Workflow",
    badge: "AI Track",
    syllabusHref: "/ai-productivity",
  },
  {
    name: "Graphic Design & Brand Identity (6 Weeks)",
    price: "₦100,000",
    duration: "6 Weeks · Portfolio Track",
    badge: "Creative",
    syllabusHref: "/graphic-design",
  },
];

const LEARNING_MODES = [
  {
    id: "Virtual Live Class (Zoom / Meet + Replays)",
    title: "Virtual Live Class",
    subtitle: "Interactive live sessions + same-day HD replays",
    icon: Laptop,
  },
  {
    id: "Physical Class (1 Molat Plaza, Awoyaya, Lagos)",
    title: "Physical Class (Lagos)",
    subtitle: "In-person mentorship at 1 Molat Plaza, Ibeju-Lekki",
    icon: MapPin,
  },
];

export default function EnrollClient() {
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [validationError, setValidationError] = useState("");
  const [formData, setFormData] = useState({
    course: COURSES[0].name,
    mode: LEARNING_MODES[0].id,
    name: "",
    email: "",
    phone: "",
    paymentOption: "One-Time Payment",
  });

  const selectedCourse =
    COURSES.find((c) => c.name === formData.course) ?? COURSES[0];

  const handleNext = () => {
    setValidationError("");
    if (
      step === 2 &&
      (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim())
    ) {
      setValidationError(
        "Please enter your full name, email address, and WhatsApp phone number to continue."
      );
      return;
    }
    setStep((prev) => Math.min(3, prev + 1));
  };

  const handleBack = () => {
    setValidationError("");
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleConfirm = async () => {
    if (submitting) return;
    setSubmitting(true);
    try {
      const subject = `[Academy Enrollment] ${selectedCourse.name} (${selectedCourse.price})`;
      const messageBody = `Course: ${selectedCourse.name}\nClass Format: ${formData.mode}\nPayment Option: ${formData.paymentOption}\nCohort: Friday, Jan 29, 2027\nWhatsApp: ${formData.phone.trim()}`;

      await Promise.allSettled([
        process.env.NEXT_PUBLIC_SUPABASE_URL
          ? supabase.from("contact_messages").insert([
              {
                name: formData.name.trim(),
                email: formData.email.trim(),
                phone: formData.phone.trim(),
                subject,
                message: messageBody,
                status: "new",
              },
            ])
          : Promise.resolve(),
        sendFormNotification({
          kind: "enrollment",
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
          subject,
          courseOrService: `${selectedCourse.name} (${selectedCourse.price})`,
          classFormat: formData.mode,
          paymentOption: formData.paymentOption,
          message: messageBody,
          page: "/enroll",
        }),
      ]);
    } catch {
      // Proceed to confirmation screen even if optional telemetry fails
    } finally {
      setSubmitting(false);
      setStep(4);
    }
  };

  const whatsappConfirmUrl = `https://wa.me/2349067623555?text=${encodeURIComponent(
    `Hello ChyWeb Academy Admissions! I just reserved my seat for ${selectedCourse.name} (${selectedCourse.price}).\nName: ${formData.name}\nClass Format: ${formData.mode}\nPayment Plan: ${formData.paymentOption}\nEmail: ${formData.email}\nPhone: ${formData.phone}`
  )}`;

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#0B0F19]">
      {/* ================================================================
          SECTION 1: COMPACT COBALT HERO HEADER (#4353FF)
      ================================================================ */}
      <section className="relative overflow-hidden bg-[#4353FF] text-white pt-10 pb-12 sm:pt-14 sm:pb-14 border-b border-white/15">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff24_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 w-[460px] h-[260px] rounded-full bg-white/10 blur-3xl"
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white mb-4 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#34D399]" />
            <span>Next Cohort Starts Friday, Jan 29, 2027 · Limited Seats</span>
          </div>

          <h1 className="font-soro-display text-3xl sm:text-4xl lg:text-[44px] !font-normal !text-white leading-[1.14] tracking-[-0.025em] mb-3 max-w-3xl">
            Reserve Your Seat at ChyWeb Academy
          </h1>
          <p className="text-sm sm:text-base text-[#E0E7FF] max-w-2xl leading-relaxed mb-5">
            Complete your registration in under 60 seconds. Choose{" "}
            <strong className="text-white">Virtual Live Classes</strong> or{" "}
            <strong className="text-white">Physical Classes in Lagos</strong>.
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
          SECTION 2: STEPPER + FORM + SUMMARY SIDEBAR
      ================================================================ */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* LEFT: MULTI-STEP FORM CONTAINER */}
          <div className="lg:col-span-8">
            {step < 4 && (
              <div className="mb-6 rounded-2xl bg-white border border-[#E2E8F0] p-4 sm:p-5 shadow-2xs">
                <div className="flex items-center justify-between text-xs font-bold mb-2.5">
                  {[
                    { num: 1, label: "1. Program & Format" },
                    { num: 2, label: "2. Student Details" },
                    { num: 3, label: "3. Review & Confirm" },
                  ].map((s) => (
                    <span
                      key={s.num}
                      className={
                        step >= s.num ? "text-[#4353FF]" : "text-[#94A3B8]"
                      }
                    >
                      {s.label}
                    </span>
                  ))}
                </div>
                <div className="w-full bg-[#F1F5F9] h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-[#4353FF] h-full rounded-full transition-all duration-300"
                    style={{ width: `${(step / 3) * 100}%` }}
                  />
                </div>
              </div>
            )}

            {/* STEP 1 */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-[0_18px_48px_-24px_rgba(11,15,25,0.12)]"
              >
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-1">
                  Step 1 of 3
                </div>
                <h2 className="font-soro-display text-2xl sm:text-3xl !font-normal text-[#0B0F19] mb-6">
                  Choose Your Program &amp; Class Format
                </h2>

                <div className="space-y-6 mb-8">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-2.5">
                      Select Training Program
                    </label>
                    <div className="grid grid-cols-1 gap-2.5">
                      {COURSES.map((c) => {
                        const isSelected = formData.course === c.name;
                        return (
                          <button
                            key={c.name}
                            type="button"
                            onClick={() =>
                              setFormData({ ...formData, course: c.name })
                            }
                            className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                              isSelected
                                ? "border-[#4353FF] bg-[#EEF2FF]/60 ring-2 ring-[#4353FF]/15"
                                : "border-[#E2E8F0] bg-white hover:border-[#4353FF]/45"
                            }`}
                          >
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2 mb-1">
                                <span className="text-sm font-bold text-[#0B0F19]">
                                  {c.name}
                                </span>
                                <span className="px-2 py-0.5 rounded-full bg-[#F7F8FC] border border-[#E2E8F0] text-[10px] font-extrabold uppercase tracking-wider text-[#4353FF]">
                                  {c.badge}
                                </span>
                              </div>
                              <div className="text-xs text-[#64748B]">
                                {c.duration}
                              </div>
                            </div>
                            <div className="flex items-center gap-3 flex-shrink-0">
                              <span className="text-sm font-extrabold text-[#4353FF]">
                                {c.price}
                              </span>
                              <span
                                className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                                  isSelected
                                    ? "bg-[#4353FF] border-[#4353FF] text-white"
                                    : "border-[#CBD5E1] bg-white"
                                }`}
                              >
                                {isSelected && <Check size={12} />}
                              </span>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-2.5">
                      Class Format
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {LEARNING_MODES.map((mode) => {
                        const Icon = mode.icon;
                        const active = formData.mode === mode.id;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() =>
                              setFormData({ ...formData, mode: mode.id })
                            }
                            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                              active
                                ? "border-[#4353FF] bg-[#EEF2FF]/60 ring-2 ring-[#4353FF]/15"
                                : "border-[#E2E8F0] bg-white hover:border-[#4353FF]/45"
                            }`}
                          >
                            <div
                              className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                                active
                                  ? "bg-[#4353FF] text-white"
                                  : "bg-[#F7F8FC] text-[#475569]"
                              }`}
                            >
                              <Icon size={16} />
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="text-sm font-bold text-[#0B0F19]">
                                {mode.title}
                              </div>
                              <div className="text-xs text-[#64748B] leading-snug mt-0.5">
                                {mode.subtitle}
                              </div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNext}
                  className="w-full py-3.5 px-6 rounded-full bg-[#4353FF] hover:bg-[#3242EE] text-white font-bold text-sm flex justify-center items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <span>Continue to Student Information</span>
                  <ArrowRight size={16} />
                </button>
              </motion.div>
            )}

            {/* STEP 2 */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-[0_18px_48px_-24px_rgba(11,15,25,0.12)]"
              >
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-1">
                  Step 2 of 3
                </div>
                <h2 className="font-soro-display text-2xl sm:text-3xl !font-normal text-[#0B0F19] mb-6">
                  Your Student Information
                </h2>

                {validationError && (
                  <div className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-semibold text-rose-700">
                    {validationError}
                  </div>
                )}

                <div className="space-y-4 mb-8">
                  <div>
                    <label
                      htmlFor="enroll-name"
                      className="block text-xs font-bold text-[#334155] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="enroll-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="e.g. Chinedu Okafor"
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0B0F19] placeholder:text-[#94A3B8] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enroll-email"
                      className="block text-xs font-bold text-[#334155] mb-1.5"
                    >
                      Email Address
                    </label>
                    <input
                      id="enroll-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="name@example.com"
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0B0F19] placeholder:text-[#94A3B8] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enroll-phone"
                      className="block text-xs font-bold text-[#334155] mb-1.5"
                    >
                      WhatsApp Phone Number
                    </label>
                    <input
                      id="enroll-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      placeholder="+234 800 000 0000"
                      className="w-full rounded-xl border border-[#CBD5E1] bg-white px-4 py-3 text-sm text-[#0B0F19] placeholder:text-[#94A3B8] focus:border-[#4353FF] focus:outline-none focus:ring-2 focus:ring-[#4353FF]/15"
                    />
                  </div>
                </div>

                <div className="flex flex-col-reverse sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleBack}
                    className="sm:w-1/3 py-3.5 px-5 rounded-full bg-[#F7F8FC] border border-[#E2E8F0] text-[#0B0F19] font-bold text-sm flex justify-center items-center gap-2 hover:bg-[#E2E8F0]/50 transition-colors cursor-pointer"
                  >
                    <ArrowLeft size={16} />
                    <span>Back</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="flex-1 py-3.5 px-6 rounded-full bg-[#4353FF] hover:bg-[#3242EE] text-white font-bold text-sm flex justify-center items-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <span>Proceed to Review &amp; Tuition Plan</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3 */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-[0_18px_48px_-24px_rgba(11,15,25,0.12)]"
              >
                <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-1">
                  Step 3 of 3
                </div>
                <h2 className="font-soro-display text-2xl sm:text-3xl !font-normal text-[#0B0F19] mb-6">
                  Review &amp; Select Tuition Option
                </h2>

                <div className="rounded-2xl bg-[#F7F8FC] p-5 border border-[#E2E8F0] mb-6 space-y-3 text-sm">
                  <div className="flex justify-between gap-4 border-b border-[#E2E8F0] pb-2.5">
                    <span className="text-[#64748B]">Program:</span>
                    <strong className="text-[#0B0F19] text-right">
                      {selectedCourse.name}
                    </strong>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E2E8F0] pb-2.5">
                    <span className="text-[#64748B]">Class Format:</span>
                    <span className="font-semibold text-[#0B0F19] text-right">
                      {formData.mode}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[#E2E8F0] pb-2.5">
                    <span className="text-[#64748B]">Student:</span>
                    <span className="font-semibold text-[#0B0F19] text-right">
                      {formData.name} ({formData.phone})
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#64748B]">Tuition Rate:</span>
                    <strong className="text-[#4353FF] text-base">
                      {selectedCourse.price}
                    </strong>
                  </div>
                </div>

                <div className="mb-8">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#475569] mb-2.5">
                    Tuition Payment Structure
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {["One-Time Payment", "2-Part Installment Plan"].map(
                      (opt) => {
                        const active = formData.paymentOption === opt;
                        return (
                          <button
                            key={opt}
                            type="button"
                            onClick={() =>
                              setFormData({ ...formData, paymentOption: opt })
                            }
                            className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center justify-between ${
                              active
                                ? "border-[#4353FF] bg-[#EEF2FF]/60 text-[#4353FF]"
                                : "border-[#E2E8F0] bg-white text-[#0B0F19]"
                            }`}
                          >
                            <span className="text-sm font-bold">{opt}</span>
                            {active && <Check size={16} />}
                          </button>
                        );
                      }
                    )}
                  </div>
                </div>

                <div className="flex flex-col-reverse sm:flex-row gap-3">
                  <button
                    type="button"
                    onClick={handleBack}
                    disabled={submitting}
                    className="sm:w-1/3 py-3.5 px-5 rounded-full bg-[#F7F8FC] border border-[#E2E8F0] text-[#0B0F19] font-bold text-sm flex justify-center items-center gap-2 hover:bg-[#E2E8F0]/50 transition-colors cursor-pointer"
                  >
                    <ArrowLeft size={16} />
                    <span>Back</span>
                  </button>
                  <a
                    href={whatsappConfirmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={handleConfirm}
                    className="flex-1 py-3.5 px-6 rounded-full bg-[#4353FF] hover:bg-[#3242EE] text-white font-bold text-sm flex justify-center items-center gap-2 shadow-md transition-all"
                  >
                    <MessageCircle size={16} />
                    <span>
                      {submitting
                        ? "Sending to WhatsApp..."
                        : "Confirm Registration via WhatsApp"}
                    </span>
                  </a>
                </div>
              </motion.div>
            )}

            {/* STEP 4: CONFIRMATION */}
            {step === 4 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="rounded-3xl bg-white border border-[#E2E8F0] p-8 sm:p-12 text-center shadow-[0_24px_60px_-24px_rgba(67,83,255,0.2)]"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#EEF2FF] border border-[#4353FF]/20 flex items-center justify-center text-[#4353FF] mx-auto mb-5">
                  <ShieldCheck size={34} />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] border border-[#059669]/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#047857] mb-3">
                  <CheckCircle2 size={12} />
                  <span>Provisional Seat Reserved</span>
                </span>
                <h2 className="font-soro-display text-2xl sm:text-3xl !font-normal text-[#0B0F19] mb-3">
                  Welcome to ChyWeb Academy, {formData.name}!
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed max-w-lg mx-auto mb-7">
                  Your seat for{" "}
                  <strong className="text-[#0B0F19]">
                    {selectedCourse.name}
                  </strong>{" "}
                  ({formData.mode}) starting{" "}
                  <strong className="text-[#0B0F19]">
                    Friday, Jan 29, 2027
                  </strong>{" "}
                  is reserved. Our admissions desk will reach out via WhatsApp
                  at{" "}
                  <strong className="text-[#0B0F19]">
                    {formData.phone.trim()}
                  </strong>{" "}
                  with invoice &amp; onboarding details.
                </p>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={whatsappConfirmUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4353FF] hover:bg-[#3242EE] px-7 py-3.5 text-sm font-bold text-white shadow-md transition-all"
                  >
                    <MessageCircle size={16} />
                    <span>Fast-Track via WhatsApp Now</span>
                  </a>
                  <Link
                    href="/"
                    prefetch={false}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F7F8FC] hover:bg-[#E2E8F0]/60 border border-[#E2E8F0] px-7 py-3.5 text-sm font-bold text-[#0B0F19] transition-all"
                  >
                    <span>Return Home</span>
                  </Link>
                </div>
              </motion.div>
            )}
          </div>

          {/* RIGHT: LIVE SUMMARY & TRUST SIDEBAR */}
          <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
            <div className="rounded-3xl bg-[#4353FF] text-white p-6 shadow-[0_24px_54px_-18px_rgba(67,83,255,0.48)]">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 border border-white/25 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider mb-3">
                <Sparkles size={11} />
                <span>Cohort Summary</span>
              </div>
              <h3 className="font-soro-display text-xl !font-normal !text-white leading-snug mb-2">
                {selectedCourse.name}
              </h3>
              <div className="text-2xl font-extrabold text-white mb-4">
                {selectedCourse.price}
              </div>

              <div className="space-y-2.5 text-xs text-[#E0E7FF] pt-4 border-t border-white/20">
                <div className="flex items-center gap-2">
                  <Calendar size={14} className="text-[#93C5FD]" />
                  <span>Starts Friday, Jan 29, 2027</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-[#93C5FD]" />
                  <span>{selectedCourse.duration}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users size={14} className="text-[#93C5FD]" />
                  <span>Class Format: Virtual &amp; Physical Class</span>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-white/20">
                <Link
                  href={selectedCourse.syllabusHref}
                  prefetch={false}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:underline"
                >
                  <span>Inspect Full Syllabus &amp; Curriculum</span>
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 shadow-2xs space-y-3">
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF]">
                Lagos Training Campus
              </div>
              <p className="text-xs font-semibold text-[#0B0F19] leading-relaxed">
                {CHYWEB_LOCATION.fullAddress}
              </p>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={CHYWEB_LOCATION.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#4353FF] hover:underline"
                >
                  <span>Google Maps</span>
                  <ArrowUpRight size={12} />
                </a>
                <a
                  href="https://wa.me/2349067623555"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#059669] hover:underline"
                >
                  <span>Admissions WhatsApp</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
