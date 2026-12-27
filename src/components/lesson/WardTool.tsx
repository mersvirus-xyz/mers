"use client";
import { useState } from "react";
import { WARD_STEPS } from "@/content/lessons";
import { NO_STEPS, wardLinks, type WardSteps } from "@/lib/ward-links";

const NAMES = { neighbour: "to the first neighbour", nurse: "to the nurse", next: "from the nurse to the second neighbour" } as const;
const LINES = { neighbour: "M262 215L148 215", nurse: "M330 191L420 119", next: "M482 118L588 192" } as const;
const PEOPLE = [
  { x: 300, y: 215, name: "Ill patient", ill: true },
  { x: 110, y: 215, name: "First neighbour", ill: false },
  { x: 450, y: 95, name: "Nurse", ill: false },
  { x: 620, y: 215, name: "Second neighbour", ill: false },
];

export function WardTool() {
  const [steps, setSteps] = useState<WardSteps>(NO_STEPS);
  const links = wardLinks(steps);
  const open = (Object.keys(links) as (keyof typeof links)[]).filter((k) => links[k]);
  return (
    <div className="w ward needs-js">
      <svg viewBox="0 0 720 330" role="img" aria-label="An ill patient linked to a first neighbour and to a nurse, and the nurse linked to a second neighbour.">
        <defs>
          <linearGradient id="ward-ill" x2="1" y2="1"><stop stopColor="#35c9a2" /><stop offset="1" stopColor="#007a5c" /></linearGradient>
          <linearGradient id="ward-well" x2="1" y2="1"><stop stopColor="#8db8ec" /><stop offset="1" stopColor="#2f6fb4" /></linearGradient>
        </defs>
        <path className="bk" d="M300 215L110 215M300 215L450 95M450 95L620 215" fill="none" />
        {(Object.keys(LINES) as (keyof typeof LINES)[]).map((k) => <path key={k} className="lk" d={LINES[k]} data-off={!links[k] || undefined} />)}
        {PEOPLE.map((p) => (
          <g key={p.name}>
            <circle cx={p.x} cy={p.y} r="38" fill={`url(#${p.ill ? "ward-ill" : "ward-well"})`} />
            <circle cx={p.x} cy={p.y - 9} r="10" fill="#fff" />
            <path d={`M${p.x - 19} ${p.y + 20}a19 17 0 0 1 38 0z`} fill="#fff" />
            <text x={p.x} y={p.y + 66} textAnchor="middle">{p.name}</text>
          </g>
        ))}
      </svg>
      {WARD_STEPS.map((s) => (
        <button key={s.id} type="button" className="sw" role="switch" aria-checked={steps[s.id]} onClick={() => setSteps((v) => ({ ...v, [s.id]: !v[s.id] }))}>
          <i aria-hidden="true" />
          <span><b>{s.name}</b><small>{s.note}</small></span>
        </button>
      ))}
      <p className="fb say" role="status">
        <b>Open links: {open.length} of 3.</b> {open.length ? `${open.map((k) => NAMES[k]).join(", ").replace(/^./, (c) => c.toUpperCase())}.` : "Every link in this diagram is cut."}
      </p>
      <p className="src">The diagram shows the idea. It does not measure how well each step works.</p>
    </div>
  );
}
