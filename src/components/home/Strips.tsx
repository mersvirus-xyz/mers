"use client";
import Link from "next/link";
import { useState } from "react";
import { LESSON_ART } from "@/config/art";
import { LESSONS } from "@/content/lessons";

/** Six pictures side by side. Pointing at one, or tabbing to it, opens it. On touch the first tap opens and the second goes to the lesson. */
export function Strips() {
  const [on, setOn] = useState(0);
  return (
    <div className="strips">
      {LESSONS.map((l, i) => (
        <Link
          key={l.slug}
          className="strip"
          href={`/learn/${l.slug}`}
          data-on={i === on || undefined}
          onPointerEnter={(e) => { if (e.pointerType === "mouse") setOn(i); }}
          onFocus={(e) => { if (e.currentTarget.matches(":focus-visible")) setOn(i); }}
          onClick={(e) => {
            if (window.innerWidth <= 1000 || i === on) return;
            e.preventDefault();
            setOn(i);
          }}
        >
          <img src={LESSON_ART[l.slug]} alt="" loading="lazy" width={1440} height={900} />
          <span className="v" aria-hidden="true">{l.name}</span>
          <span className="full"><b>{l.name}</b><span>{l.lead}</span><i>Open lesson {l.n}</i></span>
        </Link>
      ))}
    </div>
  );
}
