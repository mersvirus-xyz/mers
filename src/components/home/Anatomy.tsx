"use client";
import { useEffect, useRef, useState } from "react";
import open from "@/art/particle-open.webp";
import shut from "@/art/particle.webp";
import { Cite } from "@/components/Cite";
import { ANATOMY } from "@/content/anatomy";
import { afterLoad } from "@/lib/after-load";
import { useStill } from "@/lib/motion";

/** Same place and size as .stage-art in globals.css. */
const place = (w: number, h: number) => (w > 760 ? { x: w * 0.67, y: h * 0.52, r: Math.min(h * 0.31, w * 0.2) } : { x: w * 0.5, y: h * 0.4, r: Math.min(w * 0.31, h * 0.185) });
const LAST = ANATOMY.length - 1;

/** Scrolling opens the particle. Without 3D or JavaScript all four parts are listed beside a picture of the opened particle. */
export function Anatomy() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const still = useStill();
  const calm = useRef(still);
  const [at, setAt] = useState(0);
  const [gl, setGl] = useState<"on" | "off" | undefined>();
  useEffect(() => { calm.current = still; }, [still]);

  useEffect(() => {
    const el = root.current;
    if (!el || gl === "off") return;
    const read = () => {
      const r = el.getBoundingClientRect();
      const p = Math.max(0, Math.min(0.9999, -r.top / (r.height - window.innerHeight)));
      setAt(Math.floor(p * ANATOMY.length));
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, [gl]);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    let eye: IntersectionObserver | undefined;
    const start = async () => {
      try {
        const V = await import("@/three/virion");
        const el = root.current;
        const label = pin.current;
        if (gone || !el || !stage.current || !canvas.current || !label) return;
        if (!V.canDraw()) return setGl("off");
        const line = label.querySelector("line")!;
        const dot = label.querySelector("circle")!;
        const tag = label.querySelector("span")!;
        const spots = { spike: V.anchor.spike(), envelope: V.anchor.envelope(), rna: V.anchor.rna() };
        let index = -1;
        stop = V.mount(canvas.current, {
          inside: true,
          hit: stage.current,
          place,
          tilt: { x: 0, z: 0 },
          spin: 0,
          still: () => calm.current,
          onLost: () => setGl("off"),
          step: (v, dt) => {
            const r = el.getBoundingClientRect();
            const p = Math.max(0, Math.min(0.9999, -r.top / (r.height - window.innerHeight))) * ANATOMY.length;
            const i = Math.floor(p);
            if (i !== index) {
              index = i;
              v.dirty = true;
            }
            const from = ANATOMY[i].cut;
            const to = ANATOMY[Math.min(i + 1, LAST)].cut;
            const u = Math.max(0, (p - i - 0.55) / 0.45);
            const goal = from + (to - from) * u * u * (3 - 2 * u);
            const ease = calm.current ? 1 : Math.min(1, dt * 7);
            v.cut = Math.abs(goal - v.cut) < 1e-4 ? goal : v.cut + (goal - v.cut) * ease;
            if (!v.drag) {
              const back = calm.current ? 1 : dt * 0.9;
              v.ry = Math.abs(v.ry) < 1e-4 ? 0 : v.ry * (1 - back);
              v.rx = Math.abs(v.rx) < 1e-4 ? 0 : v.rx * (1 - back);
            }
          },
          onFrame: (v) => {
            const a = ANATOMY[Math.max(0, index)];
            const q = v.project(a.at === "edge" ? V.anchor.edge(v.cut) : spots[a.at]);
            const small = v.width <= 760;
            const ready = a.at === "rna" ? v.cut > 0.75 : a.at === "edge" ? v.cut > 0.35 : v.cut < 0.3;
            label.toggleAttribute("data-inside", a.at === "rna");
            label.style.opacity = ready && q.depth > -0.15 * v.size ? "1" : "0";
            if (tag.textContent !== a.label) tag.textContent = a.label;
            const x = Math.min(v.width - tag.offsetWidth - 14, small ? q.x + 24 : Math.max(q.x + 60, v.width * 0.67 + Math.min(v.height * 0.31, v.width * 0.2) * 1.12));
            const y = Math.max(small ? 150 : 110, q.y - (small ? 70 : 110));
            const set = (e: Element, o: Record<string, number>) => Object.entries(o).forEach(([k, n]) => e.setAttribute(k, n.toFixed(1)));
            set(dot, { cx: q.x, cy: q.y });
            set(line, { x1: q.x, y1: q.y, x2: x + 18, y2: y });
            tag.style.left = `${x}px`;
            tag.style.top = `${y}px`;
          },
        });
        setGl("on");
      } catch {
        if (!gone) setGl("off");
      }
    };
    // Built only when the section is one screen away.
    const cancel = afterLoad(() => {
      if (!root.current) return;
      eye = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        eye?.disconnect();
        void start();
      }, { rootMargin: "100% 0px" });
      eye.observe(root.current);
    });
    return () => {
      gone = true;
      cancel();
      eye?.disconnect();
      stop?.();
    };
  }, []);

  const go = (i: number) => {
    const el = root.current;
    if (!el || gl === "off") return;
    const r = el.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + r.top + ((r.height - window.innerHeight) * (i + 0.25)) / ANATOMY.length, behavior: calm.current ? "auto" : "smooth" });
  };
  return (
    <section className="anat" ref={root} data-gl={gl} aria-labelledby="anat-h">
      <div className="stage" ref={stage}>
        <div className="stage-art">
          <img className="shut" src={shut.src} alt="" loading="lazy" width={900} height={900} />
          <img className="open" src={open.src} alt="The particle with its shell cut open. A coiled strand lies inside." loading="lazy" width={900} height={900} />
        </div>
        <canvas ref={canvas} role="img" aria-label="The virus particle, opening as you scroll to show its shell and the RNA inside." />
        <div className="pin" ref={pin} aria-hidden="true" style={{ opacity: 0 }}><svg><line /><circle r="4.5" /></svg><span /></div>
        <div className="wrap anat-in">
          <h2 id="anat-h">Open the particle</h2>
          <ol>
            {ANATOMY.map((a, i) => (
              <li key={a.title} data-on={i === at || undefined}>
                <button type="button" aria-current={i === at ? "step" : undefined} onClick={() => go(i)}>{a.title}</button>
                <div><div><p>{a.text}</p><Cite facts={a.facts} /></div></div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
