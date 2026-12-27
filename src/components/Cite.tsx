import { FACTS, SOURCES, longDate, type FactId, type SourceId } from "@/content/facts";

const SHORT: Record<SourceId, string> = {
  "who-china": "WHO outbreak notice",
  "who-tagve": "WHO expert group statement",
  "cdc-about": "US CDC, about MERS",
  "who-facts": "WHO fact sheet",
  "who-qa": "WHO questions and answers",
  "who-dash": "WHO dashboard",
  "who-2025": "WHO global update",
  "cdc-hcp": "US CDC",
  "park-2018": "Park and others",
  "liu-2020": "Liu and others",
  "chen-2021": "Chen and others",
  "nhs-breath": "NHS",
  "li-2019": "Li and others",
  "durai-2015": "Durai and others",
  "skariyachan-2019": "Skariyachan and others",
};
/** Sources behind a piece of text, each with its date. */
export function Cite({ facts, className = "" }: { facts: readonly FactId[]; className?: string }) {
  const ids = [...new Set(facts.map((f) => FACTS[f].source))];
  if (!ids.length) return null;
  return (
    <p className={`src ${className}`.trim()}>
      <span>Source{ids.length > 1 ? "s" : ""}: </span>
      {ids.map((id, i) => (
        <span key={id}>
          {i > 0 && "; "}
          <a href={SOURCES[id].url} rel="noopener">{SHORT[id]}</a>, {longDate(SOURCES[id].date)}
        </span>
      ))}
    </p>
  );
}
