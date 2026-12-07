/**
 * Phone Finder — pure recommendation logic (no React, no DOM).
 * Implements the rules in the brief exactly; covered by finder.test.ts.
 */
import { models, type ModelId } from "@/config/models";

export type Q1 = "first" | "feature" | "upgrade";
export type Q2 = "everyday" | "mix" | "work";
export type Q3 = "b1" | "b2" | "b3" | "b4" | "b5" | "any";
export type Q4 = "yes" | "more" | "no";
export type Q5 = "m1" | "m2" | "m3" | "m4" | "m5";

export interface Answers {
  q1?: Q1;
  q2?: Q2;
  q3?: Q3;
  q4?: Q4;
  q5?: Q5;
}

export type QuestionId = keyof Answers;

export const QUESTIONS: { id: QuestionId; options: string[] }[] = [
  { id: "q1", options: ["first", "feature", "upgrade"] },
  { id: "q2", options: ["everyday", "mix", "work"] },
  { id: "q3", options: ["b1", "b2", "b3", "b4", "b5", "any"] },
  { id: "q4", options: ["yes", "more", "no"] },
  { id: "q5", options: ["m1", "m2", "m3", "m4", "m5"] },
];

/** A translatable explanation line: dictionary key + interpolation params. */
export interface Reason {
  key: string;
  params?: Record<string, string>;
}

export interface Alternative {
  model: ModelId;
  /** "above" | "within" relative to the chosen band, or "none" when budget was "not sure". */
  priceNote: "above" | "within" | "none";
}

export interface Recommendation {
  primary: ModelId;
  alternatives: Alternative[];
  reasons: Reason[];
  scores: Record<ModelId, number> | null;
}

const idOf = (n: number) => `model-${n}` as ModelId;
const nOf = (id: ModelId) => Number(id.slice(-1));
const bandToModel = (q3: Q3): ModelId | null => (q3 === "any" ? null : idOf(Number(q3.slice(1))));
const q5ToModel = (q5: Q5): ModelId => idOf(Number(q5.slice(1)));

export function isComplete(a: Answers): a is Required<Answers> {
  return QUESTIONS.every((q) => a[q.id] !== undefined);
}

export function score(a: Answers): Record<ModelId, number> {
  const s = [0, 0, 0, 0, 0, 0]; // 1-indexed
  if (a.q1 === "first" || a.q1 === "feature") { s[1] += 2; s[2] += 2; s[3] += 1; }
  else if (a.q1 === "upgrade") { s[3] += 1; s[4] += 1; s[5] += 1; }
  if (a.q2 === "everyday") { s[1] += 1; s[2] += 2; s[3] += 1; }
  else if (a.q2 === "mix") { s[3] += 2; s[4] += 1; }
  else if (a.q2 === "work") { s[4] += 2; s[5] += 1; s[3] += 1; }
  if (a.q4 === "yes") s[5] += 4;
  else if (a.q4 === "more") s[5] += 1;
  if (a.q5) s[Number(a.q5.slice(1))] += 3;
  return { "model-1": s[1], "model-2": s[2], "model-3": s[3], "model-4": s[4], "model-5": s[5] };
}

/** Models sorted by score desc; ties go to the lower-priced (lower-numbered) model. */
function ranked(scores: Record<ModelId, number>): ModelId[] {
  return (Object.keys(scores) as ModelId[]).sort((x, y) => scores[y] - scores[x] || nOf(x) - nOf(y));
}

export function recommend(a: Required<Answers>): Recommendation {
  const byBudget = bandToModel(a.q3);
  const scores = byBudget ? null : score(a);
  const order = scores ? ranked(scores) : [];
  const primary: ModelId = byBudget ?? order[0];

  // Alternatives
  const alts: ModelId[] = [];
  const push = (m: ModelId) => { if (m !== primary && !alts.includes(m) && alts.length < 2) alts.push(m); };
  push(q5ToModel(a.q5));
  if (a.q4 === "yes") push("model-5");
  if (!byBudget) order.slice(1).forEach(push);

  const chosenBand = byBudget ? models[nOf(byBudget) - 1].band : null;
  const alternatives: Alternative[] = alts.map((m) => {
    if (!chosenBand) return { model: m, priceNote: "none" };
    const start = models[nOf(m) - 1].startingAt;
    return { model: m, priceNote: start > chosenBand[1] ? "above" : "within" };
  });

  return { primary, alternatives, reasons: explain(a, primary), scores };
}

/** 2–4 plain-language lines tied to the actual answers. No superlatives, no hardware claims. */
export function explain(a: Required<Answers>, primary: ModelId): Reason[] {
  const p = models[nOf(primary) - 1];
  const name = p.name;
  const role = p.rolePhrase;
  const out: Reason[] = [];

  if (a.q1 === "first" || a.q1 === "feature") {
    out.push({ key: p.n <= 2 ? "why.first.entry" : "why.first.other", params: { model: name, role } });
  } else {
    out.push({ key: "why.upgrade", params: { model: name, role } });
  }

  if (a.q3 === "any") {
    out.push({ key: "why.budget.any", params: { model: name, price: p.startingAt.toLocaleString("en-IN") } });
  } else {
    out.push({ key: "why.budget.band", params: { band: `₹${p.band[0].toLocaleString("en-IN")}–₹${p.band[1].toLocaleString("en-IN")}` } });
  }

  const q5Model = q5ToModel(a.q5);
  if (q5Model === primary) {
    out.push({ key: `why.q5.match.${a.q5}`, params: { model: name, role } });
  } else {
    out.push({ key: `why.q5.other.${a.q5}`, params: { model: models[nOf(q5Model) - 1].name } });
  }

  if (a.q4 === "yes" || a.q4 === "more") {
    out.push({ key: primary === "model-5" ? "why.nxt.primary" : "why.nxt.alt" });
  } else if (a.q2 && out.length < 4) {
    out.push({ key: `why.q2.${a.q2}` });
  }
  return out.slice(0, 4);
}
