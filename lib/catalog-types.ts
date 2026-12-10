export type OutfitGender = "women" | "men" | "unisex"

export interface Outfit {
  id: number
  slug: string
  name: string
  brand: string
  designer_house: string
  category: string
  gender: OutfitGender
  occasion: string
  occasions: string[]
  vibe_tags: string[]
  color: string
  color_palette: string
  fabric: string
  sizes: string[]
  pricePerDay: number
  daily_rate: number
  security_deposit: number
  rating: string
  description: string
  image: string
  featured?: boolean
}

export const RENTAL_ESTIMATE_DAYS = 3

export function formatInr(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}
