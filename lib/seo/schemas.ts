import type { Lesson, Module, Track } from "../curriculum";
import { lessonSearch, ogImageUrl, trackSearch } from "./page-meta";

/*
 * Structured data. Only types Google Search still uses, and only facts a visitor
 * can see on the page. Checked in December 2026:
 *  - used: Organization, WebSite (site name), BreadcrumbList, Article, Course list
 *  - retired: FAQ results (May 2026) and Course info (September 2025), so there is
 *    no FAQPage, offers, course instance or workload markup here.
 */

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://roadtochain.tech";
const ORGANIZATION_ID = `${SITE_URL}/#organization`;

const AUTHOR = {
  "@type": "Person",
  name: "Atharva Baodhankar",
  url: "https://atharvabaodhankar.me",
  sameAs: [
    "https://github.com/atharvabaodhankar",
    "https://linkedin.com/in/atharva-baodhankar",
    "https://twitter.com/atharvabaodhankar",
  ],
};

// Named as well as referenced by id: Google requires a provider name on each course.
const PUBLISHER = {
  "@type": "Organization",
  "@id": ORGANIZATION_ID,
  name: "RoadToChain",
  url: SITE_URL,
};

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: "RoadToChain",
    alternateName: "Road To Chain",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/logo.png`,
      width: 642,
      height: 642,
    },
    description:
      "A free blockchain course for beginners: 8 tracks, from how a blockchain works to smart contracts, wallets, security and zero-knowledge proofs.",
    founder: AUTHOR,
    sameAs: ["https://github.com/atharvabaodhankar/RoadToChain"],
  };
}

/** Google reads this from the home page to pick the site name shown in results. */
export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: "RoadToChain",
    alternateName: ["Road To Chain", "roadtochain.tech"],
    description: "A free blockchain course that starts from zero.",
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: "en",
  };
}

/** Goes on the curriculum page. Each track page carries its own Course. */
export function curriculumSchema(tracks: Track[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: tracks.map((track, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${SITE_URL}/learn/${track.slug}`,
    })),
  };
}

export function courseSchema(track: Track) {
  const url = `${SITE_URL}/learn/${track.slug}`;
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${url}#course`,
    name: track.name,
    description: trackSearch(track).description,
    url,
    image: ogImageUrl(track.name, `Track ${track.id}`),
    provider: PUBLISHER,
    author: AUTHOR,
    isAccessibleForFree: true,
    educationalLevel: track.difficulty,
    inLanguage: "en",
    ...(track.prerequisites.length > 0
      ? {
          coursePrerequisites: track.prerequisites.map(
            (id) => `${SITE_URL}/learn/track-${id}`
          ),
        }
      : {}),
    teaches: track.modules.map((m) => m.name),
  };
}

export function lessonSchema(track: Track, mod: Module, lesson: Lesson, url: string) {
  const search = lessonSearch(track, mod, lesson);
  return {
    "@context": "https://schema.org",
    "@type": ["Article", "LearningResource"],
    "@id": `${url}#lesson`,
    // The headline is the heading on the page. The search title goes next to it.
    headline: lesson.title,
    ...(search.title !== lesson.title ? { alternativeHeadline: search.title } : {}),
    description: search.description,
    url,
    mainEntityOfPage: url,
    image: ogImageUrl(search.title, track.name),
    author: AUTHOR,
    publisher: PUBLISHER,
    inLanguage: "en",
    isPartOf: {
      "@type": "Course",
      "@id": `${SITE_URL}/learn/${track.slug}#course`,
      name: track.name,
      description: trackSearch(track).description,
      url: `${SITE_URL}/learn/${track.slug}`,
      provider: PUBLISHER,
    },
    learningResourceType: "lesson",
    timeRequired: `PT${lesson.estimatedMinutes}M`,
    isAccessibleForFree: true,
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
