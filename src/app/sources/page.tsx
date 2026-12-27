import type { Metadata } from "next";
import { CareNote } from "@/components/CareNote";
import { Shell } from "@/components/Shell";
import { FACTS_CHECKED_ON } from "@/config/brand";
import { FACTS, SOURCES, longDate, type Fact, type SourceId } from "@/content/facts";

export const metadata: Metadata = { title: "Sources", description: "Where every figure and health statement on this site comes from, with dates.", alternates: { canonical: "/sources" } };

const DIFFER = [
  { t: "Days until symptoms start", d: "WHO gives 2 to 15 days, the US CDC 2 to 14. Lesson 3 shows both." },
  { t: "How many people one patient infects", d: "Most Middle East studies say 0.45 to 0.98. One comparison table lists 2.6. Lesson 5 names both." },
  { t: "Share of reported cases that died", d: "WHO says about 37%. The US CDC says 35%, and one 2021 comparison table says 32.1%. All count reported cases, and WHO says its share is probably too high." },
  { t: "Spread before symptoms", d: "One comparison table says this was not seen in MERS. WHO says it is unknown whether infected people without symptoms pass it on." },
];

export default function Sources() {
  const facts = Object.entries(FACTS) as [string, Fact][];
  return (
    <Shell>
      <div className="page wrap">
        <div className="top">
          <h1>Where it all comes from</h1>
          <p>Every figure has a date and an address. The words on this site are ours, the facts are theirs. Health facts were last checked on {longDate(FACTS_CHECKED_ON)}.</p>
        </div>
        <section className="srcs" aria-label="Sources">
          {(Object.keys(SOURCES) as SourceId[]).map((id) => {
            const s = SOURCES[id];
            return (
              <a key={id} id={id} className="s" href={s.url} rel="noopener">
                <span>{s.publisher}</span>
                <div><h3>{s.title}</h3><p>{s.use}</p></div>
                <span>{longDate(s.date)}</span>
              </a>
            );
          })}
        </section>
        <section className="sec">
          <h2>Where sources disagree</h2>
          <div className="dis">{DIFFER.map((x) => <div key={x.t}><h3>{x.t}</h3><p>{x.d}</p></div>)}</div>
        </section>
        <section className="sec" id="ledger">
          <h2>All figures and statements</h2>
          <div className="led">
            {facts.map(([id, x]) => (
              <div key={id}>
                <b>{x.value}</b>
                <p>{x.claim}</p>
                <p className="src"><a href={SOURCES[x.source].url} rel="noopener">{SOURCES[x.source].publisher}</a>, {x.place}. As of {longDate(x.asOf)}.</p>
              </div>
            ))}
          </div>
          <p className="keep">Country totals: WHO MERS dashboard, data.who.int, CC BY 4.0, rearranged into a table and a map. WHO does not endorse this site. Map outlines: Natural Earth, simplified.</p>
        </section>
      </div>
      <CareNote />
    </Shell>
  );
}
