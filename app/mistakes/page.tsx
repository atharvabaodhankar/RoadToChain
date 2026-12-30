import { pageMeta } from "@/lib/seo/page-meta";
import MistakesPage from "./MistakesPage";

export const metadata = pageMeta({
  path: "/mistakes",
  title: "Web3 Mistakes I Made",
  description:
    "The mistakes I made while building my blockchain projects, what each one broke, and how to avoid it.",
});

export default function Page() {
  return <MistakesPage />;
}
