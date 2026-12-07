"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { QUESTIONS, isComplete, recommend, type Answers } from "@/lib/finder";
import { useI18n } from "@/i18n/I18nProvider";
import { useSiteUI } from "@/components/layout/SiteUI";
import { Button } from "@/components/ui/Button";
import { prefersReducedMotion, scrollToSection } from "@/lib/scroll";
import { trackEvent } from "@/lib/track";
import { ProgressBar } from "./ProgressBar";
import { QuestionCard } from "./QuestionCard";
import { ResultCard } from "./ResultCard";

type Phase = "questions" | "loading" | "result";
interface Saved { answers: Answers; step: number; phase: Phase }

const KEY = "nc-finder";
const TOTAL = QUESTIONS.length;

function load(): Saved | null {
  try {
    const raw = window.sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Saved) : null;
  } catch {
    return null;
  }
}
function save(s: Saved) {
  try { window.sessionStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage unavailable */ }
}

export function PhoneFinder() {
  const { t } = useI18n();
  const { finderRequest, requestSeriesModel } = useSiteUI();
  const [answers, setAnswers] = useState<Answers>({});
  const [step, setStep] = useState(0);
  const [phase, setPhase] = useState<Phase>("questions");
  const headingRef = useRef<HTMLHeadingElement>(null);
  const interacted = useRef(false);
  const started = useRef(false);

  // Restore from sessionStorage.
  useEffect(() => {
    const s = load();
    if (s) {
      setAnswers(s.answers);
      setStep(Math.min(Math.max(0, s.step), TOTAL - 1));
      setPhase(s.phase === "loading" ? (isComplete(s.answers) ? "result" : "questions") : s.phase);
      started.current = Object.keys(s.answers).length > 0;
    }
  }, []);

  useEffect(() => { save({ answers, step, phase }); }, [answers, step, phase]);

  // Move focus to the question / result heading on each change (only after the user interacts).
  useEffect(() => {
    if (!interacted.current || phase === "loading") return;
    headingRef.current?.focus({ preventScroll: true });
  }, [step, phase]);

  // Deep-links from audience panels and other CTAs.
  useEffect(() => {
    if (!finderRequest) return;
    const q1 = finderRequest.value;
    interacted.current = true;
    started.current = Boolean(q1);
    setAnswers(q1 ? { q1 } : {});
    setStep(q1 ? 0 : 0);
    setPhase("questions");
    if (q1) trackEvent("finder_start", { preset: q1 });
    window.setTimeout(() => scrollToSection("find-your-phone", "[data-finder-heading]"), 30);
  }, [finderRequest]);

  const rec = useMemo(() => (isComplete(answers) ? recommend(answers) : null), [answers]);
  const q = QUESTIONS[step];
  const current = answers[q.id];

  function choose(v: string) {
    interacted.current = true;
    if (!started.current) { started.current = true; trackEvent("finder_start", {}); }
    setAnswers((a) => ({ ...a, [q.id]: v }));
  }

  function next() {
    if (!current) return;
    interacted.current = true;
    if (step < TOTAL - 1) { setStep(step + 1); return; }
    setPhase("loading");
    const done = () => {
      setPhase("result");
      const r = isComplete(answers) ? recommend(answers) : null;
      trackEvent("finder_complete", { answers, primary: r?.primary });
    };
    if (prefersReducedMotion()) done();
    else window.setTimeout(done, 600);
  }

  function back() {
    interacted.current = true;
    if (step > 0) setStep(step - 1);
  }

  function startOver() {
    interacted.current = true;
    started.current = false;
    setAnswers({});
    setStep(0);
    setPhase("questions");
  }

  function seeAll() {
    if (rec) requestSeriesModel(rec.primary);
    window.setTimeout(() => scrollToSection("series", `#tab-${rec?.primary}`), 30);
  }

  return (
    <div className="on-dark relative mt-12 rounded-[6px] bg-burgundy p-6 text-white grain grain-dark sm:p-10 lg:mt-16 lg:p-14">
      {phase === "questions" ? (
          <>
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-bold uppercase tracking-[0.12em] text-beige">{t("finder.step", { n: step + 1, total: TOTAL })}</p>
            </div>
            <div className="mt-3"><ProgressBar value={step + 1} max={TOTAL} label={t("finder.step", { n: step + 1, total: TOTAL })} /></div>
            <div className="mt-8">
              <QuestionCard key={q.id} ref={headingRef} qid={q.id} options={q.options} value={current} onChange={choose} onEnter={next} />
            </div>
            <div className="sticky bottom-[calc(80px+env(safe-area-inset-bottom))] -mx-6 mt-8 flex items-center justify-between gap-3 bg-burgundy px-6 py-3 sm:static sm:mx-0 sm:bg-transparent sm:px-0 sm:py-0">
              {step > 0 ? (
                <Button variant="secondaryOnDark" onClick={back} className="min-h-[48px]"><ArrowLeft aria-hidden className="h-4 w-4" />{t("finder.back")}</Button>
              ) : <span />}
              <Button variant="primaryOnDark" onClick={next} disabled={!current} className="min-h-[48px]">
                {step === TOTAL - 1 ? t("finder.see") : t("finder.next")}
                <ArrowRight aria-hidden className="h-4 w-4" />
              </Button>
            </div>
          </>
        ) : null}

      <div aria-live="polite">
        {phase === "loading" ? (
          <div className="flex min-h-[320px] flex-col items-center justify-center gap-5" role="status">
            <span aria-hidden className="h-10 w-10 rounded-full border-2 border-gold/30 border-t-gold [animation:spin-slow_900ms_linear_infinite]" />
            <p className="font-display text-2xl italic text-beige">{t("finder.finding")}</p>
          </div>
        ) : null}

        {phase === "result" && rec ? <ResultCard ref={headingRef} rec={rec} onStartOver={startOver} onSeeAll={seeAll} /> : null}
      </div>
    </div>
  );
}
