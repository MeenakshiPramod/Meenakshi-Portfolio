// Copy linter. Stand-in for the missing taste-skill copy linter: it enforces the banned-phrase rules in
// the project brief plus common filler. Scans content/*.json and every .tsx file.
// Usage: node scripts/lint-copy.mjs   (exit code 1 when anything is found)
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

const BANNED = [
  "welcome to my portfolio",
  "passionate about",
  "passionate",
  "cutting-edge",
  "cutting edge",
  "leverage",
  "leveraging",
  "seamless",
  "seamlessly",
  "unlock",
  "elevate",
  "game-changer",
  "game changer",
  "game-changing",
  "revolutionize",
  "revolutionary",
  "dive into",
  "deep dive",
  "delve",
  "in today's",
  "ever-evolving",
  "fast-paced",
  "synergy",
  "state-of-the-art",
  "world-class",
  "best-in-class",
  "next-level",
  "innovative solutions",
  "empower",
  "supercharge",
  "harness the power",
  "tapestry",
  "stay ahead of the curve",
  "holistic",
  "thrilled",
  "excited to",
  "take it to the next level",
  "your trusted partner",
  "one-stop",
  "end-to-end solutions",
  "lorem ipsum",
];

const EMOJI = /\p{Extended_Pictographic}/u;
const EM_DASH = /\u2014/;

function walk(dir, exts) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (
      [
        "node_modules",
        ".next",
        "~",
        "references",
        "shots",
        ".git",
        "tests",
        "scripts",
        "docs",
      ].includes(e.name)
    )
      continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(full, exts));
    else if (exts.some((x) => e.name.endsWith(x))) out.push(full);
  }
  return out;
}

const files = [
  ...walk(path.join(root, "content"), [".json"]),
  ...walk(path.join(root, "components"), [".tsx"]),
  ...walk(path.join(root, "app"), [".tsx", ".ts"]),
  ...walk(path.join(root, "lib"), [".ts"]).filter((f) => !f.endsWith("brand.generated.ts")),
];

const hits = [];
for (const file of files) {
  const rel = path.relative(root, file).replace(/\\/g, "/");
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);
  lines.forEach((line, i) => {
    const lower = line.toLowerCase();
    for (const phrase of BANNED) {
      const re = new RegExp(
        `(^|[^a-z])${phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^a-z]|$)`,
        "i",
      );
      if (re.test(lower)) hits.push(`${rel}:${i + 1}  banned phrase "${phrase}"`);
    }
    if (EMOJI.test(line)) hits.push(`${rel}:${i + 1}  emoji (use a real icon)`);
    if (EM_DASH.test(line)) hits.push(`${rel}:${i + 1}  em dash (use a comma, colon or full stop)`);
    // exclamation marks in prose strings: JSX text or JSON values, ignoring code operators
    if (file.endsWith(".json") && /"[^"]*[A-Za-z]!(\s|")/.test(line))
      hits.push(`${rel}:${i + 1}  exclamation mark in copy`);
    if (file.endsWith(".tsx") && />[^<>{}]*[A-Za-z]!\s*</.test(line))
      hits.push(`${rel}:${i + 1}  exclamation mark in copy`);
  });
}

if (hits.length) {
  console.error(`Copy lint found ${hits.length} problem(s):\n` + hits.join("\n"));
  process.exit(1);
}
console.log(`Copy lint clean (${files.length} files).`);
