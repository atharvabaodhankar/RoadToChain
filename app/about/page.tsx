import { pageMeta } from "@/lib/seo/page-meta";
import WhyExistsSection from "@/components/why-exists/WhyExistsSection";

export const metadata = pageMeta({
  path: "/about",
  title: "About This Free Blockchain Course",
  description:
    "Why I built RoadToChain: the free blockchain course I wish I had, written from my own projects and my own mistakes.",
});

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-bg text-text">
      <WhyExistsSection isStandalonePage={true} />
    </div>
  );
}
