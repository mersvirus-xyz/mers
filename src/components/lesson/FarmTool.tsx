"use client";
import { useRef, useState } from "react";
import { FARM_VISIT } from "@/content/lessons";

export function FarmTool() {
  const [at, setAt] = useState(0);
  const [said, setSaid] = useState<boolean | null>(null);
  const [good, setGood] = useState(0);
  const next = useRef<HTMLButtonElement>(null);
  const card = useRef<HTMLParagraphElement>(null);
  const end = at >= FARM_VISIT.length;
  const m = FARM_VISIT[Math.min(at, FARM_VISIT.length - 1)];
  const say = (yes: boolean) => {
    setSaid(yes);
    if (yes === m.good) setGood((g) => g + 1);
    requestAnimationFrame(() => next.current?.focus());
  };
  const go = (n: number) => {
    setAt(n);
    setSaid(null);
    if (!n) setGood(0);
    requestAnimationFrame(() => card.current?.focus());
  };
  return (
    <div className="w needs-js">
      <div className="farm">
        <p>{end ? "Visit finished" : `Moment ${at + 1} of ${FARM_VISIT.length}`}</p>
        <p className="q" ref={card} tabIndex={-1}>{end ? `The visit is over. ${good} of your ${FARM_VISIT.length} calls matched the health advice.` : m.text}</p>
        <div className="fb" role="status">{!end && said !== null && <p><b>{said === m.good ? "Good call." : "Think again."}</b> {m.why}</p>}</div>
        {end ? (
          <button type="button" className="btn sm" onClick={() => go(0)}>Visit again</button>
        ) : said === null ? (
          <div className="row">
            <button type="button" className="btn sm" onClick={() => say(true)}>Do it</button>
            <button type="button" className="btn sm ghost" onClick={() => say(false)}>Leave it</button>
          </div>
        ) : (
          <button type="button" ref={next} className="btn sm" onClick={() => go(at + 1)}>{at + 1 < FARM_VISIT.length ? "Next moment" : "Finish the visit"}</button>
        )}
      </div>
    </div>
  );
}
