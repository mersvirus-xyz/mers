// Days from contact to first symptoms, as given by two health bodies (see content/facts.ts: incubation, incubation-cdc).
export const WHO_WINDOW = { from: 2, to: 15, middle: 5 } as const;
export const CDC_WINDOW = { from: 2, to: 14, middle: 5 } as const;
export const LAST_DAY = 20;

export type DayPhase = "early" | "window" | "middle" | "late";
export function phase(day: number): DayPhase {
  if (day < WHO_WINDOW.from) return "early";
  if (day === WHO_WINDOW.middle) return "middle";
  return day <= WHO_WINDOW.to ? "window" : "late";
}
/** Said on every day of the slider, so that no day reads as an all-clear. */
const ILL = "If you feel ill, contact a health-care provider, whatever the day.";
export const PHASE_TEXT: Record<DayPhase, string> = {
  early: `Before the usual window. Feeling well now says nothing yet. ${ILL}`,
  window: `Inside the usual window. Symptoms can start on a day like this. ${ILL}`,
  middle: `The middle value. About half of the people who fall ill notice symptoms by now, the other half later. ${ILL}`,
  late: `Past the usual window, but WHO notes longer times in people with weakened immunity. ${ILL}`,
};
