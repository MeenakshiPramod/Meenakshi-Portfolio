import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = process.cwd();

function run(script: string, cwd = root) {
  try {
    const out = execFileSync("node", [path.join(root, "scripts", script)], {
      cwd,
      encoding: "utf8",
      stdio: "pipe",
    });
    return { code: 0, out };
  } catch (e) {
    const err = e as { status: number; stderr: string; stdout: string };
    return { code: err.status, out: `${err.stdout}${err.stderr}` };
  }
}

function fixture(files: Record<string, string>) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "slop-"));
  for (const [name, text] of Object.entries(files)) {
    const full = path.join(dir, name);
    fs.mkdirSync(path.dirname(full), { recursive: true });
    fs.writeFileSync(full, text);
  }
  return dir;
}

describe("copy linter", () => {
  it("passes on the real site content", () => {
    const r = run("lint-copy.mjs");
    expect(r.out).toContain("Copy lint clean");
    expect(r.code).toBe(0);
  });

  it("catches banned filler phrases, emoji, em dashes and exclamation marks", () => {
    const dir = fixture({
      "content/bad.json": JSON.stringify(
        {
          a: "Welcome to my portfolio",
          b: "I am passionate about cutting-edge AI",
          c: "We leverage seamless tools",
          d: "Great work \u2014 really",
          e: "Hello \u{1F680} there",
          f: "Amazing!",
        },
        null,
        2,
      ),
    });
    fs.mkdirSync(path.join(dir, "components"));
    fs.mkdirSync(path.join(dir, "app"));
    fs.mkdirSync(path.join(dir, "lib"));
    const r = run("lint-copy.mjs", dir);
    expect(r.code).toBe(1);
    for (const needle of [
      "welcome to my portfolio",
      "passionate",
      "cutting-edge",
      "leverage",
      "seamless",
      "em dash",
      "emoji",
      "exclamation",
    ]) {
      expect(r.out.toLowerCase(), needle).toContain(needle);
    }
  });
});

describe("anti-slop scan", () => {
  it("passes on the real site", () => {
    const r = run("check-slop.mjs");
    expect(r.out).toContain("Anti-slop scan clean");
    expect(r.code).toBe(0);
  });

  it("catches gradients, glass, purple, skill bars and three-card rows", () => {
    const dir = fixture({
      "app/globals.css":
        ".a { background: linear-gradient(red, blue); backdrop-filter: blur(8px); color: #8b5cf6; }",
      "components/x.tsx": `export const X = () => <div className="grid-cols-3 bg-clip-text"><div role="progressbar" /><img src="a.png" /></div>;`,
    });
    const r = run("check-slop.mjs", dir);
    expect(r.code).toBe(1);
    for (const needle of [
      "gradient",
      "glassmorphism",
      "purple",
      "skill bar",
      "three-column",
      "gradient text",
      "image tag",
    ]) {
      expect(r.out, needle).toContain(needle);
    }
  });
});

describe("contrast", () => {
  it("meets WCAG AA for every token pair in both themes", () => {
    const r = run("contrast.mjs");
    expect(r.out).not.toContain("FAIL");
    expect(r.code).toBe(0);
  });
});
