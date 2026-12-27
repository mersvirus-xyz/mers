import type { Metadata } from "next";
import { CareNote } from "@/components/CareNote";
import { LessonList } from "@/components/LessonList";
import { Shell } from "@/components/Shell";

export const metadata: Metadata = { title: "Lessons", description: "Six free lessons about MERS, each with something to do and a short quiz.", alternates: { canonical: "/learn" } };

export default function Learn() {
  return (
    <Shell>
      <div className="page wrap">
        <div className="top">
          <h1>Six lessons, in any order</h1>
          <p>Each one has five short steps and a summary: a little reading, one thing to try, and two questions.</p>
        </div>
        <LessonList />
      </div>
      <CareNote />
    </Shell>
  );
}
