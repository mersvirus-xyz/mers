import { Rank } from "@/components/CountryMap";
import { COUNTRIES } from "@/content/countries";
import { ANIMALS, ANIMAL_GROUPS, COUNTRY_NOTES, FARM_VISIT, WARD_STEPS, type WidgetId } from "@/content/lessons";
import { PHASE_TEXT } from "@/lib/incubation";
import { R_COVID, R_MERS, rounds } from "@/lib/spread";
import { Assumptions } from "./SpreadTool";

/** Every country in a list, for anyone who prefers reading to pointing. */
const CountryTable = () => (
  <details className="fold">
    <summary>All {COUNTRIES.length} countries as a list</summary>
    <Rank />
  </details>
);

/** What each hands-on part teaches, in words. Shown when JavaScript is off. */
export function Plain({ widget }: { widget: WidgetId }) {
  switch (widget) {
    case "sort-animals":
      return <ul className="no-js plain">{ANIMALS.map((a) => <li key={a.id}><b>{ANIMAL_GROUPS.find((g) => g.id === a.group)?.name}:</b> {a.why}</li>)}</ul>;
    case "ward-steps":
      return <ul className="no-js plain">{WARD_STEPS.map((s) => <li key={s.id}><b>{s.name}.</b> {s.note}</li>)}</ul>;
    case "day-slider":
      return <ul className="no-js plain"><li><b>Days 0 and 1.</b> {PHASE_TEXT.early}</li><li><b>Days 2 to 15 (WHO), 2 to 14 (US CDC).</b> {PHASE_TEXT.window}</li><li><b>Day 5.</b> {PHASE_TEXT.middle}</li><li><b>Later.</b> {PHASE_TEXT.late}</li></ul>;
    case "map":
      return <><CountryTable /><ul className="no-js plain">{Object.entries(COUNTRY_NOTES).map(([id, n]) => <li key={id}><b>{COUNTRIES.find((c) => c.id === id)?.name}.</b> {n.text}</li>)}</ul></>;
    case "spread":
      return <div className="no-js"><ul className="plain"><li><b>R of {R_MERS}:</b> {rounds(R_MERS).join(", ")} cases, round by round. The chain fades.</li><li><b>R of {R_COVID}:</b> {rounds(R_COVID).join(", ")} cases, round by round. The outbreak grows.</li></ul><Assumptions /></div>;
    case "farm-visit":
      return <ul className="no-js plain">{FARM_VISIT.map((f) => <li key={f.text}><b>{f.text}</b> {f.why}</li>)}</ul>;
  }
}
