import { describe, expect, it } from "vitest";
import { recommend, score, type Answers } from "./finder";

const base: Required<Answers> = { q1: "first", q2: "everyday", q3: "any", q4: "no", q5: "m1" };

describe("budget is a hard constraint", () => {
  (["b1", "b2", "b3", "b4", "b5"] as const).forEach((b, i) => {
    it(`${b} → Model ${i + 1}`, () => {
      // deliberately pull the other way with every other answer
      const r = recommend({ q1: "upgrade", q2: "work", q3: b, q4: "yes", q5: i === 4 ? "m1" : "m5" });
      expect(r.primary).toBe(`model-${i + 1}`);
      expect(r.alternatives.map((x) => x.model)).not.toContain(r.primary);
    });
  });
});

describe("not sure → scoring", () => {
  it("scores match the rules", () => {
    expect(score({ q1: "feature", q2: "mix", q4: "more", q5: "m4" })).toEqual({
      "model-1": 2, "model-2": 2, "model-3": 3, "model-4": 4, "model-5": 1,
    });
  });
  it("first-time + everyday + simple start → Model 1", () => {
    // M1 = 2+1+3 = 6, M2 = 2+2 = 4
    expect(recommend(base).primary).toBe("model-1");
  });
  it("ties go to the lower-priced model", () => {
    // upgrade + everyday + yes + m2 → M2 = 2+3 = 5, M5 = 1+4 = 5 → tie → Model 2
    const r = recommend({ q1: "upgrade", q2: "everyday", q3: "any", q4: "yes", q5: "m2" });
    expect(r.scores?.["model-2"]).toBe(r.scores?.["model-5"]);
    expect(r.primary).toBe("model-2");
  });
  it("NXTPAPER interest pushes Model 5", () => {
    expect(recommend({ q1: "upgrade", q2: "work", q3: "any", q4: "yes", q5: "m5" }).primary).toBe("model-5");
  });
});

describe("alternatives", () => {
  it("max two, no duplicates, never the primary, with price notes", () => {
    const r = recommend({ q1: "first", q2: "everyday", q3: "b1", q4: "yes", q5: "m3" });
    expect(r.primary).toBe("model-1");
    expect(r.alternatives).toEqual([
      { model: "model-3", priceNote: "above" },
      { model: "model-5", priceNote: "above" },
    ]);
  });
  it("within range when the alternative starts below the chosen band", () => {
    const r = recommend({ q1: "upgrade", q2: "work", q3: "b4", q4: "no", q5: "m2" });
    expect(r.alternatives).toEqual([{ model: "model-2", priceNote: "within" }]);
  });
  it("not sure → fills with next-highest scores", () => {
    const r = recommend(base);
    expect(r.alternatives).toHaveLength(2);
    expect(r.alternatives[0].model).toBe("model-2");
    expect(r.alternatives.every((a) => a.priceNote === "none")).toBe(true);
  });
  it("explanations are 2–4 lines", () => {
    const r = recommend(base);
    expect(r.reasons.length).toBeGreaterThanOrEqual(2);
    expect(r.reasons.length).toBeLessThanOrEqual(4);
  });
});
