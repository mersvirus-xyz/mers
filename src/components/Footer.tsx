import Link from "next/link";
import { BRAND } from "@/config/brand";
import { LESSONS } from "@/content/lessons";
import { Logo } from "./Logo";
import { MotionSwitch } from "./MotionSwitch";

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <Link href="/" className="brand" aria-label="MERS Virus, home"><Logo /></Link>
        <div>
          <h2>Learn</h2>
          {LESSONS.map((l) => <Link key={l.slug} href={`/learn/${l.slug}`}>{l.name}</Link>)}
        </div>
        <div>
          <h2>Check</h2>
          <Link href="/sources">Sources</Link>
          <Link href="/sources#ledger">All figures</Link>
          <Link href="/map">All countries</Link>
          <Link href="/faq">Questions</Link>
        </div>
        <div>
          <h2>Unwell?</h2>
          <Link href="/faq#health">After a trip</Link>
          <h2>Project</h2>
          <Link href="/token">Token</Link>
          {BRAND.x && <a href={BRAND.x} rel="noopener">X</a>}
          {BRAND.github && <a href={BRAND.github} rel="noopener">Source code</a>}
        </div>
        <p>Education, not medical advice. If you feel ill after travel, see a health-care provider. Independent project, not linked to WHO or any other health body. Pictures of the virus are illustrations: they are not to scale and their colours are made up.</p>
        <MotionSwitch />
      </div>
    </footer>
  );
}
