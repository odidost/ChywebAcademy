"use client";

import { useEffect, useState } from "react";
import { Check, Copy, List, Share2 } from "lucide-react";
import type { TocHeading } from "@/lib/blog";

/**
 * Top reading progress bar anchored below the fixed navbar.
 */
export function ReadingProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const scrolled = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setProgress(scrolled);
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed top-20 left-0 right-0 z-40 h-[3px] bg-transparent pointer-events-none"
    >
      <div
        className="h-full bg-gradient-to-r from-[#4353FF] via-[#6366F1] to-[#10B981] transition-[width] duration-100 ease-out"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

/**
 * Sticky interactive Table of Contents with active heading detection.
 */
export function StickyTableOfContents({ headings }: { headings: TocHeading[] }) {
  const [activeId, setActiveId] = useState<string>(headings[0]?.id ?? "");

  useEffect(() => {
    if (headings.length === 0) return;

    const handleScroll = () => {
      const offset = 150;
      let current = headings[0].id;
      for (const h of headings) {
        const el = document.getElementById(h.id);
        if (el && el.getBoundingClientRect().top <= offset) {
          current = h.id;
        }
      }
      setActiveId(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [headings]);

  if (headings.length < 2) return null;

  return (
    <nav
      aria-label="Table of contents"
      className="rounded-2xl bg-white border border-[#E2E8F0] p-5 shadow-[0_12px_32px_-18px_rgba(11,15,25,0.1)]"
    >
      <div className="flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-[#0B0F19] pb-3 mb-3 border-b border-[#F1F5F9]">
        <List size={14} className="text-[#4353FF]" />
        <span>In This Playbook</span>
      </div>
      <ul className="space-y-1.5 max-h-[300px] overflow-y-auto pr-1">
        {headings.map((item) => {
          const isActive = activeId === item.id;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`block py-1 text-xs leading-snug transition-colors rounded-md ${
                  item.level === 3 ? "pl-4" : "pl-2.5"
                } border-l-2 ${
                  isActive
                    ? "border-[#4353FF] text-[#4353FF] font-bold bg-[#F7F8FC]"
                    : "border-transparent text-[#475569] hover:text-[#0B0F19] hover:border-[#CBD5E1]"
                }`}
              >
                {item.text}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

/**
 * Compact copy-link & WhatsApp share button pair for single blog posts.
 */
export function ShareArticleActions({
  title,
  slug,
}: {
  title: string;
  slug: string;
}) {
  const [copied, setCopied] = useState(false);

  const articleUrl = `https://chyweb.com.ng/blog/${slug}`;
  const whatsappShareUrl = `https://wa.me/?text=${encodeURIComponent(
    `${title} — Read on ChyWeb Digital:\n${articleUrl}`
  )}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(articleUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored when clipboard unavailable
    }
  };

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white hover:border-[#4353FF] px-3.5 py-1.5 text-xs font-bold text-[#0B0F19] hover:text-[#4353FF] transition-colors cursor-pointer"
      >
        {copied ? (
          <>
            <Check size={13} className="text-[#059669]" />
            <span className="text-[#059669]">Link Copied</span>
          </>
        ) : (
          <>
            <Copy size={13} />
            <span>Copy Link</span>
          </>
        )}
      </button>

      <a
        href={whatsappShareUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-full border border-[#E2E8F0] bg-white hover:border-[#059669] px-3.5 py-1.5 text-xs font-bold text-[#0B0F19] hover:text-[#059669] transition-colors"
      >
        <Share2 size={13} />
        <span>Share</span>
      </a>
    </div>
  );
}
