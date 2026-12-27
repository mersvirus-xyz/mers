import type { Metadata } from "next";
import Link from "next/link";
import { CareNote } from "@/components/CareNote";
import { Cite } from "@/components/Cite";
import { CountryMap, MapNote, Rank } from "@/components/CountryMap";
import { Shell } from "@/components/Shell";

export const metadata: Metadata = { title: "Country map", description: "Reported MERS cases since 2012 for each of 27 countries, on a map and in a list, with date and source.", alternates: { canonical: "/map" } };

export default function MapPage() {
  return (
    <Shell>
      <section className="mapband mapband-page">
        <div className="wrap">
          <div className="head">
            <h1>Where cases have been reported</h1>
            <p>Every total counts what was tested and reported, not every infection. A high number can also mean that a country looks carefully.</p>
          </div>
          <CountryMap />
          <p className="src"><MapNote /></p>
          <Cite facts={["country-table"]} />
        </div>
      </section>
      <section className="page wrap">
        <h2>All 27 countries</h2>
        <Rank />
        <p className="keep">Bars are drawn to true scale. Saudi Arabia reported 2,233 of the 2,649 cases. <Link href="/learn/map">Open the lesson on this map</Link></p>
      </section>
      <CareNote />
    </Shell>
  );
}
