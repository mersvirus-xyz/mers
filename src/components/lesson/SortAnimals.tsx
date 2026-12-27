"use client";
import { useRef, useState } from "react";
import { ANIMALS, ANIMAL_GROUPS, type AnimalGroup, type AnimalId } from "@/content/lessons";

/** Drag an animal onto a group, or press the animal and then the group. */
export function SortAnimals() {
  const [placed, setPlaced] = useState<Partial<Record<AnimalId, AnimalGroup>>>({});
  const [held, setHeld] = useState<AnimalId | null>(null);
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const [over, setOver] = useState<AnimalGroup | null>(null);
  const drag = useRef<{ x: number; y: number; moved: boolean; id: AnimalId } | null>(null);
  const root = useRef<HTMLDivElement>(null);

  const left = ANIMALS.filter((a) => !placed[a.id]);
  const place = (id: AnimalId, group: AnimalGroup) => {
    const a = ANIMALS.find((x) => x.id === id);
    if (!a) return;
    if (a.group === group) {
      setPlaced((p) => ({ ...p, [id]: group }));
      setNote({ ok: true, text: `${a.name}: right. ${a.why}` });
      // The pressed button is gone, so keep the keyboard on the next animal.
      const next = left.find((x) => x.id !== id);
      requestAnimationFrame(() => root.current?.querySelector<HTMLElement>(next ? `[data-animal="${next.id}"]` : "[data-again]")?.focus());
    } else setNote({ ok: false, text: `${a.name}: not that group. Try another one.` });
    setHeld(null);
  };
  const groupAt = (x: number, y: number) => document.elementsFromPoint(x, y).map((e) => (e as HTMLElement).closest?.<HTMLElement>("[data-group]")?.dataset.group).find(Boolean) as AnimalGroup | undefined;
  const clear = (el: HTMLElement) => {
    el.style.transform = "";
    el.removeAttribute("data-drag");
    setOver(null);
  };

  return (
    <div className="w needs-js" ref={root}>
      <div className="chips" aria-label="Animals to sort" role="group">
        {left.map((a) => (
          <button
            key={a.id}
            type="button"
            className="chip"
            data-animal={a.id}
            aria-pressed={held === a.id}
            onClick={() => {
              if (drag.current?.moved) { drag.current = null; return; }
              setHeld(held === a.id ? null : a.id);
            }}
            onPointerDown={(e) => {
              if (e.button !== 0) return;
              drag.current = { x: e.clientX, y: e.clientY, moved: false, id: a.id };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onPointerMove={(e) => {
              const d = drag.current;
              if (!d || d.id !== a.id || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
              const dx = e.clientX - d.x;
              const dy = e.clientY - d.y;
              if (!d.moved && Math.hypot(dx, dy) < 6) return;
              d.moved = true;
              e.currentTarget.dataset.drag = "1";
              e.currentTarget.style.transform = `translate(${dx}px, ${dy}px) rotate(-2deg)`;
              setOver(groupAt(e.clientX, e.clientY) ?? null);
            }}
            onPointerUp={(e) => {
              const d = drag.current;
              clear(e.currentTarget);
              if (!d?.moved) return;
              const group = groupAt(e.clientX, e.clientY);
              if (group) place(a.id, group);
            }}
            onPointerCancel={(e) => { drag.current = null; clear(e.currentTarget); }}
          >
            {a.name}
          </button>
        ))}
        {!left.length && (
          <p>All six are in place. <button type="button" className="txt" data-again onClick={() => { setPlaced({}); setNote(null); }}>Sort again</button></p>
        )}
      </div>
      <div className="bins">
        {ANIMAL_GROUPS.map((gr) => (
          <button key={gr.id} type="button" className="bin" data-group={gr.id} data-can={held ? "" : undefined} data-over={over === gr.id || undefined} onClick={() => (held ? place(held, gr.id) : setNote({ ok: false, text: "Choose an animal first." }))}>
            <b>{gr.name}</b>
            <small>{held ? "Put it here" : gr.note}</small>
            {ANIMALS.filter((a) => placed[a.id] === gr.id).map((a) => <em key={a.id}>{a.name}</em>)}
          </button>
        ))}
      </div>
      <p className="fb say" role="status" data-state={note ? (note.ok ? "right" : "wrong") : undefined}>{note?.text ?? "Pick up an animal to begin."}</p>
    </div>
  );
}
