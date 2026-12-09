import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Collection",
  description: "Browse LuxeLoop's curated collection of designer outfits available for luxury fashion rental across India.",
}

export default function CollectionLayout({ children }: { children: React.ReactNode }) {
  return children
}
