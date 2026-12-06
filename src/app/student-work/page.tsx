import StudentWorkClient from './StudentWorkClient';
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getPageMetadata('/student-work', {
    title: "Our Work & Student Projects | Chyweb Academy",
    description:
      "Inspect live websites, SEO & AI search proof, Meta Ads campaigns, capstone deliverables, and graduate outcomes before enrolling at Chyweb Academy. Live virtual cohorts open worldwide.",
  });
}

export default function StudentWorkPage() {
  return <StudentWorkClient />;
}
