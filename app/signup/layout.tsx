import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Create Account",
  description: "Create a LuxeLoop account to discover designer rentals and book your next occasion look.",
}

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return children
}
