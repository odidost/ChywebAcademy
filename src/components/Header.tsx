"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import Image from "next/image";

const WHATSAPP_STRATEGY_URL = `https://wa.me/2349067623555?text=${encodeURIComponent(
  "Hello David, I'd like to book my free 30-minute strategy call with ChyWeb Digital."
)}`;

type MenuKey = "services" | "academy" | "work" | "company";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileGroup, setMobileGroup] = useState<MenuKey | null>("services");
  const pathname = usePathname();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const coreServices = [
    {
      name: "Web Design & Stores",
      desc: "Conversion websites & Paystack stores",
      href: "/web-design-agency-lagos-nigeria",
      meta: "From ₦350k",
    },
    {
      name: "SEO & AI Search (AEO)",
      desc: "Rank on Google, Maps & ChatGPT",
      href: "/seo-agency-nigeria",
      meta: "Monthly",
    },
    {
      name: "Paid Meta Ads",
      desc: "Cost-per-lead FB & IG funnels",
      href: "/meta-ads-agency-lagos-nigeria",
      meta: "From ₦50k",
    },
    {
      name: "Fixed Package Pricing",
      desc: "Compare all 10 published packages",
      href: "/pricing",
      meta: "10 Plans",
    },
  ];

  const industryServices = [
    {
      name: "Ecommerce SEO",
      desc: "Category & product search scale",
      href: "/ecommerce-seo-agency-nigeria",
    },
    {
      name: "Healthcare Marketing",
      desc: "Hospitals, clinics & patient leads",
      href: "/healthcare-digital-marketing-nigeria",
    },
    {
      name: "Real Estate Web & SEO",
      desc: "Property developer sales pipelines",
      href: "/real-estate-web-designer-nigeria",
    },
    {
      name: "Hospitality & Hotels",
      desc: "Direct bookings at 0% OTA commission",
      href: "/hospitality-digital-marketing-agency-nigeria",
    },
  ];

  const courses = [
    {
      name: "SEO Training",
      desc: "Google rankings & AI search SEO",
      href: "/seo-training-lagos-nigeria",
      duration: "5 wks",
    },
    {
      name: "Web Design Training",
      desc: "WordPress & conversion websites",
      href: "/web-design-training-lagos-nigeria",
      duration: "10 wks",
    },
    {
      name: "AI & Productivity",
      desc: "ChatGPT, Claude & Cursor workflows",
      href: "/ai-productivity",
      duration: "4 wks",
    },
    {
      name: "Digital Marketing",
      desc: "Meta Ads, Google Ads & funnels",
      href: "/digital-marketing",
      duration: "10 wks",
    },
    {
      name: "Live Nigeria Cohorts",
      desc: "Instructor-led cohort training",
      href: "/digital-marketing-training-nigeria",
      duration: "Cohort",
    },
    {
      name: "Graphic Design",
      desc: "Brand identity & visual systems",
      href: "/graphic-design",
      duration: "6 wks",
    },
  ];

  const workLinks = [
    {
      name: "Client & Student Work",
      desc: "Live websites, Search Console proof & brand builds",
      href: "/student-work",
      badge: "Portfolio",
    },
    {
      name: "Success Stories",
      desc: "Verified organic rankings, reach & client ROI",
      href: "/success-stories",
      badge: "Case Studies",
    },
    {
      name: "Packages & Pricing",
      desc: "Transparent one-time builds & monthly retainers",
      href: "/pricing",
      badge: "Fixed Rates",
    },
  ];

  const companyLinks = [
    {
      name: "About ChyWeb",
      desc: "Meet our Marketing Head, CTO & execution model",
      href: "/about",
    },
    {
      name: "Blog & Guides",
      desc: "Practical SEO, AI search & growth playbooks",
      href: "/blog",
    },
    {
      name: "Frequently Asked Questions",
      desc: "Clear answers on timelines, ad spend & training",
      href: "/faq",
    },
    {
      name: "Contact Us",
      desc: "Speak directly with our Lagos strategy desk",
      href: "/contact",
    },
  ];

  const isServicesActive = [...coreServices, ...industryServices].some(
    (s) => s.href === pathname
  );
  const isAcademyActive =
    courses.some((c) => c.href === pathname) ||
    ["/courses", "/free-resources", "/career-services", "/enroll"].includes(pathname);
  const isWorkActive = ["/student-work", "/success-stories", "/pricing"].includes(pathname);
  const isCompanyActive =
    ["/about", "/blog", "/faq", "/contact"].includes(pathname) ||
    pathname.startsWith("/blog/");

  const toggleMenu = (key: MenuKey) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  const navTriggerClass = (active: boolean) =>
    `flex items-center gap-1.5 text-[14px] font-semibold transition-colors py-2 px-1 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4353FF]/40 cursor-pointer relative ${
      active ? "text-[#4353FF]" : "text-[#334155] hover:text-black"
    }`;

  return (
    <header
      onMouseLeave={() => setOpenMenu(null)}
      className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-xl border-b border-[#ebebeb] text-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex justify-between items-center gap-4 relative">
        {/* Brand Lockup */}
        <Link href="/" prefetch={false} className="flex items-center group flex-shrink-0" aria-label="ChyWeb Digital Home">
          <Image
            src="/images/chyweb-header-logo.webp"
            alt="ChyWeb Digital — 7+ Years Experience"
            width={559}
            height={326}
            unoptimized
            priority
            className="h-[52px] sm:h-[58px] w-auto object-contain group-hover:scale-[1.03] transition-transform duration-200"
          />
        </Link>

        {/* Desktop Nav: 4 Top-Level Links */}
        <nav className="hidden lg:flex items-center gap-8">
          <button
            type="button"
            onMouseEnter={() => setOpenMenu("services")}
            onClick={() => toggleMenu("services")}
            aria-expanded={openMenu === "services"}
            className={navTriggerClass(isServicesActive || openMenu === "services")}
          >
            <span>Services</span>
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${
                openMenu === "services" ? "rotate-180 text-[#4353FF]" : ""
              }`}
            />
            {isServicesActive && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#4353FF] rounded-full" />
            )}
          </button>

          <button
            type="button"
            onMouseEnter={() => setOpenMenu("academy")}
            onClick={() => toggleMenu("academy")}
            aria-expanded={openMenu === "academy"}
            className={navTriggerClass(isAcademyActive || openMenu === "academy")}
          >
            <span>Academy</span>
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${
                openMenu === "academy" ? "rotate-180 text-[#4353FF]" : ""
              }`}
            />
            {isAcademyActive && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#4353FF] rounded-full" />
            )}
          </button>

          <button
            type="button"
            onMouseEnter={() => setOpenMenu("work")}
            onClick={() => toggleMenu("work")}
            aria-expanded={openMenu === "work"}
            className={navTriggerClass(isWorkActive || openMenu === "work")}
          >
            <span>Work &amp; Results</span>
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${
                openMenu === "work" ? "rotate-180 text-[#4353FF]" : ""
              }`}
            />
            {isWorkActive && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#4353FF] rounded-full" />
            )}
          </button>

          <button
            type="button"
            onMouseEnter={() => setOpenMenu("company")}
            onClick={() => toggleMenu("company")}
            aria-expanded={openMenu === "company"}
            className={navTriggerClass(isCompanyActive || openMenu === "company")}
          >
            <span>Company</span>
            <ChevronDown
              size={14}
              className={`transition-transform duration-200 ${
                openMenu === "company" ? "rotate-180 text-[#4353FF]" : ""
              }`}
            />
            {isCompanyActive && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#4353FF] rounded-full" />
            )}
          </button>
        </nav>

        {/* Right Actions */}
        <div className="hidden lg:flex items-center gap-2.5 flex-shrink-0">
          <Link
            href="/enroll"
            prefetch={false}
            className="inline-flex items-center px-4 py-2 rounded-full bg-white hover:bg-[#F7F8FC] text-black border border-[#ebebeb] hover:border-[#4353FF] font-semibold text-xs transition-all"
          >
            Enroll
          </Link>
          <a
            href={WHATSAPP_STRATEGY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="soro-primary-pill inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-white font-semibold text-[13px] hover:scale-[1.02] transition-transform"
          >
            <MessageCircle size={14} />
            <span>Book Free Call</span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-xl border border-[#ebebeb] bg-[#fafafa] text-black hover:border-[#4353FF] transition-colors cursor-pointer"
          aria-label="Toggle Navigation"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        {/* ============================================================
            UNIFIED ARCHITECTURAL MEGA-MENU DRAWER (Desktop)
        ============================================================ */}
        <AnimatePresence>
          {openMenu && (
            <motion.div
              key={openMenu}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 4 }}
              transition={{ duration: 0.16, ease: "easeOut" }}
              className="hidden lg:block absolute left-4 right-4 top-full pt-2.5 z-50"
            >
              <div className="max-w-5xl mx-auto bg-white border border-[#E5E7EB] rounded-2xl shadow-[0_24px_60px_-15px_rgba(15,23,42,0.14),0_4px_12px_-4px_rgba(15,23,42,0.05)] overflow-hidden grid grid-cols-12">
                {/* 1. SERVICES DRAWER */}
                {openMenu === "services" && (
                  <>
                    <div className="col-span-8 flex flex-col justify-between">
                      <div className="p-6 grid grid-cols-2 gap-8">
                        <div>
                          <div className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#64748B] pb-2.5 mb-2.5 border-b border-[#F1F5F9]">
                            Core Growth Systems
                          </div>
                          <div className="space-y-1">
                            {coreServices.map((item) => (
                              <Link
                                key={item.name}
                                href={item.href}
                                prefetch={false}
                                onClick={() => setOpenMenu(null)}
                                className="group block px-3 py-2.5 rounded-xl hover:bg-[#F5F7FF] transition-colors"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[13.5px] font-semibold text-[#0F172A] group-hover:text-[#4353FF] transition-colors whitespace-nowrap">
                                    {item.name}
                                  </span>
                                  <span className="text-[11px] font-bold text-[#4353FF] bg-[#EEF0FF] px-2 py-0.5 rounded-md tabular-nums whitespace-nowrap flex-shrink-0">
                                    {item.meta}
                                  </span>
                                </div>
                                <div className="text-[12px] text-[#64748B] mt-0.5 leading-snug">
                                  {item.desc}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>

                        <div className="border-l border-[#F1F5F9] pl-6">
                          <div className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#64748B] pb-2.5 mb-2.5 border-b border-[#F1F5F9]">
                            Sector Practices
                          </div>
                          <div className="space-y-1">
                            {industryServices.map((item) => (
                              <Link
                                key={item.name}
                                href={item.href}
                                prefetch={false}
                                onClick={() => setOpenMenu(null)}
                                className="group block px-3 py-2.5 rounded-xl hover:bg-[#F8FAFC] transition-colors"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="text-[13.5px] font-semibold text-[#0F172A] group-hover:text-[#4353FF] transition-colors whitespace-nowrap">
                                    {item.name}
                                  </span>
                                  <ArrowUpRight
                                    size={14}
                                    className="text-[#94A3B8] group-hover:text-[#4353FF] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all flex-shrink-0"
                                  />
                                </div>
                                <div className="text-[12px] text-[#64748B] mt-0.5 leading-snug">
                                  {item.desc}
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </div>

                      <div className="px-6 py-3 bg-[#F8FAFC] border-t border-[#F1F5F9] flex items-center justify-between text-xs">
                        <span className="text-[#64748B]">
                          Transparent retainers &amp; one-time builds — zero hidden lock-in.
                        </span>
                        <Link
                          href="/pricing"
                          prefetch={false}
                          onClick={() => setOpenMenu(null)}
                          className="font-bold text-[#4353FF] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
                        >
                          <span>Compare all 10 packages</span>
                          <ArrowRight size={12} />
                        </Link>
                      </div>
                    </div>

                    {/* Unified Right Conversion Rail */}
                    <div className="col-span-4 bg-[#F7F9FF] border-l border-[#E8ECF4] p-6 flex flex-col justify-between">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#4353FF] mb-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                          <span>Free 30-Min Growth Audit</span>
                        </div>
                        <div className="font-soro-display text-[19px] leading-[1.25] text-[#0F172A] mb-2">
                          Unsure which lever brings leads fastest?
                        </div>
                        <p className="text-[12.5px] text-[#555555] leading-relaxed mb-4">
                          Get a senior teardown of your website, Google &amp; AI rankings, and Meta funnel.
                        </p>
                        <ul className="space-y-1.5 text-[12px] text-[#334155]">
                          <li className="flex items-center gap-2">
                            <Check size={13} className="text-[#4353FF] flex-shrink-0" />
                            <span>Website conversion &amp; speed audit</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check size={13} className="text-[#4353FF] flex-shrink-0" />
                            <span>Live competitor search gap check</span>
                          </li>
                        </ul>
                      </div>

                      <div className="pt-5 space-y-2.5">
                        <a
                          href={WHATSAPP_STRATEGY_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setOpenMenu(null)}
                          className="w-full py-2.5 px-4 rounded-xl bg-[#4353FF] hover:bg-[#3242EE] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                        >
                          <span>Book Free Call</span>
                          <ArrowRight size={13} />
                        </a>
                        <div className="text-[11px] text-[#64748B] flex items-center justify-center gap-1.5 font-medium">
                          <Phone size={11} className="text-[#4353FF]" />
                          <span>Direct Line: 0906 762 3555</span>
                        </div>
                      </div>
                    </div>
                  </>
                )}

                {/* 2. ACADEMY DRAWER */}
                {openMenu === "academy" && (
                  <>
                    <div className="col-span-8 flex flex-col justify-between">
                      <div className="p-6">
                        <div className="flex items-center justify-between pb-2.5 mb-3 border-b border-[#F1F5F9]">
                          <span className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#64748B]">
                            Hands-On Training Programs
                          </span>
                          <Link
                            href="/courses"
                            prefetch={false}
                            onClick={() => setOpenMenu(null)}
                            className="text-[11.5px] font-bold text-[#4353FF] hover:underline"
                          >
                            View Full Curriculum →
                          </Link>
                        </div>

                        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
                          {courses.map((course) => (
                            <Link
                              key={course.name}
                              href={course.href}
                              prefetch={false}
                              onClick={() => setOpenMenu(null)}
                              className="group block px-3 py-2.5 rounded-xl hover:bg-[#F5F7FF] transition-colors"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[13.5px] font-semibold text-[#0F172A] group-hover:text-[#4353FF] transition-colors whitespace-nowrap">
                                  {course.name}
                                </span>
                                <span className="text-[11px] font-semibold text-[#475569] bg-[#F1F5F9] group-hover:bg-[#EEF0FF] group-hover:text-[#4353FF] px-2 py-0.5 rounded-md tabular-nums whitespace-nowrap flex-shrink-0 transition-colors">
                                  {course.duration}
                                </span>
                              </div>
                              <div className="text-[12px] text-[#64748B] mt-0.5 leading-snug">
                                {course.desc}
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="px-6 py-3 bg-[#F8FAFC] border-t border-[#F1F5F9] flex items-center justify-between text-xs">
                        <div className="flex items-center gap-5">
                          <Link
                            href="/free-resources"
                            prefetch={false}
                            onClick={() => setOpenMenu(null)}
                            className="font-semibold text-[#334155] hover:text-[#4353FF] transition-colors"
                          >
                            Free Resources
                          </Link>
                          <Link
                            href="/career-services"
                            prefetch={false}
                            onClick={() => setOpenMenu(null)}
                            className="font-semibold text-[#334155] hover:text-[#4353FF] transition-colors"
                          >
                            Career Services
                          </Link>
                          <Link
                            href="/student-work"
                            prefetch={false}
                            onClick={() => setOpenMenu(null)}
                            className="font-semibold text-[#334155] hover:text-[#4353FF] transition-colors"
                          >
                            Student Portfolio
                          </Link>
                        </div>
                        <Link
                          href="/courses"
                          prefetch={false}
                          onClick={() => setOpenMenu(null)}
                          className="font-bold text-[#4353FF] hover:underline inline-flex items-center gap-1"
                        >
                          <span>All 6 Tracks</span>
                          <ArrowRight size={12} />
                        </Link>
                      </div>
                    </div>

                    {/* Unified Right Conversion Rail */}
                    <div className="col-span-4 bg-[#F7F9FF] border-l border-[#E8ECF4] p-6 flex flex-col justify-between">
                      <div>
                        <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[#059669] mb-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                          <span>Next Cohort Open</span>
                        </div>
                        <div className="font-soro-display text-[19px] leading-[1.25] text-[#0F172A] mb-2">
                          Learn the exact agency playbook.
                        </div>
                        <p className="text-[12.5px] text-[#555555] leading-relaxed mb-4">
                          Build real client websites, run live SEO audits, and launch ad campaigns mentored by senior practitioners.
                        </p>
                        <ul className="space-y-1.5 text-[12px] text-[#334155]">
                          <li className="flex items-center gap-2">
                            <Check size={13} className="text-[#4353FF] flex-shrink-0" />
                            <span>Lagos in-person &amp; live online tracks</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check size={13} className="text-[#4353FF] flex-shrink-0" />
                            <span>Portfolio projects &amp; job placement</span>
                          </li>
                        </ul>
                      </div>

                      <div className="pt-5">
                        <Link
                          href="/enroll"
                          prefetch={false}
                          onClick={() => setOpenMenu(null)}
                          className="w-full py-2.5 px-4 rounded-xl bg-[#4353FF] hover:bg-[#3242EE] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                        >
                          <span>Enroll Today</span>
                          <ArrowRight size={13} />
                        </Link>
                      </div>
                    </div>
                  </>
                )}

                {/* 3. WORK & RESULTS DRAWER */}
                {openMenu === "work" && (
                  <>
                    <div className="col-span-8 flex flex-col justify-between">
                      <div className="p-6">
                        <div className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#64748B] pb-2.5 mb-3 border-b border-[#F1F5F9]">
                          Verified Proof &amp; Scope
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                          {workLinks.map((item) => (
                            <Link
                              key={item.name}
                              href={item.href}
                              prefetch={false}
                              onClick={() => setOpenMenu(null)}
                              className="group p-4 rounded-xl border border-[#EAEEF4] hover:border-[#4353FF]/40 hover:bg-[#F7F9FF] transition-all flex flex-col justify-between"
                            >
                              <div>
                                <span className="inline-block text-[10px] font-bold uppercase tracking-wider text-[#4353FF] bg-[#EEF0FF] px-2 py-0.5 rounded-md mb-2.5">
                                  {item.badge}
                                </span>
                                <div className="text-[14px] font-semibold text-[#0F172A] group-hover:text-[#4353FF] transition-colors mb-1">
                                  {item.name}
                                </div>
                                <p className="text-[12px] text-[#64748B] leading-relaxed">
                                  {item.desc}
                                </p>
                              </div>
                              <div className="mt-4 inline-flex items-center gap-1 text-[11.5px] font-bold text-[#4353FF]">
                                <span>Explore</span>
                                <ArrowUpRight
                                  size={13}
                                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                                />
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="px-6 py-3 bg-[#F8FAFC] border-t border-[#F1F5F9] flex items-center justify-between text-xs text-[#64748B]">
                        <span>Selected Partners: Marsan Joinery · Pine Crest · Topmart · Success Mobility · AI Tools Haven</span>
                      </div>
                    </div>

                    <div className="col-span-4 bg-[#F7F9FF] border-l border-[#E8ECF4] p-6 flex flex-col justify-between">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#4353FF] mb-3">
                          Tracked Agency Impact
                        </div>
                        <div className="text-3xl font-extrabold tracking-tight text-[#0F172A] tabular-nums mb-1">
                          1.88M+
                        </div>
                        <p className="text-[12.5px] text-[#555555] leading-relaxed mb-4">
                          Verified Google Search impressions &amp; 220K+ Meta reach delivered for Nigerian growth brands.
                        </p>
                      </div>

                      <Link
                        href="/student-work"
                        prefetch={false}
                        onClick={() => setOpenMenu(null)}
                        className="w-full py-2.5 px-4 rounded-xl bg-[#4353FF] hover:bg-[#3242EE] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                      >
                        <span>Inspect Portfolio</span>
                        <ArrowUpRight size={13} />
                      </Link>
                    </div>
                  </>
                )}

                {/* 4. COMPANY DRAWER */}
                {openMenu === "company" && (
                  <>
                    <div className="col-span-8 flex flex-col justify-between">
                      <div className="p-6">
                        <div className="text-[10.5px] font-bold uppercase tracking-[0.16em] text-[#64748B] pb-2.5 mb-3 border-b border-[#F1F5F9]">
                          About &amp; Support
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {companyLinks.map((item) => (
                            <Link
                              key={item.name}
                              href={item.href}
                              prefetch={false}
                              onClick={() => setOpenMenu(null)}
                              className="group p-3.5 rounded-xl border border-[#EAEEF4] hover:border-[#4353FF]/40 hover:bg-[#F7F9FF] transition-all flex items-start justify-between gap-2"
                            >
                              <div>
                                <div className="text-[13.5px] font-semibold text-[#0F172A] group-hover:text-[#4353FF] transition-colors">
                                  {item.name}
                                </div>
                                <p className="text-[12px] text-[#64748B] mt-0.5 leading-snug">
                                  {item.desc}
                                </p>
                              </div>
                              <ArrowUpRight
                                size={14}
                                className="text-[#94A3B8] group-hover:text-[#4353FF] flex-shrink-0 mt-0.5 transition-colors"
                              />
                            </Link>
                          ))}
                        </div>
                      </div>

                      <div className="px-6 py-3 bg-[#F8FAFC] border-t border-[#F1F5F9] flex items-center justify-between text-xs text-[#64748B]">
                        <span>Lagos, Nigeria · Serving brands locally &amp; globally</span>
                        <Link
                          href="/about"
                          prefetch={false}
                          onClick={() => setOpenMenu(null)}
                          className="font-bold text-[#4353FF] hover:underline"
                        >
                          Meet the Leadership →
                        </Link>
                      </div>
                    </div>

                    <div className="col-span-4 bg-[#F7F9FF] border-l border-[#E8ECF4] p-6 flex flex-col justify-between">
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#4353FF] mb-3">
                          Lagos Strategy Desk
                        </div>
                        <div className="font-soro-display text-[19px] leading-[1.25] text-[#0F172A] mb-2">
                          Direct Senior Access
                        </div>
                        <p className="text-[12.5px] text-[#555555] leading-relaxed mb-3">
                          Speak directly with our Marketing Head &amp; CTO — zero hand-offs after onboarding.
                        </p>
                        <div className="text-xs font-bold text-[#0F172A]">
                          0906 762 3555
                        </div>
                      </div>

                      <a
                        href={WHATSAPP_STRATEGY_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpenMenu(null)}
                        className="mt-4 w-full py-2.5 px-4 rounded-xl bg-[#4353FF] hover:bg-[#3242EE] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 shadow-sm transition-colors"
                      >
                        <span>Start WhatsApp Chat</span>
                        <ArrowRight size={13} />
                      </a>
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="lg:hidden w-full bg-white border-b border-[#ebebeb] overflow-y-auto max-h-[calc(100vh-80px)] text-black shadow-xl">
          <div className="px-5 py-5 flex flex-col gap-3">
            {/* 1. Services Accordion */}
            <div className="rounded-2xl border border-[#ebebeb] overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileGroup(mobileGroup === "services" ? null : "services")}
                className="w-full flex items-center justify-between px-4 py-3.5 text-sm font-semibold text-black bg-[#fafafa]"
              >
                <span>Services</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform ${
                    mobileGroup === "services" ? "rotate-180 text-[#4353FF]" : ""
                  }`}
                />
              </button>
              {mobileGroup === "services" && (
                <div className="p-3 grid grid-cols-1 gap-1.5 bg-white">
                  {coreServices.map((s) => (
                    <Link
                      key={s.name}
                      href={s.href}
                      prefetch={false}
                      onClick={() => setIsOpen(false)}
                      className="flex justify-between items-center py-2 px-3 rounded-xl hover:bg-[#fafafa] text-xs font-semibold text-black"
                    >
                      <span>{s.name}</span>
                      <span className="text-[10px] text-[#4353FF] bg-[#EEF0FF] py-0.5 px-2 rounded-full font-bold">
                        {s.meta}
                      </span>
                    </Link>
                  ))}
                  {industryServices.map((s) => (
                    <Link
                      key={s.name}
                      href={s.href}
                      prefetch={false}
                      onClick={() => setIsOpen(false)}
                      className="flex justify-between items-center py-2 px-3 rounded-xl hover:bg-[#fafafa] text-xs font-semibold text-black"
                    >
                      <span>{s.name}</span>
                      <span className="text-[10px] text-[#64748B] font-semibold">Sector</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 2. Academy Accordion */}
            <div className="rounded-2xl border border-[#ebebeb] overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileGroup(mobileGroup === "academy" ? null : "academy")}
                className="w-full flex items-center justify-between px-4 py-3.5 text-sm font-semibold text-black bg-[#fafafa]"
              >
                <span>Academy</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform ${
                    mobileGroup === "academy" ? "rotate-180 text-[#4353FF]" : ""
                  }`}
                />
              </button>
              {mobileGroup === "academy" && (
                <div className="p-3 grid grid-cols-1 gap-1.5 bg-white">
                  <Link
                    href="/courses"
                    prefetch={false}
                    onClick={() => setIsOpen(false)}
                    className="py-2 px-3 rounded-xl bg-[#EEF0FF]/60 text-xs font-bold text-[#4353FF]"
                  >
                    All Courses Overview →
                  </Link>
                  {courses.map((c) => (
                    <Link
                      key={c.name}
                      href={c.href}
                      prefetch={false}
                      onClick={() => setIsOpen(false)}
                      className="flex justify-between items-center py-2 px-3 rounded-xl hover:bg-[#fafafa] text-xs font-semibold text-black"
                    >
                      <span>{c.name}</span>
                      <span className="text-[10px] text-[#059669] bg-[#ECFDF5] py-0.5 px-2 rounded-full font-bold">
                        {c.duration}
                      </span>
                    </Link>
                  ))}
                  <div className="grid grid-cols-2 gap-1.5 pt-1">
                    <Link
                      href="/free-resources"
                      prefetch={false}
                      onClick={() => setIsOpen(false)}
                      className="py-2 px-3 rounded-xl bg-[#fafafa] text-xs font-semibold text-[#555555]"
                    >
                      Free Resources
                    </Link>
                    <Link
                      href="/career-services"
                      prefetch={false}
                      onClick={() => setIsOpen(false)}
                      className="py-2 px-3 rounded-xl bg-[#fafafa] text-xs font-semibold text-[#555555]"
                    >
                      Career Services
                    </Link>
                  </div>
                </div>
              )}
            </div>

            {/* 3. Work & Results Accordion */}
            <div className="rounded-2xl border border-[#ebebeb] overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileGroup(mobileGroup === "work" ? null : "work")}
                className="w-full flex items-center justify-between px-4 py-3.5 text-sm font-semibold text-black bg-[#fafafa]"
              >
                <span>Work &amp; Results</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform ${
                    mobileGroup === "work" ? "rotate-180 text-[#4353FF]" : ""
                  }`}
                />
              </button>
              {mobileGroup === "work" && (
                <div className="p-3 grid grid-cols-1 gap-1.5 bg-white">
                  {workLinks.map((w) => (
                    <Link
                      key={w.name}
                      href={w.href}
                      prefetch={false}
                      onClick={() => setIsOpen(false)}
                      className="flex justify-between items-center py-2 px-3 rounded-xl hover:bg-[#fafafa] text-xs font-semibold text-black"
                    >
                      <span>{w.name}</span>
                      <span className="text-[10px] text-[#4353FF] bg-[#EEF0FF] py-0.5 px-2 rounded-full font-bold">
                        {w.badge}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* 4. Company Accordion */}
            <div className="rounded-2xl border border-[#ebebeb] overflow-hidden">
              <button
                type="button"
                onClick={() => setMobileGroup(mobileGroup === "company" ? null : "company")}
                className="w-full flex items-center justify-between px-4 py-3.5 text-sm font-semibold text-black bg-[#fafafa]"
              >
                <span>Company</span>
                <ChevronDown
                  size={16}
                  className={`transition-transform ${
                    mobileGroup === "company" ? "rotate-180 text-[#4353FF]" : ""
                  }`}
                />
              </button>
              {mobileGroup === "company" && (
                <div className="p-3 grid grid-cols-2 gap-1.5 bg-white">
                  {companyLinks.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      prefetch={false}
                      onClick={() => setIsOpen(false)}
                      className="py-2 px-3 rounded-xl hover:bg-[#fafafa] text-xs font-semibold text-black"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2.5 pt-2">
              <a
                href={WHATSAPP_STRATEGY_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setIsOpen(false)}
                className="soro-primary-pill w-full py-3.5 rounded-full text-white font-semibold text-sm flex items-center justify-center gap-2"
              >
                <MessageCircle size={16} />
                <span>Book a Free Strategy Call</span>
                <ArrowRight size={15} />
              </a>
              <Link
                onClick={() => setIsOpen(false)}
                href="/enroll"
                prefetch={false}
                className="w-full text-center py-3 rounded-full bg-white border border-[#ebebeb] text-black font-semibold text-xs"
              >
                Enroll in ChyWeb Academy
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
