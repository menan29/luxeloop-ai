import Stripe from "stripe"
import { and, eq } from "drizzle-orm"
import { db } from "@/lib/db"
import { bookings } from "@/lib/db/schema"

export async function POST(request: Request) {
  const stripeSecret = process.env.STRIPE_SECRET_KEY
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
  const signature = request.headers.get("stripe-signature")
  if (!stripeSecret || !webhookSecret || !signature) {
    return new Response("Webhook is not configured.", { status: 400 })
  }

  try {
    const stripe = new Stripe(stripeSecret)
    const event = stripe.webhooks.constructEvent(await request.text(), signature, webhookSecret)
    const checkout = event.data.object as Stripe.Checkout.Session
    const bookingId = Number(checkout.metadata?.bookingId)
    const userId = checkout.metadata?.userId
    if (!Number.isInteger(bookingId) || !userId) return new Response("ok")

    const bookingWhere = and(eq(bookings.id, bookingId), eq(bookings.userId, userId))
    if (
      (event.type === "checkout.session.completed" && checkout.payment_status === "paid") ||
      event.type === "checkout.session.async_payment_succeeded"
    ) {
      const paymentIntent = checkout.payment_intent
      await db.update(bookings).set({
        status: "paid",
        stripePaymentIntentId: typeof paymentIntent === "string" ? paymentIntent : paymentIntent?.id ?? null,
      }).where(bookingWhere)
    } else if (
      event.type === "checkout.session.expired" ||
      event.type === "checkout.session.async_payment_failed"
    ) {
      await db.update(bookings).set({ status: "cancelled" }).where(bookingWhere)
    }

    return new Response("ok")
  } catch (error) {
    console.error("Stripe webhook processing failed.", error)
    return new Response("Invalid webhook.", { status: 400 })
  }
}
