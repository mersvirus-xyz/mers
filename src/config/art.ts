// Pictures of the site. Imported files get a hash in their address, so a changed picture is never served from an old cache.
import compare from "@/art/compare.webp";
import map from "@/art/map.webp";
import origin from "@/art/origin.webp";
import prevention from "@/art/prevention.webp";
import spread from "@/art/spread.webp";
import symptoms from "@/art/symptoms.webp";

export const LESSON_ART: Record<string, string> = {
  origin: origin.src,
  spread: spread.src,
  symptoms: symptoms.src,
  map: map.src,
  compare: compare.src,
  prevention: prevention.src,
};
