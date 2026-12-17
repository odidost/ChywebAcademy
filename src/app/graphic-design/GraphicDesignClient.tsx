"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Compass,
  Layers,
  MapPin,
  Palette,
  Sparkles,
} from "lucide-react";
import FaqSection from "@/components/FaqSection";
import { CHYWEB_LOCATION } from "@/lib/location";

const TOOLS = [
  {
    name: "Adobe Photoshop",
    desc: "Master raster editing, composite layouts, color grading, non-destructive masking, and editorial flyers.",
  },
  {
    name: "Adobe Illustrator",
    desc: "Build vector graphics, scalable geometric logos, custom icon grids, and typography lockups.",
  },
  {
    name: "Canva Pro",
    desc: "Streamline high-speed social campaigns, brand kits, pitch decks, and collaborative client templates.",
  },
  {
    name: "Figma UI Basics",
    desc: "Structure reusable design systems, grid layouts, and crisp web interface wireframes.",
  },
];

const MODULES = [
  {
    num: "Module 01",
    title: "Visual Arts & Design Foundations",
    desc: "Color harmony, visual hierarchy, white space balance, contrast ratios, and structured layout grids.",
  },
  {
    num: "Module 02",
    title: "Adobe Photoshop Masterclass",
    desc: "Workspace setup, layer hierarchies, non-destructive retouching, custom masking, and social ad compositing.",
  },
  {
    num: "Module 03",
    title: "Vector Graphics with Adobe Illustrator",
    desc: "Pen tool precision, pathfinder construction, outline typography, custom logo grids, and clean SVG exports.",
  },
  {
    num: "Module 04",
    title: "High-Speed Brand Systems via Canva Pro",
    desc: "Build reusable brand templates, organize client asset libraries, and standardize daily social campaign graphics.",
  },
  {
    num: "Module 05",
    title: "Brand Identity Systems Construction",
    desc: "Deliver full corporate identities: primary/secondary marks, color systems, typography specs, and stationery.",
  },
  {
    num: "Module 06",
    title: "Print-Ready Design & Production Files",
    desc: "Bleed margins, CMYK vs. RGB profiles, high-DPI print formatting, and vendor-ready export packages.",
  },
  {
    num: "Module 07",
    title: "Conversion Ad Creatives (Meta & IG)",
    desc: "Design scroll-stopping paid social carousels, offer flyers, and thumbnail hooks that lift click-through rates.",
  },
  {
    num: "Module 08",
    title: "Client Acquisition & Creative Freelancing",
    desc: "Package your portfolio, price brand identity retainers, pitch Nigerian businesses, and win global freelance work.",
  },
  {
    num: "Module 09",
    title: "Capstone Branding Project",
    desc: "Assemble and present a complete corporate brand identity brief and visual system from concept to client handoff.",
  },
];

const FAQS = [
  {
    question: "Do I need a drawing background to join?",
    answer:
      "No. Commercial graphic design relies on structure, typography, layout grids, and clear communication. We teach everything from the ground up.",
  },
  {
    question: "What laptop specifications are recommended?",
    answer:
      "A laptop with at least 8GB of RAM is recommended so Adobe Photoshop, Illustrator, and Figma run smoothly.",
  },
];

export default function GraphicDesignClient() {
  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#0B0F19]">
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#4353FF] text-white pt-12 pb-14 sm:pt-16 sm:pb-16 border-b border-white/15">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(#ffffff24_1px,transparent_1px)] [background-size:24px_24px] opacity-40"
        />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/15 border border-white/25 px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider mb-5">
              <Sparkles size={12} />
              <span>6-Week Studio Track · Starts Friday, Jan 29, 2027</span>
            </div>

            <h1 className="font-soro-display text-3xl sm:text-5xl lg:text-[54px] !font-normal !text-white leading-[1.1] tracking-[-0.025em] mb-4">
              Graphic Design &amp; Brand Identity Course
            </h1>
            <p className="text-base sm:text-lg text-[#E0E7FF] leading-relaxed mb-7 max-w-xl">
              Master Photoshop, Illustrator, Canva Pro &amp; Figma. Design
              commercial brand systems and high-converting campaign creatives
              for Nigerian and international clients.
            </p>

            <div className="flex flex-wrap gap-3 mb-6">
              <Link
                href="/enroll"
                prefetch={false}
                className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F7F8FC] text-[#0B0F19] px-7 py-3.5 text-sm font-extrabold shadow-lg transition-all"
              >
                <span>Join Design Cohort (₦100,000)</span>
                <ArrowRight size={15} className="text-[#4353FF]" />
              </Link>
              <a
                href="#tools"
                className="inline-flex items-center gap-2 rounded-full bg-white/12 hover:bg-white/20 border border-white/25 text-white px-6 py-3.5 text-sm font-bold transition-all"
              >
                <span>Explore Tools &amp; Modules</span>
              </a>
            </div>

            <a
              href={CHYWEB_LOCATION.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 hover:bg-white/20 px-4 py-1.5 text-xs font-medium text-white mb-6 transition-colors"
            >
              <MapPin size={13} className="text-[#93C5FD]" />
              <span>{CHYWEB_LOCATION.fullAddress}</span>
            </a>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-5 border-t border-white/20">
              {[
                { label: "Class Format", value: "Virtual & Physical Class" },
                { label: "Duration", value: "6 Weeks" },
                { label: "Tuition", value: "₦100,000" },
                { label: "Outcome", value: "Brand Portfolio" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-center flex flex-col justify-center"
                >
                  <div className="text-[10px] font-bold uppercase tracking-wider text-[#E0E7FF]">
                    {s.label}
                  </div>
                  <div className="text-xs font-extrabold text-white mt-0.5">
                    {s.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Vector Canvas Card */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="rounded-3xl bg-[#0B0F19] border border-white/15 p-6 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[11px] font-mono text-[#93C5FD]">
                  brand-identity-grid.svg
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#4353FF]/25 text-[#93C5FD] text-[10px] font-bold">
                  CMYK / RGB Ready
                </span>
              </div>

              <div className="py-6 flex flex-col items-center justify-center">
                <div className="w-24 h-24 rounded-full border-2 border-[#4353FF]/60 flex items-center justify-center relative mb-3">
                  <Compass size={28} className="text-[#93C5FD]" />
                </div>
                <div className="text-xs font-bold text-white">
                  Logo &amp; Layout Anchor Precision
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-white/5 border border-white/10 p-3 flex items-center gap-2">
                  <Palette size={15} className="text-[#93C5FD]" />
                  <span className="text-xs font-bold text-white">
                    Brand Systems
                  </span>
                </div>
                <div className="rounded-xl bg-white/5 border border-white/10 p-3 flex items-center gap-2">
                  <Layers size={15} className="text-[#93C5FD]" />
                  <span className="text-xs font-bold text-white">
                    Print &amp; Ad Creatives
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* TOOLS */}
      <section id="tools" className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF2FF] border border-[#4353FF]/20 px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#4353FF] mb-3">
            <span>Studio Toolkit</span>
          </span>
          <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal text-[#0B0F19]">
            Software Tools You Will Master
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-14">
          {TOOLS.map((t) => (
            <div
              key={t.name}
              className="rounded-3xl bg-white border border-[#E2E8F0] p-6 shadow-2xs"
            >
              <h3 className="font-soro-display text-lg !font-normal text-[#0B0F19] mb-2">
                {t.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {t.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center max-w-2xl mx-auto mb-9">
          <h2 className="font-soro-display text-3xl sm:text-4xl !font-normal text-[#0B0F19]">
            Syllabus &amp; Course Modules
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {MODULES.map((m) => (
            <div
              key={m.num}
              className="rounded-3xl bg-white border border-[#E2E8F0] p-6 hover:border-[#4353FF]/45 transition-colors"
            >
              <span className="inline-block text-[10.5px] font-extrabold uppercase tracking-wider text-[#4353FF] bg-[#EEF2FF] px-2.5 py-1 rounded-full mb-3">
                {m.num}
              </span>
              <h3 className="font-soro-display text-lg !font-normal text-[#0B0F19] mb-2">
                {m.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
                {m.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      <FaqSection
        faqs={FAQS}
        title="Frequently Asked Questions"
        subtitle="Everything to know before joining the Graphic Design cohort."
        whatsappMessage="Hello ChyWeb Academy, I have a question about the Graphic Design Training course."
      />

      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-16">
        <div className="rounded-3xl bg-[#4353FF] text-white p-8 sm:p-12 text-center shadow-xl">
          <h2 className="font-soro-display text-3xl !font-normal !text-white mb-3">
            Build Your Commercial Design Portfolio
          </h2>
          <p className="text-sm sm:text-base text-[#E0E7FF] max-w-xl mx-auto mb-6">
            Reserve your Virtual or Lagos classroom seat for Friday, Jan 29,
            2027.
          </p>
          <Link
            href="/enroll"
            prefetch={false}
            className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-[#F7F8FC] text-[#0B0F19] px-7 py-3.5 text-sm font-extrabold shadow-md transition-all"
          >
            <span>Register for Graphic Design (₦100,000)</span>
            <ArrowRight size={15} className="text-[#4353FF]" />
          </Link>
        </div>
      </section>
    </div>
  );
}
