import DigitalMarketingTrainingClient from "./DigitalMarketingTrainingClient";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getPageMetadata("/digital-marketing-training-nigeria", {
    title: "Digital Marketing Training in Nigeria | Chyweb Academy",
    description:
      "Gain practical, job-ready digital marketing and SEO skills in Nigeria. Learn from Oko David with hands-on projects, modern AI tools integration, and mentorship. Enroll now!",
    keywords: [
      "Digital Marketing Training Nigeria",
      "Digital Marketing Course Lagos",
      "SEO training Nigeria",
      "Chyweb Academy",
      "Learn digital marketing Nigeria",
    ],
  });
}

export default function DigitalMarketingTrainingNigeriaPage() {
  return <DigitalMarketingTrainingClient />;
}
