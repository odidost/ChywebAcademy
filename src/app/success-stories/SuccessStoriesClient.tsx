"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  CheckCircle2,
  MapPin,
  Sparkles,
} from "lucide-react";
import { CHYWEB_LOCATION } from "@/lib/location";

const TRANSITIONS = [
  {
    name: "Tunde Olanrewaju",
    type: "Career Transition",
    from: "Unemployed Graduate",
    to: "Junior SEO Specialist · Remote Agency",
    story:
      "After graduating with no marketing background, I joined the Masterclass program. Oko David's SEO audit exercises gave me the exact live portfolio I needed to close a remote contract.",
    metric: "+250% Income Increase",
  },
  {
    name: "Chioma Nwosu",
    type: "Business Growth",
    from: "Local E-commerce Seller",
    to: "₦3.5M in Tracked Meta Ads Revenue",
    story:
      "I struggled with scaling my online boutique store. Learning Meta Ads pixel events, audience structuring, and direct-response copy turned our advertising ROI completely positive.",
    metric: "₦3.5M Sales Generated",
  },
  {
    name: "Ibrahim Abdul",
    type: "Freelancing Scale",
    from: "Freelance Graphic Designer",
    to: "Top Rated Web & UI Designer",
    story:
      "Adding modern UI architecture, responsive builds, and technical SEO to my design toolkit transformed client conversations—shifting from small logos to ₦350k+ corporate site contracts.",
    metric: "₦350k Avg Project Size",
  },
];

const OUTCOME_HIGHLIGHTS = [
  "Project-backed portfolios audited before graduation",
  "Virtual & Physical Class access in Lagos & Worldwide",
  "Active alumni mentorship & freelance pitch feedback",
];

export default function SuccessStoriesClient() {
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
            <span>Graduate &amp; Founder Outcomes</span>
          </div>

          <h1 className="font-soro-display text-4xl sm:text-5xl lg:text-[54px] !font-normal !text-white leading-[1.1] tracking-[-0.025em] mb-4 max-w-3xl">
            Student Success Stories
          </h1>
          <p className="text-base sm:text-lg text-[#E0E7FF] max-w-2xl leading-relaxed mb-7">
            Read real stories of Nigerian graduates, business owners, and
            freelancers who built practical skills and real income with ChyWeb
            Academy.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-6">
            <Link
              href="/student-work"
              prefetch={false}
              className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F7F8FC] text-[#0B0F19] px-6 py-3 text-sm font-extrabold shadow-md transition-all"
            >
              <span>Inspect Live Work &amp; Projects</span>
              <ArrowUpRight size={15} className="text-[#4353FF]" />
            </Link>
            <Link
              href="/enroll"
              prefetch={false}
              className="inline-flex items-center gap-2 rounded-full bg-white/12 hover:bg-white/20 border border-white/25 text-white px-6 py-3 text-sm font-bold transition-all"
            >
              <span>Join Friday, Jan 29, 2027 Cohort</span>
            </Link>
          </div>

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

      {/* TRANSITION STORIES GRID */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {TRANSITIONS.map((t) => (
            <div
              key={t.name}
              className="rounded-3xl bg-white border border-[#E2E8F0] p-7 shadow-[0_14px_34px_-20px_rgba(11,15,25,0.08)] hover:border-[#4353FF]/45 transition-all flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] border border-[#4353FF]/20 px-3 py-1 text-[10.5px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-5">
                  <Award size={11} />
                  <span>{t.type}</span>
                </span>

                <h2 className="font-soro-display text-2xl !font-normal text-[#0B0F19] mb-1">
                  {t.name}
                </h2>
                <div className="text-xs text-[#64748B] mb-5 pb-4 border-b border-[#F1F5F9]">
                  <div>From: {t.from}</div>
                  <div className="text-[#4353FF] font-bold mt-0.5">
                    To: {t.to}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#334155] leading-relaxed italic mb-6">
                  &ldquo;{t.story}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-between text-xs font-extrabold text-[#0B0F19]">
                <span>{t.metric}</span>
                <ArrowUpRight size={15} className="text-[#4353FF]" />
              </div>
            </div>
          ))}
        </div>

        {/* BENCHMARK CHECKLIST STRIP */}
        <div className="rounded-3xl bg-[#0B0F19] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#93C5FD] mb-2">
              Why ChyWeb Graduates Stand Out
            </div>
            <h2 className="font-soro-display text-2xl sm:text-3xl !font-normal !text-white mb-4">
              Proof Over Certificates Alone
            </h2>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#E0E7FF]">
              {OUTCOME_HIGHLIGHTS.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <CheckCircle2
                    size={15}
                    className="text-[#93C5FD] flex-shrink-0"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/courses"
            prefetch={false}
            className="inline-flex items-center gap-2 rounded-full bg-[#4353FF] hover:bg-[#3242EE] px-7 py-3.5 text-sm font-bold text-white flex-shrink-0 transition-colors"
          >
            <span>Explore Training Courses</span>
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>
    </div>
  );
}
