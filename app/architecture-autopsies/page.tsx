import { pageMeta } from "@/lib/seo/page-meta";
import AutopsiesPage from "./AutopsiesPage";

export const metadata = pageMeta({
  path: "/architecture-autopsies",
  title: "Web3 Architecture Autopsies",
  description:
    "Projects I built, taken apart. See what broke or could break in each one, which decision caused it, and how the design changed.",
});

export default function Page() {
  return <AutopsiesPage />;
}
