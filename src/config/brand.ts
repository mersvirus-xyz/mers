// Single place to change the project's identity. To publish the token address, replace the value of CA below: the token page,
// token.json and the trade link all follow. Anything that is not 0x + 40 hex digits reads as "not announced yet".

const CA: string = "0x963be72792afc83b2c68ba976224200fa04bf8b2";

/** True once the domain serves this site. While false, pages ask search engines not to index them. */
export const DOMAIN_LIVE: boolean = true;

/** Day on which every source was last opened and compared. Shown on /sources. Run `npm run facts:check` before changing it. */
export const FACTS_CHECKED_ON: string = "2026-12-26";

/** X account without the @. Empty hides every X link. */
const X_HANDLE: string = "mersvirusxyz";
/** Public source repository. Empty hides every link to it. */
const GITHUB: string = "https://github.com/mersvirus-xyz/mers";

export const isAddress = (v: string): v is `0x${string}` => /^0x[0-9a-fA-F]{40}$/.test(v);

/** Everything the site shows about the token address, worked out from one value. */
export function tokenState(ca: string) {
  const live = isAddress(ca);
  return {
    live,
    address: live ? ca : "",
    label: live ? ca : "TBA",
    tradeUrl: live ? `https://ponsfamily.com/launchpad/${ca.toLowerCase()}` : "",
    explorerUrl: live ? `${CHAIN.explorer}/token/${ca}` : "",
  };
}

export const CHAIN = {
  id: 4663,
  name: "Robinhood Chain",
  explorer: "https://robinhoodchain.blockscout.com",
} as const;

const DOMAIN = "mersvirus.xyz";
export const BRAND = {
  name: "MERS Virus",
  ticker: "MERS",
  symbol: "$MERS",
  domain: DOMAIN,
  url: `https://${DOMAIN}`,
  tagline: "the virus behind MERS, seen up close",
  description:
    "Six free, interactive lessons about Middle East respiratory syndrome: where the virus comes from, how it spreads, symptoms, the map, COVID-19 compared, and prevention. Every figure is dated and sourced. Independent project, not linked to WHO. Education, not medical advice.",
  x: X_HANDLE ? `https://x.com/${X_HANDLE}` : "",
  xHandle: X_HANDLE ? `@${X_HANDLE}` : "",
  github: GITHUB,
} as const;
export const TOKEN = tokenState(CA);
