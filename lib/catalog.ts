// Demo inventory used to seed the database and generate image prompts.

export const RENTAL_ESTIMATE_DAYS = 3;

export type OutfitGender = "women" | "men" | "unisex";

export interface Outfit {
  id: number;
  slug: string;
  name: string;
  brand: string;
  designer_house: string;
  category: string;
  gender: OutfitGender;
  occasion: string;
  occasions: string[];
  vibe_tags: string[];
  color: string;
  color_palette: string;
  fabric: string;
  sizes: string[];
  pricePerDay: number;
  daily_rate: number;
  security_deposit: number;
  rating: string;
  description: string;
  image: string;
  featured?: boolean;
}

const designers = ["Aaraya Studio", "Maison Arjun", "Nila House", "Atelier 27", "Vespera Couture", "Ruhani Atelier", "House of Serein", "Kaushik & Co."];

const palettes = [
  { color: "Ivory", palette: "ivory-gold", mood: "old-money" },
  { color: "Emerald", palette: "emerald", mood: "royal-heritage" },
  { color: "Burgundy", palette: "burgundy", mood: "romantic" },
  { color: "Midnight Black", palette: "midnight-black", mood: "minimalist" },
  { color: "Rose Gold", palette: "rose-gold", mood: "romantic" },
  { color: "Cobalt", palette: "cobalt-blue", mood: "avant-garde" },
  { color: "Champagne", palette: "champagne", mood: "gala-ready" },
  { color: "Sage", palette: "sage-green", mood: "minimalist" },
  { color: "Ruby", palette: "ruby-red", mood: "dramatic" },
  { color: "Pearl", palette: "pearl-silver", mood: "soft-glam" },
  { color: "Saffron", palette: "saffron", mood: "festive" },
  { color: "Plum", palette: "plum", mood: "royal-heritage" },
];

const garments: Record<OutfitGender, string[]> = {
  women: ["Lehenga", "Silk Sari", "Anarkali Set", "Gown", "Sculpted Midi Dress", "Cocktail Dress", "Kurta Set", "Resort Co-ord", "Tailored Suit", "Evening Maxi", "Embroidered Sharara", "Cape Gown"],
  men: ["Sherwani", "Bandhgala", "Tuxedo", "Tailored Suit", "Kurta Set", "Structured Blazer", "Resort Co-ord", "Velvet Dinner Jacket", "Nehru Jacket Set", "Formal Three-Piece"],
  unisex: ["Oversized Blazer", "Structured Trench Coat", "Bandhgala", "Luxury Knit Set", "Resort Co-ord"],
};

// Only fabrics that suit each garment, so generated looks stay believable.
const garmentFabrics: Record<string, string[]> = {
  "Lehenga": ["Raw Silk", "Chanderi Silk", "Tissue Organza"],
  "Silk Sari": ["Handloom Organza Silk", "Matka Silk", "Kanjivaram Silk"],
  "Anarkali Set": ["Chanderi Silk", "Georgette"],
  "Gown": ["Satin Organza", "Tulle and Sequin", "Georgette"],
  "Sculpted Midi Dress": ["Crepe Satin", "Silk Crepe"],
  "Cocktail Dress": ["Satin", "Crepe Satin", "Velvet"],
  "Kurta Set": ["Chanderi Silk", "Linen Silk"],
  "Resort Co-ord": ["Linen Silk", "Cotton Silk"],
  "Tailored Suit": ["Italian Wool", "Silk Crepe"],
  "Evening Maxi": ["Georgette", "Silk Chiffon"],
  "Embroidered Sharara": ["Chanderi Silk", "Raw Silk"],
  "Cape Gown": ["Velvet", "Satin Organza"],
  "Sherwani": ["Chanderi Silk", "Raw Silk", "Silk Brocade"],
  "Bandhgala": ["Raw Silk", "Matka Silk", "Italian Wool"],
  "Tuxedo": ["Italian Wool", "Velvet"],
  "Structured Blazer": ["Italian Wool", "Cotton Silk"],
  "Velvet Dinner Jacket": ["Velvet", "Silk Brocade"],
  "Nehru Jacket Set": ["Raw Silk", "Chanderi Silk"],
  "Formal Three-Piece": ["Italian Wool", "Silk Blend"],
  "Oversized Blazer": ["Raw Silk", "Satin"],
  "Structured Trench Coat": ["Cotton Gabardine", "Italian Wool"],
  "Luxury Knit Set": ["Cashmere", "Merino Wool"],
};

const occasionsByGender: Record<OutfitGender, string[][]> = {
  women: [["wedding-guest", "sangeet", "festive"], ["wedding-guest", "mehendi", "festive"], ["wedding-guest", "festive", "family-celebration"], ["black-tie", "gala", "reception"], ["cocktail", "reception", "gala"], ["cocktail", "birthday", "engagement"], ["festive", "puja", "day-wedding"], ["resort", "holiday", "day-event"], ["formal", "cocktail", "reception"], ["black-tie", "gala", "reception"], ["sangeet", "wedding-guest", "festive"], ["black-tie", "gala", "red-carpet"]],
  men: [["wedding-guest", "sangeet", "festive"], ["wedding-guest", "reception", "festive"], ["black-tie", "gala", "reception"], ["formal", "black-tie", "reception"], ["festive", "puja", "day-wedding"], ["formal", "cocktail", "work-event"], ["resort", "holiday", "day-event"], ["black-tie", "gala", "reception"], ["wedding-guest", "festive", "family-celebration"], ["formal", "black-tie", "gala"]],
  unisex: [["formal", "cocktail", "work-event"], ["resort", "travel", "day-event"], ["wedding-guest", "festive", "gala"], ["travel", "resort", "day-event"], ["resort", "holiday", "cocktail"]],
};

const motifs = ["Noor", "Aabha", "Mehr", "Zar", "Sunehri", "Nazaakat", "Riwaayat", "Saanjh", "Aarohi", "Shahi", "Gul", "Aks"];

// Maps each index to a unique color + garment pair within its gender group.
function pickVariant(gender: OutfitGender, index: number): { colorIdx: number; garmentIdx: number } {
  if (gender === "women") {
    const colorIdx = index % 12;
    const garmentIdx = (colorIdx + 5 * Math.floor(index / 12)) % 12;
    return { colorIdx, garmentIdx };
  }
  if (gender === "men") {
    const garmentIdx = index % 10;
    const colorIdx = (index + Math.floor(index / 10)) % 12;
    return { colorIdx, garmentIdx };
  }
  const garmentIdx = index % 5;
  const colorIdx = (garmentIdx + 4 * Math.floor(index / 5)) % 12;
  return { colorIdx, garmentIdx };
}

function createOutfit(id: number, gender: OutfitGender, index: number): Outfit {
  const { colorIdx, garmentIdx } = pickVariant(gender, index);
  const palette = palettes[colorIdx];
  const category = garments[gender][garmentIdx];
  const fabrics = garmentFabrics[category];
  const fabric = fabrics[index % fabrics.length];
  const designer = designers[(index * 3 + id) % designers.length];
  const occasions = occasionsByGender[gender][index % occasionsByGender[gender].length];
  const motif = motifs[index % motifs.length];
  const name = `${motif} ${palette.color} ${category}`;
  const slug = `${motif}-${palette.palette}-${category}`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") + `-${id}`;
  const dailyRate = 2400 + ((id * 317 + index * 173) % 6100);
  const sizes = gender === "women" ? ["XS", "S", "M", "L"] : gender === "men" ? ["38R", "40R", "42R", "44R"] : ["XS-S", "M-L", "XL"];

  return {
    id, slug, name, brand: designer, designer_house: designer,
    category: category.toLowerCase().replaceAll(" ", "-"), gender,
    occasion: occasions[0].replaceAll("-", " ").replace(/\b\w/g, (letter) => letter.toUpperCase()),
    occasions, vibe_tags: [palette.mood, "occasionwear", gender === "unisex" ? "gender-fluid" : "designer-rental"],
    color: palette.color, color_palette: palette.palette, fabric,
    sizes, pricePerDay: dailyRate, daily_rate: dailyRate, security_deposit: Math.round(dailyRate * 2),
    rating: (4.6 + ((id * 7) % 4) / 10).toFixed(1),
    description: `${palette.color} ${category.toLowerCase()} in ${fabric.toLowerCase()}, finished with considered detailing by ${designer}. A polished rental look for ${occasions.slice(0, 2).join(" and ").replaceAll("-", " ")}.`,
    image: "/placeholder.svg",
    featured: id <= 12,
  };
}

const originalPieces: Outfit[] = [
  {
    id: 1, slug: "noor-ivory-lehenga", name: "Noor Ivory Lehenga", brand: "Aaraya Studio", designer_house: "Aaraya Studio",
    category: "lehenga", gender: "women", occasion: "Wedding", occasions: ["wedding-guest", "sangeet", "festive"], vibe_tags: ["old-money", "romantic", "royal-heritage"],
    color: "Ivory", color_palette: "ivory-gold", fabric: "Raw Silk", sizes: ["S", "M", "L"], pricePerDay: 4200, daily_rate: 4200, security_deposit: 8400,
    rating: "4.9", description: "Architectural ivory silk lehenga featuring silver sequin threadwork, mirror highlights, and a sheer netted dupatta.", image: "/images/outfits/ivory-lehenga.png", featured: true,
  },
  {
    id: 2, slug: "midnight-tuxedo", name: "Midnight Tuxedo", brand: "Maison Arjun", designer_house: "Maison Arjun",
    category: "tuxedo", gender: "men", occasion: "Formal", occasions: ["black-tie", "gala", "reception"], vibe_tags: ["minimalist", "old-money", "black-tie"],
    color: "Black", color_palette: "midnight-black", fabric: "Italian Wool", sizes: ["38R", "40R", "42R"], pricePerDay: 3200, daily_rate: 3200, security_deposit: 6400,
    rating: "4.8", description: "Classic wool-blend double-breasted tuxedo with satin lapels, tailored specifically for black-tie galas and receptions.", image: "/images/outfits/midnight-wool-tailored-suit-men.png", featured: true,
  },
  {
    id: 3, slug: "emerald-silk-sari", name: "Emerald Silk Sari", brand: "Nila House", designer_house: "Nila House",
    category: "sari", gender: "women", occasion: "Wedding", occasions: ["wedding-guest", "festive", "day-wedding"], vibe_tags: ["royal-heritage", "minimalist", "old-money"],
    color: "Green", color_palette: "emerald", fabric: "Handloom Organza Silk", sizes: ["Free Size"], pricePerDay: 2800, daily_rate: 2800, security_deposit: 5600,
    rating: "4.9", description: "Pre-draped handloom organza silk sari in rich emerald green with intricate zari borders and a sleeveless designer blouse.", image: "/images/outfits/emerald-sari.png", featured: true,
  },
  {
    id: 4, slug: "rouge-sculpted-midi", name: "Rouge Sculpted Midi", brand: "Atelier 27", designer_house: "Atelier 27",
    category: "midi-dress", gender: "women", occasion: "Cocktail", occasions: ["cocktail", "reception", "gala"], vibe_tags: ["avant-garde", "dramatic", "romantic"],
    color: "Red", color_palette: "ruby-red", fabric: "Satin", sizes: ["XS", "S", "M"], pricePerDay: 2400, daily_rate: 2400, security_deposit: 4800,
    rating: "4.7", description: "Deep rouge satin cocktail dress featuring an asymmetric sculpted neckline and flared midi skirt.", image: "/images/outfits/ruby-crepe-satin-cocktail-dress.png", featured: true,
  },
];

// Inventory mix: 75 women, 50 men and 15 unisex/gender-fluid looks (140 total).
export const demoCatalog: Outfit[] = [
  ...originalPieces,
  ...Array.from({ length: 72 }, (_, index) => createOutfit(index + 5, "women", index)),
  ...Array.from({ length: 49 }, (_, index) => createOutfit(index + 77, "men", index)),
  ...Array.from({ length: 15 }, (_, index) => createOutfit(index + 126, "unisex", index)),
];

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}
