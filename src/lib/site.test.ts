import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { test } from "node:test";
import { BRAND, CHAIN, FACTS_CHECKED_ON as CHECKED_ON, TOKEN, isAddress, tokenState } from "../config/brand.ts";
import { INDEPENDENT } from "../config/indie.ts";
import { COUNTRIES, COUNTRIES_AS_OF, SAUDI_ID } from "../content/countries.ts";
import { FAQ } from "../content/faq.ts";
import { FACTS, SOURCES, longDate, type Fact } from "../content/facts.ts";
import { ANIMALS, ANIMAL_GROUPS, COUNTRY_NOTES, FARM_VISIT, LESSONS } from "../content/lessons.ts";
import { wardLinks } from "./ward-links.ts";
import { ANATOMY } from "../content/anatomy.ts";
import shapes from "../content/map-shapes.json" with { type: "json" };
import { CDC_WINDOW, LAST_DAY, PHASE_TEXT, WHO_WINDOW, phase } from "./incubation.ts";
import { isProgress } from "./progress-data.ts";
import { R_COVID, R_MAX, R_MERS, R_MIN, R_STEP, ROUNDS, START, rounds, total, trend } from "./spread.ts";
import { tokenJson } from "./token-json.ts";

const root = path.resolve(import.meta.dirname, "..");
const files = (d: string): string[] => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? files(path.join(d, e.name)) : [path.join(d, e.name)]));
const texts = files(root).filter((f) => /\.(tsx?|css)$/.test(f) && !f.endsWith(".test.ts"));
const ISO = /^20\d\d-\d\d-\d\d$/;
const facts = Object.entries(FACTS) as [string, Fact][];

test("every fact has a known source, a place in it and a date that is not in the future", () => {
  for (const [id, f] of facts) {
    assert.ok(SOURCES[f.source], id);
    assert.ok(f.place.length > 3, id);
    assert.match(f.asOf, ISO, id);
    assert.ok(f.asOf <= CHECKED_ON, id);
    assert.ok(f.claim.length > 15, id);
  }
});
test("every source is https, dated, and used by at least one fact", () => {
  for (const [id, s] of Object.entries(SOURCES)) {
    assert.match(s.url, /^https:\/\//);
    assert.match(s.date, ISO);
    assert.ok(facts.some(([, f]) => f.source === id), `${id} is unused`);
  }
});
test("the headline figures agree with the country table", () => {
  const sum = COUNTRIES.reduce((a, c) => a + c.cases, 0);
  const num = (v?: string) => Number(v?.replace(/[^\d.]/g, ""));
  assert.equal(sum, num(FACTS["cases-total"].value));
  assert.equal(COUNTRIES.length, num(FACTS.countries.value));
  assert.equal(new Set(COUNTRIES.map((c) => c.id)).size, COUNTRIES.length);
  const saudi = COUNTRIES.find((c) => c.id === SAUDI_ID);
  assert.equal(Math.round(((saudi?.cases ?? 0) / sum) * 100), num(FACTS["saudi-share"].value));
  assert.ok(Math.abs((num(FACTS["deaths-total"].value) / sum) * 100 - num(FACTS.cfr.value)) < 1);
  assert.equal(FACTS["country-table"].asOf, COUNTRIES_AS_OF);
  assert.equal(FACTS["cases-total"].asOf, COUNTRIES_AS_OF);
});
test("every listed country can be drawn", () => {
  assert.deepEqual(shapes.countries.map((c) => c.id).sort(), COUNTRIES.map((c) => c.id).sort());
  for (const c of shapes.countries) assert.ok(c.d.startsWith("M") && c.x > 0 && c.y > 0, c.id);
  assert.ok(shapes.land.length > 100_000);
  for (const id of Object.keys(COUNTRY_NOTES)) assert.ok(COUNTRIES.some((c) => c.id === id), id);
});
test("each lesson has 3 to 6 steps, one hands-on part and 2 or 3 questions", () => {
  assert.equal(LESSONS.length, 6);
  LESSONS.forEach((l, i) => {
    assert.equal(l.n, i + 1);
    assert.ok(l.steps.length + 1 >= 3 && l.steps.length + 1 <= 6, l.slug);
    assert.equal(l.steps.filter((s) => s.kind === "do").length, 1, l.slug);
    const q = l.steps.filter((s) => s.kind === "quiz").length;
    assert.ok(q === 2 || q === 3, l.slug);
    assert.ok(l.recap.length >= 2);
  });
});
test("each question has one right answer and an explanation for every option", () => {
  for (const l of LESSONS)
    for (const s of l.steps) {
      if (s.kind !== "quiz") continue;
      assert.equal(s.options.filter((o) => o.ok).length, 1, s.title);
      assert.ok(s.options.length >= 2);
      for (const o of s.options) {
        assert.ok(o.why.length > 40, o.text);
        assert.match(o.why, o.ok ? /^Right\./ : /^Not quite\./);
      }
      assert.equal(new Set(s.options.map((o) => o.text)).size, s.options.length);
    }
  // The right answer must not always sit in the same place.
  const spots = new Set(LESSONS.flatMap((l) => l.steps.flatMap((s) => (s.kind === "quiz" ? [s.options.findIndex((o) => o.ok)] : []))));
  assert.ok(spots.size > 1);
});
test("every step and every health or travel answer cites a fact", () => {
  for (const l of LESSONS) for (const s of l.steps) assert.ok(s.facts.length > 0, `${l.slug}: ${s.title}`);
  for (const g of FAQ) for (const i of g.items) if (g.id !== "site") assert.ok(i.facts.length > 0, i.q);
});
test("numbers in lesson texts are the numbers in the cited facts", () => {
  // Numbers that belong to the tools or to plain speech, not to a health claim.
  const plain = new Set(["19", "0", "1", "10", "0.7", "7", "2", "5", "3", "4", "14"]);
  for (const l of LESSONS)
    for (const s of l.steps) {
      if (s.kind === "quiz") continue;
      const cited = s.facts.map((f) => `${FACTS[f].claim} ${(FACTS[f] as Fact).value ?? ""} ${longDate(FACTS[f].asOf)}`).join(" ");
      for (const n of s.body.join(" ").match(/\d[\d,.]*\d|\d/g) ?? []) assert.ok(plain.has(n) || cited.includes(n), `${l.slug} / ${s.title}: ${n}`);
    }
});
test("the particle section cites facts, and its numbers follow from them", () => {
  assert.equal(ANATOMY.length, 4);
  for (const a of ANATOMY) assert.ok(a.facts.length > 0, a.title);
  const [low, high] = FACTS["particle-size"].value!.match(/\d+/g)!.map(Number);
  assert.match(ANATOMY[2].text, new RegExp(`${low} to ${high} nanometres`));
  // A thousand particles of about 100 nm make 0.1 mm.
  assert.ok((low * 1000) / 1e6 <= 0.1 && (high * 1000) / 1e6 >= 0.1);
  assert.equal(Math.round(Number(FACTS.genome.value!.replace(",", "")) / 1000) * 1000, 30_000);
  assert.match(ANATOMY[3].text, /30,000/);
});
test("the line about independence is on every page", () => {
  assert.equal(INDEPENDENT, "Independent education project. Not linked to WHO or any other health body.");
  assert.match(fs.readFileSync(path.join(root, "components/Shell.tsx"), "utf8"), /\{INDEPENDENT\}/);
  assert.match(fs.readFileSync(path.join(root, "app/learn/[slug]/page.tsx"), "utf8"), /<CareNote independent \/>/);
});
test("no request to another site: fonts, scripts and pictures are ours", () => {
  for (const f of texts) assert.doesNotMatch(fs.readFileSync(f, "utf8"), /fonts\.(googleapis|gstatic)|unpkg|jsdelivr|<script[^>]+src=/i, f);
});
test("sorting data and farm visit are complete", () => {
  for (const a of ANIMALS) assert.ok(ANIMAL_GROUPS.some((g) => g.id === a.group));
  for (const g of ANIMAL_GROUPS) assert.ok(ANIMALS.some((a) => a.group === g.id));
  assert.equal(FARM_VISIT.length, 6);
  assert.ok(FARM_VISIT.some((f) => f.good) && FARM_VISIT.some((f) => !f.good));
});
test("spread model: numbers, trend and limits", () => {
  assert.deepEqual(rounds(R_MERS), [10, 7, 5, 3, 2, 2]);
  assert.deepEqual(rounds(R_COVID), [10, 28, 78, 220, 615, 1721]);
  assert.deepEqual(rounds(1), [10, 10, 10, 10, 10, 10]);
  assert.deepEqual(rounds(0), [10, 0, 0, 0, 0, 0]);
  assert.equal(rounds(2).length, ROUNDS + 1);
  assert.equal(total(1), START * (ROUNDS + 1));
  assert.equal(trend(0.9), "fading");
  assert.equal(trend(1), "steady");
  assert.equal(trend(1.1), "growing");
  assert.throws(() => rounds(-1), RangeError);
  assert.throws(() => rounds(NaN), RangeError);
  let last = 0;
  for (let r = R_MIN; r <= R_MAX + 1e-9; r += R_STEP) {
    const now = total(Math.round(r * 10) / 10);
    assert.ok(now >= last);
    last = now;
  }
  const [low, high] = FACTS["r-mers"].value!.split(" to ").map(Number);
  assert.ok(R_MERS > low && R_MERS < high);
  assert.ok(Math.abs(R_COVID - Number(FACTS["r-covid"].value)) < R_STEP / 2);
});
test("days after contact: edges of the window", () => {
  assert.deepEqual([0, 1, 2, 4, 5, 6, 15, 16, LAST_DAY].map(phase), ["early", "early", "window", "window", "middle", "window", "window", "late", "late"]);
  assert.equal(FACTS.incubation.value, `${WHO_WINDOW.from} to ${WHO_WINDOW.to} days`);
  assert.equal(FACTS["incubation-cdc"].value, `${CDC_WINDOW.from} to ${CDC_WINDOW.to} days`);
});
test("no day on the slider reads as an all-clear", () => {
  for (let d = 0; d <= LAST_DAY; d++) assert.match(PHASE_TEXT[phase(d)], /If you feel ill, contact a health-care provider/, `day ${d}`);
});
test("advice to get care covers a trip, camels and contact with a patient", () => {
  const note = fs.readFileSync(path.join(root, "components/CareNote.tsx"), "utf8");
  const lesson = JSON.stringify(LESSONS[5].steps.find((s) => s.title === "Not feeling well?"));
  const faq = JSON.stringify(FAQ[0].items[0]);
  for (const t of [note, lesson, faq]) for (const need of [/trip|return/, /camels/, /MERS patient/]) assert.match(t, need);
});
test("no claim that most cases elsewhere were travellers", () => {
  const all = texts.map((f) => fs.readFileSync(f, "utf8")).join("\n");
  assert.doesNotMatch(all, /most (others|cases)[^.]{0,80}travel/i);
  assert.equal(COUNTRIES[1].name, "Republic of Korea");
});
test("fees and holdings are written in one file only", () => {
  for (const f of texts.filter((x) => !x.endsWith("token-notes.ts"))) assert.doesNotMatch(fs.readFileSync(f, "utf8"), /trading fee|holdings|creator of a token/i, f);
});
test("ward links close one by one", () => {
  const n = (room: boolean, gear: boolean, hands: boolean) => Object.values(wardLinks({ room, gear, hands })).filter(Boolean).length;
  assert.equal(n(false, false, false), 3);
  assert.equal(n(true, false, false), 2);
  assert.equal(n(false, true, false), 1);
  assert.equal(n(false, false, true), 2);
  assert.equal(n(true, true, true), 0);
});
test("token address: TBA until a real address is set, then everything follows", () => {
  for (const bad of ["TBA", "", "0x123", `0x${"g".repeat(40)}`, `0x${"a".repeat(41)}`]) {
    const s = tokenState(bad);
    assert.deepEqual([s.live, s.address, s.label, s.tradeUrl, s.explorerUrl], [false, "", "TBA", "", ""]);
  }
  const ca = "0xABCDEFabcdef0123456789012345678901234567";
  const s = tokenState(ca);
  assert.equal(s.live, true);
  assert.equal(s.label, ca);
  assert.equal(s.tradeUrl, `https://ponsfamily.com/launchpad/${ca.toLowerCase()}`);
  assert.equal(s.explorerUrl, `${CHAIN.explorer}/token/${ca}`);
  assert.equal(TOKEN.live, isAddress(TOKEN.label));
});
test("token.json carries the plain statements and no invented values", () => {
  const j = tokenJson();
  assert.equal(j.symbol, "MERS");
  assert.equal(j.address, TOKEN.address);
  assert.match(j.description, /not linked to WHO/);
  assert.match(j.description, /can lose all its value/);
  if (!BRAND.x) assert.equal(j.x, "");
});
test("damaged progress in the browser is ignored", () => {
  assert.ok(isProgress({ origin: { step: 2, done: false } }));
  for (const bad of [null, [], "x", { a: 1 }, { a: { step: "2", done: true } }, { a: { step: 1 } }]) assert.equal(isProgress(bad), false);
});

test("words the site must not use", () => {
  const banned = new RegExp([["meme", "coin"].join(" ?"), ["planned", "use"].join(" "), ["community", "token"].join(" "), "guaran" + "tee", "unbreak" + "able", "tele" + "gram", "\\bA" + "I\\b", "\\bprof" + "it"].join("|"), "i");
  for (const f of texts) assert.doesNotMatch(fs.readFileSync(f, "utf8"), banned, f);
});
test("the token stays out of the health content", () => {
  for (const f of texts.filter((x) => /content\/(lessons|facts|countries)|components\/(lesson|home)|content\/anatomy|CountryMap|CareNote/.test(x))) assert.doesNotMatch(fs.readFileSync(f, "utf8"), /\btoken\b|\$MERS|\bCA\b/i, f);
  const page = fs.readFileSync(path.join(root, "app/token/page.tsx"), "utf8");
  assert.doesNotMatch(page, /outbreak|death|\bcases\b|content\/facts|epidemic|symptom/i);
});
test("dates are written out", () => assert.equal(longDate("2026-12-20"), "20 December 2026"));
