import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About LuxeLoop",
  description: "Learn how LuxeLoop makes exceptional luxury fashion accessible through circular, occasion-led rentals across India.",
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children
}
