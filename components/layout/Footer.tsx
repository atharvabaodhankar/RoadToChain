import Link from "next/link";

const LINKS = [
  { name: "Start Track 0", href: "/learn/track-0" },
  { name: "Curriculum", href: "/curriculum" },
  { name: "Glossary", href: "/glossary" },
  { name: "FAQ", href: "/faq" },
  { name: "Mistakes", href: "/mistakes" },
  { name: "Autopsies", href: "/architecture-autopsies" },
  { name: "About", href: "/about" },
];

export default function Footer() {
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "RoadToChain";

  return (
    <footer className="border-t border-border bg-bg px-4 py-8 sm:px-6 lg:px-8">
      <nav aria-label="Footer" className="mx-auto mb-6 max-w-7xl">
        <ul className="flex flex-wrap justify-center gap-x-6 sm:justify-start">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="inline-block py-2 text-sm text-muted transition-colors hover:text-text"
              >
                {link.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        {/* Left Side */}
        <Link href="/" className="font-mono text-xs text-dim hover:text-muted">
          &copy; {new Date().getFullYear()} {siteName}
        </Link>

        {/* Right Side */}
        <p className="text-center text-xs tracking-tight text-dim sm:text-right">
          Built by a student who got confused so you don&apos;t have to.
        </p>
      </div>
    </footer>
  );
}
