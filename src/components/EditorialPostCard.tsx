import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export interface EditorialPostCardProps {
  slug: string;
  title: string;
  desc?: string | null;
  featuredImage?: string | null;
  topic: string;
  audience: "agency" | "academy";
  author: string;
  date: string;
  readTime: string;
}

/**
 * Compact editorial magazine blog card shared between /blog index and related playbooks.
 */
export default function EditorialPostCard({
  slug,
  title,
  desc,
  featuredImage,
  topic,
  audience,
  author,
  date,
  readTime,
}: EditorialPostCardProps) {
  return (
    <Link
      href={`/blog/${slug}`}
      prefetch={false}
      className="flex flex-col flex-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4353FF]"
    >
      {/* Inset Compact Magazine Thumbnail */}
      <div className="p-2 pb-0">
        <div className="relative h-40 sm:h-44 w-full rounded-[14px] bg-[#0B0F19] overflow-hidden">
          {featuredImage ? (
            <img
              src={featuredImage}
              alt={title}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-5 text-center bg-gradient-to-br from-[#0B0F19] via-[#172144] to-[#27367A] text-white">
              <span className="font-soro-display text-sm !font-normal text-[#E0E7FF] line-clamp-2">
                {title}
              </span>
            </div>
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F19]/45 via-transparent to-transparent" />
          <span
            className={`top-2.5 left-2.5 absolute rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider backdrop-blur-md border shadow-xs ${
              audience === "academy"
                ? "bg-[#059669]/90 border-white/25 text-white"
                : "bg-[#0B0F19]/85 border-white/20 text-white"
            }`}
          >
            {audience === "academy" ? "Academy" : "Agency"}
          </span>
        </div>
      </div>

      {/* Compact Editorial Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-[10.5px] font-extrabold uppercase tracking-wider text-[#4353FF]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4353FF]" />
              <span>{topic}</span>
            </span>
            <span className="text-[11px] font-semibold text-[#64748B]">
              {readTime}
            </span>
          </div>

          <h3 className="font-soro-display text-[17px] sm:text-[18px] !font-normal text-[#0B0F19] leading-[1.28] tracking-[-0.015em] mb-1.5 group-hover:text-[#4353FF] transition-colors line-clamp-2">
            {title}
          </h3>

          {desc && (
            <p className="text-[13px] text-[#475569] leading-[1.55] line-clamp-2 mb-3.5">
              {desc}
            </p>
          )}
        </div>

        <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between gap-2">
          <span className="text-[11px] text-[#64748B] font-medium truncate">
            {author} · {date}
          </span>
          <span
            aria-hidden="true"
            className="w-7 h-7 rounded-full bg-[#F7F8FC] border border-[#E2E8F0] text-[#0B0F19] flex items-center justify-center flex-shrink-0 group-hover:bg-[#4353FF] group-hover:border-[#4353FF] group-hover:text-white transition-all duration-300"
          >
            <ArrowUpRight
              size={13}
              className="group-hover:translate-x-[1px] group-hover:-translate-y-[1px] transition-transform"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
