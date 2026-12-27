"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Cite } from "@/components/Cite";
import { LESSON_ART } from "@/config/art";
import type { Lesson, WidgetId } from "@/content/lessons";
import { saveStep, useProgress } from "@/lib/progress";
import { DayTool } from "./DayTool";
import { FarmTool } from "./FarmTool";
import { MapTool } from "./MapTool";
import { Plain } from "./Plain";
import { Quiz } from "./Quiz";
import { SortAnimals } from "./SortAnimals";
import { SpreadTool } from "./SpreadTool";
import { WardTool } from "./WardTool";

const TOOLS: Record<WidgetId, () => React.ReactNode> = {
  "sort-animals": () => <SortAnimals />,
  "ward-steps": () => <WardTool />,
  "day-slider": () => <DayTool />,
  map: () => <MapTool />,
  spread: () => <SpreadTool />,
  "farm-visit": () => <FarmTool />,
};
/** Part of the picture shown at each step, so that it moves along with the lesson. */
const CROP = ["50% 50%", "30% 60%", "72% 40%", "20% 50%", "80% 60%", "50% 50%"];

type Props = { lesson: Lesson; next: { slug: string; name: string } | null };

/** One step at a time with JavaScript, the whole lesson as a page without it. */
export function Player({ lesson, next }: Props) {
  const last = lesson.steps.length;
  const [at, setAt] = useState(0);
  const [answered, setAnswered] = useState<Record<number, boolean>>({});
  const saved = useProgress()[lesson.slug];
  const moved = useRef(false);
  const root = useRef<HTMLDivElement>(null);

  const go = (n: number) => {
    moved.current = true;
    setAt(n);
    saveStep(lesson.slug, n, n === last);
  };
  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo({ top: 0 });
    root.current?.querySelector<HTMLElement>(`[data-step="${at}"] h2`)?.focus({ preventScroll: true });
  }, [at]);

  const step = lesson.steps[at];
  const waiting = step?.kind === "quiz" && !answered[at];
  const resume = at === 0 && saved && saved.step > 0 && saved.step < last ? saved.step : 0;

  return (
    <div className="pl" ref={root} data-wide={(step?.kind === "do" && step.widget === "map") || undefined}>
      <div className="side">
        <img src={LESSON_ART[lesson.slug]} alt={lesson.alt} width={1440} height={900} style={{ objectPosition: CROP[at] }} />
        <p>{lesson.caption}. Illustration, not to scale.</p>
      </div>
      <header className="bar">
        <Link href="/learn">Close<span className="vh"> the lesson and see all lessons</span></Link>
        <div className="pg needs-js" role="progressbar" aria-label="Progress in this lesson" aria-valuemin={1} aria-valuemax={last + 1} aria-valuenow={at + 1} aria-valuetext={`Step ${at + 1} of ${last + 1}`}>
          {Array.from({ length: last + 1 }, (_, i) => <i key={i} data-on={i <= at || undefined} />)}
        </div>
        <span className="needs-js" aria-hidden="true">{at + 1} of {last + 1}</span>
      </header>

      <div className="body">
        <h1 className="t">Lesson {lesson.n}: {lesson.title}</h1>
        {resume > 0 && <p className="resume needs-js">You were on step {resume + 1} last time. <button type="button" className="txt" onClick={() => go(resume)}>Pick up there</button></p>}

        {lesson.steps.map((s, i) => (
          <section key={s.title} className="step" data-step={i} data-active={i === at || undefined} aria-labelledby={`step-${i}`}>
            <h2 id={`step-${i}`} tabIndex={-1}>{s.title}</h2>
            {s.kind !== "quiz" && s.body.map((p) => <p key={p}>{p}</p>)}
            {s.kind === "do" && <>{TOOLS[s.widget]()}<Plain widget={s.widget} /></>}
            {s.kind === "quiz" && <Quiz title={s.title} options={s.options} onAnswered={() => setAnswered((a) => ({ ...a, [i]: true }))} />}
            <Cite facts={s.facts} />
          </section>
        ))}
        <section className="step" data-step={last} data-active={at === last || undefined} aria-labelledby={`step-${last}`}>
          <h2 id={`step-${last}`} tabIndex={-1}>Take these with you</h2>
          <ul className="take">{lesson.recap.map((r) => <li key={r}>{r}</li>)}</ul>
          <div className="row">
            {next ? <Link className="btn" href={`/learn/${next.slug}`}>Next: {next.name}</Link> : <Link className="btn" href="/learn">See all lessons</Link>}
            <Link className="btn ghost" href="/sources">Check the sources</Link>
          </div>
        </section>
      </div>

      <div className="ft needs-js">
        <button type="button" className="btn sm ghost" disabled={at === 0} onClick={() => go(at - 1)}>Back</button>
        {at < last && <button type="button" className="btn sm" onClick={() => go(at + 1)}>{waiting ? "Skip this question" : "Continue"}</button>}
      </div>
    </div>
  );
}
