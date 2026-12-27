"use client";
import { useSyncExternalStore } from "react";
import { browserStore } from "./store";

const isChoice = (v: unknown): v is "auto" | "still" | "move" => v === "auto" || v === "still" || v === "move";
const choice = browserStore<"auto" | "still" | "move">("mers-motion", "auto", isChoice);
const QUERY = "(prefers-reduced-motion: reduce)";
const onSystem = (l: () => void) => {
  const m = window.matchMedia(QUERY);
  m.addEventListener("change", l);
  return () => m.removeEventListener("change", l);
};

/** True when drawings must hold still: the visitor asked for it here, or the system asks for less motion. */
export function useStill() {
  const c = choice.useValue();
  const system = useSyncExternalStore(onSystem, () => window.matchMedia(QUERY).matches, () => false);
  return c === "still" || (c === "auto" && system);
}
export const setStill = (still: boolean) => choice.set(still ? "still" : "move");
