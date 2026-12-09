import "dotenv/config"
import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"
import { demoCatalog } from "../lib/catalog"
import { outfits } from "../lib/db/schema"

const client = postgres(process.env.DATABASE_URL!)
const db = drizzle(client)

async function seed() {
  try {
    const values = demoCatalog.map((outfit) => ({
      slug: outfit.slug,
      name: outfit.name,
      brand: outfit.brand,
      designerHouse: outfit.designer_house,
      category: outfit.category,
      gender: outfit.gender,
      occasion: outfit.occasion,
      occasions: outfit.occasions,
      vibeTags: outfit.vibe_tags,
      color: outfit.color,
      colorPalette: outfit.color_palette,
      fabric: outfit.fabric,
      sizes: outfit.sizes,
      pricePerDay: outfit.pricePerDay,
      dailyRate: outfit.daily_rate,
      securityDeposit: outfit.security_deposit,
      rating: outfit.rating,
      description: outfit.description,
      image: outfit.image,
      featured: outfit.featured ?? false,
    }))

    const inserted = await db
      .insert(outfits)
      .values(values)
      .onConflictDoNothing({ target: outfits.slug })
      .returning({ id: outfits.id })

    console.log(`Seeded ${inserted.length} new catalog items; existing slugs were left unchanged.`)
  } finally {
    await client.end()
  }
}

seed().catch((error: unknown) => {
  console.error("Catalog seeding failed:", error)
  process.exitCode = 1
})
