import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CareNote } from "@/components/CareNote";
import { Player } from "@/components/lesson/Player";
import { LESSONS, lessonBySlug } from "@/content/lessons";

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => LESSONS.map((l) => ({ slug: l.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const l = lessonBySlug((await params).slug);
  if (!l) return {};
  return { title: l.title, description: l.lead, alternates: { canonical: `/learn/${l.slug}` } };
}

export default async function LessonPage({ params }: Props) {
  const l = lessonBySlug((await params).slug);
  if (!l) notFound();
  const n = LESSONS[l.n];
  return (
    <main id="main" data-view="lesson">
      <Player key={l.slug} lesson={l} next={n ? { slug: n.slug, name: n.name } : null} />
      <CareNote independent />
    </main>
  );
}
