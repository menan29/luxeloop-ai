import fs from "node:fs";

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

const motifs = [
  "Noor", "Aabha", "Mehr", "Zar", "Sunehri", "Nazaakat",
  "Riwaayat", "Saanjh", "Aarohi", "Shahi", "Gul", "Aks",
  "Zoya", "Kayaan", "Tara", "Vihaan", "Sufi", "Ayan",
  "Mirza", "Roshan", "Iyla", "Dev", "Kavya", "Samaira",
];

const palettes = [
  { color: "Ivory", palette: "ivory-gold", fabric: "Raw Silk", mood: "old-money" },
  { color: "Emerald", palette: "emerald", fabric: "Silk Brocade", mood: "royal-heritage" },
  { color: "Burgundy", palette: "burgundy", fabric: "Velvet", mood: "romantic" },
  { color: "Midnight Black", palette: "midnight-black", fabric: "Italian Wool", mood: "minimalist" },
  { color: "Rose Gold", palette: "rose-gold", fabric: "Satin Organza", mood: "romantic" },
  { color: "Cobalt", palette: "cobalt-blue", fabric: "Chanderi Silk", mood: "avant-garde" },
  { color: "Champagne", palette: "champagne", fabric: "Tulle and Sequin", mood: "gala-ready" },
  { color: "Sage", palette: "sage-green", fabric: "Linen Silk", mood: "minimalist" },
  { color: "Ruby", palette: "ruby-red", fabric: "Crepe Satin", mood: "dramatic" },
  { color: "Pearl", palette: "pearl-silver", fabric: "Georgette", mood: "soft-glam" },
  { color: "Saffron", palette: "saffron", fabric: "Handloom Cotton Silk", mood: "festive" },
  { color: "Plum", palette: "plum", fabric: "Matka Silk", mood: "royal-heritage" },
];

const garmentsByGender = {
  women: [
    "Lehenga", "Silk Sari", "Anarkali Set", "Gown",
    "Sculpted Midi Dress", "Cocktail Dress", "Kurta Set", "Resort Co-ord",
    "Tailored Suit", "Evening Maxi", "Embroidered Sharara", "Cape Gown",
  ],
  men: [
    "Sherwani", "Bandhgala", "Tuxedo", "Tailored Suit",
    "Kurta Set", "Structured Blazer", "Resort Co-ord", "Velvet Dinner Jacket",
    "Nehru Jacket Set", "Formal Three-Piece",
  ],
  unisex: [
    "Oversized Blazer", "Structured Trench Coat", "Bandhgala",
    "Luxury Knit Set", "Resort Co-ord",
  ],
};

const occasionsByGender = {
  women: [
    ["wedding-guest", "sangeet", "festive"],
    ["wedding-guest", "mehendi", "festive"],
    ["wedding-guest", "festive", "family-celebration"],
    ["black-tie", "gala", "reception"],
    ["cocktail", "reception", "gala"],
    ["cocktail", "birthday", "engagement"],
    ["festive", "puja", "day-wedding"],
    ["resort", "holiday", "day-event"],
    ["formal", "cocktail", "reception"],
    ["black-tie", "gala", "reception"],
    ["sangeet", "wedding-guest", "festive"],
    ["black-tie", "gala", "red-carpet"],
  ],
  men: [
    ["wedding-guest", "sangeet", "festive"],
    ["wedding-guest", "reception", "festive"],
    ["black-tie", "gala", "reception"],
    ["formal", "black-tie", "reception"],
    ["festive", "puja", "day-wedding"],
    ["formal", "cocktail", "work-event"],
    ["resort", "holiday", "day-event"],
    ["black-tie", "gala", "reception"],
    ["wedding-guest", "festive", "family-celebration"],
    ["formal", "black-tie", "gala"],
  ],
  unisex: [
    ["formal", "cocktail", "work-event"],
    ["resort", "travel", "day-event"],
    ["wedding-guest", "festive", "gala"],
    ["travel", "resort", "day-event"],
    ["resort", "holiday", "cocktail"],
  ],
};

// Avoid odd pairings like "tulle and sequin oversized blazer"
const garmentFabricOverride = {
  "Oversized Blazer": "Italian Wool",
  "Structured Trench Coat": "Linen Silk",
  "Luxury Knit Set": "Raw Silk",
  "Resort Co-ord": "Linen Silk",
  "Velvet Dinner Jacket": "Velvet",
  "Tuxedo": "Italian Wool",
  "Formal Three-Piece": "Italian Wool",
  "Structured Blazer": "Italian Wool",
};

const settingByOccasion = {
  "wedding-guest": "sunlit heritage sandstone arches with warm golden hour light",
  "sangeet": "warm courtyard at dusk with soft ambient lanterns",
  "black-tie": "dimly lit luxury hotel lobby with marble columns and warm brass accents",
  "gala": "grand hotel staircase with warm chandelier glow",
  "cocktail": "moody modern lounge with warm architectural lighting",
  "festive": "carved stone courtyard with soft afternoon light",
  "resort": "minimalist limestone terrace with warm coastal sunlight",
  "formal": "quiet minimalist art gallery with soft directional natural light",
  "travel": "sunlit architectural colonnade with soft natural shadows",
};

function articleFor(phrase) {
  return /^[aeiou]/i.test(phrase.trim()) ? "an" : "a";
}

function buildEntry(id, gender, index) {
  // Coprime-ish stride so adjacent items jump across colors and motifs cleanly
  const palette = palettes[(index * 7 + id * 3) % palettes.length];
  const motif = motifs[(index * 11 + id) % motifs.length];
  const garment = garmentsByGender[gender][index % garmentsByGender[gender].length];
  const designer = designers[(index * 5 + id) % designers.length];
  const occasions = occasionsByGender[gender][index % occasionsByGender[gender].length];
  const fabric = garmentFabricOverride[garment] ?? palette.fabric;

  const name = `${motif} ${palette.color} ${garment}`;
  const slug = `${motif}-${palette.palette}-${garment}-${id}`
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const subject =
    gender === "women"
      ? "an Indian woman"
      : gender === "men"
        ? "an Indian man"
        : "an androgynous South Asian model";

  const outfitPhrase = `${palette.color.toLowerCase()} ${fabric.toLowerCase()} ${garment.toLowerCase()}`;
  const setting =
    settingByOccasion[occasions[0]] ??
    "a refined architectural interior with warm moody lighting";

  const prompt = `Editorial luxury fashion lookbook photography, three-quarter portrait of ${subject} wearing ${articleFor(outfitPhrase)} ${outfitPhrase} with clean tailoring and subtle detailing, standing in ${setting}. Editorial magazine aesthetic, 85mm lens, shallow depth of field, warm muted color grading, photorealistic, 3:4 framing.`;

  return {
    id,
    slug,
    name,
    gender,
    garment,
    designer,
    color: palette.color,
    fabric,
    mood: palette.mood,
    occasions,
    prompt,
  };
}

const manifest = [
  ...Array.from({ length: 72 }, (_, i) => buildEntry(i + 5, "women", i)),
  ...Array.from({ length: 49 }, (_, i) => buildEntry(i + 77, "men", i)),
  ...Array.from({ length: 15 }, (_, i) => buildEntry(i + 126, "unisex", i)),
];

fs.writeFileSync("luxeloop-prompt-manifest.json", JSON.stringify(manifest, null, 2));
console.log(`Wrote ${manifest.length} entries to luxeloop-prompt-manifest.json`);