// Takes full-page and first-viewport screenshots at 390px and 1440px.
// Usage: node scripts/screenshots.mjs [baseUrl] [paths,comma,separated]
// Needs a running server (npm run build && npm start) and Chrome or Edge installed.
import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright-core";

const base = process.argv[2] ?? "http://localhost:3100";
const paths = (
  process.argv[3] ?? "/,/projects/codemind-ai,/projects/finance-ops-copilot,/resume"
).split(",");
const outDir = path.join(process.cwd(), "shots");
fs.mkdirSync(outDir, { recursive: true });

const chromePaths = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
];
const executablePath = chromePaths.find((p) => fs.existsSync(p));
if (!executablePath) throw new Error("Chrome or Edge not found");

const sizes = [
  { name: "mobile", width: 390, height: 844, mobile: true },
  { name: "desktop", width: 1440, height: 900, mobile: false },
];
const themes = (process.env.THEMES ?? "dark").split(",");

const browser = await chromium.launch({ executablePath, headless: true });
for (const size of sizes) {
  for (const theme of themes) {
    const ctx = await browser.newContext({
      viewport: { width: size.width, height: size.height },
      deviceScaleFactor: 1,
      isMobile: size.mobile,
      hasTouch: size.mobile,
    });
    await ctx.addInitScript((t) => localStorage.setItem("theme", t), theme);
    const page = await ctx.newPage();
    for (const p of paths) {
      await page.goto(base + p, { waitUntil: "networkidle" });
      await page.waitForTimeout(5200); // let the hero trace finish
      // scroll through so in-view reveals run before the full-page capture
      const h = await page.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < h; y += Math.round(size.height * 0.6)) {
        await page.evaluate((yy) => window.scrollTo(0, yy), y);
        await page.waitForTimeout(160);
      }
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.waitForTimeout(600);
      const slug = p === "/" ? "home" : p.replace(/^\//, "").replace(/\//g, "-");
      const base_ = `${slug}-${size.name}-${theme}`;
      await page.screenshot({ path: path.join(outDir, `${base_}-fold.png`) });
      await page.screenshot({ path: path.join(outDir, `${base_}-full.png`), fullPage: true });
      if (process.env.SECTIONS) {
        const handles = await page.$$("main > section, main > article > section, main > div");
        let i = 0;
        for (const h of handles) {
          await h.scrollIntoViewIfNeeded();
          await page.waitForTimeout(900);
          await h.screenshot({ path: path.join(outDir, `${base_}-s${i++}.png`) });
        }
      }
      console.log("saved", base_);
    }
    await ctx.close();
  }
}
await browser.close();
