import type { ReactNode } from "react";
import { INDEPENDENT } from "@/config/indie";
import { Footer } from "./Footer";
import { LogoShape } from "./Logo";
import { Nav } from "./Nav";

export const Shell = ({ children, home }: { children: ReactNode; home?: boolean }) => (
  <div data-view={home ? "home" : "page"}>
    <LogoShape />
    <a className="skip" href="#main">Skip to content</a>
    <p className="indep">{INDEPENDENT}</p>
    <Nav home={home} />
    <main id="main" tabIndex={-1}>{children}</main>
    <Footer />
  </div>
);
