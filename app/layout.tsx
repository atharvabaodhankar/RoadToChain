import type { Metadata } from "next";
import { Space_Grotesk, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import { ProgressProvider } from "@/app/context/ProgressContext";
import JsonLd from "@/components/seo/JsonLd";
import { organizationSchema, websiteSchema } from "@/lib/seo";
import AssistantLoader from "@/components/bot/AssistantLoader";
import CinematicBarbaTransition from "@/components/transition/CinematicBarbaTransition";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  // The default stand-in is Arial, which makes code-style text re-wrap when the
  // real font arrives. These are monospaced with the same letter width.
  adjustFontFallback: false,
  fallback: ["Menlo", "Roboto Mono", "Liberation Mono", "Courier New", "monospace"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://roadtochain.tech";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "RoadToChain: Learn Blockchain from Zero, Free",
    template: "%s · RoadToChain",
  },
  description:
    "A free blockchain course that starts from zero. Learn wallets, gas and smart contracts one idea at a time, then learn to check the code AI writes.",
  authors: [{ name: "Atharva Baodhankar", url: "https://atharvabaodhankar.me" }],
  creator: "Atharva Baodhankar",
  publisher: "RoadToChain",
  category: "Education",
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "RoadToChain",
    title: "RoadToChain: Learn Blockchain from Zero, Free",
    description:
      "A free blockchain course that starts from zero and ends with you directing and checking AI-written smart contracts.",
    images: [
      {
        url: `${siteUrl}/api/og?title=Learn+Blockchain+from+Zero&track=Free+course`,
        width: 1200,
        height: 630,
        alt: "RoadToChain: learn blockchain from zero",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "RoadToChain: Learn Blockchain from Zero, Free",
    description:
      "A free blockchain course that starts from zero and ends with you directing and checking AI-written smart contracts.",
    images: [
      `${siteUrl}/api/og?title=Learn+Blockchain+from+Zero&track=Free+course`,
    ],
    creator: "@atharvabaodhankar",
  },
  alternates: {
    // Relative on purpose: each page gets its own address as its canonical URL.
    canonical: "./",
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION,
  },
  manifest: "/site.webmanifest",
  icons: {
    // Google shows this in results and asks for a square icon larger than 48px.
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" data-theme="dark" suppressHydrationWarning>
      <head>
        <JsonLd schema={[organizationSchema(), websiteSchema()]} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                var theme = localStorage.getItem('theme') || 'dark';
                document.documentElement.setAttribute('data-theme', theme);
                if (theme === 'light') {
                  document.documentElement.classList.remove('dark');
                } else {
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased bg-bg text-text min-h-screen flex flex-col font-sans text-[17px] leading-[1.7]`}
      >
        <ProgressProvider>
          <CinematicBarbaTransition />
          <Nav />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <AssistantLoader />
        </ProgressProvider>
      </body>
    </html>
  );
}

