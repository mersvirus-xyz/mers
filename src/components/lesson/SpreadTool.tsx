"use client";
import { useEffect, useId, useRef, useState } from "react";
import { R_COVID, R_MAX, R_MERS, R_MIN, R_STEP, ROUNDS, START, rounds, total, trend } from "@/lib/spread";

const TREND = { fading: "Each round is smaller. The chain fades.", steady: "Every round has the same size.", growing: "Each round is larger. The outbreak grows." };
const fmt = (n: number) => n.toLocaleString("en-GB");

export function SpreadTool() {
  const id = useId();
  const ref = useRef<HTMLCanvasElement>(null);
  const [r, setR] = useState(R_MERS);
  const counts = rounds(r);

  useEffect(() => {
    const c = ref.current;
    const x = c?.getContext("2d");
    if (!c || !x) return;
    const paint = () => {
      const w = c.clientWidth;
      const h = c.clientHeight;
      const d = Math.min(window.devicePixelRatio || 1, 2.5);
      if (!w || !h) return;
      c.width = Math.round(w * d);
      c.height = Math.round(h * d);
      x.scale(d, d);
      const list = rounds(r);
      const col = w / list.length;
      const gap = Math.min(col * 0.075, Math.min(col * 0.47, h * 0.44) / Math.sqrt(Math.max(...list)));
      // Each round is a disc of dots, one dot for one person.
      list.forEach((n, i) => {
        x.fillStyle = i % 2 ? "#62ceb5" : "#a5f2da";
        x.beginPath();
        const size = Math.max(0.6, gap * 0.62);
        for (let k = 0; k < n; k++) {
          const d = gap * Math.sqrt(k + 0.5);
          const px = col * (i + 0.5) + d * Math.cos(k * 2.39996);
          const py = h / 2 + d * Math.sin(k * 2.39996);
          x.moveTo(px + size, py);
          x.arc(px, py, size, 0, 7);
        }
        x.fill();
      });
    };
    paint();
    const fit = new ResizeObserver(paint);
    fit.observe(c);
    return () => fit.disconnect();
  }, [r]);

  const near = (v: number) => Math.abs(r - v) < 1e-9;
  return (
    <div className="w mod needs-js">
      <div className="chips">
        <button type="button" className="chip" aria-pressed={near(R_MERS)} onClick={() => setR(R_MERS)}>MERS example, {R_MERS}</button>
        <button type="button" className="chip" aria-pressed={near(R_COVID)} onClick={() => setR(R_COVID)}>Early COVID-19, {R_COVID}</button>
      </div>
      <label htmlFor={id}><b>One patient infects {r.toFixed(1)} others on average</b></label>
      <input id={id} type="range" min={R_MIN} max={R_MAX} step={R_STEP} value={r} onChange={(e) => setR(Math.round(Number(e.target.value) * 10) / 10)} />
      <canvas ref={ref} aria-hidden="true" />
      <ol className="cn" aria-label="New cases in each round">
        {counts.map((n, i) => <li key={i}><b>{fmt(n)}</b>{i ? `Round ${i}` : "Start"}</li>)}
      </ol>
      <p className="fb say" role="status"><b>{fmt(total(r))} people in total after {ROUNDS} rounds.</b> {TREND[trend(r)]}</p>
      <Assumptions />
    </div>
  );
}
export const Assumptions = () => (
  <p className="src">A simple model, not a forecast. It starts with {START} patients, everyone infects exactly the average, nobody is immune and nothing is done to stop it. {R_MERS} is an example from inside the range of most Middle East studies.</p>
);
