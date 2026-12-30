import { pageMeta } from "@/lib/seo/page-meta";
import { tracks } from "@/lib/curriculum";
import { curriculumSchema } from "@/lib/seo";
import CurriculumPage from "./CurriculumPage";
import JsonLd from "@/components/seo/JsonLd";

export const metadata = pageMeta({
  path: "/curriculum",
  title: "Free Blockchain Curriculum: 8 Tracks from Zero",
  description:
    "The full RoadToChain curriculum, in order: how blockchains work, Solidity, building apps, data, wallets, zero-knowledge proofs, security and real architecture.",
});

export default function Page() {
  const jsonLd = curriculumSchema(tracks);
  return (
    <>
      <JsonLd schema={jsonLd} />
      <CurriculumPage tracks={tracks} />
    </>
  );
}
