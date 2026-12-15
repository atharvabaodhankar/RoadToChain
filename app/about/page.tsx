import type { Metadata } from "next";
import WhyExistsSection from "@/components/why-exists/WhyExistsSection";

export const metadata: Metadata = {
  title: "About RoadToChain",
  description:
    "I built the resource I wish I had — systems mental models, real production mistakes, and AI-ready Web3 architecture.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-bg text-text">
      <WhyExistsSection isStandalonePage={true} />
    </main>
  );
}
