// Every medical or statistical statement on the site points at an entry here. An entry names its source, the place in that
// source, and the date the source gives for it. All sources were opened again on FACTS_CHECKED_ON (config/brand.ts).

export const SOURCES = {
  "who-china": {
    publisher: "World Health Organization",
    title: "Disease Outbreak News: MERS, China",
    date: "2026-12-20",
    url: "https://www.who.int/emergencies/disease-outbreak-news/item/2026-DON638",
    use: "Newest global totals, advice around camels, care in hospitals.",
  },
  "who-tagve": {
    publisher: "World Health Organization",
    title: "Statement of the Technical Advisory Group on Virus Evolution on MERS",
    date: "2026-12-24",
    url: "https://www.who.int/news/item/24-12-2026-statement-of-the-who-technical-advisory-group-on-virus-evolution-(tag-ve)-on-mers-coronavirus",
    use: "Newest word on the three cases in Urumqi, China.",
  },
  "who-facts": {
    publisher: "World Health Organization",
    title: "Fact sheet: Middle East respiratory syndrome (MERS)",
    date: "2026-12-24",
    url: "https://www.who.int/news-room/fact-sheets/detail/middle-east-respiratory-syndrome-coronavirus-(mers-cov)",
    use: "Where the virus comes from, how it spreads, symptoms, risk groups, prevention, travel.",
  },
  "who-qa": {
    publisher: "World Health Organization",
    title: "Questions and answers: MERS",
    date: "2026-12-20",
    url: "https://www.who.int/news-room/questions-and-answers/item/middle-east-respiratory-syndrome-coronavirus-(mers-cov)",
    use: "Animals that were tested, infection without symptoms, what contacts of a patient should do.",
  },
  "who-dash": {
    publisher: "World Health Organization",
    title: "MERS dashboard, cases by country",
    date: "2026-12-20",
    url: "https://data.who.int/dashboards/mers/cases",
    use: "The 27 country totals on the map. Data licence: CC BY 4.0.",
  },
  "who-2025": {
    publisher: "World Health Organization",
    title: "Disease Outbreak News: MERS, global update",
    date: "2025-12-24",
    url: "https://www.who.int/emergencies/disease-outbreak-news/item/2025-DON591",
    use: "Time from contact to symptoms, the 2015 outbreak in the Republic of Korea, hospital precautions.",
  },
  "cdc-hcp": {
    publisher: "US Centers for Disease Control and Prevention",
    title: "Clinical overview of MERS",
    date: "2026-11-05",
    url: "https://www.cdc.gov/mers/hcp/clinical-overview/index.html",
    use: "A second opinion on the time from contact to symptoms.",
  },
  "cdc-about": {
    publisher: "US Centers for Disease Control and Prevention",
    title: "About MERS",
    date: "2026-09-15",
    url: "https://www.cdc.gov/mers/about/index.html",
    use: "Who should call a doctor, and after what kind of contact.",
  },
  "park-2018": {
    publisher: "BMC Public Health 18:574",
    title: "MERS transmission and risk factors: a systematic review (Park and others)",
    date: "2018-05-02",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5930778/",
    use: "How many people one MERS patient infects, from 13 studies.",
  },
  "liu-2020": {
    publisher: "Journal of Travel Medicine",
    title: "The reproductive number of COVID-19 is higher compared to SARS coronavirus (Liu and others)",
    date: "2020-02-13",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7074654/",
    use: "How many people one COVID-19 patient infected early in the pandemic, from 12 studies.",
  },
  "chen-2021": {
    publisher: "Journal of the Formosan Medical Association",
    title: "Review of epidemic, containment strategies, clinical management, and economic evaluation of COVID-19",
    date: "2021-05-27",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC8156902/",
    use: "Table 1, which sets SARS, MERS and COVID-19 side by side.",
  },
  "nhs-breath": {
    publisher: "NHS (United Kingdom)",
    title: "Shortness of breath",
    date: "2024-01-30",
    url: "https://www.nhs.uk/symptoms/shortness-of-breath/",
    use: "When trouble breathing is an emergency.",
  },
  "li-2019": {
    publisher: "Engineering 5(5)",
    title: "Molecular characteristics, functions, and related pathogenicity of MERS-CoV proteins (Li and others)",
    date: "2019-07-17",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7104727/",
    use: "What each protein in the particle does. Used for the 3D model.",
  },
  "durai-2015": {
    publisher: "Experimental & Molecular Medicine 47",
    title: "Middle East respiratory syndrome coronavirus: transmission, virology and therapeutic targeting to aid in outbreak control (Durai and others)",
    date: "2015-08-28",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4558490/",
    use: "The spike, its receptor and the length of the genome. Used for the 3D model.",
  },
  "skariyachan-2019": {
    publisher: "Frontiers in Microbiology 10:569",
    title: "Recent aspects on the pathogenesis mechanism, animal models and novel therapeutic interventions for MERS coronavirus infections (Skariyachan and others)",
    date: "2019-03-26",
    url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC6448012/",
    use: "Size and shape of the particle. Used for the 3D model.",
  },
} as const;
export type SourceId = keyof typeof SOURCES;

export type Fact = {
  /** The statement in our own words. */
  claim: string;
  /** Short value for large type, when there is one. */
  value?: string;
  source: SourceId;
  /** Where in the source. */
  place: string;
  /** Date the statement holds for. */
  asOf: string;
};

const f = (claim: string, source: SourceId, place: string, value?: string, asOf: string = SOURCES[source].date): Fact => ({ claim, source, place, value, asOf });

export const FACTS = {
  "cases-total": f("Laboratory-confirmed cases reported to WHO since 2012.", "who-china", "WHO risk assessment, second paragraph", "2,649"),
  "deaths-total": f("Deaths among those cases.", "who-china", "WHO risk assessment, second paragraph", "967"),
  cfr: f("Share of reported cases that died. WHO says this is probably too high, because mild cases are easily missed.", "who-facts", "Key facts", "37%"),
  "cfr-cdc": f("The US CDC gives 35% for the share of reported cases that died.", "cdc-hcp", "Clinical course", "35%"),
  "cfr-chen": f("One comparison table lists 32.1% for the share of MERS cases that died.", "chen-2021", "Table 1", "32.1%"),
  countries: f("Countries that have reported at least one case since 2012.", "who-facts", "Geographic distribution", "27"),
  "saudi-share": f("Share of all reported cases that came from Saudi Arabia (2,233 of 2,649).", "who-dash", "Cumulative cases by country", "84%"),
  "country-table": f("Reported cases for each of the 27 countries.", "who-dash", "Cumulative cases by country"),
  "first-found": f("The virus was first identified in 2012, in Saudi Arabia and Jordan.", "who-facts", "Key facts", "2012"),
  reservoir: f("One-humped (dromedary) camels are the main animal source. Infected camels do not always get sick. Two-humped (Bactrian) camels can be infected too.", "who-facts", "Overview"),
  "other-animals": f("Goats, cows, sheep, water buffalo, pigs and wild birds have been tested, and the virus was not found in them.", "who-qa", "How do people get infected with the MERS virus?"),
  "camel-range": f("The virus has been found in camels in the Middle East, in northern, eastern and sub-Saharan Africa, and in central and southern Asia.", "who-facts", "Geographic distribution"),
  "camel-route": f("People catch it through direct contact with camels, and possibly through raw camel milk, urine or other raw products.", "who-facts", "Transmission"),
  "human-route": f("It passes between people mostly among close contacts at home and in health-care settings. Elsewhere, spread between people has been limited.", "who-facts", "Transmission"),
  "no-sustained": f("No sustained spread from person to person has been seen so far.", "who-china", "WHO risk assessment, second paragraph"),
  particles: f("Between people, the virus travels in particles from the airways, mainly at close range. Direct or indirect contact can also pass it on.", "who-2025", "Epidemiology"),
  "late-finding": f("Large outbreaks in health care have been linked to cases found late and to gaps in infection control.", "who-facts", "Overview"),
  "care-share": f("Most reported cases happened in health-care settings.", "who-qa", "How do people get infected with the MERS virus?"),
  korea: f("In 2015 one traveller started an outbreak in which 186 people were infected, 185 in the Republic of Korea and 1 in China, and 38 died.", "who-2025", "WHO risk assessment", "186"),
  symptoms: f("Typical symptoms are fever, cough and shortness of breath. Pneumonia is common, diarrhoea is possible, and some people have no symptoms.", "who-facts", "Symptoms"),
  severe: f("Severe illness can lead to respiratory or organ failure and need intensive care.", "who-facts", "Symptoms"),
  "risk-groups": f("Severe illness is more likely over the age of 65, with a weakened immune system, or with diabetes, high blood pressure, cancer, or long-term kidney, lung or heart disease.", "who-facts", "Symptoms"),
  incubation: f("Symptoms usually start 2 to 15 days after contact. The middle value is day 5.", "who-2025", "WHO advice, Clinical management", "2 to 15 days"),
  "incubation-cdc": f("The US CDC gives 2 to 14 days, usually about 5.", "cdc-hcp", "Paragraph on incubation", "2 to 14 days"),
  "no-symptoms": f("Whether infected people without symptoms pass the virus on is not known.", "who-qa", "Can someone be infected with MERS-CoV and not be ill?"),
  "r-mers": f("Most studies from Saudi Arabia and the Middle East found that one patient infects 0.45 to 0.98 others on average. One study found 1.9 to 3.9.", "park-2018", "Results, reproduction number", "0.45 to 0.98"),
  "r-korea": f("Early in the 2015 hospital outbreak in the Republic of Korea it was 2.5 to 8.09. Later it fell below 1.", "park-2018", "Abstract and results", "2.5 to 8.09"),
  "r-mers-chen": f("Another review lists 2.6 for MERS, so published values differ.", "chen-2021", "Table 1", "2.6"),
  "r-covid": f("Twelve early studies of COVID-19 gave a middle value of 2.79, with a range from 1.4 to 6.49.", "liu-2020", "Methods and results", "2.79"),
  "cfr-covid": f("Share of reported COVID-19 cases that died, early in the pandemic.", "chen-2021", "Table 1", "2.1%"),
  "before-ill": f("One comparison lists spread before symptoms as seen in COVID-19 but not in MERS.", "chen-2021", "Table 1"),
  "no-vaccine": f("There is no licensed vaccine or specific medicine for MERS. Several are being developed. Care supports the body while it recovers.", "who-facts", "Key facts; Treatment and prevention"),
  "covid-vaccine": f("Vaccines against COVID-19 exist.", "chen-2021", "Table 1"),
  hygiene: f("Wearing a mask, covering coughs and sneezes, cleaning hands often and letting in fresh air also help against the MERS virus.", "who-facts", "Treatment and prevention"),
  "camel-care": f("Around animals: wash hands before and after touching them, keep away from sick ones, do not drink raw camel milk or camel urine, and cook meat properly.", "who-china", "WHO advice"),
  "camel-food": f("Camel milk and meat can be eaten after pasteurisation, cooking or another heat treatment.", "who-facts", "Treatment and prevention"),
  "high-risk-avoid": f("People at higher risk of severe illness should avoid contact with camels.", "who-facts", "Treatment and prevention"),
  "ward-care": f("Hospitals place a suspected patient in a well-ventilated single room and use droplet and contact precautions, plus airborne precautions for procedures that create aerosols.", "who-2025", "WHO advice, Infection prevention and control"),
  "lab-test": f("Early MERS looks like influenza or COVID-19. Only a laboratory test can confirm it.", "who-facts", "Transmission"),
  "after-travel": f("See a health-care provider if breathing symptoms start within two weeks of coming back from a country that reports MERS, and mention the trip.", "who-facts", "Travel", "2 weeks"),
  "contact-14": f("Anyone who was in close contact with a MERS patient in the last 14 days should contact a health-care provider.", "who-qa", "What should a person do if they have contact with a person who has MERS?", "14 days"),
  "camel-history": f("When someone has a breathing infection, both recent travel and contact with camels should be looked into.", "who-qa", "Is it easy to detect people who are infected with MERS-CoV?"),
  "care-cdc": f("The US CDC asks people with fever or breathing symptoms to call a provider if, in the past 14 days, they came back from the Arabian Peninsula or were close to a MERS patient, and to say why they may be at risk.", "cdc-about", "People at increased risk", "14 days"),
  "camel-work": f("People who work with camels are advised to wash hands often and wear face protection and protective clothing, to take the clothing off after work and wash it daily, to keep it away from the family, and never to slaughter sick animals for food.", "who-qa", "Should people avoid contact with camels or camel products?"),
  emergency: f("Severe difficulty breathing is an emergency.", "nhs-breath", "Immediate action required"),
  "no-restrictions": f("WHO does not recommend travel or trade restrictions, or screening at borders, because of MERS.", "who-facts", "Travel"),
  "china-2026": f("China has reported 4 cases: 1 imported in 2015, and 3 in Urumqi in December 2026, one of whom died. None of the three had travelled in the 14 days before falling ill, and none reported contact with camels.", "who-china", "Description of the situation; Epidemiology", "4"),
  "china-source": f("The source of the three infections in Urumqi was still under investigation, and animals in the region were being tested.", "who-tagve", "Second and fourth paragraphs"),
  indonesia: f("WHO lists no reported case for Indonesia.", "who-dash", "Cumulative cases by country", "0"),
  "particle-size": f("Diameter of a coronavirus particle, which is round or irregular in shape.", "skariyachan-2019", "The genome of MERS-CoV, first paragraph", "80 to 120 nm"),
  genome: f("Length of one sequenced MERS virus genome, in nucleotides. It is a single strand of RNA.", "durai-2015", "Introduction", "30,119"),
  spike: f("The spike stands on the surface in groups of three and is recognised by the receptor DPP4, also called CD26.", "durai-2015", "Introduction"),
  proteins: f("Spike handles binding and entry, membrane and envelope proteins help assemble new particles, and nucleocapsid protein packs the RNA.", "li-2019", "Table 1; Nucleocapsid protein"),
} as const satisfies Record<string, Fact>;
export type FactId = keyof typeof FACTS;
export const fact = (id: FactId): Fact => FACTS[id];

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
/** 2026-12-20 becomes 20 December 2026. */
export function longDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
