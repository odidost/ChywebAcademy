import ContactClient from "./ContactClient";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getPageMetadata("/contact", {
    title: "Contact ChyWeb Digital | Agency Strategy & Academy Admissions",
    description:
      "Connect with ChyWeb Digital in Lagos for fixed-price web design, SEO & AI Search retainers, Meta Ads campaigns, or live cohort admissions at ChyWeb Academy.",
    keywords: [
      "Contact ChyWeb Digital",
      "ChyWeb Academy Admissions",
      "Digital Marketing Agency Lagos Contact",
      "Web Design Consultation Nigeria",
      "SEO Agency Nigeria Phone WhatsApp",
    ],
  });
}

export default function ContactPage() {
  return <ContactClient />;
}
