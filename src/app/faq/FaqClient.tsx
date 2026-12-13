"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  MapPin,
  MessageCircle,
  Search,
} from "lucide-react";
import FaqSection from "@/components/FaqSection";
import { CHYWEB_LOCATION } from "@/lib/location";
import { FAQ_CATEGORIES_DATA } from "./faqData";

const CATEGORIES = ["All", ...Object.keys(FAQ_CATEGORIES_DATA)];

export default function FaqClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const displayedFaqs = useMemo(() => {
    const pool =
      activeCategory === "All"
        ? Object.values(FAQ_CATEGORIES_DATA).flat()
        : FAQ_CATEGORIES_DATA[activeCategory] || [];

    const q = searchQuery.trim().toLowerCase();
    if (!q) return pool;

    return pool.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q)
    );
  }, [activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#0B0F19]">
      {/* ================================================================
          SECTION 1: COBALT FAQ HERO
      ================================================================ */}
      <section className="relative overflow-hidden bg-[#4353FF] text-white pt-12 pb-14 sm:pt-16 sm:pb-16 border-b border-white/15">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff24_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/4 w-[480px] h-[260px] rounded-full bg-white/10 blur-3xl"
        />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white mb-5 backdrop-blur-md">
            <Calendar size={12} className="text-[#93C5FD]" />
            <span>Admissions &amp; Support Center · Jan 29, 2027 Cohort</span>
          </div>

          <h1 className="font-soro-display text-4xl sm:text-5xl lg:text-[54px] !font-normal !text-white leading-[1.1] tracking-[-0.025em] mb-4">
            Frequently Asked Questions
          </h1>

          <p className="text-base sm:text-lg text-[#E0E7FF] max-w-2xl leading-relaxed mb-6">
            Clear answers about admissions, Virtual &amp; Physical Classes at
            our Lagos campus, tuition installments, certificates, and agency
            services.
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

          {/* Search Input */}
          <div className="relative w-full max-w-lg">
            <Search
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#64748B]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions (e.g. Lagos, installments, Jan 29, certificate)..."
              aria-label="Search FAQs"
              className="w-full rounded-full bg-white pl-11 pr-5 py-3.5 text-sm text-[#0B0F19] placeholder:text-[#64748B] shadow-lg focus:outline-none focus:ring-2 focus:ring-white/60"
            />
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2: CATEGORY FILTER PILLS & FAQ ACCORDION
      ================================================================ */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pt-10 pb-16">
        <div className="flex flex-wrap gap-2 justify-center mb-6">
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

        {displayedFaqs.length > 0 ? (
          <FaqSection
            faqs={displayedFaqs}
            title={
              activeCategory === "All"
                ? "All Frequently Asked Questions"
                : `${activeCategory} Questions`
            }
            subtitle="Everything you need to know before joining a ChyWeb Academy cohort or partnering with ChyWeb Digital."
            supportTitle="Still have a specific question?"
            supportDesc="Message our admissions and client strategy desk directly on WhatsApp for a fast response."
            whatsappMessage="Hello ChyWeb Digital, I have a question from your FAQ page."
          />
        ) : (
          <div className="max-w-xl mx-auto my-12 rounded-3xl bg-white border border-[#E2E8F0] p-8 text-center shadow-2xs">
            <h2 className="font-soro-display text-2xl !font-normal text-[#0B0F19] mb-2">
              No matching questions found
            </h2>
            <p className="text-sm text-[#64748B] mb-5">
              Try clearing your search or chat directly with an advisor on
              WhatsApp.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="px-5 py-2.5 rounded-full bg-[#4353FF] text-white text-xs font-bold cursor-pointer"
              >
                Reset Search
              </button>
              <a
                href="https://wa.me/2349067623555"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#F7F8FC] border border-[#E2E8F0] text-[#0B0F19] text-xs font-bold"
              >
                <MessageCircle size={13} className="text-[#059669]" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          </div>
        )}

        {/* Bottom Next Steps Strip */}
        <div className="max-w-4xl mx-auto mt-6 rounded-3xl bg-[#0B0F19] text-white p-7 sm:p-9 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#93C5FD] mb-1">
              Ready to Start?
            </div>
            <h2 className="font-soro-display text-2xl !font-normal !text-white">
              Join the Friday, Jan 29, 2027 Cohort
            </h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/enroll"
              prefetch={false}
              className="inline-flex items-center gap-2 rounded-full bg-[#4353FF] hover:bg-[#3242EE] px-6 py-3 text-xs sm:text-sm font-bold text-white transition-colors"
            >
              <span>Reserve Your Seat</span>
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/courses"
              prefetch={false}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3 text-xs sm:text-sm font-bold text-white transition-colors"
            >
              <span>Explore Courses</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
