"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Award,
  BookOpen,
  Briefcase,
  Building2,
  ChevronDown,
  Globe,
  HeartPulse,
  HelpCircle,
  Hotel,
  Layers,
  Mail,
  Megaphone,
  Menu,
  MessageCircle,
  Monitor,
  Palette,
  Search,
  ShoppingBag,
  Sparkles,
  Tag,
  Target,
  Trophy,
  Users,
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

  const agencyServices = [
    {
      name: "Web Design & Stores",
      desc: "Conversion websites & WooCommerce stores built for sales.",
      href: "/#services",
      icon: <Monitor className="text-[#4353FF]" size={17} />,
      tag: "From ₦350k",
    },
    {
      name: "SEO & AI Search Agency",
      desc: "Rank on Google, AI Overviews & ChatGPT for consistent leads.",
      href: "/seo-agency-nigeria",
      icon: <Search className="text-[#059669]" size={17} />,
      tag: "SEO + AEO",
    },
    {
      name: "Paid Meta Ads Management",
      desc: "Facebook & Instagram lead campaigns tracked by cost per lead.",
      href: "/#pricing",
      icon: <Target className="text-[#7C3AED]" size={17} />,
      tag: "Meta Ads",
    },
    {
      name: "Ecommerce SEO",
      desc: "Capture high-intent category, product & comparison searches.",
      href: "/ecommerce-seo-agency-nigeria",
      icon: <ShoppingBag className="text-[#0284C7]" size={17} />,
      tag: "Stores",
    },
    {
      name: "Healthcare Marketing & SEO",
      desc: "Patient acquisition, trust portals & local clinic visibility.",
      href: "/healthcare-digital-marketing-nigeria",
      icon: <HeartPulse className="text-[#059669]" size={17} />,
      tag: "Medical",
    },
    {
      name: "Real Estate Web & SEO",
      desc: "Lead pipelines for property developers & luxury estates.",
      href: "/real-estate-web-designer-nigeria",
      icon: <Building2 className="text-[#4353FF]" size={17} />,
      tag: "Property",
    },
    {
      name: "Hospitality & Hotels",
      desc: "Direct booking engines & Google Maps 3-Pack dominance.",
      href: "/hospitality-digital-marketing-agency-nigeria",
      icon: <Hotel className="text-[#F59E0B]" size={17} />,
      tag: "0% OTA Fee",
    },
    {
      name: "Full Packages & Pricing",
      desc: "Transparent fixed pricing across web, SEO & ads.",
      href: "/pricing",
      icon: <Tag className="text-[#4353FF]" size={17} />,
      tag: "Fixed Rates",
    },
  ];

  const courses = [
    {
      name: "SEO Training",
      desc: "Rank on Google and optimize content for AI search citations.",
      href: "/seo-training",
      icon: <Award className="text-[#4353FF]" size={18} />,
      duration: "5 Weeks",
    },
    {
      name: "Web Design Training",
      desc: "Build fast, modern WordPress and coded conversion websites.",
      href: "/web-design",
      icon: <Monitor className="text-[#0284C7]" size={18} />,
      duration: "6 Weeks",
    },
    {
      name: "AI & Productivity",
      desc: "Build faster using ChatGPT, Claude, Gemini & AI workflows.",
      href: "/ai-productivity",
      icon: <Sparkles className="text-[#7C3AED]" size={18} />,
      duration: "4 Weeks",
    },
    {
      name: "Digital Marketing",
      desc: "Master Meta Ads, Google Ads, copywriting, and lead funnels.",
      href: "/digital-marketing",
      icon: <Megaphone className="text-[#059669]" size={18} />,
      duration: "10 Weeks",
    },
    {
      name: "Training Cohorts (Nigeria)",
      desc: "Hands-on live cohorts & career mentorship with Oko David.",
      href: "/digital-marketing-training-nigeria",
      icon: <Globe className="text-[#4353FF]" size={18} />,
      duration: "Cohort",
    },
    {
      name: "Graphic Design",
      desc: "Brand identity systems, Photoshop, Illustrator & Canva.",
      href: "/graphic-design",
      icon: <Palette className="text-[#F59E0B]" size={18} />,
      duration: "6 Weeks",
    },
  ];

  const workLinks = [
    {
      name: "Client & Student Work",
      desc: "Live websites, Search Console results & brand campaigns.",
      href: "/student-work",
      icon: <Briefcase className="text-[#4353FF]" size={17} />,
      badge: "Portfolio",
    },
    {
      name: "Success Stories",
      desc: "Verified client traffic, rankings & revenue breakthroughs.",
      href: "/success-stories",
      icon: <Trophy className="text-[#059669]" size={17} />,
      badge: "Case Studies",
    },
    {
      name: "Packages & Pricing",
      desc: "Compare one-time website builds & monthly retainers.",
      href: "/pricing",
      icon: <Layers className="text-[#7C3AED]" size={17} />,
      badge: "Fixed Pricing",
    },
  ];

  const companyLinks = [
    {
      name: "About ChyWeb",
      desc: "Meet Oko David, Stephen Odido & how we work.",
      href: "/about",
      icon: <Users className="text-[#4353FF]" size={17} />,
    },
    {
      name: "Blog & Guides",
      desc: "Practical SEO, AI search & digital marketing insights.",
      href: "/blog",
      icon: <BookOpen className="text-[#059669]" size={17} />,
    },
    {
      name: "Frequently Asked Questions",
      desc: "Answers on timelines, pricing, cohorts & audits.",
      href: "/faq",
      icon: <HelpCircle className="text-[#0284C7]" size={17} />,
    },
    {
      name: "Contact Us",
      desc: "Reach our Lagos team via WhatsApp, call or form.",
      href: "/contact",
      icon: <Mail className="text-[#7C3AED]" size={17} />,
    },
  ];

  const isServicesActive = agencyServices.some((s) => s.href === pathname);
  const isAcademyActive =
    courses.some((c) => c.href === pathname) ||
    ["/courses", "/free-resources", "/career-services", "/enroll"].includes(pathname);
  const isWorkActive = ["/student-work", "/success-stories", "/pricing"].includes(pathname);
  const isCompanyActive = ["/about", "/blog", "/faq", "/contact"].includes(pathname) || pathname.startsWith("/blog/");

  const toggleMenu = (key: MenuKey) => {
    setOpenMenu((prev) => (prev === key ? null : key));
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-xl border-b border-[#ebebeb] text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-20 flex justify-between items-center gap-4">
        {/* Brand Lockup */}
        <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
          <div className="w-10 h-10 rounded-xl overflow-hidden shadow-xs border border-[#ebebeb] bg-[#041E4E] flex-shrink-0 group-hover:scale-105 transition-transform duration-200">
            <Image
              src="/images/chyweb-mark.webp"
              alt="ChyWeb Digital Emblem"
              width={40}
              height={40}
              unoptimized
              priority
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-soro-display text-[20px] sm:text-[21px] tracking-tight text-black">
              ChyWeb <span className="text-[#4353FF]">Digital</span>
            </span>
            <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#777777] mt-0.5">
              Agency &amp; Academy
            </span>
          </div>
        </Link>

        {/* Desktop Nav: Strictly 4 Top-Level Items with Sub-Nav Dropdowns */}
        <nav className="hidden lg:flex items-center gap-8">
          {/* 1. Services */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("services")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => toggleMenu("services")}
              aria-expanded={openMenu === "services"}
              className={`flex items-center gap-1.5 text-[14px] font-semibold transition-colors py-2 cursor-pointer relative ${
                isServicesActive || openMenu === "services"
                  ? "text-[#4353FF]"
                  : "text-[#334155] hover:text-black"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${openMenu === "services" ? "rotate-180 text-[#4353FF]" : ""}`}
              />
              {isServicesActive && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#4353FF] rounded-full" />
              )}
            </button>

            <AnimatePresence>
              {openMenu === "services" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[560px]"
                >
                  <div className="bg-white border border-[#ebebeb] rounded-[24px] p-5 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.14)]">
                    <div className="flex justify-between items-center mb-3.5 px-1">
                      <span className="text-[10px] font-bold text-[#777777] uppercase tracking-widest">
                        Agency Growth Solutions
                      </span>
                      <span className="text-[10px] font-bold text-[#4353FF] bg-[#EEF0FF] px-2.5 py-0.5 rounded-full">
                        Web · SEO · Meta Ads
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      {agencyServices.map((service) => (
                        <Link
                          key={service.name}
                          href={service.href}
                          prefetch={false}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 p-2.5 rounded-2xl hover:bg-[#fafafa] border border-transparent hover:border-[#ebebeb] transition-all group"
                        >
                          <div className="w-8 h-8 rounded-xl bg-[#fafafa] border border-[#ebebeb] flex items-center justify-center group-hover:bg-[#EEF0FF] group-hover:border-[#4353FF]/25 transition-all flex-shrink-0 mt-0.5">
                            {service.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-1.5">
                              <strong className="text-xs font-semibold text-black group-hover:text-[#4353FF] transition-colors truncate">
                                {service.name}
                              </strong>
                              <span className="text-[9.5px] font-bold text-[#777777] flex-shrink-0">
                                {service.tag}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#777777] line-clamp-1 mt-0.5">
                              {service.desc}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>

                    <div className="mt-3.5 pt-3.5 border-t border-[#ebebeb] flex items-center justify-between gap-4 bg-[#EEF0FF]/70 rounded-2xl p-3.5">
                      <div>
                        <span className="text-xs font-bold text-black flex items-center gap-1.5">
                          <Sparkles size={13} className="text-[#4353FF]" />
                          Free 30-Minute Growth Audit
                        </span>
                        <span className="text-[11px] text-[#555555]">
                          Review your website, SEO &amp; Meta Ads with Oko David
                        </span>
                      </div>
                      <a
                        href={WHATSAPP_STRATEGY_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setOpenMenu(null)}
                        className="px-3.5 py-2 rounded-full bg-[#4353FF] hover:bg-[#3242EE] text-white text-[11px] font-bold transition-colors flex-shrink-0"
                      >
                        Book Audit →
                      </a>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 2. Academy */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("academy")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => toggleMenu("academy")}
              aria-expanded={openMenu === "academy"}
              className={`flex items-center gap-1.5 text-[14px] font-semibold transition-colors py-2 cursor-pointer relative ${
                isAcademyActive || openMenu === "academy"
                  ? "text-[#4353FF]"
                  : "text-[#334155] hover:text-black"
              }`}
            >
              <span>Academy</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${openMenu === "academy" ? "rotate-180 text-[#4353FF]" : ""}`}
              />
              {isAcademyActive && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#4353FF] rounded-full" />
              )}
            </button>

            <AnimatePresence>
              {openMenu === "academy" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[490px]"
                >
                  <div className="bg-white border border-[#ebebeb] rounded-[24px] p-5 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.14)]">
                    <div className="flex justify-between items-center mb-3 px-1">
                      <span className="text-[10px] font-bold text-[#777777] uppercase tracking-widest">
                        ChyWeb Academy Training
                      </span>
                      <Link
                        href="/courses"
                        prefetch={false}
                        onClick={() => setOpenMenu(null)}
                        className="text-[11px] font-semibold text-[#4353FF] hover:underline"
                      >
                        All Courses →
                      </Link>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {courses.map((course) => (
                        <Link
                          key={course.name}
                          href={course.href}
                          prefetch={false}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3.5 p-2.5 rounded-2xl hover:bg-[#fafafa] border border-transparent hover:border-[#ebebeb] transition-all group"
                        >
                          <div className="w-9 h-9 rounded-xl bg-[#fafafa] border border-[#ebebeb] flex items-center justify-center group-hover:bg-[#EEF0FF] group-hover:border-[#4353FF]/25 transition-all flex-shrink-0">
                            {course.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-center gap-2">
                              <strong className="text-xs font-semibold text-black group-hover:text-[#4353FF] transition-colors">
                                {course.name}
                              </strong>
                              <span className="text-[10px] text-[#4353FF] bg-[#EEF0FF] py-0.5 px-2.5 rounded-full font-bold">
                                {course.duration}
                              </span>
                            </div>
                            <p className="text-[11.5px] text-[#777777] mt-0.5 leading-snug">
                              {course.desc}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>

                    <div className="mt-3 pt-3 border-t border-[#ebebeb] flex items-center justify-between text-xs px-1">
                      <div className="flex items-center gap-4">
                        <Link
                          href="/free-resources"
                          prefetch={false}
                          onClick={() => setOpenMenu(null)}
                          className="font-semibold text-[#555555] hover:text-[#4353FF]"
                        >
                          Free Resources
                        </Link>
                        <Link
                          href="/career-services"
                          prefetch={false}
                          onClick={() => setOpenMenu(null)}
                          className="font-semibold text-[#555555] hover:text-[#4353FF]"
                        >
                          Career Services
                        </Link>
                      </div>
                      <Link
                        href="/enroll"
                        prefetch={false}
                        onClick={() => setOpenMenu(null)}
                        className="font-bold text-[#4353FF] hover:underline"
                      >
                        Enroll Today →
                      </Link>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 3. Work & Results */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("work")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => toggleMenu("work")}
              aria-expanded={openMenu === "work"}
              className={`flex items-center gap-1.5 text-[14px] font-semibold transition-colors py-2 cursor-pointer relative ${
                isWorkActive || openMenu === "work"
                  ? "text-[#4353FF]"
                  : "text-[#334155] hover:text-black"
              }`}
            >
              <span>Work &amp; Results</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${openMenu === "work" ? "rotate-180 text-[#4353FF]" : ""}`}
              />
              {isWorkActive && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#4353FF] rounded-full" />
              )}
            </button>

            <AnimatePresence>
              {openMenu === "work" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[360px]"
                >
                  <div className="bg-white border border-[#ebebeb] rounded-[24px] p-4 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.14)]">
                    <div className="text-[10px] font-bold text-[#777777] uppercase tracking-widest px-2 mb-2.5">
                      Proof &amp; Packages
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {workLinks.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          prefetch={false}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 p-2.5 rounded-2xl hover:bg-[#fafafa] border border-transparent hover:border-[#ebebeb] transition-all group"
                        >
                          <div className="w-9 h-9 rounded-xl bg-[#fafafa] border border-[#ebebeb] flex items-center justify-center group-hover:bg-[#EEF0FF] group-hover:border-[#4353FF]/25 transition-all flex-shrink-0">
                            {item.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <strong className="text-xs font-semibold text-black group-hover:text-[#4353FF] transition-colors">
                                {item.name}
                              </strong>
                              <span className="text-[9.5px] font-bold text-[#4353FF] bg-[#EEF0FF] px-2 py-0.5 rounded-full">
                                {item.badge}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#777777] mt-0.5 leading-snug">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* 4. Company */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu("company")}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => toggleMenu("company")}
              aria-expanded={openMenu === "company"}
              className={`flex items-center gap-1.5 text-[14px] font-semibold transition-colors py-2 cursor-pointer relative ${
                isCompanyActive || openMenu === "company"
                  ? "text-[#4353FF]"
                  : "text-[#334155] hover:text-black"
              }`}
            >
              <span>Company</span>
              <ChevronDown
                size={14}
                className={`transition-transform duration-200 ${openMenu === "company" ? "rotate-180 text-[#4353FF]" : ""}`}
              />
              {isCompanyActive && (
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#4353FF] rounded-full" />
              )}
            </button>

            <AnimatePresence>
              {openMenu === "company" && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.16, ease: "easeOut" }}
                  className="absolute right-0 top-full pt-2 w-[330px]"
                >
                  <div className="bg-white border border-[#ebebeb] rounded-[24px] p-4 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.14)]">
                    <div className="text-[10px] font-bold text-[#777777] uppercase tracking-widest px-2 mb-2.5">
                      About &amp; Support
                    </div>
                    <div className="flex flex-col gap-1.5">
                      {companyLinks.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          prefetch={false}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3 p-2.5 rounded-2xl hover:bg-[#fafafa] border border-transparent hover:border-[#ebebeb] transition-all group"
                        >
                          <div className="w-8 h-8 rounded-xl bg-[#fafafa] border border-[#ebebeb] flex items-center justify-center group-hover:bg-[#EEF0FF] group-hover:border-[#4353FF]/25 transition-all flex-shrink-0">
                            {item.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <strong className="text-xs font-semibold text-black group-hover:text-[#4353FF] transition-colors block">
                              {item.name}
                            </strong>
                            <p className="text-[11px] text-[#777777] mt-0.5 leading-snug">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Right Actions: Enroll Pill + Soro Glossy Strategy Call CTA */}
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
      </div>

      {/* Mobile Drawer — Mirrors the Same 4 Categories + Sub-Links */}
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
                  className={`transition-transform ${mobileGroup === "services" ? "rotate-180 text-[#4353FF]" : ""}`}
                />
              </button>
              {mobileGroup === "services" && (
                <div className="p-3 grid grid-cols-1 gap-1.5 bg-white">
                  {agencyServices.map((s) => (
                    <Link
                      key={s.name}
                      href={s.href}
                      prefetch={false}
                      onClick={() => setIsOpen(false)}
                      className="flex justify-between items-center py-2 px-3 rounded-xl hover:bg-[#fafafa] text-xs font-semibold text-black"
                    >
                      <span>{s.name}</span>
                      <span className="text-[10px] text-[#4353FF] bg-[#EEF0FF] py-0.5 px-2 rounded-full font-bold">
                        {s.tag}
                      </span>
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
                  className={`transition-transform ${mobileGroup === "academy" ? "rotate-180 text-[#4353FF]" : ""}`}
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
                  className={`transition-transform ${mobileGroup === "work" ? "rotate-180 text-[#4353FF]" : ""}`}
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
                  className={`transition-transform ${mobileGroup === "company" ? "rotate-180 text-[#4353FF]" : ""}`}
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
