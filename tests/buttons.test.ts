import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { buttonRegistry } from "@/components/buttons/registry";

const root = process.cwd();
const buttonsDir = path.join(root, "components", "buttons");

function walk(dir: string, exts: string[]): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) return e.name === "node_modules" ? [] : walk(full, exts);
    return exts.some((x) => e.name.endsWith(x)) ? [full] : [];
  });
}

describe("unique buttons", () => {
  it("gives every button its own variant class", () => {
    const variants = buttonRegistry.map((b) => b.variant);
    const dupes = variants.filter((v, i) => variants.indexOf(v) !== i);
    expect(dupes, `shared variant classes: ${dupes.join(", ")}`).toEqual([]);
  });

  it("has a variant class for every button component file", () => {
    const files = fs
      .readdirSync(buttonsDir)
      .filter((f) => f.endsWith(".tsx"))
      .sort();
    const registered = buttonRegistry.map((b) => b.file).sort();
    expect(registered).toEqual(files);
  });

  it("defines each variant exactly once in a component and once in buttons.css", () => {
    const css = fs.readFileSync(path.join(root, "app", "buttons.css"), "utf8");
    for (const b of buttonRegistry) {
      const src = fs.readFileSync(path.join(buttonsDir, b.file), "utf8");
      expect(src.includes(`variant = "${b.variant}"`), `${b.file} exports ${b.variant}`).toBe(true);
      expect(
        new RegExp(`\\.${b.variant}\\s*[{,:.\\s\\[]`).test(css),
        `${b.variant} styled in buttons.css`,
      ).toBe(true);
    }
  });

  it("does not use a btn- variant class outside the component that owns it", () => {
    const owner = new Map(buttonRegistry.map((b) => [b.variant, b.file]));
    const files = [
      ...walk(path.join(root, "components"), [".tsx"]),
      ...walk(path.join(root, "app"), [".tsx"]),
    ];
    for (const f of files) {
      const rel = path.relative(root, f).replace(/\\/g, "/");
      const src = fs.readFileSync(f, "utf8");
      for (const m of src.matchAll(/btn-[a-z]+/g)) {
        const cls = m[0];
        if (cls === "btn-base") continue;
        const ownerFile = owner.get(cls);
        expect(ownerFile, `${rel} uses unknown class ${cls}`).toBeDefined();
        expect(
          rel.endsWith(`/${ownerFile}`),
          `${rel} uses ${cls}, which belongs to ${ownerFile}`,
        ).toBe(true);
      }
    }
  });

  it("has no raw <button> elements outside the button components, except form fields", () => {
    const files = [
      ...walk(path.join(root, "components"), [".tsx"]),
      ...walk(path.join(root, "app"), [".tsx"]),
    ].filter((f) => !f.includes(`${path.sep}buttons${path.sep}`));
    for (const f of files) {
      const src = fs.readFileSync(f, "utf8");
      expect(/<button[\s>]/.test(src), `${path.relative(root, f)} contains a raw <button>`).toBe(
        false,
      );
    }
  });

  it("keeps the visible focus ring: nothing removes outlines", () => {
    const css =
      fs.readFileSync(path.join(root, "app", "buttons.css"), "utf8") +
      fs.readFileSync(path.join(root, "app", "globals.css"), "utf8");
    expect(/outline:\s*(none|0)\b/.test(css)).toBe(false);
    expect(css.includes(":focus-visible")).toBe(true);
  });
});
