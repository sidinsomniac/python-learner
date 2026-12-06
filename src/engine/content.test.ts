// Content-wide checks that need the game's own scope table: everything a
// player sees or is expected to write uses only syntax taught by that point.
import { load as loadYaml } from "js-yaml";
import { describe, expect, it } from "vitest";
import { lessonsUpTo, outOfScope } from "../mentor/cardCheck";
import { EXERCISES, LESSONS, loadLessonText } from "./content";
import type { ReviewCard } from "./types";

const lessonFiles = import.meta.glob("/content/*/*/lesson.yaml", { query: "?raw", import: "default", eager: true }) as Record<string, string>;
const solutions = import.meta.glob(["/content/*/*/*.solution.py", "!/content/auror/**"], { query: "?raw", import: "default", eager: true }) as Record<string, string>;

const dirOf = (path: string) => path.slice(0, path.lastIndexOf("/") + 1);
const lessonByDir = new Map(Object.entries(lessonFiles).map(([path, raw]) => [dirOf(path), (loadYaml(raw) as { id: string }).id]));

/** The first untaught feature in some code shown at (or written for) a lesson, or null. */
function untaught(code: string, lessonId: string): string | null {
  const card = { id: "x", lessonId, type: "predict", code, why: "" } as ReviewCard;
  return outOfScope(card, lessonsUpTo(lessonId));
}

const fences = (markdown: string) => [...markdown.matchAll(/^```python\n([\s\S]*?)^```\s*$/gm)].map((m) => m[1]);

describe("everything uses only syntax taught so far", () => {
  it("in every reference solution", () => {
    const misses = Object.entries(solutions)
      .map(([path, code]) => [path.replace("/content/", ""), untaught(code, lessonByDir.get(dirOf(path)) ?? "")])
      .filter(([, why]) => why);
    expect(misses).toEqual([]);
  });

  it("in every starter and hint example", () => {
    const misses: string[][] = [];
    for (const e of EXERCISES) {
      const starter = e.type === "divination" ? e.snippet ?? "" : e.starter;
      const why = untaught(starter, e.lessonId);
      if (why) misses.push([e.id, "starter", why]);
      for (const block of fences(e.hints.analogous ?? "")) {
        const hint = untaught(block, e.lessonId);
        if (hint) misses.push([e.id, "analogous hint", hint]);
      }
    }
    expect(misses).toEqual([]);
  });

  it("in every lecture example (a lecture may introduce its own lesson's syntax)", async () => {
    const misses: string[][] = [];
    for (const l of LESSONS) {
      const { lecture } = await loadLessonText(l.id);
      for (const block of fences(lecture)) {
        const why = untaught(block, l.id);
        if (why) misses.push([l.id, why, block.split("\n").find((line) => line.trim()) ?? ""]);
      }
    }
    expect(misses).toEqual([]);
  });
});
