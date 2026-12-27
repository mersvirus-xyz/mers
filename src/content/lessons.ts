import type { FactId } from "./facts";

export type WidgetId = "sort-animals" | "ward-steps" | "day-slider" | "map" | "spread" | "farm-visit";

export type Option = { text: string; ok: boolean; why: string };
export type Step =
  | { kind: "read"; title: string; body: string[]; facts: FactId[] }
  | { kind: "do"; title: string; body: string[]; widget: WidgetId; facts: FactId[] }
  | { kind: "quiz"; title: string; options: Option[]; facts: FactId[] };

export type Lesson = {
  slug: string;
  n: number;
  /** Short name for tabs, cards and lists. */
  name: string;
  title: string;
  lead: string;
  /** What the picture beside the lesson shows (the files are in src/art). */
  alt: string;
  caption: string;
  steps: Step[];
  recap: string[];
};

export const LESSONS: readonly Lesson[] = [
  {
    slug: "origin",
    n: 1,
    name: "Where it comes from",
    title: "Where the virus comes from",
    lead: "Meet the animal that carries it, and the ones in which it was not found.",
    alt: "Green virus particles resting on a field of blue cilia, the fine hairs that line the airways.",
    caption: "Particles on the lining of the airway",
    steps: [
      {
        kind: "read",
        title: "A virus that lives in camels",
        body: [
          "MERS stands for Middle East respiratory syndrome. A coronavirus causes it, from the same large family as the one behind COVID-19. It was first identified in 2012, in Saudi Arabia and Jordan.",
          "Its main animal source is the one-humped camel, the dromedary. Infected camels do not always get sick, so only a laboratory test can tell.",
        ],
        facts: ["first-found", "reservoir"],
      },
      {
        kind: "do",
        title: "Which animals carry it?",
        body: ["Pick up an animal, then choose the group where it belongs. You can drag it, or press the animal and then the group."],
        widget: "sort-animals",
        facts: ["reservoir", "other-animals"],
      },
      {
        kind: "read",
        title: "Camels far beyond one region",
        body: [
          "The virus has been found in camels across the Middle East, in large parts of Africa, and in central and southern Asia. Most human cases, though, have been reported on the Arabian Peninsula.",
          "Camels are not to blame. For many families they mean milk, transport and income. Knowing how the virus moves lets people and camels keep living side by side.",
        ],
        facts: ["camel-range", "saudi-share"],
      },
      {
        kind: "quiz",
        title: "A camel at a market looks healthy. Could it still carry the virus?",
        options: [
          { text: "Yes, it could", ok: true, why: "Right. Infected camels do not always get sick, so a healthy look proves nothing. That is why washing hands is advised around every camel." },
          { text: "No, sick camels are easy to spot", ok: false, why: "Not quite. Infected camels do not always get sick. Only a laboratory test can tell." },
          { text: "Only if it has two humps", ok: false, why: "Not quite. The one-humped dromedary is the main source. Two-humped camels can be infected as well, so counting humps tells you nothing." },
        ],
        facts: ["reservoir"],
      },
      {
        kind: "quiz",
        title: "What did tests on goats, sheep and cows show?",
        options: [
          { text: "They are the main source", ok: false, why: "Not quite. The main source is the dromedary camel. Tests on goats, sheep and cows did not find the virus." },
          { text: "The virus was not found in them", ok: true, why: "Right. Those animals were tested and the virus was not found. Other animal sources are still possible, so scientists keep looking." },
          { text: "Nobody has tested them", ok: false, why: "Not quite. They have been tested, along with water buffalo, pigs and wild birds. The virus was not found." },
        ],
        facts: ["other-animals"],
      },
    ],
    recap: ["The main animal source is the one-humped camel.", "An infected camel can look healthy.", "Goats, sheep and cows were tested, and the virus was not found."],
  },
  {
    slug: "spread",
    n: 2,
    name: "How it spreads",
    title: "Two ways it reaches people",
    lead: "From camel to person, then sometimes from person to person. Break the chain in a hospital ward.",
    alt: "Clear droplets floating in pale green light, with virus particles suspended inside them.",
    caption: "Particles carried in droplets",
    steps: [
      {
        kind: "read",
        title: "Route one: from camel to person",
        body: [
          "People catch the virus through direct contact with an infected camel. It may also happen indirectly, through raw camel milk, urine or other raw products.",
          "The picture shows the particles far larger than life. Real ones are much too small to see.",
        ],
        facts: ["camel-route"],
      },
      {
        kind: "do",
        title: "Route two: break the chain in a ward",
        body: ["One patient is ill, and three people could be next in this diagram. Switch on the steps a hospital takes and see which links disappear."],
        widget: "ward-steps",
        facts: ["ward-care", "care-share"],
      },
      {
        kind: "read",
        title: "Why hospitals matter so much",
        body: [
          "Between people, the virus travels in particles from the airways, mainly at close range. It can also pass through direct or indirect contact, which is why clean hands matter. It passes most often to family members who share a home, to other patients, and to health workers.",
          "Most reported cases happened in health-care settings. No sustained spread from person to person has been seen so far.",
        ],
        facts: ["particles", "human-route", "care-share", "no-sustained"],
      },
      {
        kind: "quiz",
        title: "Where have the largest outbreaks among people happened?",
        options: [
          { text: "In hospitals and clinics", ok: true, why: "Right. The largest outbreaks were in health-care facilities. WHO links them to late detection and gaps in infection control." },
          { text: "At open-air markets", ok: false, why: "Not quite. A market can be a place of contact with camels, but the largest outbreaks between people were in health-care facilities." },
          { text: "On city streets", ok: false, why: "Not quite. Spread outside health care has been limited, and mostly among close contacts." },
        ],
        facts: ["human-route", "care-share", "late-finding"],
      },
      {
        kind: "quiz",
        title: "Which of these could carry the virus from a camel to a person?",
        options: [
          { text: "Pasteurised camel milk", ok: false, why: "Not quite. Camel milk can be drunk after pasteurisation or another heat treatment. Raw milk is the one to avoid." },
          { text: "Raw camel milk", ok: true, why: "Right. Raw camel products are a possible indirect route, so the advice is not to drink raw milk." },
          { text: "A photo with a camel, taken from a distance", ok: false, why: "Not quite. Direct contact is the main route. Distance is what lowers the risk here." },
        ],
        facts: ["camel-route", "camel-food"],
      },
    ],
    recap: ["Direct contact with camels is the first route.", "Between people it needs close contact, at home or in care.", "A single room, protective gear and clean hands help cut the links."],
  },
  {
    slug: "symptoms",
    n: 3,
    name: "Symptoms",
    title: "Symptoms, and when they start",
    lead: "It can look like flu at first. Move through the days after contact and see what is usual.",
    alt: "The windpipe and branching airways of both lungs in translucent blue, with green particles along the way.",
    caption: "The airways, from windpipe to lungs",
    steps: [
      {
        kind: "read",
        title: "It begins like many other illnesses",
        body: [
          "Typical symptoms are fever, cough and shortness of breath. Some people also have diarrhoea, and some notice nothing at all. Pneumonia, an infection of the lungs, is common in reported cases.",
          "Because it looks like influenza or COVID-19 at first, only a laboratory test can confirm it.",
        ],
        facts: ["symptoms", "lab-test"],
      },
      {
        kind: "do",
        title: "How long after contact?",
        body: ["Day 0 is the day of contact. Move the slider and see when symptoms usually start."],
        widget: "day-slider",
        facts: ["incubation", "incubation-cdc"],
      },
      {
        kind: "read",
        title: "Who needs extra care",
        body: [
          "Severe illness is more likely in people over 65, in people with a weakened immune system, and in people with diabetes, high blood pressure, cancer, or long-term kidney, lung or heart disease.",
          "In severe cases the lungs or other organs can fail, and intensive care is needed. About 37% of reported cases died. WHO says the real share is probably lower, because mild cases are easily missed.",
        ],
        facts: ["risk-groups", "severe", "cfr"],
      },
      {
        kind: "quiz",
        title: "You had contact four days ago and feel fine. What does that tell you?",
        options: [
          { text: "You are in the clear", ok: false, why: "Not quite. Symptoms usually start 2 to 15 days after contact, so day 4 is still inside the window." },
          { text: "It is too early to know", ok: true, why: "Right. Day 4 is inside the usual window. If you were close to a MERS patient in the last 14 days, contact a health-care provider even if you feel well." },
          { text: "You must have it without symptoms", ok: false, why: "Not quite. Infection without symptoms exists, but feeling fine does not show that you are infected. Only a test could." },
        ],
        facts: ["incubation", "contact-14"],
      },
      {
        kind: "quiz",
        title: "Can a doctor recognise MERS from the symptoms alone?",
        options: [
          { text: "Yes, the cough is special", ok: false, why: "Not quite. Fever and cough come with many illnesses. The symptoms do not set MERS apart." },
          { text: "No, a laboratory test is needed", ok: true, why: "Right. MERS looks like influenza or COVID-19 at first. Telling the doctor about travel and contact with camels helps them choose the right test." },
        ],
        facts: ["lab-test", "after-travel"],
      },
    ],
    recap: ["Fever, cough and shortness of breath are typical.", "Symptoms usually start 2 to 15 days after contact.", "Only a laboratory test can confirm MERS."],
  },
  {
    slug: "map",
    n: 4,
    name: "Country map",
    title: "Where cases have been reported",
    lead: "27 countries, one map. Pick a country to see its total and what lies behind it.",
    alt: "A relief map centred on the Arabian Peninsula. Countries with reported cases are green, and Saudi Arabia stands highest.",
    caption: "Green countries have reported cases. Saudi Arabia, with the most, stands highest",
    steps: [
      {
        kind: "read",
        title: "Most cases, one region",
        body: [
          "Since 2012, 2,649 laboratory-confirmed cases have been reported to WHO, and 967 of those people died. About 84% of the cases came from Saudi Arabia. WHO links them to contact with infected camels, or with infected people in health-care facilities.",
          "A high number can also mean that a country looks carefully. Every total here counts what was tested and reported, not every infection.",
        ],
        facts: ["cases-total", "deaths-total", "saudi-share"],
      },
      {
        kind: "do",
        title: "Find a country",
        body: ["Choose a country on the map or from the list. Try the Republic of Korea, then China."],
        widget: "map",
        facts: ["country-table", "korea", "china-2026", "china-source"],
      },
      {
        kind: "read",
        title: "One traveller, 186 infections",
        body: [
          "In 2015 one person came home to the Republic of Korea after a trip to the Middle East. The virus spread to patients and health workers. 186 people were infected and 38 died.",
          "Not every case has a trip behind it. As of 20 December 2026, China had reported three cases in the city of Urumqi, and one of these patients died. None of the three had travelled, and none reported contact with camels. On 24 December 2026 WHO said the source was still being investigated.",
        ],
        facts: ["korea", "china-2026", "china-source"],
      },
      {
        kind: "quiz",
        title: "A country shows zero cases. What can you say for certain?",
        options: [
          { text: "The virus cannot reach it", ok: false, why: "Not quite. Travellers can carry the virus to any country, as the Republic of Korea saw in 2015." },
          { text: "No case has been reported to WHO", ok: true, why: "Right. The map shows reported, laboratory-confirmed cases. Mild illness can go untested, so zero reported is not the same as zero infections." },
          { text: "Nobody there keeps camels", ok: false, why: "Not quite. The map counts people, not camels. A zero says nothing about the animals in a country." },
        ],
        facts: ["country-table", "camel-range"],
      },
      {
        kind: "quiz",
        title: "Does WHO advise against travel because of MERS?",
        options: [
          { text: "Yes, to every country on the map", ok: false, why: "Not quite. WHO does not recommend travel or trade restrictions because of MERS." },
          { text: "No, it recommends no restrictions", ok: true, why: "Right. Travel goes on. What matters is hygiene around animals, and seeing a doctor if you fall ill within two weeks of coming back." },
        ],
        facts: ["no-restrictions", "after-travel"],
      },
    ],
    recap: ["27 countries have reported cases since 2012.", "About 84% of them came from Saudi Arabia.", "The totals count reported cases, not all infections."],
  },
  {
    slug: "compare",
    n: 5,
    name: "MERS and COVID-19",
    title: "Why MERS did not spread like COVID-19",
    lead: "One number explains a lot. Move it and watch an outbreak fade or grow.",
    alt: "Two trails of green spheres. The left one shrinks with every round, the right one grows into a crowd.",
    caption: "Ten patients, two values of R: 0.7 on the left, 2.8 on the right",
    steps: [
      {
        kind: "read",
        title: "How many people does one patient infect?",
        body: [
          "Scientists call the answer R, the average number of people one patient infects. Below 1, each round is smaller than the last and the chain dies out. Above 1, each round is larger.",
          "Most Middle East studies put MERS between 0.45 and 0.98. Twelve early studies of COVID-19 gave a middle value of 2.79.",
        ],
        facts: ["r-mers", "r-covid"],
      },
      {
        kind: "do",
        title: "Move the number",
        body: ["Start with 10 patients. Each group of dots is one more round of infections."],
        widget: "spread",
        facts: ["r-mers", "r-covid"],
      },
      {
        kind: "read",
        title: "The number is not fixed",
        body: [
          "Early in the 2015 hospital outbreak in the Republic of Korea, R was 2.5 to 8.09. After control measures it fell below 1. Setting and response change the number, not only the virus.",
          "Sources also disagree. One comparison lists 2.6 for MERS, well above most Middle East studies. The same table lists spread before symptoms for COVID-19 but not for MERS, while WHO says it is unknown whether infected people without symptoms pass MERS on.",
        ],
        facts: ["r-korea", "r-mers-chen", "before-ill", "no-symptoms"],
      },
      {
        kind: "quiz",
        title: "R is 0.7 and there are 10 patients. What happens next?",
        options: [
          { text: "About 7 new cases, then fewer each round", ok: true, why: "Right. 10 times 0.7 is 7, then about 5, then about 3. The chain fades on its own." },
          { text: "10 new cases every round", ok: false, why: "Not quite. That would need R to be exactly 1. At 0.7, every round is smaller than the one before." },
          { text: "The number doubles", ok: false, why: "Not quite. Doubling needs R of 2. Below 1, the numbers shrink." },
        ],
        facts: ["r-mers"],
      },
      {
        kind: "quiz",
        title: "Does a low average mean MERS is harmless?",
        options: [
          { text: "Yes, it cannot cause outbreaks", ok: false, why: "Not quite. Early in the 2015 hospital outbreak in the Republic of Korea, R was above 1, and a single traveller led to 186 infections." },
          { text: "No, it can still cause large outbreaks in hospitals", ok: true, why: "Right. The average is low, but the setting matters. MERS is also severe for many patients, so early recognition is worth a lot." },
        ],
        facts: ["r-korea", "korea"],
      },
    ],
    recap: ["R is the average number of people one patient infects.", "Below 1 a chain fades, above 1 it grows.", "The setting and the response change R."],
  },
  {
    slug: "prevention",
    n: 6,
    name: "Prevention",
    title: "How to lower the risk",
    lead: "Clean hands, cooked food, and good habits around animals. Then visit a camel farm and make the calls yourself.",
    alt: "A tangle of blue mask fibres, with green virus particles caught on the strands.",
    caption: "Particles caught in the fibres of a mask",
    steps: [
      {
        kind: "read",
        title: "Simple habits that help",
        body: [
          "There is no licensed vaccine or specific medicine for MERS yet, so prevention does the work. Wearing a mask, covering coughs, cleaning hands often and letting in fresh air all help.",
          "In hospitals, a suspected patient gets a single room, and staff wear protective gear.",
        ],
        facts: ["no-vaccine", "hygiene", "ward-care"],
      },
      {
        kind: "do",
        title: "A visit to a camel farm",
        body: ["Six moments from one visit. Decide for each: do it, or leave it?"],
        widget: "farm-visit",
        facts: ["camel-care", "camel-food", "high-risk-avoid"],
      },
      {
        kind: "read",
        title: "Not feeling well?",
        body: [
          "If fever, cough or trouble breathing starts within two weeks of returning from a country that reports MERS, see a health-care provider. Tell them where you were and whether you were near camels.",
          "The same goes if you live or work near camels and have not travelled: mention the camels.",
          "If you were close to a MERS patient in the last 14 days, contact a provider even if you feel well.",
        ],
        facts: ["after-travel", "camel-history", "contact-14", "care-cdc"],
      },
      {
        kind: "quiz",
        title: "When should hands be washed on a farm visit?",
        options: [
          { text: "Before and after touching animals", ok: true, why: "Right. Before and after. It is the simplest habit, and it helps against many other germs too." },
          { text: "Only if a camel looks ill", ok: false, why: "Not quite. An infected camel can look healthy, so wash every time." },
          { text: "Only at the end of the day", ok: false, why: "Not quite. By then your hands may have touched your face or your food many times." },
        ],
        facts: ["camel-care", "reservoir"],
      },
      {
        kind: "quiz",
        title: "You cough and have a fever nine days after a trip. What helps the doctor most?",
        options: [
          { text: "Waiting two weeks to see if it passes", ok: false, why: "Not quite. Do not wait. Day nine is inside the two weeks in which WHO advises seeing a provider." },
          { text: "Saying where you travelled and if you met camels", ok: true, why: "Right. The symptoms look like flu, so your travel history is what points the doctor to the right test." },
          { text: "Asking for a MERS vaccine", ok: false, why: "Not quite. No vaccine for MERS is licensed yet. What the doctor needs is your travel history." },
        ],
        facts: ["after-travel", "no-vaccine", "lab-test"],
      },
    ],
    recap: ["Wash hands before and after touching animals.", "No raw camel milk or urine, and cook meat properly.", "Ill after a trip, camels or a MERS patient? See a provider and say so."],
  },
];

export const lessonBySlug = (slug: string) => LESSONS.find((l) => l.slug === slug);

/** Lesson 1: what testing has found for each animal. */
export type AnimalGroup = "main" | "can" | "clear";
export const ANIMAL_GROUPS: { id: AnimalGroup; name: string; note: string }[] = [
  { id: "main", name: "Main source", note: "Carries the virus and passes it on" },
  { id: "can", name: "Can be infected", note: "Not the main source" },
  { id: "clear", name: "Tested, not found", note: "The virus did not turn up" },
];
export const ANIMALS = [
  { id: "dromedary", name: "One-humped camel", group: "main", why: "The dromedary is the main animal source of MERS." },
  { id: "bactrian", name: "Two-humped camel", group: "can", why: "Bactrian camels can be infected, but the dromedary is the main source." },
  { id: "goat", name: "Goat", group: "clear", why: "Goats were tested and the virus was not found." },
  { id: "sheep", name: "Sheep", group: "clear", why: "Sheep were tested and the virus was not found." },
  { id: "cow", name: "Cow", group: "clear", why: "Cows were tested and the virus was not found." },
  { id: "buffalo", name: "Water buffalo", group: "clear", why: "Water buffalo were tested and the virus was not found." },
] as const satisfies readonly { id: string; name: string; group: AnimalGroup; why: string }[];
export type AnimalId = (typeof ANIMALS)[number]["id"];

/** Lesson 6: six moments of a farm visit. */
export const FARM_VISIT: { text: string; good: boolean; why: string }[] = [
  { text: "Wash your hands before you touch a camel.", good: true, why: "Do it. Washing before and after touching animals is the first advice WHO gives." },
  { text: "Taste a glass of milk straight from the camel.", good: false, why: "Leave it. Raw camel milk may carry the virus. Pasteurised or boiled milk can be drunk." },
  { text: "Stroke a camel that looks unwell.", good: false, why: "Leave it. Keep away from sick animals." },
  { text: "Eat camel meat that is cooked all the way through.", good: true, why: "Fine. Camel meat can be eaten when it is properly cooked and kept apart from raw food." },
  { text: "Bring a grandparent with diabetes to feed the camels.", good: false, why: "Leave it. People at higher risk of severe illness should avoid contact with camels." },
  { text: "Wash your hands again when you leave.", good: true, why: "Do it. After is as important as before." },
];

/** Lesson 2: the three hospital steps. */
export const WARD_STEPS = [
  { id: "room", name: "A room of their own", note: "The ill patient moves to a well-ventilated single room." },
  { id: "gear", name: "Protective gear", note: "Staff wear a mask, eye protection, a gown and gloves." },
  { id: "hands", name: "Clean hands", note: "Hands are cleaned between one patient and the next." },
] as const;

/** Lesson 4: extra notes for some countries. */
export const COUNTRY_NOTES: Record<string, { text: string; facts: FactId[] }> = {
  "682": { text: "First cases identified here and in Jordan in 2012. About 84% of all reported cases.", facts: ["first-found", "saudi-share"] },
  "400": { text: "One of the two countries where the virus was first identified, in 2012.", facts: ["first-found"] },
  "410": { text: "Site of the 2015 hospital outbreak that began with one returning traveller. The total includes one later case, from 2018.", facts: ["korea", "country-table"] },
  "156": { text: "One imported case in 2015. Three more were reported in Urumqi in December 2026, and one of these patients died. None had travelled, and none reported contact with camels. On 24 December 2026 WHO said the source was still being investigated.", facts: ["china-2026", "china-source"] },
};
