"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, Star } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { formatInr, RENTAL_ESTIMATE_DAYS, type Outfit } from "@/lib/catalog-types"

const LOCAL_IMAGE_FALLBACKS = [
  "/images/outfits/aabha-coral-pink-pre-draped-sari-gown.jpg",
  "/images/outfits/aabha-lavender-achkan.jpg",
  "/images/outfits/aarohi-champagne-gown.jpg",
  "/images/outfits/aks-burgundy-cocktail-dress.jpg",
  "/images/outfits/ayan-cobalt-blue-cocktail-dress.jpg",
  "/images/outfits/black-tuxedo.png",
  "/images/outfits/blush-pearl-anarkali.png",
  "/images/outfits/burgundy-velvet-gown.png",
]

export function OutfitCard({ outfit }: { outfit: Outfit }) {
  const fallbackImage = LOCAL_IMAGE_FALLBACKS[Math.abs(outfit.id) % LOCAL_IMAGE_FALLBACKS.length]
  const [imageSrc, setImageSrc] = useState(() =>
    !outfit.image || outfit.image.includes("placeholder") || /^https?:\/\//i.test(outfit.image)
      ? fallbackImage
      : outfit.image
  )
  const rentalEstimate = formatInr(outfit.pricePerDay * RENTAL_ESTIMATE_DAYS)

  return (
    <Card className="group border-0 bg-transparent ring-0">
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
        <Link href={`/outfits/${outfit.slug}`} aria-label={`View ${outfit.name}`} className="absolute inset-0">
          <Image
            src={imageSrc}
            alt={`${outfit.name} by ${outfit.brand}`}
            fill
            onError={() => {
              if (imageSrc !== fallbackImage) setImageSrc(fallbackImage)
            }}
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        </Link>
        <Badge className="pointer-events-none absolute left-3 top-3 z-10" variant="secondary">Available</Badge>
        <Button
          variant="secondary"
          size="icon"
          className="absolute right-3 top-3 z-20 rounded-full"
          aria-label={`Save ${outfit.name}`}
        >
          <Heart />
        </Button>
      </div>
      <CardHeader className="px-0 pt-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">{outfit.brand}</p>
            <CardTitle className="mt-1 font-serif text-lg">
              <Link href={`/outfits/${outfit.slug}`} className="rounded-sm focus-visible:outline-2 focus-visible:outline-ring">
                {outfit.name}
              </Link>
            </CardTitle>
          </div>
          <span className="flex items-center gap-1 text-sm">
            <Star className="fill-current" /> {outfit.rating}
          </span>
        </div>
      </CardHeader>
      <CardContent className="flex flex-col gap-2 px-0">
        <div className="flex items-start justify-between gap-2">
          <span className="pt-1 text-sm text-muted-foreground">{outfit.category}</span>
          <div className="text-right">
            <p className="text-sm">
              <strong className="text-base">{formatInr(outfit.pricePerDay)}</strong>
              <span className="text-muted-foreground"> / day</span>
            </p>
            <p className="mt-1 text-xs text-muted-foreground">
              {RENTAL_ESTIMATE_DAYS}-day estimate: {rentalEstimate}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5" aria-label="Available sizes">
          <span className="mr-1 text-xs text-muted-foreground">Sizes</span>
          {outfit.sizes.map((size) => (
            <Badge key={size} variant="outline" className="px-2 py-0.5 text-[10px]">
              {size}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
