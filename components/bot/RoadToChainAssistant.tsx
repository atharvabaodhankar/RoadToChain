"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUp,
  Square,
  Check,
  Copy,
  RotateCcw,
  Plus,
  Maximize2,
  Minimize2,
  PanelRightClose,
  ArrowUpRight,
  X,
  Code2,
} from "lucide-react";
import {
  RtcAgentIcon,
  RtcCompassIcon,
  RtcShieldIcon,
  RtcBlocksIcon,
} from "@/components/ui/RtcIcons";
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
  error?: string;
}

const SESSION_STORAGE_KEY = "rtc_ask_thread_v2";
const MAX_INPUT_CHARS = 1500;

const STARTER_PROMPTS = [
  "Where are my tokens actually stored on-chain?",
  "Why does a failed EVM transaction still burn gas?",
  "Why use Poseidon instead of SHA-256 inside ZK circuits?",
  "What breaks in production when signatures skip nonces?",
];

const QUIZ_PROMPTS = [
  "Quiz me on EVM storage slots and packing",
  "Test me with a signature replay scenario",
  "Give me a debugging scenario on failing RPC calls",
  "Quiz me on ERC-4337 Paymasters and Bundlers",
];

const REVIEW_PROMPTS = [
  "Audit this withdraw() function for reentrancy",
  "How should I pack struct storage slots to cut gas?",
  "Check my ecrecover verification for replay bugs",
  "Spot unbounded loop hazards in Solidity state reads",
];

const MODE_META: Record<
  AssistantMode,
  { label: string; placeholder: string; headline: string; subtitle: string }
> = {
  mentor: {
    label: "Mentor",
    placeholder: "Ask a follow-up or question about this screen...",
    headline: "Ask anything about Web3 systems.",
    subtitle: "Grounded in RoadToChain lessons, production autopsies, and what you are viewing right now.",
  },
  quiz: {
    label: "Quiz",
    placeholder: "Pick a topic or type your answer...",
    headline: "Stress-test your mental model.",
    subtitle: "One scenario at a time—focusing on state changes, gas, signatures, and real failure modes.",
  },
  review: {
    label: "Review",
    placeholder: "Paste Solidity or TypeScript, then press Enter...",
    headline: "Line-by-line code & gas audit.",
    subtitle: "Paste a contract function or prompt snippet to catch security bugs, storage waste, and edge cases.",
  },
};

function CodeFence({ language, code }: { language: string; code: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  return (
    <div className="my-3 rounded-xl border border-border bg-bg2/90 overflow-hidden">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-border bg-bg/70">
        <span className="font-mono text-xs uppercase tracking-wider text-muted font-semibold">
          {language || "code"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted hover:text-text active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-xl px-2 py-0.5 cursor-pointer"
          aria-label="Copy code block"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          <span>{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      <pre className="p-3.5 overflow-x-auto font-mono text-xs leading-relaxed text-text">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function renderInline(text: string, onNavigate?: () => void, keyPrefix = "") {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);

  return parts.map((part, index) => {
    const key = `${keyPrefix}-${index}`;
    if (!part) return null;

    const linkMatch = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (linkMatch) {
      const [, title, rawUrl] = linkMatch;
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
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold px-2.5 py-0.5 rounded-xl bg-bg2 text-text border border-border hover:border-accent hover:text-accent transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent my-0.5"
          >
            <RtcBlocksIcon className="w-3 h-3 text-accent shrink-0" />
            <span>{title}</span>
            <ArrowUpRight className="w-3 h-3 text-muted shrink-0" />
          </Link>
        );
      }
      return (
        <a
          key={key}
          href={targetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent underline underline-offset-4 hover:opacity-80"
        >
          {title}
        </a>
      );
    }

    if (part.startsWith("**") && part.endsWith("**") && part.length >= 4) {
      return (
        <strong key={key} className="font-semibold text-text">
          {part.slice(2, -2)}
        </strong>
      );
    }

    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      return (
        <code
          key={key}
          className="font-mono text-xs px-1.5 py-0.5 rounded-xl bg-bg2 text-text border border-border"
        >
          {part.slice(1, -1)}
        </code>
      );
    }

    if (part.startsWith("*") && part.endsWith("*") && part.length >= 2) {
      return (
        <em key={key} className="italic text-text/90">
          {part.slice(1, -1)}
        </em>
      );
    }

    return <span key={key}>{part}</span>;
  });
}

function MarkdownContent({
  content,
  onNavigate,
}: {
  content: string;
  onNavigate?: () => void;
}) {
  const sections = content.split(/(```[\s\S]*?(?:```|$))/g);

  return (
    <div className="space-y-3 text-sm leading-[1.68] text-text/95">
      {sections.map((section, secIdx) => {
        if (!section) return null;

        if (section.startsWith("```")) {
          const inner = section.endsWith("```")
            ? section.slice(3, -3)
            : section.slice(3);
          const lines = inner.replace(/^\n/, "").split("\n");
          const firstLine = (lines[0] || "").trim();
          const hasLang = /^[a-zA-Z0-9_-]{1,18}$/.test(firstLine);
          const language = hasLang ? firstLine : "code";
          const code = (hasLang ? lines.slice(1) : lines).join("\n").trimEnd();
          return <CodeFence key={secIdx} language={language} code={code} />;
        }

        const paragraphs = section.split(/\n\n+/);
        return (
          <React.Fragment key={secIdx}>
            {paragraphs.map((para, paraIdx) => {
              if (!para.trim()) return null;
              const lines = para.split("\n");
              return (
                <div key={paraIdx} className="space-y-2">
                  {lines.map((line, lineIdx) => {
                    const trimmed = line.trim();
                    if (!trimmed) return null;
                    if (trimmed === "---" || trimmed === "***") {
                      return <hr key={lineIdx} className="my-3 border-border" />;
                    }

                    if (trimmed.startsWith(">")) {
                      const quoteText = trimmed.replace(/^>\s*/, "");
                      return (
                        <blockquote
                          key={lineIdx}
                          className="border-l-2 border-accent pl-3.5 py-1 my-1.5 text-sm text-muted italic"
                        >
                          {renderInline(quoteText, onNavigate, `${secIdx}-${paraIdx}-${lineIdx}`)}
                        </blockquote>
                      );
                    }

                    const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
                    if (headingMatch) {
                      const level = headingMatch[1].length;
                      const rawHeading = headingMatch[2].trim();
                      const headingClass =
                        level <= 2
                          ? "text-base font-bold tracking-tight pt-2 text-text"
                          : "text-sm font-semibold tracking-tight pt-1.5 text-text";
                      return (
                        <div key={lineIdx} className={headingClass}>
                          {renderInline(rawHeading, onNavigate, `${secIdx}-${paraIdx}-${lineIdx}`)}
                        </div>
                      );
                    }

                    if (/^[*-]\s+/.test(trimmed)) {
                      const bulletText = trimmed.replace(/^[*-]\s+/, "");
                      return (
                        <div key={lineIdx} className="flex items-start gap-2.5 pl-1">
                          <span className="w-1.5 h-1.5 rounded-xl bg-muted mt-2.5 shrink-0" />
                          <div className="flex-1">
                            {renderInline(bulletText, onNavigate, `${secIdx}-${paraIdx}-${lineIdx}`)}
                          </div>
                        </div>
                      );
                    }

                    const numberedMatch = trimmed.match(/^(\d+\.)\s*(.*)$/);
                    if (numberedMatch) {
                      return (
                        <div key={lineIdx} className="flex items-start gap-2.5 pl-1">
                          <span className="font-mono text-xs font-semibold text-muted tabular-nums shrink-0 mt-1">
                            {numberedMatch[1]}
                          </span>
                          <div className="flex-1">
                            {renderInline(numberedMatch[2], onNavigate, `${secIdx}-${paraIdx}-${lineIdx}`)}
                          </div>
                        </div>
                      );
                    }

                    return (
                      <p key={lineIdx}>
                        {renderInline(line, onNavigate, `${secIdx}-${paraIdx}-${lineIdx}`)}
                      </p>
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
  const [mode, setMode] = useState<AssistantMode>("mentor");
  const [isExpanded, setIsExpanded] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [screenInfo, setScreenInfo] = useState<{
    pageTitle?: string;
    activeHeading?: string;
    visibleExcerpt?: string;
  }>({});

  const pathname = usePathname();
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed.messages)) setMessages(parsed.messages);
        if (parsed.mode && ["mentor", "quiz", "review"].includes(parsed.mode)) {
          setMode(parsed.mode);
        }
      }
    } catch {
      // Ignore corrupt session storage
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;
    try {
      sessionStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify({ messages: messages.slice(-20), mode })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [messages, mode, mounted]);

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
          const nextEl = h.nextElementSibling;
          if (nextEl?.textContent) {
            visibleExcerpt = nextEl.textContent.trim().slice(0, 350);
          }
          break;
        }
      }

      if (!activeHeading && headings.length > 0) {
        for (let i = headings.length - 1; i >= 0; i--) {
          const rect = headings[i].getBoundingClientRect();
          if (rect.top < 160) {
            activeHeading = headings[i].textContent?.trim();
            const nextEl = headings[i].nextElementSibling;
            if (nextEl?.textContent) {
              visibleExcerpt = nextEl.textContent.trim().slice(0, 350);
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

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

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
      setTimeout(() => textareaRef.current?.focus(), 80);
    }
  }, [isOpen]);

  const resizeTextarea = useCallback(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, []);

  useEffect(() => {
    resizeTextarea();
  }, [input, resizeTextarea]);

  const stopGeneration = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setIsLoading(false);
  }, []);

  const streamConversation = async (conversation: Message[], assistantMsgId: string) => {
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          messages: conversation.map((m) => ({
            role: m.role,
            content: m.content,
          })),
          mode,
          lessonContext,
        }),
      });

      if (!response.ok) {
        const rawText = await response.text();
        let errorText = `Request failed (${response.status}).`;
        try {
          const parsed = JSON.parse(rawText);
          if (parsed?.message) errorText = parsed.message;
        } catch {
          if (rawText) errorText = rawText.slice(0, 140);
        }
        throw new Error(errorText);
      }

      const reader = response.body?.getReader();
      if (!reader) throw new Error("Response stream unavailable.");

      const decoder = new TextDecoder("utf-8");
      let sseBuffer = "";
      let accumulatedContent = "";
      let retrievedSources: Source[] = [];

      const processLine = (line: string) => {
        if (!line.startsWith("data: ")) return;
        const jsonStr = line.slice(6).trim();
        if (!jsonStr) return;

        let eventData: {
          type?: string;
          token?: string;
          message?: string;
          sources?: Source[];
          remainingToday?: number;
        };
        try {
          eventData = JSON.parse(jsonStr);
        } catch {
          return;
        }

        if (eventData.type === "meta") {
          retrievedSources = eventData.sources || [];
          if (typeof eventData.remainingToday === "number") {
            setRemainingQueries(eventData.remainingToday);
          }
        } else if (eventData.type === "token" && eventData.token) {
          accumulatedContent += eventData.token;
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantMsgId
                ? { ...msg, content: accumulatedContent, sources: retrievedSources, error: undefined }
                : msg
            )
          );
        } else if (eventData.type === "error") {
          throw new Error(eventData.message || "Generation interrupted. Please try again.");
        }
      };

      while (true) {
        const { done, value } = await reader.read();
        if (done) {
          sseBuffer += decoder.decode();
          break;
        }

        sseBuffer += decoder.decode(value, { stream: true });
        const lines = sseBuffer.split("\n");
        sseBuffer = lines.pop() ?? "";

        for (const line of lines) {
          processLine(line);
        }
      }

      if (sseBuffer.trim()) {
        for (const tail of sseBuffer.split("\n")) {
          processLine(tail);
        }
      }
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      const errMsg = err instanceof Error ? err.message : "Could not reach Ask RoadToChain.";
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMsgId
            ? { ...msg, error: errMsg }
            : msg
        )
      );
    } finally {
      abortControllerRef.current = null;
      setIsLoading(false);
    }
  };

  const handleSend = async (overridePrompt?: string) => {
    const query = (overridePrompt ?? input).trim();
    if (!query || isLoading) return;
    if (query.length > MAX_INPUT_CHARS) return;

    if (!overridePrompt) setInput("");

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: query,
    };
    const assistantMsgId = `assistant-${Date.now() + 1}`;
    const placeholderMsg: Message = {
      id: assistantMsgId,
      role: "assistant",
      content: "",
      sources: [],
    };

    const nextConversation = [...messages, userMsg];
    setMessages([...nextConversation, placeholderMsg]);
    await streamConversation(nextConversation, assistantMsgId);
  };

  const handleRegenerate = async (assistantIndex: number) => {
    if (isLoading) return;
    const historyUpToPrompt = messages.slice(0, assistantIndex);
    const hasUserPrompt = historyUpToPrompt.some((m) => m.role === "user");
    if (!hasUserPrompt) return;

    const assistantMsgId = `assistant-${Date.now()}`;
    const refreshedPlaceholder: Message = {
      id: assistantMsgId,
      role: "assistant",
      content: "",
      sources: [],
    };
    setMessages([...historyUpToPrompt, refreshedPlaceholder]);
    await streamConversation(historyUpToPrompt, assistantMsgId);
  };

  const handleCopyMessage = async (msg: Message) => {
    try {
      await navigator.clipboard.writeText(msg.content);
      setCopiedId(msg.id);
      setTimeout(() => setCopiedId((curr) => (curr === msg.id ? null : curr)), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleNewChat = () => {
    stopGeneration();
    setMessages([]);
  };

  const screenLabel = screenInfo.activeHeading || lessonContext?.title || screenInfo.pageTitle;
  const starterList =
    mode === "quiz"
      ? QUIZ_PROMPTS
      : mode === "review"
        ? REVIEW_PROMPTS
        : screenLabel
          ? [
              `Explain "${screenLabel}" on my screen right now`,
              `What breaks in production for ${lessonContext?.title || screenLabel}?`,
              `Quiz me on ${screenLabel}`,
            ]
          : STARTER_PROMPTS.slice(0, 3);

  if (!mounted) return null;

  return (
    <>
      {/* Collapsed Floating Trigger */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Open Ask RoadToChain mentor"
          className="fixed bottom-5 right-5 z-[9999] inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-bg/95 text-text border border-border shadow-lg backdrop-blur-md hover:border-text/30 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
        >
          <RtcAgentIcon className="w-4 h-4 text-accent" />
          <span className="font-mono text-xs font-semibold tracking-wide">Ask</span>
          <kbd className="hidden sm:inline-block font-mono text-xs text-muted px-1.5 py-0.5 rounded-xl bg-bg2 border border-border">
            Ctrl /
          </kbd>
        </button>
      )}

      {/* Docked Right-Side Editorial Panel */}
      {isOpen && (
        <aside
          aria-label="Ask RoadToChain Mentor Panel"
          className={`fixed top-14 right-0 bottom-0 z-40 bg-bg border-l border-border flex flex-col transition-[width] duration-200 ease-out motion-reduce:transition-none ${
            isExpanded ? "w-full sm:w-[640px]" : "w-full sm:w-[420px]"
          }`}
        >
          {/* Minimalist Header */}
          <header className="px-5 py-3.5 border-b border-border flex items-center justify-between gap-3 shrink-0 bg-bg">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <RtcAgentIcon className="w-4 h-4 text-accent shrink-0" />
                <h2 className="text-sm font-semibold tracking-tight text-text truncate">
                  Ask RoadToChain
                </h2>
              </div>
              {screenLabel && (
                <p className="text-xs text-muted truncate mt-0.5 font-mono">
                  On screen: {screenLabel}
                </p>
              )}
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {remainingQueries !== null && (
                <span className="hidden sm:inline-block font-mono text-xs tabular-nums text-muted px-2 py-1">
                  {remainingQueries} left
                </span>
              )}
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={handleNewChat}
                  title="New chat"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl font-mono text-xs font-semibold text-muted hover:text-text hover:bg-bg2 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>New</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsExpanded((v) => !v)}
                title={isExpanded ? "Compact panel" : "Expand panel"}
                aria-label={isExpanded ? "Compact panel width" : "Expand panel width"}
                className="hidden sm:inline-flex p-2 rounded-xl text-muted hover:text-text hover:bg-bg2 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
              >
                {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close panel (Esc)"
                aria-label="Close Ask RoadToChain panel"
                className="inline-flex p-2 rounded-xl text-muted hover:text-text hover:bg-bg2 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
              >
                <PanelRightClose className="w-4 h-4" />
              </button>
            </div>
          </header>

          {/* Conversation Canvas */}
          <div className="flex-1 overflow-y-auto px-5 py-6 space-y-6">
            {messages.length === 0 ? (
              <div className="space-y-6 pt-2">
                <div className="space-y-2">
                  <span className="font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                    {MODE_META[mode].label} Mode
                  </span>
                  <h3 className="text-2xl font-bold tracking-tight text-text leading-snug">
                    {MODE_META[mode].headline}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {MODE_META[mode].subtitle}
                  </p>
                </div>

                <div className="border-t border-border">
                  {starterList.map((prompt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSend(prompt)}
                      className="w-full py-3.5 border-b border-border flex items-center justify-between gap-3 text-left text-sm text-text/90 hover:text-accent active:opacity-80 disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer group"
                    >
                      <span className="leading-snug">{prompt}</span>
                      <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-accent shrink-0 transition-colors motion-reduce:transition-none" />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((msg, idx) => {
                const isLastAssistant =
                  msg.role === "assistant" && idx === messages.length - 1;
                const isStreamingThis = isLastAssistant && isLoading;

                if (msg.role === "user") {
                  return (
                    <div key={msg.id} className="flex justify-end">
                      <div className="max-w-[88%] rounded-2xl border border-border bg-bg2 px-4 py-3 text-sm text-text leading-relaxed whitespace-pre-wrap">
                        {msg.content}
                      </div>
                    </div>
                  );
                }

                return (
                  <article key={msg.id} className="space-y-3">
                    {msg.error ? (
                      <div className="rounded-2xl border border-rose-300 dark:border-rose-500/40 bg-rose-50 dark:bg-rose-500/10 p-4 space-y-3">
                        <p className="text-sm text-rose-800 dark:text-rose-200 leading-relaxed">
                          {msg.error}
                        </p>
                        <button
                          type="button"
                          onClick={() => handleRegenerate(idx)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-rose-300 dark:border-rose-500/40 bg-bg text-xs font-mono font-semibold text-rose-800 dark:text-rose-200 hover:bg-bg2 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          <span>Retry</span>
                        </button>
                      </div>
                    ) : msg.content ? (
                      <MarkdownContent
                        content={msg.content}
                        onNavigate={() => setIsOpen(false)}
                      />
                    ) : (
                      <div className="flex items-center gap-2.5 py-2 text-sm text-muted">
                        <span className="w-2 h-2 rounded-xl bg-accent animate-pulse motion-reduce:animate-none" />
                        <span>Thinking...</span>
                      </div>
                    )}

                    {!isStreamingThis && !msg.error && msg.content && (
                      <div className="space-y-2.5 pt-1">
                        {msg.sources && msg.sources.length > 0 && (
                          <div className="flex items-center gap-1.5 flex-wrap">
                            {msg.sources.slice(0, 3).map((s, sIdx) => (
                              <Link
                                key={sIdx}
                                href={s.url}
                                onClick={() => setIsOpen(false)}
                                className="inline-flex items-center gap-1 text-xs font-mono text-muted hover:text-text bg-bg2 border border-border px-2.5 py-1 rounded-xl transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                              >
                                <span className="truncate max-w-[180px]">{s.title.replace(/\*\*/g, "")}</span>
                                <ArrowUpRight className="w-3 h-3 shrink-0" />
                              </Link>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleCopyMessage(msg)}
                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-mono text-muted hover:text-text hover:bg-bg2 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                            aria-label="Copy response"
                          >
                            {copiedId === msg.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-700 dark:text-emerald-400" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                            <span>{copiedId === msg.id ? "Copied" : "Copy"}</span>
                          </button>

                          {isLastAssistant && (
                            <button
                              type="button"
                              onClick={() => handleRegenerate(idx)}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-mono text-muted hover:text-text hover:bg-bg2 active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                              aria-label="Regenerate response"
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Retry</span>
                            </button>
                          )}
                        </div>
                      </div>
                    )}
                  </article>
                );
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Unified Claude/ChatGPT Style Bottom Composer */}
          <div className="p-4 border-t border-border bg-bg shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="rounded-2xl border border-border bg-bg2/60 p-3 focus-within:border-text/40 transition-colors motion-reduce:transition-none space-y-2.5"
            >
              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                maxLength={MAX_INPUT_CHARS}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={MODE_META[mode].placeholder}
                aria-label="Ask a question"
                className="w-full bg-transparent text-sm text-text placeholder:text-muted focus:outline-none resize-none leading-relaxed max-h-40"
              />

              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-1 flex-wrap">
                  {(
                    [
                      { id: "mentor" as const, icon: RtcAgentIcon, label: "Mentor" },
                      { id: "quiz" as const, icon: RtcCompassIcon, label: "Quiz" },
                      { id: "review" as const, icon: RtcShieldIcon, label: "Review" },
                    ] as const
                  ).map(({ id, icon: Icon, label }) => {
                    const active = mode === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setMode(id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl font-mono text-xs font-semibold active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer ${
                          active
                            ? "bg-text text-bg"
                            : "text-muted hover:text-text hover:bg-bg"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{label}</span>
                      </button>
                    );
                  })}

                  {mode === "review" && (
                    <button
                      type="button"
                      onClick={() =>
                        setInput(
                          "Audit this withdraw() function for reentrancy and gas:\n```solidity\nfunction withdraw() external {\n  uint bal = balances[msg.sender];\n  (bool ok,) = msg.sender.call{value: bal}(\"\");\n  require(ok);\n  balances[msg.sender] = 0;\n}\n```"
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl font-mono text-xs text-muted hover:text-text hover:bg-bg active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                    >
                      <Code2 className="w-3.5 h-3.5" />
                      <span>Sample</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {input.length > MAX_INPUT_CHARS - 250 && (
                    <span className="font-mono text-xs tabular-nums text-muted">
                      {input.length}/{MAX_INPUT_CHARS}
                    </span>
                  )}

                  {input.trim() && !isLoading && (
                    <button
                      type="button"
                      onClick={() => setInput("")}
                      aria-label="Clear draft"
                      className="p-1.5 rounded-xl text-muted hover:text-text hover:bg-bg active:scale-[0.98] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}

                  {isLoading ? (
                    <button
                      type="button"
                      onClick={stopGeneration}
                      aria-label="Stop generating"
                      title="Stop generating"
                      className="w-8 h-8 rounded-xl bg-text text-bg inline-flex items-center justify-center hover:opacity-90 active:scale-[0.96] disabled:opacity-45 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                    >
                      <Square className="w-3.5 h-3.5 fill-current" />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={!input.trim()}
                      aria-label="Send message"
                      className="w-8 h-8 rounded-xl bg-accent text-white inline-flex items-center justify-center hover:opacity-90 active:scale-[0.96] disabled:opacity-35 disabled:pointer-events-none transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
                    >
                      <ArrowUp className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </form>
          </div>
        </aside>
      )}
    </>
  );
}
