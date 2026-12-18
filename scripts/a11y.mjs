// Runs axe-core (WCAG 2.x A and AA rules) on key pages, in both themes and at mobile and desktop widths.
// Usage: node scripts/a11y.mjs [baseUrl]   Needs a running server and Chrome or Edge.
import fs from "node:fs";
import { createRequire } from "node:module";
import { chromium } from "playwright-core";

const require = createRequire(import.meta.url);
const axeSource = fs.readFileSync(require.resolve("axe-core/axe.min.js"), "utf8");
const base = process.argv[2] ?? "http://localhost:3100";
const paths = [
  "/",
  "/projects/codemind-ai",
  "/projects/finance-ops-copilot",
  "/projects/defender",
  "/resume",
];

const exe = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].find((p) => fs.existsSync(p));
const browser = await chromium.launch({ executablePath: exe, headless: true });
let total = 0;

for (const theme of ["dark", "light"]) {
  for (const [label, viewport] of [
    ["mobile", { width: 390, height: 844 }],
    ["desktop", { width: 1440, height: 900 }],
  ]) {
    const ctx = await browser.newContext({ viewport });
    await ctx.addInitScript((t) => localStorage.setItem("theme", t), theme);
    const page = await ctx.newPage();
    for (const p of paths) {
      await page.goto(base + p, { waitUntil: "networkidle" });
      await page.waitForTimeout(5000);
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < h; y += 500) {
        await page.evaluate((yy) => window.scrollTo(0, yy), y);
        await page.waitForTimeout(80);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(900);
      await page.evaluate(axeSource);
      const result = await page.evaluate(() =>
        axe.run(document, {
          runOnly: {
            type: "tag",
            values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"],
          },
        }),
      );
      for (const v of result.violations) {
        total += v.nodes.length;
        console.log(`[${theme} ${label}] ${p}  ${v.id} (${v.impact}): ${v.help}`);
        for (const n of v.nodes.slice(0, 3))
          console.log(`    ${n.target.join(" ")}  ${n.failureSummary?.split("\n")[1] ?? ""}`);
      }
    }
    await ctx.close();
  }
}
await browser.close();
console.log(total === 0 ? "axe: no violations" : `axe: ${total} violating node(s)`);
process.exit(total === 0 ? 0 : 1);
