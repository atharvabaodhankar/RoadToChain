import { pageMeta } from "@/lib/seo/page-meta";
import ProfilePage from "./ProfilePage";

export const metadata = pageMeta({
  path: "/profile",
  title: "Your Progress",
  description:
    "Your finished lessons, badges, bookmarks and notes.",
  noindex: true,
});

export default function Page() {
  return <ProfilePage />;
}
