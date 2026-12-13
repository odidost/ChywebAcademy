"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  Clock,
  Code2,
  MapPin,
  Megaphone,
  Palette,
  Sparkles,
} from "lucide-react";
import { CHYWEB_LOCATION } from "@/lib/location";

type TrackCategory = "All" | "Web & AI Engineering" | "SEO & Marketing" | "Creative";

interface CourseItem {
  name: string;
  category: Exclude<TrackCategory, "All">;
  tagline: string;
  desc: string;
  href: string;
  duration: string;
  price: string;
  badge: string;
  highlights: string[];
  icon: typeof Code2;
}

const COURSES: CourseItem[] = [
  {
    name: "AI-Powered Web Design & Development",
    category: "Web & AI Engineering",
    tagline: "10-Week Full-Stack Modern Build Cohort",
    desc: "Master UI/UX, ChatGPT, Google Antigravity IDE, HTML5, CSS3, JavaScript, Supabase, GitHub & Vercel—deploying 4 real websites and booking web apps.",
    href: "/web-design-training-lagos-nigeria",
    duration: "10 Weeks",
    price: "From ₦120,000",
    badge: "Flagship Program",
    highlights: [
      "Antigravity IDE + ChatGPT workflow",
      "Next.js, Tailwind & Supabase databases",
      "4 real projects + Capstone defense",
    ],
    icon: Code2,
  },
  {
    name: "SEO, GEO, AEO & AI SEO Masterclass",
    category: "SEO & Marketing",
    tagline: "Rank on Google Search & AI Overviews",
    desc: "Work step-by-step on a real website—learning keyword architecture, technical SEO, Google Maps 3-Pack domination, and AI citation optimization (GEO/AEO).",
    href: "/seo-training-lagos-nigeria",
    duration: "5 Weeks",
    price: "From ₦25,000",
    badge: "Highest ROI",
    highlights: [
      "Group ₦25k · 1-on-1 ₦100k · Corporate ₦350k",
      "Schema, Google Search Console & GA4",
      "Fri 4PM & Sat 11AM live sessions",
    ],
    icon: Award,
  },
  {
    name: "Digital Marketing Mastery",
    category: "SEO & Marketing",
    tagline: "Paid Ads, SEO & Conversion Funnels",
    desc: "Learn practical acquisition across Meta Ads, Google Search Ads, conversion copywriting, technical SEO, and analytics tracking in live Nigerian & global campaigns.",
    href: "/digital-marketing-training-nigeria",
    duration: "4–10 Weeks",
    price: "From ₦80,000",
    badge: "10 Real Labs",
    highlights: [
      "Meta & Google Ads Naira media strategy",
      "Lead capture & WhatsApp conversion systems",
      "Verified Digital Certificate included",
    ],
    icon: Megaphone,
  },
  {
    name: "AI & Productivity Acceleration",
    category: "Web & AI Engineering",
    tagline: "Automation & Prompt Engineering",
    desc: "Supercharge your daily workflow with ChatGPT, Claude, Gemini, and AI research/automation pipelines for founders, marketers, and remote professionals.",
    href: "/ai-productivity",
    duration: "4 Weeks",
    price: "₦80,000",
    badge: "Fast Track",
    highlights: [
      "Structured prompt engineering frameworks",
      "AI content & proposal automation",
      "Practical workflow capstones",
    ],
    icon: Sparkles,
  },
  {
    name: "Graphic Design & Brand Identity",
    category: "Creative",
    tagline: "Photoshop, Illustrator & Canva Studio",
    desc: "Develop agency-level typography, visual identity systems, social creative packs, and client presentation decks from scratch.",
    href: "/graphic-design",
    duration: "6 Weeks",
    price: "₦100,000",
    badge: "Studio Craft",
    highlights: [
      "Brand systems, typography & layout",
      "Print & social campaign deliverables",
      "Portfolio-ready commercial briefs",
    ],
    icon: Palette,
  },
];

const CATEGORIES: TrackCategory[] = [
  "All",
  "Web & AI Engineering",
  "SEO & Marketing",
  "Creative",
];

export default function CoursesClient() {
  const [activeCategory, setActiveCategory] = useState<TrackCategory>("All");

  const visibleCourses =
    activeCategory === "All"
      ? COURSES
      : COURSES.filter((c) => c.category === activeCategory);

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
          className="pointer-events-none absolute -top-24 left-1/3 w-[520px] h-[280px] rounded-full bg-white/10 blur-3xl"
        />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white mb-5 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-[#34D399]" />
            <span>Next Cohort Starts Friday, Jan 29, 2027 · Enrollment Open</span>
          </div>

          <h1 className="font-soro-display text-4xl sm:text-5xl lg:text-[54px] !font-normal !text-white leading-[1.1] tracking-[-0.025em] mb-4 max-w-4xl">
            Practical Tech &amp; Marketing Programs Built for Real Careers
          </h1>

          <p className="text-base sm:text-lg text-[#E0E7FF] max-w-2xl leading-relaxed mb-6">
            Taught by practicing strategists &amp; software engineers (Oko David
            &amp; Stephen Odido) via{" "}
            <strong className="text-white">Virtual &amp; Physical Classes</strong>.
          </p>

          <a
            href={CHYWEB_LOCATION.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 px-4 py-1.5 text-xs font-medium text-white mb-7 transition-colors"
          >
            <MapPin size={13} className="text-[#93C5FD] flex-shrink-0" />
            <span>{CHYWEB_LOCATION.fullAddress}</span>
          </a>

          {/* Quick Spec Pills */}
          <div className="w-full max-w-2xl grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-6 border-t border-white/20">
            {[
              { label: "Class Format", value: "Virtual & Physical Class" },
              { label: "Next Cohort", value: "Fri, Jan 29, 2027" },
              { label: "Tracks", value: "5 Career Paths" },
              { label: "Certification", value: "Capstone Verified" },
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
          SECTION 2: TRACK FILTER & COURSE DIRECTORY GRID
      ================================================================ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-[#4353FF] text-white shadow-xs"
                    : "bg-white border border-[#E2E8F0] text-[#475569] hover:border-[#4353FF]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <Link
            href="/pricing"
            prefetch={false}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#4353FF] hover:underline"
          >
            <span>Compare Tuition &amp; Installment Plans</span>
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {visibleCourses.map((course, idx) => {
            const Icon = course.icon;
            return (
              <motion.div
                key={course.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="group rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-7 shadow-[0_14px_38px_-20px_rgba(11,15,25,0.1)] hover:border-[#4353FF]/50 hover:-translate-y-1 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-[#EEF2FF] text-[#4353FF] flex items-center justify-center">
                      <Icon size={21} />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-[#F7F8FC] border border-[#E2E8F0] text-[10px] font-extrabold uppercase tracking-wider text-[#4353FF]">
                      {course.badge}
                    </span>
                  </div>

                  <div className="text-[11px] font-bold text-[#64748B] mb-1">
                    {course.tagline}
                  </div>
                  <h2 className="font-soro-display text-xl sm:text-2xl !font-normal text-[#0B0F19] mb-2.5 group-hover:text-[#4353FF] transition-colors">
                    {course.name}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-5">
                    {course.desc}
                  </p>

                  <ul className="space-y-2 mb-6 pt-4 border-t border-[#F1F5F9]">
                    {course.highlights.map((h) => (
                      <li
                        key={h}
                        className="flex items-center gap-2 text-xs text-[#334155] font-medium"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-[#4353FF] flex-shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs text-[#64748B] pb-4 mb-4 border-b border-[#F1F5F9]">
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <Clock size={14} className="text-[#4353FF]" />
                      {course.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-semibold">
                      <BookOpen size={14} className="text-[#4353FF]" />
                      Project-Based
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                        Tuition
                      </div>
                      <div className="text-base font-extrabold text-[#4353FF]">
                        {course.price}
                      </div>
                    </div>

                    <Link
                      href={course.href}
                      prefetch={false}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#0B0F19] group-hover:bg-[#4353FF] text-white px-4 py-2.5 text-xs font-bold transition-colors"
                    >
                      <span>View Syllabus</span>
                      <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Cohort CTA Strip */}
        <div className="rounded-3xl bg-[#0B0F19] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#93C5FD] mb-2">
              <Calendar size={13} />
              <span>Admissions Open · Starts Friday, Jan 29, 2027</span>
            </div>
            <h2 className="font-soro-display text-2xl sm:text-3xl !font-normal !text-white mb-2">
              Unsure Which Track Fits Your Goals Best?
            </h2>
            <p className="text-sm text-[#CBD5E1] leading-relaxed">
              Speak directly with an admissions advisor or explore live student
              work before choosing your track.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <Link
              href="/enroll"
              prefetch={false}
              className="inline-flex items-center gap-2 rounded-full bg-[#4353FF] hover:bg-[#3242EE] px-6 py-3.5 text-xs sm:text-sm font-bold text-white transition-colors"
            >
              <span>Reserve Your Seat</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/student-work"
              prefetch={false}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3.5 text-xs sm:text-sm font-bold text-white transition-colors"
            >
              <span>Inspect Student Work</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
