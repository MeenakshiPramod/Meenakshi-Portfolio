// Interactive smoke test against a running server: node scripts/smoke.mjs [baseUrl]
// Checks theme toggle, mobile menu, skills inspector and the contact form states.
import fs from "node:fs";
import { chromium } from "playwright-core";

const base = process.argv[2] ?? "http://localhost:3100";
const chrome = [
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
].find((p) => fs.existsSync(p));

const results = [];
const check = (name, ok, detail = "") => {
  results.push(ok);
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}${detail ? `  (${detail})` : ""}`);
};

const browser = await chromium.launch({ executablePath: chrome });

// Desktop
{
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  // The test provokes a 422 (empty form) and a 503 (Resend not configured) on purpose.
  page.on(
    "console",
    (m) => m.type() === "error" && !/status of (422|503)/.test(m.text()) && errors.push(m.text()),
  );
  page.on("pageerror", (e) => errors.push(String(e)));
  await page.goto(base);

  const theme = () => page.evaluate(() => document.documentElement.dataset.theme);
  const before = await theme();
  await page
    .getByRole("button", { name: /theme|light|dark/i })
    .first()
    .click();
  const after = await theme();
  check("theme toggle flips", before !== after, `${before} -> ${after}`);
  await page.reload();
  check("theme persists after reload", (await theme()) === after);

  // Skills inspector: click a tile, expect "where I used it" detail.
  await page.locator("#skills").scrollIntoViewIfNeeded();
  const tile = page.locator("#skills [aria-pressed]").first();
  await tile.click();
  const pressed = await tile.getAttribute("aria-pressed").catch(() => null);
  const skillsText = await page.locator("#skills").innerText();
  check(
    "skills inspector shows usage detail",
    /used|where|AccuMate|Aristotle|CodeMind|DEFENDER|Geojit|ISRO/i.test(skillsText),
    `aria-pressed=${pressed}`,
  );

  // Contact form: empty submit shows field errors.
  await page.locator("#contact form").scrollIntoViewIfNeeded();
  await page.locator("#contact form button[type=submit]").click();
  await page.waitForTimeout(500);
  const formText = await page.locator("#contact form").innerText();
  check(
    "empty submit shows validation messages",
    /required|enter|valid|short|least/i.test(formText),
  );

  // Valid submit without Resend configured: clear not-configured message.
  await page.locator("#contact form input[name=name]").fill("Test Person");
  await page.locator("#contact form input[name=email]").fill("test@example.com");
  await page.locator("#contact form textarea").fill("This is a test message with enough length.");
  await page.locator("#contact form button[type=submit]").click();
  await page.waitForTimeout(1500);
  const after2 = await page.locator("#contact form").innerText();
  check(
    "valid submit gives a clear result message",
    /not configured|set up|sent|thanks|email me/i.test(after2),
    after2.replace(/\s+/g, " ").slice(-140),
  );

  // Skill tabs: switch group with the arrow keys and see its skills.
  const tab1 = page.locator('#skills [role="tab"]').first();
  await tab1.focus();
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(500);
  const secondSelected = await page
    .locator('#skills [role="tab"]')
    .nth(1)
    .getAttribute("aria-selected");
  check("skill tabs move with the arrow keys", secondSelected === "true");

  // Command palette: Ctrl+K opens it, typing filters, Enter goes to the case study.
  await page.goto(base);
  await page.keyboard.press("Control+k");
  const dialogOpen = await page.locator("dialog.palette").evaluate((d) => d.open);
  check("Ctrl+K opens the command palette", dialogOpen);
  await page.keyboard.type("defender");
  const optionCount = await page.locator('dialog.palette [role="option"]').count();
  check("palette filters results", optionCount >= 1 && optionCount < 6, `${optionCount} option(s)`);
  await page.keyboard.press("Enter");
  await page.waitForURL(/\/projects\/defender/, { timeout: 5000 }).catch(() => {});
  check(
    "palette Enter opens the case study",
    page.url().includes("/projects/defender"),
    page.url(),
  );

  // Keyboard: Tab reaches the skip link first.
  await page.goto(base);
  await page.keyboard.press("Tab");
  const first = await page.evaluate(() => document.activeElement?.textContent?.trim());
  check("first Tab stop is the skip link", /skip/i.test(first ?? ""), first);

  check("no console errors on desktop", errors.length === 0, errors.slice(0, 2).join(" | "));
  await page.close();
}

// Mobile menu
{
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await page.goto(base);
  const burger = page.getByRole("button", { name: /menu/i }).first();
  await burger.click();
  const open = await page.locator("#mobile-nav").isVisible();
  check("mobile menu opens", open);
  await page.locator("#mobile-nav a", { hasText: "Skills" }).first().click();
  await page.waitForTimeout(400);
  const hidden = !(await page.locator("#mobile-nav").isVisible());
  check("mobile menu closes after choosing a link", hidden);
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  check("no horizontal scroll at 390px", !overflow);
  await page.close();
}

await browser.close();
process.exit(results.every(Boolean) ? 0 : 1);
