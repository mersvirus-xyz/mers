import { BRAND, FACTS_CHECKED_ON, TOKEN } from "@/config/brand";
import { SOURCES } from "@/content/facts";
import { LESSONS } from "@/content/lessons";
export const dynamic = "force-static";
export function GET() {
  const lines = [
    `# ${BRAND.name}`,
    "",
    `> ${BRAND.description}`,
    "",
    "Education, not medical advice. Independent project, not linked to WHO or any other health body.",
    "",
    "## Lessons",
    ...LESSONS.map((l) => `- [${l.title}](${BRAND.url}/learn/${l.slug}): ${l.lead}`),
    "",
    `## Sources (facts checked on ${FACTS_CHECKED_ON})`,
    ...Object.values(SOURCES).map((s) => `- [${s.title}](${s.url}), ${s.publisher}, ${s.date}`),
    "",
    "## Other pages",
    `- [Country map](${BRAND.url}/map): reported cases for each of the 27 countries`,
    `- [Sources](${BRAND.url}/sources)`,
    `- [Questions](${BRAND.url}/faq)`,
    `- [Token](${BRAND.url}/token): separate from the health content. It gives nothing on the site. Contract address: ${TOKEN.label}.`,
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
