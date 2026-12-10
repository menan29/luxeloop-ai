// seed_outfits.mjs
import fs from "node:fs";
import "dotenv/config";
import pg from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import {
  pgTable,
  serial,
  text,
  integer,
  boolean,
  numeric,
  jsonb,
  timestamp,
} from "drizzle-orm/pg-core";

const outfits = pgTable("outfits", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  brand: text("brand").notNull(),
  category: text("category").notNull(),
  gender: text("gender").notNull(),
  occasion: text("occasion").notNull(),
  occasions: text("occasions").array().notNull().default([]),
  vibeTags: text("vibe_tags").array().notNull().default([]),
  color: text("color").notNull(),
  colorPalette: text("color_palette").notNull().default(""),
  fabric: text("fabric").notNull().default(""),
  designerHouse: text("designer_house").notNull().default(""),
  sizes: jsonb("sizes").$type().notNull(),
  pricePerDay: integer("pricePerDay").notNull(),
  dailyRate: integer("daily_rate").notNull().default(0),
  securityDeposit: integer("security_deposit").notNull().default(0),
  rating: numeric("rating", { precision: 2, scale: 1 }).notNull(),
  description: text("description").notNull(),
  image: text("image").notNull(),
  featured: boolean("featured").notNull().default(false),
  createdAt: timestamp("createdAt").notNull().defaultNow(),
});

const manifest = JSON.parse(fs.readFileSync("image-catalog-manifest.json", "utf8"));
const libFile = ["luxeloop-image-library.json", "luxeloop-image-library (1).json"].find((f) =>
  fs.existsSync(f)
);
const libList = libFile ? JSON.parse(fs.readFileSync(libFile, "utf8")) : [];
const libByBase = new Map();
for (const entry of libList) {
  if (!entry?.slug) continue;
  const base = String(entry.slug).replace(/-\d+$/, "");
  if (!libByBase.has(base)) libByBase.set(base, entry);
}

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const db = drizzle(pool);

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

for (let i = 0; i < manifest.length; i++) {
  const m = manifest[i];
  const lib = libByBase.get(m.slug) || {};
  const parts = m.slug.split("-");
  const motif = lib.name
    ? String(lib.name).split(" ")[0]
    : parts[0][0].toUpperCase() + parts[0].slice(1);
  const color =
    lib.color || (parts[1] ? parts[1][0].toUpperCase() + parts[1].slice(1) : "Ivory");
  const garment = lib.garment || "Editorial Ensemble";
  const gender = lib.gender || "women";
  const fabric = lib.fabric || "Silk";
  const mood = lib.mood || "minimalist";
  const occasions =
    Array.isArray(lib.occasions) && lib.occasions.length
      ? lib.occasions
      : ["festive", "cocktail"];
  const brand = lib.designer || designers[i % designers.length];
  const dailyRate = 1400 + (i % 6) * 200;
  const name = lib.name || `${motif} ${color} ${garment}`;

  const row = {
    slug: m.slug,
    name,
    brand,
    designerHouse: brand,
    category: garment,
    gender,
    occasion: occasions[0].replaceAll("-", " "),
    occasions,
    vibeTags: [mood, color.toLowerCase(), fabric.toLowerCase()],
    color,
    colorPalette: lib.color_palette || color.toLowerCase().replaceAll(" ", "-"),
    fabric,
    sizes: ["XS", "S", "M", "L", "XL"],
    pricePerDay: dailyRate,
    dailyRate,
    securityDeposit: dailyRate * 2,
    rating: "4.8",
    description: `${name} crafted in ${fabric} by ${brand} for ${occasions.join(", ")}.`,
    image: m.image,
    featured: i < 12,
  };

  await db
    .insert(outfits)
    .values(row)
    .onConflictDoUpdate({
      target: outfits.slug,
      set: {
        name: row.name,
        brand: row.brand,
        designerHouse: row.designerHouse,
        category: row.category,
        gender: row.gender,
        occasion: row.occasion,
        occasions: row.occasions,
        vibeTags: row.vibeTags,
        color: row.color,
        colorPalette: row.colorPalette,
        fabric: row.fabric,
        sizes: row.sizes,
        pricePerDay: row.pricePerDay,
        dailyRate: row.dailyRate,
        securityDeposit: row.securityDeposit,
        rating: row.rating,
        description: row.description,
        image: row.image,
        featured: row.featured,
      },
    });
}

console.log(`Synced ${manifest.length} outfits into Supabase outfits table.`);
await pool.end();