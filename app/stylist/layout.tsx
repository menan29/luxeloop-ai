import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "AI Stylist",
  description: "Get personalised luxury outfit recommendations for your occasion, style, budget and location with the LuxeLoop AI stylist.",
}

export default function StylistLayout({ children }: { children: React.ReactNode }) {
  return children
}
