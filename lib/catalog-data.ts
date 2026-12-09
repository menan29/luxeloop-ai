import "server-only"
import { asc, eq } from "drizzle-orm"
import { db } from "@/lib/db"
import { outfits } from "@/lib/db/schema"
import type { Outfit } from "@/lib/catalog"

function toOutfit(row: typeof outfits.$inferSelect): Outfit {
  const gender = row.gender.toLowerCase()
  if (gender !== "women" && gender !== "men" && gender !== "unisex") {
    throw new Error(`Unsupported outfit gender in database: ${row.gender}`)
  }

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    brand: row.brand,
    designer_house: row.designerHouse || row.brand,
    category: row.category,
    gender,
    occasion: row.occasion,
    occasions: row.occasions.length
      ? row.occasions
      : [row.occasion.toLowerCase().replaceAll(" ", "-")],
    vibe_tags: row.vibeTags,
    color: row.color,
    color_palette: row.colorPalette,
    fabric: row.fabric,
    sizes: row.sizes,
    pricePerDay: row.pricePerDay,
    daily_rate: row.dailyRate || row.pricePerDay,
    security_deposit: row.securityDeposit,
    rating: String(row.rating),
    description: row.description,
    image: row.image,
    featured: row.featured,
  }
}

export async function getCatalog(): Promise<Outfit[]> {
  const rows = await db.select().from(outfits).orderBy(asc(outfits.id))
  return rows.map(toOutfit)
}

export async function getOutfitBySlug(slug: string): Promise<Outfit | undefined> {
  const [row] = await db.select().from(outfits).where(eq(outfits.slug, slug)).limit(1)
  return row ? toOutfit(row) : undefined
}
