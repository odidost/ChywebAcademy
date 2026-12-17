"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  CheckSquare,
  MapPin,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { CHYWEB_LOCATION } from "@/lib/location";

const SERVICES = [
  {
    title: "Portfolio Development & Live Critique",
    desc: "Receive direct line-by-line reviews from Stephen Odido & Oko David on your deployed Next.js apps, SEO audit reports, and paid ad structures so clients immediately trust your work.",
    details: [
      "Live website UX, speed & mobile critique",
      "GitHub, Vercel & Behance project showcase",
      "Case study storytelling backed by metrics",
    ],
    icon: Briefcase,
    tag: "Capstone Verified",
  },
  {
    title: "Metric-Driven CV & LinkedIn Positioning",
    desc: "Replace generic skill lists with verifiable deliverables—like Search Console impressions, conversion lifts, and deployed full-stack apps—for remote and Nigerian roles.",
    details: [
      "ATS & recruiter keyword structuring",
      "Clean LinkedIn headline & proof optimization",
      "Mock technical & strategy interviews",
    ],
    icon: CheckSquare,
    tag: "Hiring Readiness",
  },
  {
    title: "Freelancing, Proposals & Client Closing",
    desc: "Learn how to pitch Nigerian SMEs and international clients on Upwork and LinkedIn using ChyWeb's actual discovery call scripts and fixed-price quotation templates.",
    details: [
      "Proven proposal & pricing templates",
      "Upwork, Fiverr & outbound prospecting SOPs",
      "Milestone contracts & recurring retainers",
    ],
    icon: Award,
    tag: "Revenue Launch",
  },
];

export default function CareerServicesClient() {
  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#0B0F19]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#4353FF] text-white pt-12 pb-14 sm:pt-16 sm:pb-16 border-b border-white/15">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff24_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
        />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider mb-5">
            <Sparkles size={12} />
            <span>Student Placement &amp; Freelance Launchpad</span>
          </div>

          <h1 className="font-soro-display text-4xl sm:text-5xl lg:text-[54px] !font-normal !text-white leading-[1.1] tracking-[-0.025em] mb-4 max-w-3xl">
            Career &amp; Client Placement Support
          </h1>
          <p className="text-base sm:text-lg text-[#E0E7FF] max-w-2xl leading-relaxed mb-6">
            We don&apos;t stop at teaching skills. Graduates get portfolio reviews,
            CV &amp; LinkedIn positioning, real freelance proposal templates, and
            alumni mentorship.
          </p>

          <a
            href={CHYWEB_LOCATION.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 px-4 py-1.5 text-xs font-medium text-white transition-colors"
          >
            <MapPin size={13} className="text-[#93C5FD]" />
            <span>{CHYWEB_LOCATION.fullAddress}</span>
          </a>
        </div>
      </section>

      {/* PILLAR CARDS */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {SERVICES.map((ser) => {
            const Icon = ser.icon;
            return (
              <div
                key={ser.title}
                className="rounded-3xl bg-white border border-[#E2E8F0] p-7 shadow-[0_14px_34px_-20px_rgba(11,15,25,0.08)] hover:border-[#4353FF]/45 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-[#EEF2FF] text-[#4353FF] flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#F7F8FC] border border-[#E2E8F0] text-[10px] font-extrabold uppercase tracking-wider text-[#4353FF]">
                      {ser.tag}
                    </span>
                  </div>
                  <h2 className="font-soro-display text-xl sm:text-2xl !font-normal text-[#0B0F19] mb-2.5">
                    {ser.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-5">
                    {ser.desc}
                  </p>
                </div>

                <ul className="space-y-2.5 pt-4 border-t border-[#F1F5F9]">
                  {ser.details.map((det) => (
                    <li
                      key={det}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#334155]"
                    >
                      <CheckCircle2
                        size={15}
                        className="text-[#4353FF] flex-shrink-0 mt-0.5"
                      />
                      <span>{det}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        {/* ALUMNI CTA STRIP */}
        <div className="rounded-3xl bg-[#0B0F19] text-white p-8 sm:p-11 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
          <div className="max-w-xl">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#93C5FD] mb-2">
              Next Cohort Starts Friday, Jan 29, 2027
            </div>
            <h2 className="font-soro-display text-2xl sm:text-3xl !font-normal !text-white mb-2">
              Start Building Your Verified Portfolio With Us
            </h2>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Reserve your seat in Web Design, SEO, or Digital Marketing and get
              direct career &amp; freelance guidance from active agency founders.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <Link
              href="/enroll"
              prefetch={false}
              className="inline-flex items-center gap-2 rounded-full bg-[#4353FF] hover:bg-[#3242EE] px-6 py-3.5 text-sm font-bold text-white transition-colors"
            >
              <span>Reserve Cohort Seat</span>
              <ArrowRight size={14} />
            </Link>
            <a
              href="https://wa.me/2349067623555?text=Hello%20ChyWeb%20Academy!%20I%20would%20like%20to%20learn%20more%20about%20career%20support%20and%20upcoming%20cohorts."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3.5 text-sm font-bold text-white transition-colors"
            >
              <MessageCircle size={15} />
              <span>Ask Admissions</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
