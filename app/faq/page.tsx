import fs from "fs";
import path from "path";
import type { ComponentPropsWithoutRef } from "react";
import matter from "gray-matter";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import RealityCheck from "@/components/mdx/RealityCheck";
import MistakeCallout from "@/components/mdx/MistakeCallout";
import { findLesson } from "@/lib/curriculum";
import { pageMeta } from "@/lib/seo/page-meta";
import FaqPage, { FaqItem } from "./FaqPage";

export const metadata = pageMeta({
  path: "/faq",
  title: "Web3 and Blockchain FAQ",
  description:
    "Short answers to the questions beginners ask about blockchain, wallets, test networks, gas and smart contracts.",
});

// Each question is an h2 on this page, so headings inside an answer start at h3.
const components = {
  h1: () => null,
  h2: (props: ComponentPropsWithoutRef<"h3">) => <h3 {...props} />,
  RealityCheck,
  MistakeCallout,
  LessonChallenge: ({ children }: { children?: React.ReactNode }) => (
    <div className="border-l-2 border-accent pl-4">
      <strong>Try it:</strong> {children}
    </div>
  ),
  // Only the caption has content: the one diagram used in the FAQ has no drawing.
  Diagram: ({ caption }: { caption?: string }) => (caption ? <p>{caption}</p> : null),
};

function relatedLesson(url: unknown): { href: string; label: string } {
  if (typeof url === "string") {
    const [, , track, mod, lesson] = url.split("/");
    const found = findLesson(track, mod, lesson);
    if (found) return { href: url, label: `Lesson: ${found.lesson.title}` };
  }
  return { href: "/curriculum", label: "See the curriculum" };
}

export default function Page() {
  const faqDir = path.join(process.cwd(), "content", "faq");
  const items: FaqItem[] = [];

  if (fs.existsSync(faqDir)) {
    const files = fs.readdirSync(faqDir).filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
    for (const file of files) {
      const raw = fs.readFileSync(path.join(faqDir, file), "utf8");
      const { data, content } = matter(raw);
      items.push({
        slug: file.replace(/\.mdx?$/, ""),
        title: (data.title as string) || file.replace(/\.mdx?$/, "").replace(/-/g, " "),
        description: (data.description as string) || "",
        category: (data.category as string) || "Mental Models",
        related: relatedLesson(data.relatedUrl),
        searchText: content.toLowerCase(),
        body: (
          <MDXRemote
            source={content}
            components={components}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        ),
      });
    }
  }

  return <FaqPage items={items} />;
}
