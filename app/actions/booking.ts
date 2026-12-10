"use server"

import { and, eq, gte, lte, ne, sql } from "drizzle-orm"
import { headers } from "next/headers"
import Stripe from "stripe"
import { z } from "zod"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { bookings, outfits } from "@/lib/db/schema"

const bookingInputSchema = z.object({
  outfitId: z.number().int().positive(),
  outfitSlug: z.string().min(1).max(160),
  startDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  endDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
})

function isRealDate(value: string): boolean {
  const date = new Date(`${value}T00:00:00.000Z`)
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value
}

function todayInIndia(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date())
  const part = (type: string) => parts.find((item) => item.type === type)?.value ?? ""
  return `${part("year")}-${part("month")}-${part("day")}`
}

export async function startBooking(input: unknown) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) return { error: "Please sign in to reserve this look.", login: true }

  const parsed = bookingInputSchema.safeParse(input)
  if (!parsed.success) return { error: "Choose a valid outfit and rental date range." }
  const request = parsed.data

  if (!isRealDate(request.startDate) || !isRealDate(request.endDate)) {
    return { error: "Choose valid calendar dates." }
  }
  if (request.startDate < todayInIndia() || request.endDate < request.startDate) {
    return { error: "The rental must start today or later and end after it starts." }
  }

  const startTime = Date.parse(`${request.startDate}T00:00:00.000Z`)
  const endTime = Date.parse(`${request.endDate}T00:00:00.000Z`)
  const days = (endTime - startTime) / 86_400_000 + 1
  if (days < 1 || days > 14) return { error: "Rentals can be from 1 to 14 days." }

  const stripeSecret = process.env.STRIPE_SECRET_KEY
  if (!stripeSecret) return { error: "Secure checkout is not configured yet. Please try again later." }

  try {
    const stripe = new Stripe(stripeSecret)
    const reservation = await db.transaction(async (tx) => {
      // Serialize date checks for the same outfit so simultaneous checkouts cannot double-book it.
      await tx.execute(sql`select pg_advisory_xact_lock(${request.outfitId})`)

      const [outfit] = await tx
        .select()
        .from(outfits)
        .where(and(eq(outfits.id, request.outfitId), eq(outfits.slug, request.outfitSlug)))
        .limit(1)
      if (!outfit) return { error: "That outfit is no longer available." as const }

      const [conflict] = await tx
        .select({ id: bookings.id })
        .from(bookings)
        .where(and(
          eq(bookings.outfitId, outfit.id),
          ne(bookings.status, "cancelled"),
          lte(bookings.startDate, request.endDate),
          gte(bookings.endDate, request.startDate),
        ))
        .limit(1)
      if (conflict) return { error: "This outfit is already booked during those dates." as const }

      const totalPaise = outfit.pricePerDay * days * 100
      const [booking] = await tx.insert(bookings).values({
        userId: session.user.id,
        outfitId: outfit.id,
        startDate: request.startDate,
        endDate: request.endDate,
        totalPaise,
      }).returning()
      return { outfit, booking, totalPaise }
    })

    if ("error" in reservation) return { error: reservation.error }

    const requestHeaders = await headers()
    const origin = requestHeaders.get("origin") || process.env.BETTER_AUTH_URL || "http://localhost:3000"
    try {
      const checkout = await stripe.checkout.sessions.create({
        mode: "payment",
        line_items: [{
          price_data: {
            currency: "inr",
            unit_amount: reservation.totalPaise,
            product_data: {
              name: `${reservation.outfit.name} · ${days} day rental`,
              description: `${request.startDate} to ${request.endDate}`,
            },
          },
          quantity: 1,
        }],
        customer_email: session.user.email,
        success_url: `${origin}/dashboard?booking=confirmed&session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${origin}/outfits/${reservation.outfit.slug}?booking=cancelled`,
        metadata: {
          bookingId: String(reservation.booking.id),
          userId: session.user.id,
          outfitSlug: reservation.outfit.slug,
        },
      }, { idempotencyKey: `booking-${reservation.booking.id}` })

      if (!checkout.url) throw new Error("Stripe did not return a checkout URL.")
      await db.update(bookings)
        .set({ stripeSessionId: checkout.id })
        .where(and(eq(bookings.id, reservation.booking.id), eq(bookings.userId, session.user.id)))
      return { url: checkout.url }
    } catch (error) {
      console.error("Stripe checkout creation failed; cancelling reservation.", error)
      await db.update(bookings)
        .set({ status: "cancelled" })
        .where(and(eq(bookings.id, reservation.booking.id), eq(bookings.userId, session.user.id)))
      return { error: "Secure checkout could not be started. Your dates were released; please try again." }
    }
  } catch (error) {
    console.error("Booking request failed.", error)
    return { error: "We couldn’t create this booking. Please try again." }
  }
}
