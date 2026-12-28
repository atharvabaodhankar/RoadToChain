import { pageMeta } from "@/lib/seo/page-meta";
import { findLesson } from "@/lib/curriculum";
import { GLOSSARY_ENTRIES } from "@/lib/glossary";
import GlossaryPage from "./GlossaryPage";

export const metadata = pageMeta({
  path: "/glossary",
  title: "Web3 Glossary: Blockchain Terms Explained",
  description:
    "Plain definitions of the blockchain, wallet, smart contract and cryptography words you meet while learning Web3, each linked to a lesson.",
});

export default function Page() {
  const lessonTitles: Record<string, string> = {};
  for (const { lessonUrl } of GLOSSARY_ENTRIES) {
    const [, , track, mod, lesson] = lessonUrl.split("/");
    const found = findLesson(track, mod, lesson);
    if (found) lessonTitles[lessonUrl] = found.lesson.title;
  }
  return <GlossaryPage lessonTitles={lessonTitles} />;
}
