import AboutClient from "./AboutClient";
import { getPageMetadata } from "@/lib/seo";

export async function generateMetadata() {
  return getPageMetadata("/about", {
    title: "About ChyWeb Digital | Agency & Academy in Nigeria",
    description:
      "Meet the senior strategy and engineering leadership behind ChyWeb Digital — delivering high-converting websites, SEO, AI search, Paid Meta Ads, and hands-on digital training in Nigeria.",
    keywords: [
      "About ChyWeb Digital",
      "ChyWeb Academy Nigeria",
      "Oko David Marketing Head",
      "Stephen Odido CTO",
      "Digital Marketing Agency Lagos",
    ],
  });
}

export default function AboutPage() {
  return <AboutClient />;
}
