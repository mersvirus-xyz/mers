"use client";
/** Runs a job once the page has loaded and the browser is idle, so that heavy extras never hold up reading. Returns a cancel function. */
export function afterLoad(job: () => void) {
  let idle = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  const plan = () => {
    if ("requestIdleCallback" in window) idle = window.requestIdleCallback(job, { timeout: 2500 });
    else timer = setTimeout(job, 200);
  };
  if (document.readyState === "complete") plan();
  else window.addEventListener("load", plan, { once: true });
  return () => {
    window.removeEventListener("load", plan);
    if (idle) window.cancelIdleCallback(idle);
    clearTimeout(timer);
  };
}
