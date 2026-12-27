"use client";
import Link from "next/link";
import { useState } from "react";
import { LESSON_ART } from "@/config/art";
import { LESSONS } from "@/content/lessons";
import { resetProgress, useProgress } from "@/lib/progress";

const FILTERS = [
  { id: "all", name: "All", slugs: LESSONS.map((l) => l.slug) },
  { id: "virus", name: "The virus", slugs: ["origin", "spread", "symptoms"] },
  { id: "numbers", name: "Numbers", slugs: ["map", "compare"] },
  { id: "well", name: "Staying well", slugs: ["spread", "prevention"] },
];

export function LessonList() {
  const [f, setF] = useState("all");
  const [asked, setAsked] = useState(false);
  const progress = useProgress();
  const show = FILTERS.find((x) => x.id === f)?.slugs ?? [];
  const any = Object.keys(progress).length > 0;
  const done = LESSONS.filter((l) => progress[l.slug]?.done).length;
  return (
    <>
      <div className="filter needs-js" role="group" aria-label="Filter lessons">
        {FILTERS.map((x) => <button key={x.id} type="button" className="seg" aria-pressed={x.id === f} onClick={() => setF(x.id)}>{x.name}</button>)}
      </div>
      <div className="cards">
        {LESSONS.filter((l) => show.includes(l.slug)).map((l) => {
          const p = progress[l.slug];
          return (
            <Link key={l.slug} className="card" href={`/learn/${l.slug}`}>
              <div className="im"><img src={LESSON_ART[l.slug]} alt={l.alt} loading="lazy" width={1440} height={900} /></div>
              <h2>{l.n}. {l.name}</h2>
              <p>{l.lead}</p>
              <span className="go" data-done={p?.done || undefined}>{p?.done ? "Finished, open again" : p && p.step > 0 ? `Continue at step ${p.step + 1}` : "Start lesson"}</span>
            </Link>
          );
        })}
      </div>
      <div className="keep needs-js" role="status">
        {any ? `${done} of ${LESSONS.length} lessons done. ` : ""}Your progress is kept in this browser and sent nowhere.{" "}
        {any && (asked ? (
          <>Erase it? <button type="button" className="txt" onClick={() => { resetProgress(); setAsked(false); }}>Yes, erase my progress</button> <button type="button" className="txt" onClick={() => setAsked(false)}>Keep it</button></>
        ) : <button type="button" className="txt" onClick={() => setAsked(true)}>Erase my progress</button>)}
      </div>
    </>
  );
}
