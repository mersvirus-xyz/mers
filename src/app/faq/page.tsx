import type { Metadata } from "next";
import { CareNote } from "@/components/CareNote";
import { FaqList } from "@/components/FaqList";
import { Shell } from "@/components/Shell";

export const metadata: Metadata = { title: "Questions", description: "Short answers about MERS, travel, camels and this site.", alternates: { canonical: "/faq" } };

export default function Faq() {
  return (
    <Shell>
      <div className="page wrap faq">
        <div className="top"><h1>Questions, answered briefly</h1></div>
        <FaqList />
      </div>
      <CareNote />
    </Shell>
  );
}
