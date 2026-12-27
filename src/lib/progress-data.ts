export type Progress = Record<string, { step: number; done: boolean }>;
/** Guards against damaged or foreign data in the browser's storage. */
export const isProgress = (v: unknown): v is Progress =>
  typeof v === "object" &&
  v !== null &&
  !Array.isArray(v) &&
  Object.values(v).every((x) => typeof x === "object" && x !== null && Number.isInteger((x as { step: unknown }).step) && typeof (x as { done: unknown }).done === "boolean");
