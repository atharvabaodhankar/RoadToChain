import type { Metadata } from "next";
import { lessonModuleSlug, type Lesson, type Module, type Track } from "@/lib/curriculum";
import { lessonSearchMeta, trackSearchMeta, type SearchMeta } from "./search-meta";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://roadtochain.tech";

/** Address of the generated 1200x630 share image. */
export function ogImageUrl(title: string, label: string): string {
  return `${SITE_URL}/api/og?title=${encodeURIComponent(title)}&track=${encodeURIComponent(label)}`;
}

/** Search title and description for a track, or the curriculum's own words if none are written. */
export function trackSearch(track: Track): SearchMeta {
  return (
    trackSearchMeta[track.slug] ?? {
      title: `${track.name}: Free Course`,
      description: track.description,
    }
  );
}

/** Same for a lesson. Keys look like "track-0/module-1/trust-problem". */
export function lessonSearch(track: Track, mod: Module, lesson: Lesson): SearchMeta {
  return (
    lessonSearchMeta[`${track.slug}/${lessonModuleSlug(mod, lesson)}/${lesson.slug}`] ?? {
      title: lesson.title,
      description: lesson.description,
    }
  );
}

/**
 * Metadata for one page. Next.js replaces the layout's `openGraph` and
 * `twitter` objects instead of merging them, so each page needs the full set.
 * The layout adds " · RoadToChain" to the title: don't put the name in it.
 */
export function pageMeta({
  path,
  title,
  description,
  imageLabel = "RoadToChain",
  article,
  noindex = false,
}: {
  path: string;
  title: string;
  description: string;
  /** Small label above the title on the share image. */
  imageLabel?: string;
  /** Set on lessons. */
  article?: { section: string; tags: string[] };
  noindex?: boolean;
}): Metadata {
  const url = `${SITE_URL}${path}`;
  const image = { url: ogImageUrl(title, imageLabel), width: 1200, height: 630, alt: title };
  const shared = { siteName: "RoadToChain", locale: "en_US", title, description, url, images: [image] };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: article
      ? { type: "article", ...shared, ...article, authors: [`${SITE_URL}/about`] }
      : { type: "website", ...shared },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "@atharvabaodhankar",
    },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  };
}
