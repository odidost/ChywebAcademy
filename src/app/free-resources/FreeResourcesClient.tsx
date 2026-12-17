"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckSquare,
  Copy,
  Download,
  FileText,
  MapPin,
  Sparkles,
} from "lucide-react";
import { CHYWEB_LOCATION } from "@/lib/location";

interface ResourceItem {
  id: string;
  title: string;
  desc: string;
  type: string;
  format: string;
  filename: string;
  content: string;
  icon: typeof CheckSquare;
}

const RESOURCES: ResourceItem[] = [
  {
    id: "gsc-checklist",
    title: "Google Search Console & Technical SEO Audit Checklist",
    desc: "Step-by-step audit steps for crawling issues, XML sitemaps, mobile Core Web Vitals, query impressions, and AI Overview readiness.",
    type: "Checklist",
    format: "Markdown (.md) · Instant",
    filename: "chyweb-gsc-seo-audit-checklist.md",
    icon: CheckSquare,
    content: `# ChyWeb Digital — Google Search Console & Technical SEO Checklist

1. Verify HTTPS & canonical domain consistency (non-www vs www).
2. Submit /sitemap.xml and inspect robots.txt rules.
3. Check Coverage / Indexing report for Excluded, 404, or Soft 404 URLs.
4. Review top 20 Queries with high impressions & low CTR (< 3%) — rewrite titles/descriptions.
5. Verify single <h1> per page + logical <h2>/<h3> hierarchy.
6. Confirm JSON-LD schema (Organization, LocalBusiness, FAQPage, Service/Course).
7. Measure LCP (< 2.5s), INP, and CLS on Nigerian mobile networks.

Need an expert audit? https://chyweb.com.ng/seo-agency-nigeria`,
  },
  {
    id: "title-meta-formulas",
    title: "High-CTR On-Page SEO Title & Meta Formulas",
    desc: "Ready-to-use headline, title tag, and meta description formulas tailored for Nigerian service businesses, clinics, hotels, and online stores.",
    type: "Template",
    format: "Markdown (.md) · Instant",
    filename: "chyweb-seo-title-meta-formulas.md",
    icon: FileText,
    content: `# ChyWeb Digital — High-CTR SEO Title & Meta Templates

## Title Formulas (Under 60 chars)
- [Service] in [City, Nigeria] | [Key Benefit] — [Brand]
  Example: Web Design Agency in Lagos, Nigeria | Fixed Naira Pricing — ChyWeb
- [Course] in Lagos & Virtual (Starts [Month Year]) | ChyWeb Academy

## Meta Description Formula (140–155 chars)
[Clear Outcome] + [Specific Deliverable / Price] + [Location / Trust Signal] + [CTA].

## Answer Engine (AEO / GEO) Rule
Place a concise 40–60 word direct answer directly beneath every H2 question heading.`,
  },
  {
    id: "launch-qa-checklist",
    title: "Website Launch QA, Security & Speed Checklist",
    desc: "Pre-launch quality assurance SOP covering DNS records, SSL HTTPS, form/WhatsApp testing, lazy loading, and analytics readiness.",
    type: "SOP Guide",
    format: "Markdown (.md) · Instant",
    filename: "chyweb-website-launch-qa-sop.md",
    icon: FileText,
    content: `# ChyWeb Digital — Pre-Launch QA Checklist

1. Confirm A/CNAME DNS records & SSL certificate active (HTTPS forced).
2. Test every lead/contact form on desktop + mobile (verify database & email delivery).
3. Test WhatsApp links with pre-filled messages.
4. Ensure all below-the-fold images use WebP/AVIF + loading="lazy".
5. Verify meta title, description, favicon, and OpenGraph preview image on WhatsApp/LinkedIn.
6. Confirm Google Analytics 4 (GA4) & Meta Pixel base code + conversion events fire cleanly.

Book a build or audit: https://chyweb.com.ng/web-design-agency-lagos-nigeria`,
  },
];

export default function FreeResourcesClient() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleDownload = (item: ResourceItem) => {
    const blob = new Blob([item.content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = item.filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const handleCopy = async (item: ResourceItem) => {
    try {
      await navigator.clipboard.writeText(item.content);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Fallback ignored if clipboard permissions unavailable
    }
  };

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
            <span>Free Agency &amp; Academy Playbooks</span>
          </div>

          <h1 className="font-soro-display text-4xl sm:text-5xl lg:text-[54px] !font-normal !text-white leading-[1.1] tracking-[-0.025em] mb-4 max-w-3xl">
            Free Digital Growth Checklists &amp; SOPs
          </h1>
          <p className="text-base sm:text-lg text-[#E0E7FF] max-w-2xl leading-relaxed mb-6">
            Practical checklists, SEO copywriting formulas, and launch QA SOPs
            used daily by the ChyWeb Digital team and Academy cohorts.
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

      {/* RESOURCES GRID */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-18">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {RESOURCES.map((res) => {
            const Icon = res.icon;
            const isCopied = copiedId === res.id;
            return (
              <div
                key={res.id}
                className="rounded-3xl bg-white border border-[#E2E8F0] p-7 shadow-[0_14px_34px_-20px_rgba(11,15,25,0.08)] hover:border-[#4353FF]/45 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-5">
                    <div className="w-11 h-11 rounded-2xl bg-[#EEF2FF] text-[#4353FF] flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#F7F8FC] border border-[#E2E8F0] text-[10px] font-extrabold uppercase tracking-wider text-[#4353FF]">
                      {res.type}
                    </span>
                  </div>
                  <h2 className="font-soro-display text-xl !font-normal text-[#0B0F19] mb-2.5 leading-snug">
                    {res.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#475569] leading-relaxed mb-6">
                    {res.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#F1F5F9] space-y-3">
                  <div className="text-[11px] font-semibold text-[#64748B]">
                    {res.format}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleDownload(res)}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#4353FF] hover:bg-[#3242EE] text-white px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer"
                    >
                      <Download size={13} />
                      <span>Download</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy(res)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F7F8FC] border border-[#E2E8F0] hover:border-[#4353FF] text-[#0B0F19] px-4 py-2.5 text-xs font-bold transition-colors cursor-pointer"
                    >
                      {isCopied ? (
                        <>
                          <Check size={13} className="text-[#059669]" />
                          <span className="text-[#059669]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Portfolio PDF + Blog CTA */}
        <div className="rounded-3xl bg-[#0B0F19] text-white p-7 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-[#93C5FD] mb-1.5">
              Agency Credentials &amp; Deep Playbooks
            </div>
            <h2 className="font-soro-display text-2xl sm:text-3xl !font-normal !text-white mb-2">
              Download Our Company Portfolio or Read Full Playbooks
            </h2>
            <p className="text-sm text-[#CBD5E1] max-w-2xl">
              Inspect client case studies in our downloadable PDF deck or browse
              20+ step-by-step Nigerian SEO &amp; Web Design tutorials.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <a
              href="/chyweb-digital-portfolio.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-[#4353FF] hover:bg-[#3242EE] px-6 py-3.5 text-xs sm:text-sm font-bold text-white transition-colors"
            >
              <Download size={14} />
              <span>Portfolio PDF</span>
            </a>
            <Link
              href="/blog"
              prefetch={false}
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 px-5 py-3.5 text-xs sm:text-sm font-bold text-white transition-colors"
            >
              <span>Browse Playbooks</span>
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
