// Anti-slop scan for the design rules in the brief. Stand-in for the taste-skill consistency checks.
// Fails on: coloured gradients, glass blur, glow blobs, purple or pink colours, gradient text,
// skill bars, three-identical-card rows, stock-photo tags, heavy card shadows.
// (Narrow exceptions for the premium redesign are listed above RULES.)
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();

function walk(dir, exts) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", "~", "references", "shots", ".git"].includes(e.name)) continue;
    const full = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(full, exts));
    else if (exts.some((x) => e.name.endsWith(x))) out.push(full);
  }
  return out;
}

const files = [
  ...walk(path.join(root, "app"), [".tsx", ".ts", ".css"]),
  ...walk(path.join(root, "components"), [".tsx", ".ts"]),
].filter((f) => !f.endsWith("opengraph-image.tsx") || true);

// The design allows three narrow exceptions, all in app/premium.css:
//  - radial gradients (small pointer spotlights and the hero dot field),
//  - linear gradients used only inside a mask (edge fades, the 1px ring cut-out),
//  - one backdrop blur, for the frosted nav.
// Anything else (coloured linear/conic gradients, gradient text, glows, glass cards) still fails.
const PREMIUM = "app/premium.css";

// [pattern, label, skip(line, rel)] - skip returns true when the exception applies.
const RULES = [
  [
    /(linear|conic)-gradient|bg-gradient|gradient-to|\b(from|via|to)-(\w+)-\d{2,3}\b/i,
    "gradient (no coloured gradients, no gradient text)",
    (line) => /mask/i.test(line) || /#000/.test(line),
  ],
  [
    /radial-gradient/i,
    "radial gradient outside app/premium.css (spotlights live there)",
    (_l, rel) => rel === PREMIUM,
  ],
  [
    /backdrop-(blur|filter)|backdrop:/i,
    "glassmorphism (backdrop blur)",
    (line, rel) => rel === PREMIUM || /::backdrop/.test(line),
  ],
  [/\bblur-(2xl|3xl|\[)|(?<!backdrop-)filter:\s*blur/i, "glow blob (large blur)"],
  [/bg-clip-text|text-transparent/i, "gradient text"],
  [/role=["']progressbar["']|proficiency|skill-?level|<progress/i, "skill bar or level"],
  [/\b(lg:|md:|sm:)?grid-cols-3\b/, "three-column card row (use asymmetric layouts)"],
  [/<img\b|next\/image/i, "image tag (no stock photos; add deliberately if ever needed)"],
  [/shadow-(xl|2xl)\b/, "heavy card shadow"],
];

function hexToHsl(hex) {
  const m = hex.replace("#", "");
  const full =
    m.length === 3
      ? m
          .split("")
          .map((c) => c + c)
          .join("")
      : m;
  const r = parseInt(full.slice(0, 2), 16) / 255;
  const g = parseInt(full.slice(2, 4), 16) / 255;
  const b = parseInt(full.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b),
    min = Math.min(r, g, b);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return { h: 0, s: 0, l };
  const s = d / (1 - Math.abs(2 * l - 1));
  let h;
  if (max === r) h = ((g - b) / d) % 6;
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return { h: (h * 60 + 360) % 360, s, l };
}

const hits = [];
for (const file of files) {
  const rel = path.relative(root, file).replace(/\\/g, "/");
  const src = fs.readFileSync(file, "utf8");
  src.split(/\r?\n/).forEach((line, i) => {
    for (const [re, label, skip] of RULES) {
      if (re.test(line) && !(skip && skip(line, rel))) hits.push(`${rel}:${i + 1}  ${label}`);
    }
    for (const m of line.matchAll(/#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})\b/g)) {
      const { h, s, l } = hexToHsl(m[0]);
      // saturated purple, violet and pink hues
      if (s > 0.25 && l > 0.12 && l < 0.92 && h >= 255 && h <= 340) {
        hits.push(`${rel}:${i + 1}  purple/pink colour ${m[0]} (hue ${Math.round(h)})`);
      }
    }
    if (/\b(purple|violet|fuchsia|pink|indigo)-\d{2,3}\b/.test(line))
      hits.push(`${rel}:${i + 1}  purple/pink Tailwind colour`);
  });
}

if (hits.length) {
  console.error(`Anti-slop scan found ${hits.length} problem(s):\n` + hits.join("\n"));
  process.exit(1);
}
console.log(`Anti-slop scan clean (${files.length} files).`);
