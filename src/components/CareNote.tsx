import Link from "next/link";
import { INDEPENDENT } from "@/config/indie";
import { Cite } from "./Cite";

/** On every page with medical content. Lessons have no top bar, so they carry the line about independence here. */
export function CareNote({ independent }: { independent?: boolean }) {
  return (
    <aside className="note" aria-label="Health note">
      <div className="wrap">
        <p><b>Education, not medical advice.</b> Fever, cough or trouble breathing within two weeks of a trip to a country that reports MERS, after contact with camels, or after close contact with a MERS patient? See a health-care provider and tell them which it was. If breathing is very hard, call your local emergency number. <Link href="/faq#health">More on what to do</Link></p>
        <Cite facts={["after-travel", "camel-history", "contact-14", "emergency"]} />
        {independent && <p className="indie">{INDEPENDENT}</p>}
      </div>
    </aside>
  );
}
