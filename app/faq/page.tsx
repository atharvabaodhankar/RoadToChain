import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Metadata } from "next";
import FaqPage, { FaqItem } from "./FaqPage";

export const metadata: Metadata = {
  title: "Web3 Mental Models & Gotchas FAQ | RoadToChain",
  description:
    "Searchable answers to the most common Web3 engineering misconceptions, testnet realities, gas mechanics, and architecture gotchas.",
};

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
        relatedUrl: (data.relatedUrl as string) || "/curriculum",
        body: content.trim(),
      });
    }
  }

  return <FaqPage items={items} />;
}
