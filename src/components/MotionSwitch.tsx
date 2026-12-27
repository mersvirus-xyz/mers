"use client";
import { useEffect } from "react";
import { setStill, useStill } from "@/lib/motion";

/** Stops everything that moves by itself: the turning particle and the running links in lesson 2. */
export function MotionSwitch() {
  const still = useStill();
  useEffect(() => {
    document.documentElement.toggleAttribute("data-still", still);
  }, [still]);
  return <button type="button" className="motion needs-js" aria-pressed={still} onClick={() => setStill(!still)}>{still ? "Motion is paused" : "Pause motion"}</button>;
}
