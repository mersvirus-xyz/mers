import type { FactId } from "./facts";

/** The particle, layer by layer, for the scroll section on the home page. */
export type Layer = {
  title: string;
  text: string;
  /** Written on the label that points at the model. */
  label: string;
  /** Which spot of the model the label points to. */
  at: "spike" | "envelope" | "edge" | "rna";
  /** How far the shell is open, as an angle in radians. */
  cut: number;
  facts: FactId[];
};
export const ANATOMY: readonly Layer[] = [
  { title: "Spike protein", label: "Spike protein", at: "spike", cut: 0, text: "Groups of three proteins stand out from the surface. They fasten the virus to a receptor on human cells called DPP4, then help it get inside.", facts: ["spike", "proteins"] },
  { title: "Envelope", label: "Envelope", at: "envelope", cut: 0, text: "The outer shell. Membrane protein and the small envelope protein sit in it, and both help new particles take shape.", facts: ["proteins"] },
  { title: "Shell, cut open", label: "Shell, in cross-section", at: "edge", cut: 1.02, text: "The whole particle is about 80 to 120 nanometres across. Roughly a thousand of them, side by side, would span a tenth of a millimetre.", facts: ["particle-size"] },
  { title: "RNA genome", label: "RNA and nucleocapsid", at: "rna", cut: 1.2, text: "One strand of RNA, about 30,000 letters long, wound up with nucleocapsid protein. It carries the instructions for making more virus.", facts: ["genome", "proteins"] },
];
