"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import poster from "@/art/particle.webp";
import { FIRST_LESSON } from "@/config/nav";
import { afterLoad } from "@/lib/after-load";
import { useStill } from "@/lib/motion";

/** Same place and size as .hero-art in globals.css. */
const place = (w: number, h: number) => {
  if (w > 760) return { x: w * 0.735, y: h * 0.505, r: Math.min(h * 0.305, w * 0.19) };
  const r = Math.min(w * 0.36, 180);
  return { x: w * 0.62, y: h - r * 0.92, r };
};

/** The page opens with a picture of the particle. When the browser is idle, the live one takes its place and can be turned. */
export function Hero() {
  const hero = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const still = useStill();
  const calm = useRef(still);
  const [on, setOn] = useState(false);
  useEffect(() => { calm.current = still; }, [still]);

  useEffect(() => {
    let stop: (() => void) | undefined;
    let gone = false;
    const cancel = afterLoad(async () => {
      try {
        const V = await import("@/three/virion");
        if (gone || !hero.current || !canvas.current || !V.canDraw()) return;
        stop = V.mount(canvas.current, { hit: hero.current, place, tilt: { x: 0.42, z: -0.22 }, spin: 0.14, settle: true, still: () => calm.current, onLost: () => setOn(false) });
        setOn(true);
      } catch {
        // The picture stays.
      }
    });
    return () => {
      gone = true;
      cancel();
      stop?.();
    };
  }, []);

  return (
    <section className="hero" ref={hero} data-gl={on ? "on" : undefined}>
      <div className="hero-bg" />
      <div className="hero-art"><img src={poster.src} alt="" width={900} height={900} /></div>
      <canvas ref={canvas} role="img" aria-label="A virus particle, round, with club-shaped spikes standing out from its surface." />
      <div className="wrap hero-in">
        <h1>The virus behind MERS, seen up close</h1>
        <p>Six short, sourced lessons on where it comes from, how it spreads and how to lower the risk. Free, with no account.</p>
        <div className="row">
          <Link className="btn" href={FIRST_LESSON}>Start lesson 1</Link>
          <Link className="btn ghost" href="/sources">Check the sources</Link>
        </div>
      </div>
      <p className="hero-note"><b>Drag the particle to turn it. </b>Illustration, not to scale. Colours are made up.</p>
    </section>
  );
}
