// generate_catalog.mjs
import fs from "node:fs";
import path from "node:path";

const MANIFEST_PATH = "image-catalog-manifest.json";
const LIBRARY_CANDIDATES = [
  "luxeloop-image-library.json",
  "luxeloop-image-library (1).json",
];
const OUT_FILE = path.join("lib", "catalog.ts");

if (!fs.existsSync(MANIFEST_PATH)) {
  console.error(`Missing ${MANIFEST_PATH}. Run node normalize_images.mjs first.`);
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, "utf8"));

// Optional enrichment map keyed by stripped slug
const libraryMap = new Map();
for (const candidate of LIBRARY_CANDIDATES) {
  if (fs.existsSync(candidate)) {
    const rawLib = JSON.parse(fs.readFileSync(candidate, "utf8"));
    for (const item of rawLib) {
      if (!item?.slug) continue;
      const baseSlug = String(item.slug).replace(/-\d+$/, "");
      if (!libraryMap.has(baseSlug)) {
        libraryMap.set(baseSlug, item);
      }
    }
    break;
  }
}

const designers = [
  "Aaraya Studio",
  "Maison Arjun",
  "Nila House",
  "Atelier 27",
  "Vespera Couture",
  "Ruhani Atelier",
  "House of Serein",
  "Kaushik & Co.",
];

const colorRules = [
  { match: ["ivory-gold", "ivory"], color: "Ivory", palette: "ivory-gold" },
  { match: ["crisp-white-silver", "crisp-white", "white"], color: "Crisp White", palette: "crisp-white-silver" },
  { match: ["pearl-silver", "pearl"], color: "Pearl", palette: "pearl-silver" },
  { match: ["silver-grey", "silver"], color: "Silver-Grey", palette: "silver-grey" },
  { match: ["gunmetal-grey", "gunmetal"], color: "Gunmetal Grey", palette: "gunmetal-grey" },
  { match: ["midnight-black", "midnight-wool", "onyx", "black"], color: "Midnight Black", palette: "midnight-black" },
  { match: ["emerald"], color: "Emerald", palette: "emerald" },
  { match: ["mint-sage", "sage-green", "sage"], color: "Sage", palette: "sage-green" },
  { match: ["cobalt-blue", "cobalt"], color: "Cobalt", palette: "cobalt-blue" },
  { match: ["powder-blue", "sapphire"], color: "Powder Blue", palette: "powder-blue" },
  { match: ["burgundy"], color: "Burgundy", palette: "burgundy" },
  { match: ["plum"], color: "Plum", palette: "plum" },
  { match: ["ruby-red", "ruby"], color: "Ruby", palette: "ruby-red" },
  { match: ["vermilion-red", "vermilion"], color: "Vermilion Red", palette: "vermilion-red" },
  { match: ["rose-gold"], color: "Rose Gold", palette: "rose-gold" },
  { match: ["dusty-rose"], color: "Dusty Rose", palette: "dusty-rose" },
  { match: ["coral-pink", "blush"], color: "Coral Pink", palette: "coral-pink" },
  { match: ["peach-blossom", "peach"], color: "Peach Blossom", palette: "peach-blossom" },
  { match: ["champagne"], color: "Champagne", palette: "champagne" },
  { match: ["antique-gold"], color: "Antique Gold", palette: "antique-gold" },
  { match: ["bronze"], color: "Bronze", palette: "bronze" },
  { match: ["marigold-yellow", "marigold"], color: "Marigold Yellow", palette: "marigold-yellow" },
  { match: ["saffron"], color: "Saffron", palette: "saffron" },
  { match: ["burnt-orange"], color: "Burnt Orange", palette: "burnt-orange" },
  { match: ["terracotta"], color: "Terracotta", palette: "terracotta" },
  { match: ["lavender"], color: "Lavender", palette: "lavender" },
];

const garmentRules = [
  { match: ["trench-coat"], garment: "Structured Trench Coat", gender: "unisex", fabric: "Linen Silk", mood: "old-money", rate: 1600, occasions: ["resort", "travel", "day-event"] },
  { match: ["oversized-blazer"], garment: "Oversized Blazer", gender: "unisex", fabric: "Italian Wool", mood: "minimalist", rate: 1450, occasions: ["formal", "cocktail", "work-event"] },
  { match: ["luxury-knit-set"], garment: "Luxury Knit Set", gender: "unisex", fabric: "Raw Silk", mood: "old-money", rate: 1350, occasions: ["resort", "travel", "day-event"] },
  { match: ["sherwani", "achkan"], garment: "Sherwani", gender: "men", fabric: "Raw Silk", mood: "royal-heritage", rate: 2400, occasions: ["wedding-guest", "sangeet", "festive"] },
  { match: ["bandhgala"], garment: "Bandhgala", gender: "men", fabric: "Silk Brocade", mood: "royal-heritage", rate: 2100, occasions: ["wedding-guest", "reception", "festive"] },
  { match: ["tuxedo", "dinner-suit"], garment: "Tuxedo", gender: "men", fabric: "Italian Wool", mood: "minimalist", rate: 2200, occasions: ["black-tie", "gala", "reception"] },
  { match: ["formal-three-piece"], garment: "Formal Three-Piece", gender: "men", fabric: "Italian Wool", mood: "old-money", rate: 2300, occasions: ["formal", "black-tie", "gala"] },
  { match: ["nehru-jacket"], garment: "Nehru Jacket Set", gender: "men", fabric: "Handloom Cotton Silk", mood: "festive", rate: 1550, occasions: ["wedding-guest", "festive", "family-celebration"] },
  { match: ["structured-blazer", "safari-suit"], garment: "Structured Blazer", gender: "men", fabric: "Italian Wool", mood: "minimalist", rate: 1500, occasions: ["formal", "cocktail", "work-event"] },
  { match: ["dinner-jacket"], garment: "Velvet Dinner Jacket", gender: "men", fabric: "Velvet", mood: "dramatic", rate: 2150, occasions: ["black-tie", "gala", "reception"] },
  { match: ["lehenga"], garment: "Lehenga", gender: "women", fabric: "Raw Silk", mood: "royal-heritage", rate: 2600, occasions: ["wedding-guest", "sangeet", "festive"] },
  { match: ["sari", "saree"], garment: "Silk Sari", gender: "women", fabric: "Chanderi Silk", mood: "royal-heritage", rate: 1850, occasions: ["wedding-guest", "mehendi", "festive"] },
  { match: ["anarkali"], garment: "Anarkali Set", gender: "women", fabric: "Matka Silk", mood: "festive", rate: 1950, occasions: ["wedding-guest", "festive", "family-celebration"] },
  { match: ["sharara"], garment: "Embroidered Sharara", gender: "women", fabric: "Crepe Satin", mood: "festive", rate: 1900, occasions: ["sangeet", "wedding-guest", "festive"] },
  { match: ["cape-gown"], garment: "Cape Gown", gender: "women", fabric: "Satin Organza", mood: "gala-ready", rate: 2500, occasions: ["black-tie", "gala", "red-carpet"] },
  { match: ["gown", "evening-maxi"], garment: "Evening Gown", gender: "women", fabric: "Satin", mood: "gala-ready", rate: 2350, occasions: ["black-tie", "gala", "reception"] },
  { match: ["midi-dress", "cocktail-dress"], garment: "Cocktail Dress", gender: "women", fabric: "Crepe Satin", mood: "romantic", rate: 1650, occasions: ["cocktail", "birthday", "engagement"] },
  { match: ["resort-co-ord", "co-ord", "tunic"], garment: "Resort Co-ord", gender: "women", fabric: "Linen Silk", mood: "minimalist", rate: 1300, occasions: ["resort", "holiday", "day-event"] },
  { match: ["kurta"], garment: "Kurta Set", gender: "women", fabric: "Handloom Cotton Silk", mood: "festive", rate: 1250, occasions: ["festive", "puja", "day-wedding"] },
  { match: ["tailored-suit", "suit"], garment: "Tailored Suit", gender: "women", fabric: "Italian Wool", mood: "minimalist", rate: 1750, occasions: ["formal", "cocktail", "reception"] },
];

function titleCase(str) {
  return str
    .split("-")
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

function inferOutfit(entry, idx) {
  const slug = entry.slug;
  const lib = libraryMap.get(slug);

  const colorRule =
    colorRules.find((r) => r.match.some((token) => slug.includes(token))) ?? {
      color: "Ivory",
      palette: "ivory-gold",
    };

  const garmentRule =
    garmentRules.find((r) => r.match.some((token) => slug.includes(token))) ?? {
      garment: "Evening Ensemble",
      gender: "women",
      fabric: "Silk",
      mood: "minimalist",
      rate: 1600,
      occasions: ["cocktail", "formal", "festive"],
    };

  const motifToken = slug.split("-")[0] || "Noor";
  const motif = lib?.name
    ? String(lib.name).split(" ")[0]
    : titleCase(motifToken);

  const gender = lib?.gender || garmentRule.gender;
  const color = lib?.color || colorRule.color;
  const colorPalette = lib?.color_palette || colorRule.palette;
  const garment = lib?.garment || garmentRule.garment;
  const fabric = lib?.fabric || garmentRule.fabric;
  const mood = lib?.mood || garmentRule.mood;
  const occasions = Array.isArray(lib?.occasions) && lib.occasions.length
    ? lib.occasions
    : garmentRule.occasions;
  const designer = lib?.designer || designers[(idx * 3 + entry.id) % designers.length];

  // Slight rate variation by designer tier
  const tierOffset = (idx % 4) * 150;
  const dailyRate = garmentRule.rate + tierOffset;

  const name = lib?.name || `${motif} ${color} ${garment}`;

  return {
    id: entry.id,
    slug,
    name,
    gender,
    category: garment,
    designer,
    color,
    color_palette: colorPalette,
    fabric,
    mood,
    occasions,
    daily_rate: dailyRate,
    image: entry.image,
  };
}

const outfits = manifest.map((entry, idx) => inferOutfit(entry, idx));

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });

const tsContent = `export type OutfitGender = "women" | "men" | "unisex";

export interface Outfit {
  id: number;
  slug: string;
  name: string;
  gender: OutfitGender;
  category: string;
  designer: string;
  color: string;
  color_palette: string;
  fabric: string;
  mood: string;
  occasions: string[];
  daily_rate: number;
  image: string;
}

export const CATALOG: Outfit[] = ${JSON.stringify(outfits, null, 2)};

export function getOutfitBySlug(slug: string): Outfit | undefined {
  return CATALOG.find((item) => item.slug === slug);
}
`;

fs.writeFileSync(OUT_FILE, tsContent);
console.log(`Generated ${outfits.length} outfits in ${OUT_FILE}`);