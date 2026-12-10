import { and, eq, ne } from "drizzle-orm"
import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { bookings, outfits } from "@/lib/db/schema"

export const dynamic = "force-dynamic"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params
  try {
    const [outfit] = await db
      .select({ id: outfits.id })
      .from(outfits)
      .where(eq(outfits.slug, slug))
      .limit(1)
    if (!outfit) return NextResponse.json({ error: "Outfit not found." }, { status: 404 })

    const rows = await db
      .select({ startDate: bookings.startDate, endDate: bookings.endDate })
      .from(bookings)
      .where(and(eq(bookings.outfitId, outfit.id), ne(bookings.status, "cancelled")))

    return NextResponse.json(
      { unavailable: rows },
      { headers: { "Cache-Control": "no-store" } },
    )
  } catch (error) {
    console.error(`Availability lookup failed for outfit ${slug}.`, error)
    return NextResponse.json({ error: "Availability is temporarily unavailable." }, { status: 503 })
  }
}
