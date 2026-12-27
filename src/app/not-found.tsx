import type { Metadata } from "next";
import Link from "next/link";
import { Shell } from "@/components/Shell";
export const metadata: Metadata = { title: "Page not found" };
export default function NotFound() {
  return (
    <Shell>
      <div className="page wrap">
        <div className="top">
          <h1>Nothing under the lens here</h1>
          <p>This page does not exist, or it has moved.</p>
        </div>
        <Link className="btn" href="/learn">Go to the lessons</Link>
      </div>
    </Shell>
  );
}
