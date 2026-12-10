export function getSafeReturnTo(next: string | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.includes("\\")) return "/dashboard"
  try {
    const url = new URL(next, "https://luxeloop.invalid")
    return url.origin === "https://luxeloop.invalid" ? `${url.pathname}${url.search}${url.hash}` : "/dashboard"
  } catch {
    return "/dashboard"
  }
}
