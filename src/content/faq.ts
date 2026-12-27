import { TOKEN_NOTES } from "../config/token-notes.ts";
import type { FactId } from "./facts";
export type Faq = { q: string; a: string[]; facts: FactId[] };
export type FaqGroup = { id: string; name: string; items: Faq[] };

export const FAQ: FaqGroup[] = [
  {
    id: "health",
    name: "Health",
    items: [
      { q: "I have a cough and a fever. Could it be MERS, and what now?", a: ["Only a laboratory test can tell. See a health-care provider if it started within two weeks of your return from a country that reports MERS. That includes trips for work, family, Hajj or Umrah.", "Do the same if you have been near camels, even without a trip, or close to a MERS patient in the last 14 days. After close contact with a patient, contact a provider even if you feel well.", "Say where you travelled and whether you were near camels, a patient or a hospital. Wear a mask around other people. If you have severe trouble breathing, call your local emergency number."], facts: ["after-travel", "lab-test", "camel-history", "contact-14", "care-cdc", "hygiene", "emergency"] },
      { q: "Is there a cure?", a: ["There is no specific medicine for MERS yet. Doctors treat the symptoms and support breathing and other organs while the body recovers. Several medicines and vaccines are being developed."], facts: ["no-vaccine"] },
      { q: "Can I drink camel milk or eat camel meat?", a: ["Yes, once it has been pasteurised, cooked or heated in another way. Keep it apart from raw food. Raw milk is the one to avoid."], facts: ["camel-food", "camel-care"] },
      { q: "Can someone have MERS without symptoms?", a: ["Yes. Such cases were found by testing people around known patients. Whether they pass the virus on is not known."], facts: ["no-symptoms"] },
    ],
  },
  {
    id: "travel",
    name: "Travel and places",
    items: [
      { q: "Does WHO advise against travel because of MERS?", a: ["No. WHO recommends no travel or trade restrictions and no special screening at borders."], facts: ["no-restrictions"] },
      { q: "My country is not on the map. Is the risk zero?", a: ["No country can promise that, because travellers can carry the virus. It does mean that no case has been reported to WHO from there. Indonesia, for example, has none on WHO's list."], facts: ["country-table", "indonesia"] },
      { q: "Should people stop keeping camels?", a: ["No. The advice is about habits, not about giving up camels: wash hands, keep away from sick animals, and heat milk and meat. People at higher risk of severe illness should avoid contact with camels."], facts: ["camel-care", "high-risk-avoid"] },
      { q: "I work with camels every day. What helps?", a: ["WHO advises washing hands often and wearing face protection and protective clothing. Take the clothing off after work, wash it daily, and keep it away from your family. Never slaughter a sick animal for food.", "If you get a fever, a cough or trouble breathing, see a health-care provider and mention the camels."], facts: ["camel-work", "camel-history"] },
    ],
  },
  {
    id: "site",
    name: "This site",
    items: [
      { q: "Who checks the figures?", a: ["Each figure is taken from an official or peer-reviewed page, with its date and the place in that page. The Sources page lists all of them, so you can check for yourself. No doctor or health body has reviewed this site."], facts: [] },
      { q: "Do you store what I do here?", a: ["No. Your progress stays in this browser, and you can erase it on the Lessons page. There are no accounts, no analytics and no cookies."], facts: [] },
      { q: "How big is a real virus?", a: ["Far too small to see: a coronavirus is about 80 to 120 nanometres across. The particles in the pictures are enlarged enormously, and their colours are made up."], facts: ["particle-size"] },
      { q: "What does the token have to do with the lessons?", a: [TOKEN_NOTES.faq], facts: [] },
    ],
  },
];
