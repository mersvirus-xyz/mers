"use client";
import { browserStore } from "./store";
import { isProgress, type Progress } from "./progress-data";

const store = browserStore<Progress>("mers-lessons", {}, isProgress);
export const useProgress = store.useValue;
export const resetProgress = store.clear;
export function saveStep(slug: string, step: number, done: boolean) {
  const all = store.read();
  const old = all[slug];
  store.set({ ...all, [slug]: { step, done: done || Boolean(old?.done) } });
}
