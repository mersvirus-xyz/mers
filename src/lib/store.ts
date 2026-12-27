"use client";
import { useSyncExternalStore } from "react";

/** A tiny value kept in this browser only. Nothing here is ever sent anywhere. Falls back to memory when storage is blocked. */
export function browserStore<T>(key: string, initial: T, valid: (v: unknown) => v is T) {
  let cache: T | undefined;
  const listeners = new Set<() => void>();
  const read = (): T => {
    if (cache !== undefined) return cache;
    cache = initial;
    try {
      const raw = localStorage.getItem(key);
      const parsed: unknown = raw ? JSON.parse(raw) : null;
      if (valid(parsed)) cache = parsed;
    } catch {
      // Storage is blocked or damaged: start fresh.
    }
    return cache;
  };
  const tell = () => listeners.forEach((l) => l());
  const set = (next: T) => {
    cache = next;
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Keep the value for this visit only.
    }
    tell();
  };
  const clear = () => {
    cache = initial;
    try {
      localStorage.removeItem(key);
    } catch {
      // Nothing was stored.
    }
    tell();
  };
  const subscribe = (l: () => void) => {
    listeners.add(l);
    const other = (e: StorageEvent) => {
      if (e.key !== key && e.key !== null) return;
      cache = undefined;
      l();
    };
    window.addEventListener("storage", other);
    return () => {
      listeners.delete(l);
      window.removeEventListener("storage", other);
    };
  };
  const useValue = () => useSyncExternalStore(subscribe, read, () => initial);
  return { read, set, clear, subscribe, useValue };
}
