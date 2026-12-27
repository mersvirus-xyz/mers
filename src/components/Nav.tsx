"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FIRST_LESSON, NAV } from "@/config/nav";
import { Logo } from "./Logo";

/** On the home page the bar is clear while the hero is behind it. */
export function Nav({ home = false }: { home?: boolean }) {
  const path = usePathname();
  const [top, setTop] = useState(home);
  const [open, setOpen] = useState(false);
  const burger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!home) return;
    const read = () => setTop(window.scrollY < window.innerHeight * 0.62);
    read();
    window.addEventListener("scroll", read, { passive: true });
    return () => window.removeEventListener("scroll", read);
  }, [home]);

  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      burger.current?.focus();
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [open]);

  const close = () => setOpen(false);
  const here = (href: string) => (path === href ? ("page" as const) : undefined);
  return (
    <header className="nav" data-top={(home && top) || undefined} data-menu={open || undefined}>
      <Link href="/" className="brand" aria-label="MERS Virus, home" onClick={close}><Logo /></Link>
      <button ref={burger} type="button" className="burger needs-js" aria-expanded={open} aria-controls="links" onClick={() => setOpen((v) => !v)}>
        <span className="vh">Menu</span><i /><i />
      </button>
      <nav id="links" aria-label="Main" data-open={open || undefined}>
        {NAV.map((l) => <Link key={l.href} href={l.href} aria-current={here(l.href)} onClick={close}>{l.label}</Link>)}
        <Link href="/token" aria-current={here("/token")} onClick={close}>Token</Link>
        <Link className="btn sm" href={FIRST_LESSON} onClick={close}>Start learning</Link>
      </nav>
    </header>
  );
}
