import type { Metadata } from "next";
import Link from "next/link";
import closeUp from "@/art/macro.webp";
import { CareNote } from "@/components/CareNote";
import { Cite } from "@/components/Cite";
import { CountryMap, MapNote } from "@/components/CountryMap";
import { Anatomy } from "@/components/home/Anatomy";
import { Hero } from "@/components/home/Hero";
import { Strips } from "@/components/home/Strips";
import { Shell } from "@/components/Shell";
import { FIRST_LESSON } from "@/config/nav";
import { TOKEN_NOTES } from "@/config/token-notes";
import { FACTS, longDate, type FactId } from "@/content/facts";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const RECORDS: { id: FactId; text?: string }[] = [
  { id: "care-share" },
  { id: "reservoir" },
  { id: "no-sustained" },
  { id: "cfr", text: `About ${FACTS.cfr.value} of reported cases died. WHO says this is probably too high, because mild cases are easily missed.` },
  { id: "after-travel" },
];

export default function Home() {
  return (
    <Shell home>
      <Hero />

      <section className="fact wrap">
        <p className="big">Since 2012, <b>{FACTS["cases-total"].value}</b> people in <b>{FACTS.countries.value}</b> countries have been confirmed with MERS. <b>{FACTS["deaths-total"].value}</b> of them died.</p>
        <p className="small">Reported to WHO, as of {longDate(FACTS["cases-total"].asOf)}. Mild cases are easily missed, so the true picture differs. <Link href="/sources#ledger">Every figure, with its source</Link></p>
      </section>

      <Anatomy />

      <section className="less" id="lessons">
        <div className="wrap head">
          <h2>Six lessons, each with something to try</h2>
          <p>Take them in order or start where you are curious. The pictures are illustrations: not to scale, with colours that are made up.</p>
        </div>
        <Strips />
      </section>

      <section className="mapband">
        <div className="wrap">
          <div className="head">
            <h2>Reported in 27 countries, concentrated in one</h2>
            <p>About 84% of all reported cases came from Saudi Arabia. The Republic of Korea comes second, after one traveller started a hospital outbreak in 2015.</p>
          </div>
          <CountryMap />
          <p className="src"><MapNote /> <Link href="/map">All 27 countries in a list</Link></p>
          <Cite facts={["country-table", "korea"]} />
        </div>
      </section>

      <section className="rec wrap">
        <h2>What the records say</h2>
        <ul>{RECORDS.map((r) => <li key={r.id}><p>{r.text ?? FACTS[r.id].claim}</p><Cite facts={[r.id]} /></li>)}</ul>
      </section>

      <section className="care wrap">
        <div className="ill">
          <h2>Feeling ill? Lessons can wait</h2>
          <p>This site explains. It cannot examine you. If you have fever, cough or trouble breathing and have been to a country that reports MERS in the last two weeks, near camels, or close to a MERS patient, see a health-care provider and say so.</p>
          <Link className="btn alert" href="/faq#health">What to do, step by step</Link>
          <Cite facts={["after-travel", "camel-history", "contact-14"]} />
        </div>
        <div className="own">
          <h3>Written from public health records</h3>
          <p>The lessons put official pages and published studies into plain words. The project is independent, and none of these organisations has reviewed or endorsed it.</p>
          <p>{TOKEN_NOTES.home}</p>
        </div>
      </section>

      <section className="close">
        <img src={closeUp.src} alt="" loading="lazy" width={1440} height={900} />
        <div className="wrap">
          <h2>Start where the virus does</h2>
          <Link className="btn" href={FIRST_LESSON}>Start lesson 1</Link>
          <Link className="btn ghost" href="/learn">See all six lessons</Link>
        </div>
      </section>
      <CareNote />
    </Shell>
  );
}
