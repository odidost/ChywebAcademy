export interface LiveAppointmentItem {
  title: string;
  facility: string;
  status: string;
  time: string;
  channel: string;
}

export const HEALTHCARE_SEARCH_TICKER = [
  "Urgent care clinic near me open now Lekki",
  "Pharmacy delivering prescription medication tonight Abuja",
  "Best pediatrician in Ikeja with online appointment booking",
  "NDPA compliant medical inquiry & patient intake system",
  "2026 Electronic Pharmacy Regulations licensed digital dispensing",
] as const;

export const LIVE_APPOINTMENTS: LiveAppointmentItem[] = [
  {
    title: "Urgent Pediatric Consultation",
    facility: "Specialist Children Clinic, Lekki",
    status: "Confirmed via Mobile",
    time: "Just now",
    channel: "Google Maps 3-Pack",
  },
  {
    title: "Prescription Delivery Dispensing",
    facility: "Community Pharmacy, Maitama Abuja",
    status: "PCN 2026 Aligned",
    time: "3 mins ago",
    channel: "Local Pharmacy Search",
  },
  {
    title: "Cardiology Specialist Session",
    facility: "Multi-Department Hospital, Ikeja",
    status: "Booked via Search",
    time: "6 mins ago",
    channel: "Symptom Intent SEO",
  },
  {
    title: "Antenatal & Maternity Intake",
    facility: "Women's Care Centre, Port Harcourt",
    status: "Direct Phone Dispatch",
    time: "10 mins ago",
    channel: "High-Intent Paid Search",
  },
];

export const GENERIC_AGENCY_RISKS = [
  "Promising ad copy on prescription-only medications that violates Nigerian NAFDAC & APCON advertising codes",
  "Sending medical inquiries to unencrypted WhatsApp flows or third-party trackers without NDPA consent notices",
  "Treating urgent patient searches like retail impulse shopping with bloated banners and slow 6-second load times",
  "Optimising only for your hospital's brand name instead of the urgent symptoms patients type into Google & AI",
] as const;

export const CLINICAL_EXECUTION_ADVANTAGES = [
  "Zero prescription drug promos: compliant visibility for facility services, specialists, OTC care & health education",
  "NDPA-first architecture separating public marketing inquiries from private clinical electronic medical records",
  "Sub-second mobile pages built for patients searching under urgent medical stress on Nigerian 3G/4G networks",
  "PCN 2026 Electronic Pharmacy alignment covering online consultations, verification & local delivery discovery",
] as const;

export const HEALTHCARE_SERVICES = [
  {
    title: "Healthcare Web Design",
    desc: "Fast, mobile-first websites built for how patients actually search under stress or urgency: clear department listings, friction-free booking, doctor credentials, and verified clinical reviews.",
    highlight: "Sub-second mobile load",
  },
  {
    title: "Healthcare SEO & AEO",
    desc: "Local and specialty search optimisation so your facility ranks for 'hospital near me', 'pediatric clinic Lagos', or '24-hour pharmacy Abuja', plus Answer Engine Optimisation for AI assistants.",
    highlight: "Google 3-Pack & AI citations",
  },
  {
    title: "Compliant Paid Search Ads",
    desc: "High-intent Google & Meta campaigns targeting urgent care, specialist consultations, and diagnostic services—written strictly inside Nigerian medical and pharmaceutical advertising limits.",
    highlight: "High-intent patient bookings",
  },
  {
    title: "Google Business Profile",
    desc: "Verified emergency pins, accurate 24/7 operating hours, department attributes, and structured Nigerian healthcare directory citations because Google Maps is often the first screen a stressed family sees.",
    highlight: "Maps emergency visibility",
  },
  {
    title: "Patient Education & Social",
    desc: "Clinically reviewed awareness campaigns, consultant introductions, and preventive health content that earn patient confidence without making unsubstantiated medical claims.",
    highlight: "Ethical medical branding",
  },
] as const;

export const HEALTHCARE_FACILITY_TYPES = [
  {
    title: "Specialist & Group Clinics",
    badge: "Clinics",
    desc: "From single-doctor practices to multi-specialty dental, eye, pediatric, and fertility clinics, we build search visibility for the exact treatments bringing patients through your doors.",
    metrics: "Google Maps + Symptom Pages",
  },
  {
    title: "Multi-Department Hospitals",
    badge: "Hospitals",
    desc: "Larger facilities need coordinated patient discovery across dozens of clinical departments simultaneously—from 24-hour trauma and maternity care to cardiology and diagnostics.",
    metrics: "Department-Level SEO & Ads",
  },
  {
    title: "Community & Online Pharmacies",
    badge: "Pharmacies (2026 Regs)",
    desc: "With Nigeria's Electronic Pharmacy Regulations 2026 governing online consultations and dispensing, licensed pharmacies need compliant local search, branch pins, and delivery visibility.",
    metrics: "PCN 2026 Compliant Growth",
  },
] as const;

export const CLINICAL_PROCESS_STEPS = [
  {
    num: "01",
    title: "Compliance & Visibility Audit",
    desc: "We benchmark your Google Maps 3-Pack rankings, symptom keyword gaps, mobile page speed, and NDPA/PCN compliance risks across your service corridor.",
  },
  {
    num: "02",
    title: "Clinical Architecture & Copy",
    desc: "We structure specialty pages, doctor bios, booking pathways, and plain-English medical copy approved by your clinical lead before a single ad goes live.",
  },
  {
    num: "03",
    title: "Maps, SEO & Compliant Ads",
    desc: "We launch local SEO schema, Google Business Profile updates, and policy-safe Google/Meta search campaigns targeting patients actively seeking care.",
  },
  {
    num: "04",
    title: "Call Tracking & Ownership",
    desc: "Complete handover of your call tracking, WhatsApp booking attribution, and trained front-desk playbook—zero ongoing lock-in.",
  },
] as const;

export const HEALTHCARE_PACKAGES = [
  {
    id: "Clinic Starter (₦500,000 One-Time · 30 Days Done-For-You)",
    name: "Clinic Starter",
    bestFor: "Single-doctor or boutique specialist clinics",
    price: "500,000",
    period: "One-time payment (30 Days Done-For-You)",
    desc: "Essential 30-day local search, Google Maps build & campaign launch to capture urgent patients near your clinic.",
    features: [
      "Complete Google Business Profile overhaul",
      "Local SEO setup for primary specialty",
      "Mobile speed & patient booking UX refresh",
      "30 days done-for-you launch & optimisation",
      "Call & WhatsApp attribution tracking setup",
    ],
    highlight: false,
  },
  {
    id: "Clinic Growth (₦650,000 One-Time · 30 Days Done-For-You)",
    name: "Clinic Growth",
    bestFor: "Multi-specialty clinics with multiple service lines",
    price: "650,000",
    period: "One-time payment (30 Days Done-For-You)",
    badge: "Most Popular",
    desc: "Full 30-day done-for-you clinic acquisition engine—custom web pages, symptom SEO/AEO, and paid ad launch.",
    features: [
      "Everything in Clinic Starter",
      "High-trust clinic website / conversion pages",
      "Symptom & department SEO (Pediatrics, Dental, ObGyn)",
      "AEO structured schema for AI Overviews",
      "30 days done-for-you Google & Meta ads setup",
      "NDPA inquiry consent & tracking setup",
    ],
    highlight: true,
  },
  {
    id: "Hospital Enterprise (₦800,000 One-Time · 30 Days Done-For-You)",
    name: "Hospital Enterprise",
    bestFor: "Multi-department hospitals & diagnostic networks",
    price: "800,000",
    period: "One-time payment (30 Days Done-For-You)",
    desc: "Coordinated 30-day done-for-you digital acquisition across clinical departments, emergency intake & diagnostics.",
    features: [
      "Everything in Clinic Growth",
      "Multi-department SEO architecture (10+ units)",
      "Emergency & urgent care paid search funnels",
      "Generative Engine Optimisation (GEO) citations",
      "30 days done-for-you campaign launch & tuning",
      "Full NDPA governance & form audit",
    ],
    highlight: false,
  },
  {
    id: "Pharmacy Visibility (₦550,000 One-Time · 30 Days Done-For-You)",
    name: "Pharmacy Visibility",
    bestFor: "Single or multi-branch licensed pharmacies",
    price: "550,000",
    period: "One-time payment (30 Days Done-For-You)",
    desc: "30-day done-for-you Google Maps visibility & online delivery funnel aligned with 2026 E-Pharmacy Regulations.",
    features: [
      "Multi-branch Google Maps & local SEO build",
      "Online consultation & prescription intake flow",
      "PCN 2026 & NAFDAC-safe OTC structure",
      "'24-hour pharmacy near me' 3-Pack targeting",
      "30 days done-for-you WhatsApp order funnel",
    ],
    highlight: false,
  },
] as const;

export const HEALTHCARE_FAQS = [
  {
    question: "Can you help us advertise prescription medications?",
    answer:
      "No, and any agency claiming otherwise is putting your facility at regulatory risk. Nigerian advertising rules strictly restrict direct-to-consumer marketing of prescription drugs. We focus on facility visibility, clinical services, over-the-counter offerings where applicable, and general health information rather than prescription drug promotion.",
  },
  {
    question: "How do you handle patient data and privacy in marketing campaigns?",
    answer:
      "We build every campaign with the Nigeria Data Protection Act (NDPA) in mind, avoiding the collection or use of sensitive medical records or condition history in public marketing databases, and ensuring inquiry forms have explicit data consent notices separate from clinical systems.",
  },
  {
    question: "How long does it take to see results for a clinic or hospital?",
    answer:
      "Google Business Profile and local SEO improvements can show movement within 4–8 weeks. Broader organic visibility and paid search campaigns typically build measurable momentum over 2–4 months depending on your specialty, bed capacity, and district competition.",
  },
  {
    question: "Do you work with pharmacies specifically, given the new 2026 regulations?",
    answer:
      "Yes. We build marketing strategies that stay aligned with Nigeria's Electronic Pharmacy Regulations 2026, including how online dispensing consultations and local delivery services can be promoted compliantly under Pharmacy Council of Nigeria guidelines.",
  },
  {
    question: "How much does healthcare digital marketing cost, and is ad spend included?",
    answer:
      "Every package is a one-time payment covering a full 30 days Done-For-You build, launch, and optimisation sprint: ₦500,000 for Clinic Starter, ₦550,000 for Pharmacy Visibility, ₦650,000 for Clinic Growth, and ₦800,000 for Hospital Enterprise. Ad spend is separate—your advertising budget is paid directly into your own Meta or Google Ads account so you keep 100% control.",
  },
];
