"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  X,
  Loader2,
  BookOpen,
  ShieldCheck,
  Zap,
  CornerDownLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Minimize2,
  PanelRightClose,
  Eye,
} from "lucide-react";
import { RtcAgentIcon, RtcCompassIcon, RtcShieldIcon } from "@/components/ui/RtcIcons";
import { tracks } from "@/lib/curriculum";
import type { AssistantMode, LessonContext } from "@/lib/bot/service";

interface Source {
  title: string;
  url: string;
  section: string;
  score: number;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
}

const STARTER_PROMPTS = [
  "Where are my coins actually stored?",
  "Why use Poseidon instead of SHA-256 in circuits?",
  "What goes wrong without nonces in signatures?",
  "Why does a failed transaction still cost gas?",
];

const QUIZ_PROMPTS = [
  "Quiz me on EVM storage slots & packing",
  "Test my understanding of signature replay attacks",
  "Give me a scenario on why RPC calls fail",
  "Quiz me on ERC-4337 Paymasters & Bundlers",
];

const REVIEW_PROMPTS = [
  "Check a withdraw() function for reentrancy",
  "How do I optimize struct storage packing?",
  "Audit my ecrecover signature verification",
  "Spot gas wastes in loops over storage arrays",
];

const MODE_META: Record<
  AssistantMode,
  { label: string; placeholder: string; hint: string }
> = {
  mentor: {
    label: "Mentor",
    placeholder: "Ask any Web3 question (e.g., 'How does EVM storage packing work?')",
    hint: "Every answer is backed by code, real mistakes, and deep links directly to RoadToChain lessons.",
  },
  quiz: {
    label: "Socratic Quiz",
    placeholder: "Pick a topic or answer the quiz question (e.g., 'Quiz me on reentrancy')",
    hint: "Test your mental model with scenario-based engineering questions—no hand-holding.",
  },
  review: {
    label: "Code Review",
    placeholder: "Paste a Solidity snippet or ask for a security & gas audit...",
    hint: "Get line-by-line vulnerability checks, storage packing tips, and concrete fixes.",
  },
};

// Helper to render inline markdown: **bold**, *italic*, `code`, and [link](url)
function renderInline(text: string, onNavigate?: () => void, keyPrefix = "") {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);

  return parts.map((part, index) => {
    const key = `${keyPrefix}-${index}`;
    if (!part) return null;

    // Link: [Title](url)
    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, title, rawUrl] = linkMatch;
      // Strip any host/port like http://localhost:3000 to get a clean internal relative URL
      const cleanPath = rawUrl.replace(/^https?:\/\/(localhost(:\d+)?|127\.0\.0\.1(:\d+)?|[^/]+)/, "");
      const isInternal = cleanPath.startsWith("/") || !rawUrl.startsWith("http");
      const targetUrl = isInternal
        ? cleanPath.startsWith("/")
          ? cleanPath
          : `/${cleanPath}`
        : rawUrl;

      if (isInternal) {
        return (
          <Link
            key={key}
            href={targetUrl}
            onClick={() => onNavigate?.()}
            className="inline-flex items-center gap-1.5 font-mono text-xs px-2.5 py-1 rounded-md bg-purple-500/10 text-purple-700 dark:text-purple-300 border border-purple-500/20 hover:bg-purple-500/20 hover:border-purple-500/40 transition-colors my-0.5 font-medium cursor-pointer"
          >
            <BookOpen className="w-3 h-3 text-purple-600 dark:text-purple-400 shrink-0" />
            <span>{title}</span>
            <ChevronRight className="w-3 h-3 text-purple-500/60 dark:text-purple-400/60" />
          </Link>
        );
      }
      return (
        <a
          key={key}
          href={targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-purple-600 dark:text-purple-400 underline underline-offset-4 hover:text-purple-500 dark:hover:text-purple-300"
        >
          {title}
        </a>
      );
    }

    // Bold: **text**
    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong
          key={key}
          className="font-semibold text-zinc-900 dark:text-zinc-100"
        >
          {part.slice(2, -2)}
        </strong>
      );
    }

    // Inline Code: `code`
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={key}
          className="font-mono text-xs px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 text-purple-700 dark:text-purple-300 border border-zinc-200 dark:border-zinc-700/50"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    // Italic: *text*
    if (part.startsWith("*") && part.endsWith("*") && part.length >= 2) {
      return (
        <em key={key} className="italic text-zinc-800 dark:text-zinc-200">
          {part.slice(1, -1)}
        </em>
      );
    }

    return <span key={key}>{part}</span>;
  });
}

// Helper to render structured markdown with clickable Next.js links
function MarkdownContent({
  content,
  onNavigate,
}: {
  content: string;
  onNavigate?: () => void;
}) {
  // Split by fenced code blocks: ```lang\ncode\n```
  const sections = content.split(/(```[\s\S]*?```)/g);

  return (
    <div className="space-y-3 leading-relaxed text-[13.5px] text-zinc-800 dark:text-zinc-200">
      {sections.map((section, secIdx) => {
        if (!section) return null;

        // Fenced code block
        if (section.startsWith("```") && section.endsWith("```")) {
          const lines = section.slice(3, -3).trim().split("\n");
          const firstLine = lines[0].trim();
          const hasLang = !firstLine.includes(" ") && firstLine.length < 15;
          const code = (hasLang ? lines.slice(1) : lines).join("\n");
          return (
            <div
              key={secIdx}
              className="my-2 rounded-lg bg-zinc-100 dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800 p-3 overflow-x-auto"
            >
              <pre className="font-mono text-xs text-zinc-800 dark:text-zinc-300">
                <code>{code}</code>
              </pre>
            </div>
          );
        }

        // Standard text: split into paragraphs
        const paragraphs = section.split(/\n\n+/);
        return (
          <React.Fragment key={secIdx}>
            {paragraphs.map((para, paraIdx) => {
              if (!para.trim()) return null;

              const lines = para.split("\n");
              return (
                <div key={paraIdx} className="space-y-1.5">
                  {lines.map((line, lineIdx) => {
                    const trimmed = line.trim();
                    if (trimmed === "---" || trimmed === "***") {
                      return (
                        <hr
                          key={lineIdx}
                          className="my-2.5 border-zinc-200 dark:border-zinc-800"
                        />
                      );
                    }

                    // Blockquote: > text
                    if (trimmed.startsWith(">")) {
                      const quoteText = trimmed.replace(/^>\s*/, "");
                      return (
                        <div
                          key={lineIdx}
                          className="border-l-2 border-purple-500/60 pl-3 py-1 my-1 text-xs italic text-zinc-600 dark:text-zinc-400 bg-purple-500/5 rounded-r"
                        >
                          {renderInline(
                            quoteText,
                            onNavigate,
                            `${secIdx}-${paraIdx}-${lineIdx}`
                          )}
                        </div>
                      );
                    }

                    // Headings: # through ###### (including numbered headings like #### 1. Understand the Basics)
                    const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
                    if (headingMatch) {
                      const level = headingMatch[1].length;
                      const rawHeadingText = headingMatch[2].trim();
                      const numMatch = rawHeadingText.match(/^(\d+\.)\s*(.*)$/);

                      const headingStyle =
                        level === 1
                          ? "text-base font-bold pt-3 pb-1 text-zinc-900 dark:text-zinc-100"
                          : level === 2
                          ? "text-sm font-bold pt-2.5 pb-1 text-zinc-900 dark:text-zinc-100"
                          : level === 3
                          ? "text-[13.5px] font-bold pt-2 pb-0.5 text-zinc-900 dark:text-zinc-100"
                          : "text-[13px] font-bold pt-1.5 pb-0.5 text-zinc-800 dark:text-zinc-200";

                      if (numMatch) {
                        return (
                          <div
                            key={lineIdx}
                            className={`flex items-baseline gap-1.5 ${headingStyle}`}
                          >
                            <span className="font-mono text-purple-600 dark:text-purple-400 font-bold shrink-0">
                              {numMatch[1]}
                            </span>
                            <span className="flex-1">
                              {renderInline(
                                numMatch[2],
                                onNavigate,
                                `${secIdx}-${paraIdx}-${lineIdx}`
                              )}
                            </span>
                          </div>
                        );
                      }

                      return (
                        <div key={lineIdx} className={headingStyle}>
                          {renderInline(
                            rawHeadingText,
                            onNavigate,
                            `${secIdx}-${paraIdx}-${lineIdx}`
                          )}
                        </div>
                      );
                    }

                    const isBullet = /^[*-]\s+/.test(trimmed);
                    if (isBullet) {
                      const bulletText = trimmed.replace(/^[*-]\s+/, "");
                      return (
                        <div
                          key={lineIdx}
                          className="flex items-start gap-2 pl-1.5 py-0.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-purple-500 dark:bg-purple-400 mt-2 shrink-0" />
                          <div className="flex-1 leading-relaxed">
                            {renderInline(
                              bulletText,
                              onNavigate,
                              `${secIdx}-${paraIdx}-${lineIdx}`
                            )}
                          </div>
                        </div>
                      );
                    }

                    const isNumbered = /^\d+\.\s+/.test(trimmed);
                    if (isNumbered) {
                      const match = trimmed.match(/^(\d+\.)\s+(.*)$/);
                      if (match) {
                        return (
                          <div
                            key={lineIdx}
                            className="flex items-start gap-2 pl-1 py-0.5"
                          >
                            <span className="font-mono text-xs font-semibold text-purple-600 dark:text-purple-400 shrink-0 mt-0.5">
                              {match[1]}
                            </span>
                            <div className="flex-1 leading-relaxed">
                              {renderInline(
                                match[2],
                                onNavigate,
                                `${secIdx}-${paraIdx}-${lineIdx}`
                              )}
                            </div>
                          </div>
                        );
                      }
                    }

                    return (
                      <div key={lineIdx}>
                        {renderInline(
                          line,
                          onNavigate,
                          `${secIdx}-${paraIdx}-${lineIdx}`
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export default function RoadToChainAssistant() {
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [remainingQueries, setRemainingQueries] = useState<number | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [mode, setMode] = useState<AssistantMode>("mentor");
  const [codeSnippet, setCodeSnippet] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);
  const [screenInfo, setScreenInfo] = useState<{
    pageTitle?: string;
    activeHeading?: string;
    visibleExcerpt?: string;
  }>({});

  const pathname = usePathname();

  // Sync right-side chat state to <html data-rtc-chat="open|wide"> for desktop reflow
  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    if (isOpen) {
      root.setAttribute("data-rtc-chat", isExpanded ? "wide" : "open");
    } else {
      root.removeAttribute("data-rtc-chat");
    }
    return () => {
      root.removeAttribute("data-rtc-chat");
    };
  }, [isOpen, isExpanded, mounted]);

  // Capture what is currently visible on the user's screen
  useEffect(() => {
    if (!mounted) return;

    const scanScreen = () => {
      const mainEl = document.querySelector("main");
      if (!mainEl) return;

      const h1 = mainEl.querySelector("h1")?.textContent?.trim();
      const headings = Array.from(mainEl.querySelectorAll("h2, h3"));
      let activeHeading: string | undefined;
      let visibleExcerpt: string | undefined;

      for (const h of headings) {
        const rect = h.getBoundingClientRect();
        if (rect.top >= 40 && rect.top <= window.innerHeight * 0.65) {
          activeHeading = h.textContent?.trim();
          const nextP = h.nextElementSibling;
          if (nextP && nextP.textContent) {
            visibleExcerpt = nextP.textContent.trim().slice(0, 350);
          }
          break;
        }
      }

      if (!activeHeading && headings.length > 0) {
        // Fallback to the last heading above the fold
        for (let i = headings.length - 1; i >= 0; i--) {
          const rect = headings[i].getBoundingClientRect();
          if (rect.top < 160) {
            activeHeading = headings[i].textContent?.trim();
            const nextP = headings[i].nextElementSibling;
            if (nextP && nextP.textContent) {
              visibleExcerpt = nextP.textContent.trim().slice(0, 350);
            }
            break;
          }
        }
      }

      setScreenInfo({
        pageTitle: h1 || document.title.split("·")[0]?.trim(),
        activeHeading,
        visibleExcerpt,
      });
    };

    const timer = setTimeout(scanScreen, 150);
    window.addEventListener("scroll", scanScreen, { passive: true });
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", scanScreen);
    };
  }, [pathname, mounted, isOpen]);

  // Detect active lesson + screen context
  const lessonContext: LessonContext | undefined = React.useMemo(() => {
    if (!pathname) return undefined;
    const match = pathname.match(/^\/learn\/([^/]+)\/([^/]+)\/([^/]+)/);
    if (!match) {
      return {
        route: pathname,
        pageTitle: screenInfo.pageTitle,
        activeHeading: screenInfo.activeHeading,
        visibleExcerpt: screenInfo.visibleExcerpt,
      };
    }
    const [, trackSlug, moduleSlug, lessonSlug] = match;
    const track = tracks.find((t) => t.slug === trackSlug);
    const mod = track?.modules.find(
      (m) =>
        m.id === moduleSlug ||
        m.number.toLowerCase().replace(".", "-") === moduleSlug ||
        `module-${moduleSlug.replace("module-", "")}` === moduleSlug
    );
    const lesson =
      mod?.lessons.find((l) => l.slug === lessonSlug) ||
      track?.modules.flatMap((m) => m.lessons).find((l) => l.slug === lessonSlug);
    return {
      route: pathname,
      trackSlug,
      moduleSlug,
      lessonSlug,
      title: lesson?.title || lessonSlug.replace(/-/g, " "),
      pageTitle: screenInfo.pageTitle,
      activeHeading: screenInfo.activeHeading,
      visibleExcerpt: screenInfo.visibleExcerpt,
    };
  }, [pathname, screenInfo]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Keyboard shortcut listener (CMD+/ or Ctrl+/)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "/") {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleSend = async (userPrompt?: string) => {
    const rawQuery = (userPrompt || input).trim();
    const snippet = mode === "review" && codeSnippet.trim() ? codeSnippet.trim() : "";
    const query = snippet
      ? `${rawQuery || "Review this Solidity code for vulnerabilities and gas:"}\n\`\`\`solidity\n${snippet}\n\`\`\``
      : rawQuery;
    if (!query || isLoading) return;

    if (query.length > 500) {
      setErrorMessage("Question + code snippet is too long (maximum 500 characters).");
      return;
    }

    setErrorMessage(null);
    setInput("");
    if (snippet) setCodeSnippet("");

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: query,
    };

    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setIsLoading(true);

    const assistantMsgId = `assistant-${Date.now()}`;
    setMessages((prev) => [
      ...prev,
      {
        id: assistantMsgId,
        role: "assistant",
        content: "",
        sources: [],
      },
    ]);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          mode,
          lessonContext,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to generate answer.");
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("Response body is not readable.");

      const decoder = new TextDecoder();
      let accumulatedContent = "";
      let retrievedSources: Source[] = [];

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split("\n");

        for (const line of lines) {
          if (line.startsWith("data: ")) {
            try {
              const data = JSON.parse(line.slice(6));
              if (data.type === "meta") {
                retrievedSources = data.sources || [];
                if (typeof data.remainingToday === "number") {
                  setRemainingQueries(data.remainingToday);
                }
              } else if (data.type === "token") {
                accumulatedContent += data.token;
                setMessages((prev) =>
                  prev.map((msg) =>
                    msg.id === assistantMsgId
                      ? {
                          ...msg,
                          content: accumulatedContent,
                          sources: retrievedSources,
                        }
                      : msg
                  )
                );
              } else if (data.type === "error") {
                throw new Error(data.message || "Stream failed.");
              }
            } catch {
              // Ignore partial JSON lines
            }
          }
        }
      }
    } catch (err: unknown) {
      console.error("Chat error:", err);
      const errMsg = err instanceof Error ? err.message : "Failed to reach AI Navigator.";
      setErrorMessage(errMsg);
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMsgId
            ? {
                ...msg,
                content: `⚠️ **Error**: ${errMsg}`,
              }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (!mounted) return null;

  return (
    <>
      {/* ─── FLOATING TRIGGER BUTTON (when collapsed) ─── */}
      {!isOpen && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setIsOpen(true);
          }}
          aria-label="Open AI Curriculum Navigator"
          className="fixed bottom-5 right-5 z-[9999] pointer-events-auto cursor-pointer flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white dark:bg-zinc-900/95 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-purple-500/40 hover:border-purple-500/80 shadow-2xl shadow-purple-950/20 dark:shadow-purple-950/40 backdrop-blur-md transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-purple-500"
        >
          <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-wide text-zinc-800 dark:text-zinc-200">
            <div className="relative w-4 h-4 rounded overflow-hidden flex-shrink-0 group-hover:scale-110 transition-transform">
              <Image
                src="/logo.png?v=4"
                alt="RoadToChain Logo"
                fill
                sizes="32px"
                className="object-cover"
              />
            </div>
            <span>RTC Navigator</span>
          </div>
          <span className="hidden sm:inline-block font-mono text-[10px] text-zinc-500 dark:text-zinc-400 px-1.5 py-0.5 rounded bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700/60">
            Ctrl + /
          </span>
        </button>
      )}

      {/* ─── DOCKED RIGHT-SIDE CHAT SCREEN ─── */}
      {isOpen && (
        <aside
          aria-label="RoadToChain Navigator Chat Panel"
          className={`fixed top-14 right-0 bottom-0 z-40 bg-white dark:bg-zinc-950 border-l border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col transition-all duration-300 ease-in-out ${
            isExpanded ? "w-full sm:w-[600px]" : "w-full sm:w-[390px]"
          }`}
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between bg-zinc-50/80 dark:bg-zinc-900/40 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="relative w-7 h-7 rounded-lg overflow-hidden flex-shrink-0">
                <Image
                  src="/logo.png?v=4"
                  alt="RoadToChain Logo"
                  fill
                  sizes="56px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-semibold text-sm text-zinc-900 dark:text-zinc-100 truncate">
                  RTC Navigator
                </h3>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 truncate">
                  {lessonContext?.title || lessonContext?.pageTitle || "Screen-aware Web3 mentor"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => setMessages([])}
                  className="font-mono text-[10px] px-2 py-1 rounded-md text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 transition-colors cursor-pointer"
                >
                  Clear
                </button>
              )}
              {remainingQueries !== null && (
                <div className="hidden sm:flex items-center gap-1 font-mono text-[10px] text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-900 px-2 py-1 rounded-md border border-zinc-200 dark:border-zinc-800">
                  <Zap className="w-3 h-3 text-emerald-500 dark:text-emerald-400" />
                  <span>{remainingQueries}/20</span>
                </div>
              )}
              <button
                type="button"
                onClick={() => setIsExpanded((v) => !v)}
                title={isExpanded ? "Compact chat width" : "Expand chat width"}
                className="hidden sm:inline-flex p-1.5 rounded-lg text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                {isExpanded ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Collapse chat panel"
                className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors cursor-pointer"
              >
                <PanelRightClose className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Live Screen Context Strip */}
          {(screenInfo.activeHeading || lessonContext?.title || screenInfo.pageTitle) && (
            <div className="px-4 py-1.5 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-purple-500/5 flex items-center gap-2 text-[11px] font-mono text-purple-700 dark:text-purple-300 shrink-0">
              <Eye className="w-3 h-3 shrink-0 text-purple-500" />
              <span className="truncate">
                Screen: {screenInfo.activeHeading || lessonContext?.title || screenInfo.pageTitle}
              </span>
            </div>
          )}

            {/* Mode Switcher Bar */}
            <div className="px-4 py-2 border-b border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/40 dark:bg-zinc-900/20 flex items-center gap-1.5 overflow-x-auto">
              {(
                [
                  { id: "mentor" as const, icon: RtcAgentIcon, label: "Mentor" },
                  { id: "quiz" as const, icon: RtcCompassIcon, label: "Socratic Quiz" },
                  { id: "review" as const, icon: RtcShieldIcon, label: "Code Review" },
                ] as const
              ).map(({ id, icon: Icon, label }) => {
                const active = mode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setMode(id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg font-mono text-[11px] font-medium transition-all cursor-pointer ${
                      active
                        ? "bg-purple-600 text-white shadow-sm"
                        : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/70"
                    }`}
                  >
                    <Icon className="w-3 h-3" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-zinc-100 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-purple-600 dark:text-purple-400 shadow-inner">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div className="max-w-md space-y-1">
                    <h4 className="text-zinc-800 dark:text-zinc-200 text-sm font-medium">
                      Ask about any Web3 concept or autopsy
                    </h4>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                      {MODE_META[mode].hint}
                    </p>
                  </div>

                  {/* Starter Chips */}
                  <div className="w-full max-w-lg pt-2 grid grid-cols-1 sm:grid-cols-2 gap-2 text-left">
                    {(mode === "quiz"
                      ? QUIZ_PROMPTS
                      : mode === "review"
                        ? REVIEW_PROMPTS
                        : lessonContext?.title || lessonContext?.activeHeading || lessonContext?.pageTitle
                          ? [
                              `Explain "${lessonContext.activeHeading || lessonContext.title || lessonContext.pageTitle}" on my screen`,
                              `What breaks in practice for ${lessonContext.title || lessonContext.pageTitle}?`,
                              `Quiz me on ${lessonContext.activeHeading || lessonContext.title || lessonContext.pageTitle}`,
                              ...STARTER_PROMPTS.slice(0, 1),
                            ]
                          : STARTER_PROMPTS
                    ).map((prompt, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(prompt)}
                        className="p-2.5 rounded-xl bg-zinc-50 hover:bg-zinc-100 dark:bg-zinc-900/50 dark:hover:bg-zinc-900 border border-zinc-200 dark:border-zinc-800/80 hover:border-purple-500/40 text-left text-xs text-zinc-700 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100 transition-all duration-150 flex items-start gap-2 group"
                      >
                        <ChevronRight className="w-3.5 h-3.5 text-purple-500/60 dark:text-purple-400/60 group-hover:text-purple-600 dark:group-hover:text-purple-400 shrink-0 mt-0.5" />
                        <span>{prompt}</span>
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 dark:text-zinc-500 font-mono pt-4">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                    <span>Rate-limited & protected against accidental billing</span>
                  </div>
                </div>
              ) : (
                messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.role === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-purple-600 px-4 py-2.5 text-xs sm:text-sm text-white font-medium shadow-md">
                        {msg.content}
                      </div>
                    ) : (
                      <div className="w-full space-y-2">
                        {/* Sources Pill Row */}
                        {msg.sources && msg.sources.length > 0 && (
                          <div className="flex items-center gap-1.5 flex-wrap pb-1">
                            <span className="text-[10px] font-mono text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">
                              Sources:
                            </span>
                            {msg.sources.slice(0, 3).map((s, idx) => (
                              <Link
                                key={idx}
                                href={s.url}
                                onClick={() => setIsOpen(false)}
                                className="inline-flex items-center gap-1 text-[11px] font-mono text-purple-700 dark:text-purple-400/90 hover:text-purple-900 dark:hover:text-purple-300 bg-purple-50 dark:bg-purple-950/40 hover:bg-purple-100 dark:hover:bg-purple-900/40 border border-purple-200 dark:border-purple-800/30 px-2 py-0.5 rounded transition-colors cursor-pointer"
                              >
                                <ExternalLink className="w-2.5 h-2.5" />
                                <span className="truncate max-w-[160px]">
                                  {s.title}
                                </span>
                              </Link>
                            ))}
                          </div>
                        )}

                        {/* Assistant message content */}
                        <div className="rounded-2xl rounded-tl-sm bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800/80 p-4 shadow-sm w-full">
                          {msg.content ? (
                            <MarkdownContent
                              content={msg.content}
                              onNavigate={() => setIsOpen(false)}
                            />
                          ) : (
                            <div className="flex items-center gap-2 text-zinc-500 dark:text-zinc-400 text-xs py-1">
                              <Loader2 className="w-3.5 h-3.5 animate-spin text-purple-600 dark:text-purple-400" />
                              <span>Searching curriculum & synthesizing...</span>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                ))
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Error Banner */}
            {errorMessage && (
              <div className="px-4 py-2 bg-rose-100 dark:bg-rose-950/60 border-t border-rose-200 dark:border-rose-800/40 text-[11px] text-rose-700 dark:text-rose-300 flex items-center justify-between">
                <span>{errorMessage}</span>
                <button
                  onClick={() => setErrorMessage(null)}
                  className="text-rose-600 hover:text-rose-800 dark:text-rose-400 dark:hover:text-rose-200 p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Code Review Snippet Drawer */}
            {mode === "review" && (
              <div className="px-3 pt-2.5 pb-1 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900/50 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Solidity Snippet (optional)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setCodeSnippet(
                        `function withdraw() external {\n  uint bal = balances[msg.sender];\n  (bool ok,) = msg.sender.call{value: bal}("");\n  require(ok);\n  balances[msg.sender] = 0;\n}`
                      )
                    }
                    className="font-mono text-[10px] text-purple-600 dark:text-purple-400 hover:underline cursor-pointer"
                  >
                    Load vulnerable sample
                  </button>
                </div>
                <textarea
                  value={codeSnippet}
                  onChange={(e) => setCodeSnippet(e.target.value)}
                  rows={3}
                  maxLength={360}
                  placeholder="Paste Solidity function here, then ask below (e.g. 'Audit this for bugs & gas')"
                  className="w-full font-mono text-[11px] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg p-2 text-zinc-800 dark:text-zinc-200 placeholder-zinc-400 dark:placeholder-zinc-600 focus:outline-none focus:border-purple-500/60 resize-none"
                />
              </div>
            )}

            {/* Input Bar */}
            <div className="p-3 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/30">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="relative flex items-center"
              >
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  maxLength={500}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={MODE_META[mode].placeholder}
                  disabled={isLoading}
                  className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl pl-3.5 pr-20 py-2.5 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder-zinc-400 dark:placeholder-zinc-500 focus:outline-none focus:border-purple-500/60 focus:ring-1 focus:ring-purple-500/40 transition-all disabled:opacity-50"
                />

                <div className="absolute right-2 flex items-center gap-1.5">
                  <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500">
                    {input.length}/500
                  </span>
                  <button
                    type="submit"
                    disabled={(!input.trim() && !(mode === "review" && codeSnippet.trim())) || isLoading}
                    className="p-1.5 rounded-lg bg-purple-600 hover:bg-purple-500 text-white disabled:opacity-40 disabled:hover:bg-purple-600 transition-colors focus:outline-none"
                  >
                    {isLoading ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <CornerDownLeft className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
              </form>
            </div>
        </aside>
      )}
    </>
  );
}
