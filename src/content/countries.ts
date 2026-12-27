// Countries that have reported laboratory-confirmed MERS cases to WHO since 2012, with the running total of each.
// Source: WHO MERS dashboard, world country table, data to 20 December 2026 (CC BY 4.0). `id` is the UN M49 code.
export type Country = { id: string; name: string; cases: number };

export const COUNTRIES_AS_OF = "2026-12-20";
export const SAUDI_ID = "682";

export const COUNTRIES: readonly Country[] = [
  { id: "682", name: "Saudi Arabia", cases: 2233 },
  { id: "410", name: "Republic of Korea", cases: 186 },
  { id: "784", name: "United Arab Emirates", cases: 94 },
  { id: "634", name: "Qatar", cases: 30 },
  { id: "400", name: "Jordan", cases: 28 },
  { id: "512", name: "Oman", cases: 26 },
  { id: "364", name: "Iran", cases: 6 },
  { id: "826", name: "United Kingdom", cases: 5 },
  { id: "156", name: "China", cases: 4 },
  { id: "250", name: "France", cases: 4 },
  { id: "414", name: "Kuwait", cases: 4 },
  { id: "276", name: "Germany", cases: 3 },
  { id: "764", name: "Thailand", cases: 3 },
  { id: "788", name: "Tunisia", cases: 3 },
  { id: "012", name: "Algeria", cases: 2 },
  { id: "040", name: "Austria", cases: 2 },
  { id: "422", name: "Lebanon", cases: 2 },
  { id: "458", name: "Malaysia", cases: 2 },
  { id: "528", name: "Netherlands", cases: 2 },
  { id: "608", name: "Philippines", cases: 2 },
  { id: "840", name: "United States", cases: 2 },
  { id: "048", name: "Bahrain", cases: 1 },
  { id: "818", name: "Egypt", cases: 1 },
  { id: "300", name: "Greece", cases: 1 },
  { id: "380", name: "Italy", cases: 1 },
  { id: "792", name: "Türkiye", cases: 1 },
  { id: "887", name: "Yemen", cases: 1 },
];
export const COUNTRY_IDS = COUNTRIES.map((c) => c.id);
export const countryById = (id: string) => COUNTRIES.find((c) => c.id === id);
