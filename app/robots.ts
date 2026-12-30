import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://roadtochain.tech";
  return {
    rules: {
      userAgent: "*",
      // /_next/ holds the CSS, scripts and images: search engines need it to see the page.
      // /admin and /profile are not listed: they carry noindex, which a crawler can
      // only obey if it is allowed to open the page.
      allow: ["/", "/api/og"],
      disallow: ["/api/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
