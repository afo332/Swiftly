import { describe, expect, it } from "vitest";
import { allLessons, courses } from "./courses";

describe("course data", () => {
  it("contains unique lesson ids across all paths", () => {
    const ids = allLessons.map((lesson) => lesson.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("contains at least one correct answer in every quiz", () => {
    for (const lesson of allLessons) {
      expect(lesson.quiz.options.filter((option) => option.correct)).toHaveLength(1);
    }
  });

  it("uses a valid path id for every lesson", () => {
    const pathIds = new Set(courses.map((path) => path.id));
    for (const lesson of allLessons) {
      expect(pathIds.has(lesson.pathId)).toBe(true);
    }
  });
});
