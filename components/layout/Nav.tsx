"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import { Menu, X, ArrowRight, LogIn, Loader2, Sun, Moon, Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useProgress } from "@/app/context/ProgressContext";

// Downloaded the first time search is opened.
const SearchModal = dynamic(() => import("./SearchModal"), { ssr: false });

export default function Nav() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchUsed, setSearchUsed] = useState(false);

  useEffect(() => {
    if (isSearchOpen) setSearchUsed(true);
  }, [isSearchOpen]);
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [shortcutKey, setShortcutKey] = useState<"Ctrl K" | "⌘ K">("Ctrl K");

  useEffect(() => {
    const activeTheme =
      (document.documentElement.getAttribute("data-theme") as "light" | "dark") ||
      "dark";
    setTheme(activeTheme);
    if (
      typeof navigator !== "undefined" &&
      /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent)
    ) {
      setShortcutKey("⌘ K");
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const { user, loading, signInWithGoogle, isFirebaseConfigured } = useProgress();

  const links = [
    { name: "Curriculum", href: "/curriculum" },
    { name: "Autopsies", href: "/architecture-autopsies" },
    { name: "Mistakes", href: "/mistakes" },
    { name: "Glossary", href: "/glossary" },
    // Links to the real page: /learn only redirects there.
    { name: "Learn Portal", href: "/learn/track-0", section: "/learn" },
    { name: "Profile", href: "/profile" },
  ];

  const getActiveLinkStyle = (link: { href: string; section?: string }) => {
    const base = link.section ?? link.href;
    const isActive = pathname === base || pathname.startsWith(base + "/");
    if (!isActive) return "text-muted hover:text-text hover:bg-bg3";
    return "text-accent bg-accent/10 font-semibold";
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 w-full border-b border-border bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-sans text-base font-bold tracking-tight text-text shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl"
          >
            <div className="relative h-7 w-7 overflow-hidden shrink-0">
              <Image
                src="/logo.png?v=4"
                alt="RoadToChain Logo"
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <span>RoadToChain</span>
          </Link>

          {/* Desktop Navigation (sans typography) */}
          <nav className="hidden items-center gap-1 md:flex" aria-label="Main navigation">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-xl px-3 py-1.5 font-sans text-sm transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${getActiveLinkStyle(link)}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop controls */}
          <div className="hidden items-center gap-2.5 md:flex">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search curriculum"
              className="group inline-flex items-center justify-between gap-4 rounded-xl bg-bg border border-border text-muted hover:text-text hover:border-border2 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none px-3 h-9 text-sm font-sans transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            >
              <span className="inline-flex items-center gap-2">
                <Search className="h-3.5 w-3.5 text-muted group-hover:text-accent transition-colors motion-reduce:transition-none" />
                <span>Search</span>
              </span>
              <kbd className="hidden lg:inline-flex items-center justify-center rounded-md bg-bg2 border border-border px-1.5 py-1 font-sans text-xs font-semibold leading-none text-muted tabular-nums">
                {shortcutKey}
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
              className="inline-flex items-center justify-center rounded-xl bg-bg2 border border-border text-muted hover:text-text hover:border-border2 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer h-9 w-9"
              title={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>

            {!loading && !user && (
              <button
                type="button"
                onClick={signInWithGoogle}
                className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-bg2 px-3 h-9 font-sans text-sm font-semibold text-muted hover:text-text hover:bg-bg3 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                title={isFirebaseConfigured ? "Sign in with Google" : "Firebase not configured"}
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Sign in</span>
              </button>
            )}

            <Link
              href="/learn/track-0"
              className="inline-flex items-center gap-1.5 rounded-xl bg-accent px-4 h-9 font-sans text-sm font-semibold text-white hover:opacity-90 active:scale-[0.98] transition-opacity motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <span>Start Track 0</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {/* Mobile Search & Menu Controls */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-bg text-muted hover:bg-bg2 hover:text-text active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
              aria-label="Search curriculum"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-bg text-muted hover:bg-bg2 hover:text-text active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-x-0 top-14 z-40 border-b border-border bg-bg2 px-4 py-6 md:hidden"
          >
            <div className="flex flex-col gap-3">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`flex rounded-xl p-2.5 font-sans text-sm transition-colors motion-reduce:transition-none ${getActiveLinkStyle(link)}`}
                >
                  {link.name}
                </Link>
              ))}

              <hr className="border-border" />

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    toggleTheme();
                    setIsOpen(false);
                  }}
                  className="flex items-center justify-center rounded-xl border border-border bg-bg p-2.5 text-muted hover:text-text active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  title="Toggle theme"
                >
                  {theme === "light" ? (
                    <Moon className="h-4 w-4" />
                  ) : (
                    <Sun className="h-4 w-4" />
                  )}
                </button>

                {loading ? (
                  <div className="flex items-center justify-center rounded-xl border border-border bg-bg p-2.5">
                    <Loader2 className="h-4 w-4 animate-spin text-muted" />
                  </div>
                ) : !user ? (
                  <button
                    type="button"
                    onClick={() => {
                      signInWithGoogle();
                      setIsOpen(false);
                    }}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-bg p-2.5 font-sans text-sm font-semibold text-text hover:bg-bg3 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <LogIn className="h-4 w-4 text-muted" />
                    <span>Sign in</span>
                  </button>
                ) : (
                  <Link
                    href="/profile"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-center rounded-xl border border-border bg-bg p-2.5 font-sans text-sm font-semibold text-text hover:bg-bg3"
                  >
                    Profile
                  </Link>
                )}
              </div>

              <Link
                href="/learn/track-0"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center gap-2 rounded-xl bg-accent p-3 text-center font-sans text-sm font-semibold text-white hover:opacity-90"
              >
                <span>Start Track 0</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="h-14 w-full shrink-0" aria-hidden="true" />

      {searchUsed && (
        <SearchModal
          isOpen={isSearchOpen}
          onClose={() => setIsSearchOpen(false)}
        />
      )}
    </>
  );
}
