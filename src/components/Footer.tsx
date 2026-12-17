import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { CHYWEB_LOCATION } from "@/lib/location";

const AGENCY_LINKS = [
  { href: "/web-design-agency-lagos-nigeria", label: "Web Design Agency" },
  { href: "/seo-agency-nigeria", label: "SEO & AI Search (AEO)" },
  { href: "/meta-ads-agency-lagos-nigeria", label: "Paid Meta Ads" },
  { href: "/pricing", label: "Packages & Pricing" },
  { href: "/ecommerce-seo-agency-nigeria", label: "Ecommerce SEO" },
  { href: "/hospitality-audit", label: "Free Property Audit", highlight: true },
];

const ACADEMY_LINKS = [
  { href: "/web-design-training-lagos-nigeria", label: "Web Design Cohort" },
  { href: "/seo-training-lagos-nigeria", label: "SEO Masterclass" },
  {
    href: "/digital-marketing-training-nigeria",
    label: "Digital Marketing Cohort",
  },
  { href: "/courses", label: "All Training Tracks" },
  { href: "/student-work", label: "Student & Client Work" },
  { href: "/enroll", label: "Enroll in Cohort", highlight: true },
];

const INDUSTRY_LINKS = [
  {
    href: "/hospitality-digital-marketing-agency-nigeria",
    label: "Hospitality Marketing",
  },
  {
    href: "/hotel-booking-web-designer-nigeria",
    label: "Hotel Booking Engines",
  },
  { href: "/hotel-seo-agency-nigeria", label: "Hotel SEO (AEO & GEO)" },
  {
    href: "/seo-for-real-estate-developers-in-nigeria",
    label: "Real Estate Developer SEO",
  },
  {
    href: "/real-estate-web-designer-nigeria",
    label: "Real Estate Web Design",
  },
  {
    href: "/healthcare-digital-marketing-nigeria",
    label: "Healthcare Marketing & SEO",
  },
];

const COMPANY_LINKS = [
  { href: "/about", label: "About ChyWeb Digital" },
  { href: "/blog", label: "Insights & Playbooks" },
  { href: "/contact", label: "Contact & Strategy Call" },
  { href: "/free-resources", label: "Free Resources" },
  { href: "/career-services", label: "Career Services" },
  { href: "/faq", label: "FAQ" },
];

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string; highlight?: boolean }[];
}) {
  return (
    <div>
      <h4 className="text-white font-bold mb-5 text-xs uppercase tracking-wider font-sans">
        {title}
      </h4>
      <ul className="flex flex-col gap-3">
        {links.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              prefetch={false}
              className={`text-sm transition-colors font-medium flex items-center gap-1 group ${
                item.highlight
                  ? "text-[#93C5FD] hover:text-white font-bold"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <ArrowRight
                size={12}
                className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-[#818CF8]"
              />
              <span>{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="w-full bg-brand-navy py-20 mt-auto text-white relative overflow-hidden border-t border-slate-800">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#4353FF]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-14 relative z-10">
        {/* Brand Column */}
        <div className="flex flex-col gap-5 lg:col-span-2">
          <Link
            href="/"
            prefetch={false}
            className="flex items-center gap-3 group w-fit"
          >
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/15 bg-[#041E4E] flex-shrink-0 group-hover:scale-105 transition-transform">
              <Image
                src="/images/chyweb-mark.webp"
                alt="ChyWeb Digital Logo"
                width={40}
                height={40}
                unoptimized
                loading="lazy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-soro-display text-[21px] tracking-tight text-white">
                ChyWeb <span className="text-[#818CF8]">Digital</span>
              </span>
              <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-slate-400 mt-1">
                Agency &amp; Academy
              </span>
            </div>
          </Link>

          <p className="text-slate-300 text-sm leading-relaxed max-w-sm font-sans">
            Digital Marketing, Web Design, Technical SEO, AI Search (GEO/AEO)
            &amp; Practical Digital Skills Training in Lagos, Nigeria.
          </p>

          {/* Direct Contact Summary */}
          <ul className="flex flex-col gap-2.5 text-sm text-slate-300">
            <li className="flex gap-2.5 items-center">
              <Phone size={15} className="text-[#818CF8] shrink-0" />
              <a
                href="tel:+2349067623555"
                className="hover:text-white transition-colors"
              >
                0906 762 3555
              </a>
            </li>
            <li className="flex gap-2.5 items-center">
              <Mail size={15} className="text-[#818CF8] shrink-0" />
              <a
                href="mailto:chywebacademy@gmail.com"
                className="hover:text-white transition-colors"
              >
                chywebacademy@gmail.com
              </a>
            </li>
            <li className="flex gap-2.5 items-start">
              <MapPin size={15} className="text-[#818CF8] mt-0.5 shrink-0" />
              <a
                href={CHYWEB_LOCATION.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`View directions: ${CHYWEB_LOCATION.fullAddress}`}
                className="hover:text-white transition-colors leading-snug"
              >
                {CHYWEB_LOCATION.shortAddress}
              </a>
            </li>
          </ul>

          <div className="flex flex-wrap gap-3 items-center mt-1">
            <a
              href="https://web.facebook.com/profile.php?id=61587223290026"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ChyWeb Digital on Facebook"
              className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:bg-[#4353FF] hover:border-[#4353FF] hover:text-white transition-all duration-300"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
              </svg>
            </a>
            <a
              href="https://aitoolshaven.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="AI Tools Haven"
              className="px-3 h-9 rounded-xl bg-white/5 border border-white/10 inline-flex items-center text-[11px] font-semibold text-slate-300 hover:bg-[#4353FF] hover:border-[#4353FF] hover:text-white transition-all duration-300"
            >
              AIToolsHaven.com →
            </a>
          </div>

          <div className="mt-2">
            <a
              href="https://aitoolshaven.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src="https://aitoolshaven.com/badges/featured-on-aitoolshaven.svg"
                alt="Featured on AIToolsHaven"
                width="220"
                height="48"
                loading="lazy"
              />
            </a>
          </div>
        </div>

        <FooterColumn title="Agency Services" links={AGENCY_LINKS} />
        <FooterColumn title="Academy Cohorts" links={ACADEMY_LINKS} />
        <FooterColumn title="Industries" links={INDUSTRY_LINKS} />
        <FooterColumn title="Company & Support" links={COMPANY_LINKS} />
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-sans relative z-10">
        <p>
          &copy; {new Date().getFullYear()} ChyWeb Digital (formerly ChyWeb
          Academy). All rights reserved.
        </p>
        <p>Empowering Digital Growth &amp; Careers in Nigeria</p>
      </div>
    </footer>
  );
}
