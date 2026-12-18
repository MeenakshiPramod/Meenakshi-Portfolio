// Checks WCAG AA contrast for the design tokens in app/globals.css, in both themes.
// Usage: node scripts/contrast.mjs   (exit code 1 if any text pair is below 4.5:1)
import fs from "node:fs";

const css = fs.readFileSync("app/globals.css", "utf8");

function block(selector) {
  const start = css.indexOf(selector + " {");
  const end = css.indexOf("}", start);
  const body = css.slice(start, end);
  const vars = {};
  for (const m of body.matchAll(/--([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})/g)) vars[m[1]] = m[2];
  return vars;
}

const themes = {
  dark: block(":root"),
  light: { ...block(":root"), ...block(':root[data-theme="light"]') },
};

function lum(hex) {
  const c = [1, 3, 5]
    .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

// [foreground, background, minimum]
const PAIRS = [
  ["text", "bg", 4.5],
  ["muted", "bg", 4.5],
  ["faint", "bg", 4.5],
  ["accent", "bg", 4.5],
  ["ok", "bg", 4.5],
  ["danger", "bg", 4.5],
  ["text", "panel", 4.5],
  ["muted", "panel", 4.5],
  ["faint", "panel", 4.5],
  ["accent", "panel", 4.5],
  ["ok", "panel", 4.5],
  ["accent", "panel-2", 4.5],
  ["ok", "panel-2", 4.5],
  ["danger", "panel", 4.5],
  ["muted", "panel-2", 4.5],
  ["text", "panel-2", 4.5],
  ["faint", "panel-2", 4.5],
  ["on-accent", "accent-fill", 4.5],
  ["accent", "bg", 3], // focus ring and UI lines need 3:1
  ["line-strong", "bg", 3], // control borders need 3:1
];

let failed = false;
for (const [name, vars] of Object.entries(themes)) {
  console.log(`\n${name}`);
  for (const [fg, bg, min] of PAIRS) {
    if (!vars[fg] || !vars[bg]) continue;
    const r = ratio(vars[fg], vars[bg]);
    const ok = r >= min;
    if (!ok) failed = true;
    console.log(
      `  ${ok ? "pass" : "FAIL"}  ${fg.padEnd(12)} on ${bg.padEnd(12)} ${r.toFixed(2)}:1 (needs ${min})`,
    );
  }
}
process.exit(failed ? 1 : 0);
