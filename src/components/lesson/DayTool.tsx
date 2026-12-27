"use client";
import { useId, useState } from "react";
import { CDC_WINDOW, LAST_DAY, PHASE_TEXT, WHO_WINDOW, phase } from "@/lib/incubation";

const bar = (w: { from: number; to: number }) => ({ left: `${(w.from / LAST_DAY) * 100}%`, width: `${((w.to - w.from) / LAST_DAY) * 100}%` });

export function DayTool() {
  const id = useId();
  const [day, setDay] = useState(0);
  const p = phase(day);
  return (
    <div className="w needs-js">
      <p className="dayn">Day {day}</p>
      <div className="tl" aria-hidden="true">
        <div className="r"><i style={bar(WHO_WINDOW)} /><span style={{ left: bar(WHO_WINDOW).left }}>WHO: 2 to 15</span></div>
        <div className="r b"><i style={bar(CDC_WINDOW)} /><span style={{ left: bar(CDC_WINDOW).left }}>US CDC: 2 to 14</span></div>
      </div>
      <label className="vh" htmlFor={id}>Days since contact</label>
      <input id={id} type="range" min={0} max={LAST_DAY} step={1} value={day} aria-valuetext={`Day ${day}. ${PHASE_TEXT[p]}`} onChange={(e) => setDay(Number(e.target.value))} />
      <div className="rl" aria-hidden="true"><span>Contact</span><span>Day 5</span><span>Day 10</span><span>Day 15</span><span>Day 20</span></div>
      <p className="fb say">{PHASE_TEXT[p]}</p>
      <p className="src">Two health bodies give slightly different ends to the window. Both are shown. If you were close to a MERS patient in the last 14 days, contact a provider even if you feel well.</p>
    </div>
  );
}
