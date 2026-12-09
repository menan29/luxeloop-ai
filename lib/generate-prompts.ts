// lib/generate-prompts.ts
import { writeFileSync } from "fs";
import { demoCatalog, type Outfit } from "./catalog";

const STYLE =
  "Full-length, front-facing standing pose, setting and lighting matching the attached reference photo, " +
  "shallow depth of field, sharp focus on the garment's fabric and detailing, " +
  "4:5 vertical composition, realistic skin texture, natural proportions, " +
  "no distortion of hands or face. No text, no logos, no watermark.";

// Friendlier color names for the prompt. Anything not listed falls back to lowercase.
const COLOR_WORDS: Record<string, string> = {
  Red: "deep red",
  Green: "emerald green",
  Black: "black",
  Ruby: "deep ruby red",
  Plum: "deep plum",
  Burgundy: "burgundy",
  Cobalt: "cobalt blue",
  Pearl: "pearl silver",
};
const label = (s: string) => s.replaceAll("-", " ").replace("co ord", "co-ord");

const article = (word: string) => (/^[aeiou]/i.test(word) ? "an" : "a");

const modelFor = (o: Outfit) =>
  o.gender === "women" ? "female model" : o.gender === "men" ? "male model" : "model";

function promptFor(o: Outfit): string {
  const color = COLOR_WORDS[o.color] ?? o.color.toLowerCase();
  const garment = `${color} ${label(o.category)}`;
  const fabric = o.fabric.toLowerCase();
  return `${article(color)[0].toUpperCase() + article(color).slice(1)} ${modelFor(o)} wearing ${article(color)} ${garment} made of ${fabric}. ${STYLE}`
    .replaceAll('"', "'");
}

const rows = demoCatalog.map((o) => `${o.slug}.jpg,"${promptFor(o)}"`);
writeFileSync("prompts.csv", ["filename,prompt", ...rows].join("\n"));
console.log(`Wrote ${rows.length} prompts to prompts.csv`);