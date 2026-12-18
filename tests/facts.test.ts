import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { loadContent } from "@/lib/content";

/**
 * Guards against invented numbers: every figure that appears in the site content must also
 * appear in the resume source. The reference folder is local only (it is gitignored), so the
 * test is skipped where it is not present, for example in CI.
 */
const resumePath = path.join(process.cwd(), "references", "main (1).tex");
const hasResume = fs.existsSync(resumePath);

function numbersIn(text: string): string[] {
  return (text.match(/\d+(?:[.,]\d+)?/g) ?? []).map((n) => n.replace(",", ""));
}

describe.skipIf(!hasResume)("facts match the resume", () => {
  const resume = hasResume ? fs.readFileSync(resumePath, "utf8") : "";
  const resumeNumbers = new Set(numbersIn(resume));
  const content = loadContent();

  // Words like "four" or "2" in structural copy are not facts. Only check prose from the content files.
  const prose: Record<string, string> = {
    site: JSON.stringify(content.site),
    experience: JSON.stringify(content.experience),
    projects: JSON.stringify(content.projects),
    education: JSON.stringify(content.education),
    values: JSON.stringify(content.values),
    skills: JSON.stringify(content.skills),
  };

  for (const [name, text] of Object.entries(prose)) {
    it(`every number in ${name} content appears in the resume`, () => {
      // strip URLs and ids that contain digits
      const cleaned = text
        .replace(/https?:\/\/[^"\s]+/g, "")
        .replace(/"(?:id|slug|start|end|order|col|row)":\s*"?[^,}"]*"?/g, "");
      const bad = numbersIn(cleaned).filter((n) => !resumeNumbers.has(n));
      expect(bad, `numbers not found in resume: ${bad.join(", ")}`).toEqual([]);
    });
  }

  it("keeps the headline numbers exact", () => {
    const text = JSON.stringify(content);
    for (const fact of ["80%", "60%", "9.97", "14+", "150 to 200 ms", "4 to 6 FPS"]) {
      expect(text.includes(fact), fact).toBe(true);
    }
  });
});
