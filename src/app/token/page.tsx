import type { Metadata } from "next";
import Link from "next/link";
import { Copy } from "@/components/Copy";
import { Shell } from "@/components/Shell";
import { BRAND, CHAIN, TOKEN } from "@/config/brand";
import { TOKEN_NOTES } from "@/config/token-notes";

const OG = {
  title: `The ${BRAND.symbol} token: facts and limits`,
  description: "An independent project's token. Not linked to WHO or any health body. It funds no research, patients or relief, gives nothing on the site, and can lose all its value.",
};
// Its own preview, so that a shared link to this page never looks like a health page. The image is opengraph-image.png here.
export const metadata: Metadata = {
  title: { absolute: OG.title },
  description: OG.description,
  alternates: { canonical: "/token" },
  openGraph: { type: "website", siteName: BRAND.name, url: "/token", locale: "en_GB", ...OG },
  twitter: { card: "summary_large_image", ...OG, ...(BRAND.xHandle ? { site: BRAND.xHandle } : {}) },
};

const PLAIN = [
  { t: "Independent", d: "This is an independent education project. It is not linked to WHO or to any other health body." },
  { t: "Funds nothing medical", d: "The token pays for no research, no patients and no relief work." },
  { t: "Gives nothing on this site", d: "Every lesson is free for everyone. Holding the token unlocks nothing." },
  { t: TOKEN_NOTES.earnTitle, d: TOKEN_NOTES.earn },
  { t: "Can lose all its value", d: "Nobody promises a value. Do not spend money you cannot afford to lose." },
];

export default function Token() {
  return (
    <Shell>
      <div className="page wrap">
        <div className="top">
          <h1>The token, kept apart</h1>
          <p>{BRAND.symbol} is the {BRAND.name} token on {CHAIN.name}. It has no part in the lessons, and the lessons never ask for it.</p>
        </div>

        <section className="tk">
          <h2>Name and address</h2>
          <div>
            <dl>
              <div><dt>Name</dt><dd>{BRAND.name}</dd></div>
              <div><dt>Ticker</dt><dd>{BRAND.symbol}</dd></div>
              <div><dt>Network</dt><dd>{CHAIN.name}, chain id {CHAIN.id}</dd></div>
              <div><dt>Contract address</dt><dd>{TOKEN.label}</dd></div>
            </dl>
            {TOKEN.live ? (
              <div className="row"><Copy text={TOKEN.address} /><a className="btn sm ghost" href={TOKEN.explorerUrl} rel="noopener">View on the explorer</a><a className="btn sm ghost" href={TOKEN.tradeUrl} rel="noopener">Open on Pons</a></div>
            ) : (
              <p>There is no address yet. Until one appears on this page, anything offered under this name elsewhere is not ours.</p>
            )}
          </div>
        </section>

        <section className="tk">
          <h2>Check before you act</h2>
          <div>
            <div className="it"><h3>Compare the whole address</h3><p>Hold every character next to the one on this page, not only the first and last few. Look at the site address too: {BRAND.domain}.</p></div>
            <div className="it"><h3>Other tokens use the same ticker</h3><p>Anyone can create a token called MERS. A matching name or logo proves nothing. Only the address tells them apart.</p></div>
          </div>
        </section>

        <section className="tk">
          <h2>Said plainly</h2>
          <div>{PLAIN.map((p) => <div className="it" key={p.t}><h3>{p.t}</h3><p>{p.d}</p></div>)}</div>
        </section>
        <p className="keep">Looking for the health content? <Link href="/learn">Go to the lessons</Link></p>
      </div>
    </Shell>
  );
}
