// Lists every figure and statement with its value, date, place and source, grouped by source, for a quick re-check by hand.
//   npm run facts:check              list only, no network
//   npm run facts:check -- --online  also asks WHO for its newest MERS pages and the country totals
import { FACTS_CHECKED_ON } from "../src/config/brand.ts";
import { COUNTRIES, COUNTRIES_AS_OF } from "../src/content/countries.ts";
import { FACTS, SOURCES, type Fact } from "../src/content/facts.ts";

const facts = Object.entries(FACTS) as [string, Fact][];
console.log(`Facts checked on ${FACTS_CHECKED_ON}. ${facts.length} statements, ${Object.keys(SOURCES).length} sources.`);
for (const [id, s] of Object.entries(SOURCES)) {
  console.log(`\n${s.publisher}: ${s.title}\n  ${s.url}\n  source date ${s.date}`);
  for (const [key, f] of facts.filter(([, f]) => f.source === id)) console.log(`  - ${key} | ${f.value ?? "text"} | as of ${f.asOf} | ${f.place}\n      ${f.claim}`);
}
const sum = COUNTRIES.reduce((a, c) => a + c.cases, 0);
console.log(`\nCountry totals as of ${COUNTRIES_AS_OF}: ${COUNTRIES.length} countries, ${sum} cases`);
console.log(COUNTRIES.map((c) => `${c.name} ${c.cases}`).join(", "));

if (process.argv.includes("--online")) {
  console.log("\nNewest MERS pages at WHO (compare with the source dates above):");
  const lists = [
    ["outbreak notices", "diseaseoutbreaknews", "UrlName"],
    ["news", "newsitems", "ItemDefaultUrl"],
  ];
  for (const [name, list, field] of lists) {
    const q = new URLSearchParams({ sf_culture: "en", $orderby: "PublicationDateAndTime desc", $top: "50", $select: `Title,PublicationDateAndTime,${field}` });
    try {
      const r = await fetch(`https://www.who.int/api/news/${list}?${q}`, { signal: AbortSignal.timeout(20_000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const all = ((await r.json()) as { value: Record<string, string>[] }).value;
      const value = all.filter((v) => /MERS|Middle East respiratory/i.test(v.Title));
      console.log(`  ${name}, last ${all.length} since ${all.at(-1)?.PublicationDateAndTime.slice(0, 10)}:`);
      for (const v of value) console.log(`    ${v.PublicationDateAndTime.slice(0, 10)}  ${v.Title}  ${v[field]}`);
      if (!value.length) console.log("    none listed");
    } catch (e) {
      console.log(`  ${name}: could not be read (${(e as Error).message}). Open https://www.who.int/emergencies/disease-outbreak-news by hand.`);
    }
  }
  console.log("  Country totals: open https://data.who.int/dashboards/mers/cases and compare with the list above.");
}
