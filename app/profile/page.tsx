import { Metadata } from "next";
import ProfilePage from "./ProfilePage";

export const metadata: Metadata = {
  title: "Engineering Profile & Progress | RoadToChain",
  description:
    "Track your Web3 systems mastery, simulator badges, bookmarked lessons, personal notes, and completion certificates.",
};

export default function Page() {
  return <ProfilePage />;
}
