/**
 * Puts the generated pictures from IMAGE_PROMPTS.md into the lessons.
 *   npm run images:check   lists missing pictures, wrong shapes and lesson lines that no longer match
 *   npm run images:apply   updates the lessons, only for pictures that exist
 */
import fs from "fs";
import path from "path";

interface Entry {
  id: string;
  lesson: string | null;
  file: string;
  replaces: string | null;
  insertAfter: string | null;
  tag: string | null;
}

// Old lesson pictures to take out. `after` waits until that new picture is in the lesson.
const REMOVE: { lesson: string; src: string; after?: string }[] = [
  {
    lesson: "content/track-0/module-4/seed-phrases-ux.mdx",
    src: "/images/track-0/seed_phrase_vs_embedded_wallet_1780493021596.png",
    after: "/images/track-0/same-words-same-keys.png",
  },
  { lesson: "content/track-0/module-1/trust-problem.mdx", src: "/images/chapters/trust-ledger.jpg" },
  { lesson: "content/track-2/module-1/connecting-metamask-to-react.mdx", src: "/images/chapters/ai-agent-web3.jpg" },
];

const root = process.cwd();
const apply = process.argv.includes("--apply");
const entries: Entry[] = JSON.parse(
  fs.readFileSync(path.join(root, "scripts/lesson-images.json"), "utf8")
);

function imageShape(file: string): number | null {
  const buf = fs.readFileSync(file);
  if (buf.length > 24 && buf.readUInt32BE(0) === 0x89504e47) {
    return buf.readUInt32BE(16) / buf.readUInt32BE(20);
  }
  return null;
}

/** The whole <LessonImage ... /> tag that uses this src. */
function findTag(text: string, src: string): string | null {
  const tags = text.match(/<LessonImage\b[\s\S]*?\/>/g) ?? [];
  const hits = tags.filter((t) => t.includes(`"${src}"`));
  return hits.length === 1 ? hits[0] : null;
}

const missing: string[] = [];
const problems: string[] = [];
let done = 0;
let changed = 0;

function update(lesson: string, edit: (text: string) => string | null, label: string) {
  const file = path.join(root, lesson);
  const raw = fs.readFileSync(file, "utf8");
  const crlf = raw.includes("\r\n");
  const next = edit(raw.replace(/\r\n/g, "\n"));
  if (next === null) {
    problems.push(`${label}: the place in ${lesson} no longer matches`);
    return;
  }
  if (apply) {
    fs.writeFileSync(file, crlf ? next.replace(/\n/g, "\r\n") : next);
    changed++;
  }
}

for (const e of entries) {
  const image = path.join(root, e.file);
  const exists = fs.existsSync(image);
  if (!exists) {
    missing.push(`${e.id}  ${e.file}`);
  } else {
    const shape = imageShape(image);
    const wanted = e.lesson ? 16 / 9 : 1;
    if (shape === null) problems.push(`${e.id}: ${e.file} is not a real PNG`);
    else if (Math.abs(shape - wanted) > 0.06) problems.push(`${e.id}: ${e.file} has the wrong shape`);
  }

  if (!e.lesson || !e.tag) continue; // the project card is changed by hand
  const src = "/" + e.file.replace(/^public\//, "");
  const text = fs.readFileSync(path.join(root, e.lesson), "utf8");
  if (text.includes(`"${src}"`)) {
    done++;
    continue;
  }
  if (apply && !exists) continue;

  update(
    e.lesson,
    (t) => {
      if (e.replaces) {
        const old = findTag(t, e.replaces);
        return old ? t.split(old).join(e.tag!) : null;
      }
      const parts = t.split(e.insertAfter!);
      if (parts.length !== 2 || !/^[ \t]*(\n|$)/.test(parts[1])) return null;
      return `${parts[0]}${e.insertAfter}\n\n${e.tag}\n${parts[1].replace(/^[ \t]*\n?/, "\n").replace(/^\n{2,}/, "\n")}`;
    },
    e.id
  );
}

for (const r of REMOVE) {
  const text = fs.readFileSync(path.join(root, r.lesson), "utf8");
  if (!text.includes(r.src) || (r.after && !text.includes(r.after))) continue;
  update(
    r.lesson,
    (t) => {
      const old = findTag(t, r.src);
      return old ? t.split(old).join("").replace(/\n{3,}/g, "\n\n") : null;
    },
    "remove"
  );
}

console.log(`${entries.length - missing.length} of ${entries.length} pictures exist, ${done} already in a lesson.`);
if (apply) console.log(`${changed} lesson edits made.`);
if (missing.length) console.log(`\nMissing:\n  ${missing.join("\n  ")}`);
if (problems.length) {
  console.log(`\nProblems:\n  ${problems.join("\n  ")}`);
  process.exitCode = 1;
}
