"use client";
import { useId, useState } from "react";
import type { Option } from "@/content/lessons";

/** One question. Every option has its own explanation, right or wrong. A wrong answer can be tried again. */
export function Quiz({ title, options, onAnswered }: { title: string; options: Option[]; onAnswered: () => void }) {
  const name = useId();
  const [pick, setPick] = useState<number | null>(null);
  const [checked, setChecked] = useState<number | null>(null);
  const result = checked === null ? null : options[checked];
  const [, lead, rest] = result?.why.match(/^(Right\.|Not quite\.) (.*)$/) ?? [];
  return (
    <>
      <form
        className="quiz needs-js"
        onSubmit={(e) => {
          e.preventDefault();
          if (pick === null) return;
          setChecked(pick);
          onAnswered();
        }}
      >
        <fieldset className="opts">
          <legend className="vh">{title}</legend>
          {options.map((o, i) => (
            <label key={o.text} className="opt" data-state={checked === i ? (o.ok ? "right" : "wrong") : undefined}>
              <input type="radio" name={name} checked={pick === i} onChange={() => { setPick(i); setChecked(null); }} />
              <span>{o.text}</span>
            </label>
          ))}
        </fieldset>
        <div className="fb" role="status" data-state={result ? (result.ok ? "right" : "wrong") : undefined}>{result && <p><b>{lead}</b> {rest}</p>}</div>
        <button className="btn sm" type="submit" disabled={pick === null || checked === pick}>Check my answer</button>
      </form>
      <ul className="no-js plain">
        {options.map((o) => <li key={o.text}><b>{o.text}</b> {o.why}</li>)}
      </ul>
    </>
  );
}
