import "dotenv/config"
import { drizzle } from "drizzle-orm/postgres-js"
import postgres from "postgres"
import { CATALOG } from "../lib/catalog"
import { outfits } from "../lib/db/schema"

const client = postgres(process.env.DATABASE_URL!)
const db = drizzle(client)

async function seed() {
  try {
    const values = CATALOG.map((outfit, index) => ({
      slug: outfit.slug,
      name: outfit.name,
      brand: outfit.designer,
      designerHouse: outfit.designer,
      category: outfit.category.toLowerCase().replaceAll(" ", "-"),
      gender: outfit.gender,
      occasion: (outfit.occasions[0] ?? "occasion").replaceAll("-", " "),
      occasions: outfit.occasions,
      vibeTags: [outfit.mood],
      color: outfit.color,
      colorPalette: outfit.color_palette,
      fabric: outfit.fabric,
      sizes: ["XS", "S", "M", "L", "XL"],
      pricePerDay: outfit.daily_rate,
      dailyRate: outfit.daily_rate,
      securityDeposit: outfit.daily_rate * 2,
      rating: "4.8",
      description: `${outfit.name} crafted in ${outfit.fabric} by ${outfit.designer} for ${outfit.occasions.join(", ")}.`,
      image: outfit.image,
      featured: index < 12,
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
