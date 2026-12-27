"use client";
import { useState } from "react";
export function Copy({ text }: { text: string }) {
  const [state, setState] = useState<"" | "Copied" | "Select the address and copy it by hand">("");
  return (
    <button type="button" className="btn sm needs-js" onClick={() => navigator.clipboard.writeText(text).then(() => setState("Copied"), () => setState("Select the address and copy it by hand"))}>
      <span role="status">{state || "Copy address"}</span>
    </button>
  );
}
