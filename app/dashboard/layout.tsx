import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "My Dashboard",
  description: "Manage your LuxeLoop rentals, upcoming bookings and account activity.",
}

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return children
}
