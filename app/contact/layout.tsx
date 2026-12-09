import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact the LuxeLoop concierge for outfit sizing, availability, bookings and rental support.",
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children
}
