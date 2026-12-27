import { ASSETS } from "../config/assets.ts";
import { BRAND, CHAIN, TOKEN } from "../config/brand.ts";
/** Token metadata. Unknown values stay empty. */
export const tokenJson = () => ({
  name: BRAND.name,
  symbol: BRAND.ticker,
  description: `The ${BRAND.name} token on ${CHAIN.name}. Independent education project, not linked to WHO or any health body. The token funds no research, patients or relief, gives nothing on the site, and can lose all its value.`,
  image: `${BRAND.url}${ASSETS.logo}`,
  website: BRAND.url,
  x: BRAND.x,
  github: BRAND.github,
  chainId: CHAIN.id,
  address: TOKEN.address,
});
