"use client";
import { useEffect, useId, useRef, useState } from "react";
import { COUNTRIES, COUNTRIES_AS_OF, SAUDI_ID, countryById } from "@/content/countries";
import { longDate } from "@/content/facts";
import { COUNTRY_NOTES } from "@/content/lessons";
import { useStill } from "@/lib/motion";
import { Cite } from "./Cite";

type Shapes = { land: string; countries: { id: string; x: number; y: number; size: number; d: string }[] };
type Box = [x: number, y: number, w: number, h: number];
/** Parts of the drawing, which is 2000 units wide. */
const NEAR: Box = [985, 255, 330, 250];
const WORLD: Box = [60, 40, 1880, 960];
const MOST = countryById(SAUDI_ID)?.cases ?? 1;
const fmt = (n: number) => n.toLocaleString("en-GB");

/** One colour scale from 1 case to the highest total, on a log scale. */
function tone(cases: number) {
  const t = Math.log10(cases) / Math.log10(MOST);
  const stops = [[28, 143, 124], [98, 206, 181], [224, 255, 243]];
  const i = t < 0.6 ? 0 : 1;
  const u = i ? (t - 0.6) / 0.4 : t / 0.6;
  return `rgb(${stops[i].map((v, j) => Math.round(v + (stops[i + 1][j] - v) * u)).join(",")})`;
}

/** The peninsula view when the country is well inside it, else a frame around the country. */
function around({ x, y }: { x: number; y: number }): Box {
  const edge = 25;
  const inside = x > NEAR[0] + edge && x < NEAR[0] + NEAR[2] - edge && y > NEAR[1] + edge && y < NEAR[1] + NEAR[3] - edge;
  return inside ? NEAR : [x - 280, y - 175, 560, 350];
}

export function CountryMap() {
  const id = useId();
  const plate = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const box = useRef<Box>(NEAR);
  const frame = useRef(0);
  /** A country chosen before the outlines arrived. */
  const waiting = useRef("");
  const [shapes, setShapes] = useState<Shapes | null>(null);
  const [picked, setPicked] = useState("");
  const [area, setArea] = useState<"near" | "world" | null>("near");
  const still = useStill();

  /** Shows a part of the drawing. Small countries are dots that keep their size on the screen. */
  const show = (b: Box) => {
    const el = svg.current;
    if (!el) return;
    box.current = b;
    el.setAttribute("viewBox", b.map((n) => n.toFixed(1)).join(" "));
    const unit = 1 / Math.max((el.clientWidth || 700) / b[2], (el.clientHeight || 440) / b[3]);
    el.querySelectorAll("circle").forEach((c) => c.setAttribute("r", ((b[2] > 900 ? 2.6 : 6) * unit).toFixed(2)));
  };
  const fly = (to: Box) => {
    const el = svg.current;
    cancelAnimationFrame(frame.current);
    if (!el) return;
    // The whole world keeps its full width in any frame.
    const h = to[2] / (el.clientWidth / el.clientHeight || 1.6);
    const goal: Box = to === WORLD ? [to[0], to[1] + to[3] / 2 - h / 2, to[2], h] : to;
    if (still) return show(goal);
    const from = box.current;
    const start = performance.now();
    const step = (now: number) => {
      const u = Math.min(1, Math.max(0, (now - start) / 650));
      const e = 1 - (1 - u) ** 3;
      show(from.map((n, i) => n + (goal[i] - n) * e) as Box);
      if (u < 1) frame.current = requestAnimationFrame(step);
    };
    frame.current = requestAnimationFrame(step);
  };

  // The outlines are heavy, so they are fetched from this site when the map comes near the screen.
  useEffect(() => {
    if (!plate.current) return;
    let gone = false;
    const eye = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      eye.disconnect();
      import("@/content/map-shapes.json").then((m) => {
        if (gone) return;
        const c = m.default.countries.find((x) => x.id === waiting.current);
        if (c) {
          box.current = around(c);
          if (box.current !== NEAR) setArea(null);
        }
        setShapes(m.default);
      }, () => {});
    }, { rootMargin: "600px 0px" });
    eye.observe(plate.current);
    return () => {
      gone = true;
      eye.disconnect();
    };
  }, []);
  useEffect(() => {
    if (!shapes || !svg.current) return;
    show(box.current);
    const fit = new ResizeObserver(() => show(box.current));
    fit.observe(svg.current);
    return () => {
      fit.disconnect();
      cancelAnimationFrame(frame.current);
    };
  }, [shapes]);

  const choose = (next: string) => {
    setPicked(next);
    const c = shapes?.countries.find((x) => x.id === next);
    if (!shapes) waiting.current = next;
    if (!c) return;
    const goal = around(c);
    setArea(goal === NEAR ? "near" : null);
    fly(goal);
  };
  const look = (a: "near" | "world") => {
    setArea(a);
    fly(a === "near" ? NEAR : WORLD);
  };

  const chosen = picked ? countryById(picked) : undefined;
  const note = picked ? COUNTRY_NOTES[picked] : undefined;
  const cases = (c: string) => countryById(c)?.cases ?? 1;
  return (
    <div className="map needs-js">
      <div className="plate" ref={plate} data-ready={shapes ? "" : undefined}>
        <svg ref={svg} role="img" aria-label="Map of reported MERS cases by country. Use the list to choose a country." preserveAspectRatio="xMidYMid slice" viewBox={NEAR.join(" ")}>
          {shapes && (
            <>
              <path className="land" d={shapes.land} />
              {shapes.countries.map((c) => <path key={c.id} className="c" data-id={c.id} data-on={c.id === picked || undefined} d={c.d} fill={tone(cases(c.id))} onClick={() => setPicked(c.id)} />)}
              {shapes.countries.filter((c) => c.size < 12).map((c) => <circle key={c.id} className="c dot" data-id={c.id} data-on={c.id === picked || undefined} cx={c.x} cy={c.y} fill={tone(cases(c.id))} onClick={() => setPicked(c.id)} />)}
            </>
          )}
        </svg>
        <div className="ctl">
          <button type="button" className="seg" aria-pressed={area === "near"} onClick={() => look("near")}>Arabian Peninsula</button>
          <button type="button" className="seg" aria-pressed={area === "world"} onClick={() => look("world")}>Whole world</button>
        </div>
        <p className="key"><i />1 case to {fmt(MOST)}, log scale</p>
      </div>
      <div>
        <label htmlFor={id}>Choose a country</label>
        <select className="sel" id={id} value={picked} onChange={(e) => choose(e.target.value)}>
          <option value="">All {COUNTRIES.length} countries</option>
          {[...COUNTRIES].sort((a, b) => a.name.localeCompare(b.name)).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
        <div className="info" role="status">
          <h3>{chosen?.name ?? `All ${COUNTRIES.length} countries`}</h3>
          <b>{fmt(chosen?.cases ?? COUNTRIES.reduce((a, c) => a + c.cases, 0))}</b>
          <p>reported {chosen?.cases === 1 ? "case" : "cases"}. {chosen ? note?.text : "Choose a country to see its total."}</p>
          {note && <Cite facts={note.facts} />}
        </div>
      </div>
    </div>
  );
}
export const MapNote = () => <>Totals since 2012, as of {longDate(COUNTRIES_AS_OF)}. Outlines are simplified and express no opinion on borders.</>;

/** Every country as a list with bars, for anyone who prefers reading to pointing. */
export const Rank = () => (
  <ol className="rank">
    {COUNTRIES.map((c) => <li key={c.id}><span>{c.name}</span><i style={{ width: `${(c.cases / MOST) * 100}%` }} /><span>{fmt(c.cases)}</span></li>)}
  </ol>
);
