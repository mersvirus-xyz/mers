// Image slots. Raise the number in the file name when the picture changes, so that no cache keeps the old one (or run `npm run assets` with a new logo) and the whole site follows.
export const ASSETS = {
  /** Square logo, 512 px, used by token.json and wallets. */
  logo: "/brand/logo-v2.webp",
} as const;
