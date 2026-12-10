import "server-only"
import { existsSync } from "node:fs"
import path from "node:path"
import { asc, eq, ne } from "drizzle-orm"
import { db } from "@/lib/db"
import { outfits } from "@/lib/db/schema"
import type { Outfit } from "@/lib/catalog-types"
import catalogSnapshot from "@/outfits.json"
import imageManifest from "@/image-catalog-manifest.json"
import { CATALOG as localCatalog } from "@/lib/catalog"

const localImages = imageManifest.map((item) => ({
  slug: item.slug,
  image: item.image,
  terms: item.slug.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean),
}))
const imageBySlug = new Map(localImages.map((item) => [item.slug, item.image]))
let fallbackCatalogCache: Outfit[] | undefined

function resolveCatalogImage(image: string, slug: string, id: number): string {
  const publicPath = image.startsWith("/images/outfits/")
    ? path.join(process.cwd(), "public", image.slice(1))
    : ""
  if (publicPath && existsSync(publicPath)) return image

  const exactMatch = imageBySlug.get(slug)
  if (exactMatch) return exactMatch

  const terms = slug.toLowerCase().split(/[^a-z0-9]+/).filter((term) => term.length > 2)
  const bestMatch = localImages
    .map((candidate) => ({
      candidate,
      score: terms.reduce((score, term) => score + (candidate.terms.includes(term) ? term.length : 0), 0),
    }))
    .sort((left, right) => right.score - left.score)[0]
  if (bestMatch?.score) return bestMatch.candidate.image

  const index = Math.abs(id) % localImages.length
  return localImages[index]?.image ?? "/images/outfits/aabha-coral-pink-pre-draped-sari-gown.jpg"
}

function getFallbackCatalog(): Outfit[] {
  if (fallbackCatalogCache) return fallbackCatalogCache
  const snapshot = catalogSnapshot.map((item) => ({
    ...item,
    image: resolveCatalogImage(item.image, item.slug, item.id),
    gender: item.gender as Outfit["gender"],
    designer_house: item.designer_house || item.brand,
    occasions: item.occasions ?? [],
    vibe_tags: item.vibe_tags ?? [],
    sizes: item.sizes ?? [],
    daily_rate: item.daily_rate || item.pricePerDay,
    security_deposit: item.security_deposit ?? 0,
    rating: String(item.rating ?? "0"),
  }))

  const seenSlugs = new Set(snapshot.map((item) => item.slug))
  const local = localCatalog
    .filter((item) => !seenSlugs.has(item.slug))
    .map((item) => ({
      id: item.id + 10_000,
      slug: item.slug,
      name: item.name,
      brand: item.designer,
      designer_house: item.designer,
      category: item.category,
      gender: item.gender,
      occasion: item.occasions[0]?.replaceAll("-", " ") ?? "Special occasion",
      occasions: item.occasions,
      vibe_tags: [item.mood],
      color: item.color,
      color_palette: item.color_palette,
      fabric: item.fabric,
      sizes: ["XS", "S", "M", "L", "XL"],
      pricePerDay: item.daily_rate,
      daily_rate: item.daily_rate,
      security_deposit: item.daily_rate * 2,
      rating: "4.8",
      description: `${item.name} by ${item.designer}, available to rent for special occasions.`,
      image: resolveCatalogImage(item.image, item.slug, item.id + 10_000),
      featured: false,
    } satisfies Outfit))

  fallbackCatalogCache = [...snapshot, ...local]
  return fallbackCatalogCache
}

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
    image: resolveCatalogImage(row.image, row.slug, row.id),
    featured: row.featured,
  }
}

export async function getCatalog(): Promise<Outfit[]> {
  try {
    const rows = await db.select().from(outfits).orderBy(asc(outfits.id))
    if (rows.length) return rows.map(toOutfit)
  } catch (error) {
    console.error("Catalog database query failed; using catalog snapshot.", error)
  }
  return getFallbackCatalog()
}

export async function getCollectionCatalog(): Promise<Outfit[]> {
  try {
    const rows = await db.select().from(outfits).orderBy(asc(outfits.id))
    if (rows.length) return rows.map(toOutfit)
  } catch (error) {
    console.error("Collection database query failed; using catalog snapshot.", error)
  }
  return getFallbackCatalog()
}

export async function getOutfitBySlug(slug: string): Promise<Outfit | undefined> {
  try {
    const [row] = await db.select().from(outfits).where(eq(outfits.slug, slug)).limit(1)
    if (row) return toOutfit(row)
  } catch (error) {
    console.error(`Outfit lookup failed for ${slug}; checking catalog snapshot.`, error)
  }
  return getFallbackCatalog().find((item) => item.slug === slug)
}

export async function getRelatedOutfits(outfit: Outfit, limit = 4): Promise<Outfit[]> {
  try {
    const rows = await db.select().from(outfits)
      .where(ne(outfits.id, outfit.id))
      .orderBy(asc(outfits.id))
      .limit(limit)
    if (rows.length) return rows.map(toOutfit)
  } catch (error) {
    console.error(`Related outfit lookup failed for ${outfit.slug}; using catalog snapshot.`, error)
  }
  return getFallbackCatalog().filter((item) => item.slug !== outfit.slug).slice(0, limit)
}
