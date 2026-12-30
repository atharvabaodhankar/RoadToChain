import { MetadataRoute } from "next";
import { tracks } from "@/lib/curriculum";
import { getAllLessonPaths } from "@/lib/content";

const STATIC_PATHS = [
  "",
  "/curriculum",
  "/mistakes",
  "/architecture-autopsies",
  "/glossary",
  "/faq",
  "/about",
];

// No lastModified: we don't track real edit dates, and Google ignores dates it can't trust.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://roadtochain.tech";

  return [
    ...STATIC_PATHS,
    ...tracks.map((track) => `/learn/${track.slug}`),
    ...getAllLessonPaths().map((p) => `/learn/${p.track}/${p.module}/${p.slug}`),
  ].map((path) => ({ url: `${baseUrl}${path}` }));
}
