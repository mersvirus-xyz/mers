// The spread model of lesson 5. It is deliberately the simplest one there is.
//   new cases in round n = START x R^n
// Assumptions, shown next to the tool: it starts with 10 patients, everybody infects exactly the average, nobody is immune, and
// nothing is done to stop it. Real outbreaks are uneven and people react. It is a picture of what the number means, not a forecast.

export const START = 10;
export const ROUNDS = 5;
export const R_MIN = 0.3;
export const R_MAX = 3;
export const R_STEP = 0.1;
/** Example inside the 0.45 to 0.98 range that most Middle East studies found. */
export const R_MERS = 0.7;
/** 2.79, the middle value of 12 early studies, rounded to the slider's step. */
export const R_COVID = 2.8;

/** Cases per round, starting group first. Rounded only for display, so rounding never feeds the next round. */
export function rounds(r: number, start = START, n = ROUNDS): number[] {
  if (!Number.isFinite(r) || r < 0) throw new RangeError("R must be zero or more");
  return Array.from({ length: n + 1 }, (_, i) => Math.round(start * r ** i));
}
export const total = (r: number) => rounds(r).reduce((a, b) => a + b, 0);
export function trend(r: number): "fading" | "steady" | "growing" {
  if (Math.abs(r - 1) < 1e-9) return "steady";
  return r < 1 ? "fading" : "growing";
}
