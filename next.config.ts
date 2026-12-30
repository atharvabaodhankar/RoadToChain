import type { NextConfig } from "next";

const MOVED_PAGES: Array<[string, string]> = [
  ["/learn/track-0/module-3/data-location", "/learn/track-2/module-3/data-location"],
  ["/learn/track-0/module-3/how-testnets-feel-in-real-life", "/faq#how-testnets-feel-in-real-life"],
  ["/learn/track-0/module-3/who-creates-faucet-tokens", "/faq#who-creates-faucet-tokens"],
  ["/learn/track-0/module-3/transaction-anatomy", "/learn/track-0/module-4/transaction-anatomy"],
  ["/learn/track-0/module-3/why-web3-needs-wallets", "/learn/track-0/module-4/why-web3-needs-wallets"],
  ["/learn/track-0/module-3/why-sepolia-eth-is-worthless", "/learn/track-0/module-3/mainnet-vs-testnet"],
  ["/learn/track-0/module-3/what-rpc-actually-does", "/learn/track-0/module-3/rpc-explained"],
  ["/learn/track-1/module-3/what-rpc-actually-does", "/learn/track-0/module-3/rpc-explained"],
  ["/learn/track-1/module-1/how-evm-executes-code", "/learn/track-1/module-3/how-evm-executes-code"],
  ["/learn/track-1/module-1/how-i-broke-my-first-voting-system", "/learn/track-1/module-4/how-i-broke-my-first-voting-system"],
  ["/learn/track-4/module-1/why-metamask-ux-fails", "/learn/track-4/module-1/why-metamask-confusion"],
  ["/learn/track-4/module-2/what-privy-does", "/learn/track-4/module-1/what-privy-does"],
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    // Safe to keep long: lesson images carry a content version (lib/public-image.ts).
    minimumCacheTTL: 60 * 60 * 24 * 31,
  },
  compress: true,
  poweredByHeader: false,
  // Redirect www to apex for canonical URL consolidation
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.roadtochain.tech" }],
        destination: "https://roadtochain.tech/:path*",
        permanent: true,
      },
      // Old module ids (m0-1) served a second copy of every lesson.
      {
        source: "/learn/:track/m:trackId(\\d+)-:mod(\\d+)/:lesson",
        destination: "/learn/:track/module-:mod/:lesson",
        permanent: true,
      },
      // Lessons that moved or were folded into another page.
      ...MOVED_PAGES.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
      })),
    ];
  },
  headers: async () => [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "X-XSS-Protection", value: "1; mode=block" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        {
          key: "Permissions-Policy",
          value: "camera=(), microphone=(), geolocation=()",
        },
      ],
    },
    {
      source: "/(_next/static|fonts|images)/(.*)",
      headers: [
        { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
      ],
    },
    {
      source: "/sitemap.xml",
      headers: [
        { key: "Cache-Control", value: "public, max-age=3600, s-maxage=3600" },
      ],
    },
    {
      source: "/robots.txt",
      headers: [
        { key: "Cache-Control", value: "public, max-age=3600, s-maxage=3600" },
      ],
    },
  ],
};

export default nextConfig;

