"use client";
import { useState } from "react";
import { Cite } from "@/components/Cite";
import { FAQ } from "@/content/faq";

export function FaqList() {
  const [q, setQ] = useState("");
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hit = (s: string) => words.every((w) => s.toLowerCase().includes(w));
  const groups = FAQ.map((g) => ({ ...g, items: g.items.map((i) => ({ ...i, off: !hit(`${i.q} ${i.a.join(" ")}`) })) }));
  const n = groups.reduce((a, g) => a + g.items.filter((i) => !i.off).length, 0);
  return (
    <>
      <form className="needs-js" role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="vh" htmlFor="faq-q">Search the questions</label>
        <input id="faq-q" className="srch" type="search" placeholder="Search the questions" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
        <p className="vh" role="status">{words.length ? `${n} questions found` : ""}</p>
      </form>
      {!n && <p className="keep">No question matches. Try a shorter word, such as milk, travel or token.</p>}
      {groups.map((g, k) => (
        <section key={g.id} id={g.id} hidden={g.items.every((i) => i.off)}>
          <h2>{g.name}</h2>
          {g.items.map((i, j) => (
            <details key={i.q} open={(!k && !j) || undefined} hidden={i.off}>
              <summary>{i.q}</summary>
              <div>{i.a.map((p) => <p key={p}>{p}</p>)}<Cite facts={i.facts} /></div>
            </details>
          ))}
        </section>
      ))}
    </>
  );
}
