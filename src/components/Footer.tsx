import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { CHYWEB_LOCATION } from "@/lib/location";

export default function Footer() {
  return (
    <footer className="w-full bg-brand-navy py-20 mt-auto text-white relative overflow-hidden border-t border-slate-800">
      {/* Decorative Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 orb-glow-emerald opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-16 relative z-10">
        {/* Brand Column */}
        <div className="flex flex-col gap-5 lg:col-span-2">
          <Link href="/" prefetch={false} className="flex items-center gap-3 group w-fit">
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
            Specialist Digital Marketing, SEO & Web Development for Real Estate Developers, Healthcare Facilities, Hospitality & High-Growth Brands in Nigeria.
          </p>
          <div className="flex gap-3 items-center mt-2">
            {/* ChyWeb Digital Facebook */}
            <a
              href="https://web.facebook.com/profile.php?id=61587223290026"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ChyWeb Digital on Facebook"
              className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:bg-[#4353FF] hover:border-[#4353FF] hover:text-white transition-all duration-300"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z"/>
              </svg>
            </a>
            {/* AI Tools Haven Partner Link */}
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
          <div className="mt-6">
            <a href="https://aitoolshaven.com" target="_blank" rel="noopener noreferrer">
              <img src="https://aitoolshaven.com/badges/featured-on-aitoolshaven.svg" alt="Featured on AIToolsHaven" width="250" height="54" loading="lazy" />
            </a>
          </div>
        </div>

        {/* Programs Column */}
        <div>
          <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-wider font-sans">Programs</h4>
          <ul className="flex flex-col gap-3.5">
            <li>
              <Link href="/seo-training-lagos-nigeria" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                SEO Training
              </Link>
            </li>
            <li>
              <Link href="/web-design-training-lagos-nigeria" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Web Design
              </Link>
            </li>
            <li>
              <Link href="/digital-marketing" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Digital Marketing
              </Link>
            </li>
            <li>
              <Link href="/digital-marketing-training-nigeria" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Training Nigeria
              </Link>
            </li>
            <li>
              <Link href="/student-work" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Student Work
              </Link>
            </li>
            <li>
              <Link href="/courses" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                All Courses
              </Link>
            </li>
          </ul>
        </div>

        {/* Hospitality Services Column */}
        <div>
          <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-wider font-sans">Hospitality</h4>
          <ul className="flex flex-col gap-3.5">
            <li>
              <Link href="/hospitality-digital-marketing-agency-nigeria" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Hospitality Marketing
              </Link>
            </li>
            <li>
              <Link href="/hospitality-web-designer-nigeria" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Hospitality Web Design
              </Link>
            </li>
            <li>
              <Link href="/hotel-digital-marketing-agency-nigeria" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Hotel Digital Marketing
              </Link>
            </li>
            <li>
              <Link href="/hotel-booking-web-designer-nigeria" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Hotel Booking Engines
              </Link>
            </li>
            <li>
              <Link href="/hotel-seo-agency-nigeria" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Hotel SEO (AEO & GEO)
              </Link>
            </li>
            <li>
              <Link href="/hospitality-audit" prefetch={false} className="text-amber-400 text-sm hover:text-amber-300 transition-colors font-bold flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-amber-400" />
                Property Audit
              </Link>
            </li>
          </ul>
        </div>

        {/* Real Estate & Healthcare Column */}
        <div>
          <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-wider font-sans">Real Estate & Health</h4>
          <ul className="flex flex-col gap-3.5">
            <li>
              <Link href="/seo-for-real-estate-developers-in-nigeria" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Developer SEO
              </Link>
            </li>
            <li>
              <Link href="/real-estate-web-designer-nigeria" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Real Estate Web Design
              </Link>
            </li>
            <li>
              <Link href="/healthcare-digital-marketing-nigeria" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Healthcare Marketing
              </Link>
            </li>
            <li>
              <Link href="/healthcare-web-designer-nigeria" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Healthcare Web Design
              </Link>
            </li>
            <li>
              <Link href="/seo-for-healthcare-nigeria" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Healthcare SEO (AEO)
              </Link>
            </li>
            <li>
              <Link href="/ecommerce-seo-agency-nigeria" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Ecommerce SEO
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact/Support Column */}
        <div>
          <h4 className="text-white font-bold mb-6 text-xs uppercase tracking-wider font-sans">Support & Resources</h4>
          <ul className="flex flex-col gap-3.5 mb-6">
            <li>
              <Link href="/free-resources" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Free Resources
              </Link>
            </li>
            <li>
              <Link href="/career-services" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                Career Services
              </Link>
            </li>
            <li>
              <Link href="/faq" prefetch={false} className="text-slate-400 text-sm hover:text-white transition-colors font-medium flex items-center gap-1 group">
                <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all duration-200 text-brand-emerald" />
                FAQ
              </Link>
            </li>
          </ul>
          <ul className="flex flex-col gap-4 border-t border-slate-800/80 pt-4">
            <li className="flex gap-2.5 items-start text-slate-400 text-sm">
              <Phone size={16} className="text-brand-emerald mt-0.5" />
              <span>0906 762 3555</span>
            </li>
            <li className="flex gap-2.5 items-start text-slate-400 text-sm">
              <Mail size={16} className="text-[#2258FF] mt-0.5" />
              <a href="mailto:chywebacademy@gmail.com" className="hover:text-white transition-colors">
                chywebacademy@gmail.com
              </a>
            </li>
            <li className="flex gap-2.5 items-start text-slate-400 text-sm">
              <MapPin className="text-brand-emerald mt-0.5 shrink-0" size={16} />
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
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-slate-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 font-sans relative z-10">
        <p>&copy; {new Date().getFullYear()} ChyWeb Digital (formerly ChyWeb Academy). All rights reserved.</p>
        <p>Empowering Digital Growth in Nigeria</p>
      </div>
    </footer>
  );
}
