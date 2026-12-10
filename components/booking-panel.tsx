"use client"
/* eslint react-hooks/set-state-in-effect: off -- Seed the browser-local minimum date after hydration. */

import { useEffect, useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import type { DateRange } from "react-day-picker"
import { CalendarDays, LoaderCircle, ShieldCheck } from "lucide-react"
import { toast } from "sonner"
import { startBooking } from "@/app/actions/booking"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { formatInr, type Outfit } from "@/lib/catalog-types"

type UnavailableRange = { startDate: string; endDate: string }

function toLocalIsoDate(date: Date): string {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, "0")
  const day = String(date.getDate()).padStart(2, "0")
  return `${year}-${month}-${day}`
}

function fromLocalIsoDate(value: string): Date {
  const [year, month, day] = value.split("-").map(Number)
  return new Date(year, month - 1, day)
}

function rentalDays(startDate: string, endDate: string): number {
  if (!startDate || !endDate || endDate < startDate) return 0
  const [startYear, startMonth, startDay] = startDate.split("-").map(Number)
  const [endYear, endMonth, endDay] = endDate.split("-").map(Number)
  return (Date.UTC(endYear, endMonth - 1, endDay) - Date.UTC(startYear, startMonth - 1, startDay)) / 86_400_000 + 1
}

function initialDateRange(startDate?: string, endDate?: string): DateRange | undefined {
  if (!startDate || !/^\d{4}-\d{2}-\d{2}$/.test(startDate)) return undefined
  const from = fromLocalIsoDate(startDate)
  if (toLocalIsoDate(from) !== startDate) return undefined
  if (!endDate) return { from }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(endDate) || endDate < startDate) return undefined
  const to = fromLocalIsoDate(endDate)
  return toLocalIsoDate(to) === endDate ? { from, to } : undefined
}

export function BookingPanel({ outfit, initialStartDate, initialEndDate }: {
  outfit: Outfit
  initialStartDate?: string
  initialEndDate?: string
}) {
  const router = useRouter()
  const [range, setRange] = useState<DateRange | undefined>(() => initialDateRange(initialStartDate, initialEndDate))
  const [unavailable, setUnavailable] = useState<UnavailableRange[]>([])
  const [availabilityLoading, setAvailabilityLoading] = useState(true)
  const [availabilityError, setAvailabilityError] = useState("")
  const [availabilityAttempt, setAvailabilityAttempt] = useState(0)
  const [pending, setPending] = useState(false)
  const [today, setToday] = useState("")

  useEffect(() => {
    setToday(toLocalIsoDate(new Date()))
  }, [])

  useEffect(() => {
    let active = true
    setAvailabilityLoading(true)
    setAvailabilityError("")

    fetch(`/api/outfits/${encodeURIComponent(outfit.slug)}/availability`, { cache: "no-store" })
      .then(async (response) => {
        if (!response.ok) throw new Error("Availability is temporarily unavailable.")
        return response.json() as Promise<{ unavailable: UnavailableRange[] }>
      })
      .then((data) => {
        if (active) setUnavailable(data.unavailable)
      })
      .catch(() => {
        if (active) setAvailabilityError("We couldn’t load availability. Please try again.")
      })
      .finally(() => {
        if (active) setAvailabilityLoading(false)
      })

    return () => { active = false }
  }, [outfit.slug, availabilityAttempt])

  const startDate = range?.from ? toLocalIsoDate(range.from) : ""
  const endDate = range?.to ? toLocalIsoDate(range.to) : ""
  const days = rentalDays(startDate, endDate)
  const total = days * outfit.pricePerDay
  const unavailableSelection = Boolean(startDate && endDate && unavailable.some(
    (booked) => booked.startDate <= endDate && booked.endDate >= startDate,
  ))
  const todayDate = useMemo(() => today ? fromLocalIsoDate(today) : undefined, [today])
  const isDisabledDate = (date: Date) => {
    const isoDate = toLocalIsoDate(date)
    return Boolean((today && isoDate < today) || unavailable.some(
      (booked) => booked.startDate <= isoDate && booked.endDate >= isoDate,
    ))
  }
  const canBook = Boolean(
    !availabilityLoading && !availabilityError && startDate && endDate &&
    (!today || startDate >= today) && days > 0 && days <= 14 && !unavailableSelection && !pending,
  )

  async function book() {
    if (!canBook) return
    setPending(true)
    try {
      const result = await startBooking({ outfitId: outfit.id, outfitSlug: outfit.slug, startDate, endDate })
      if (result.error) {
        toast.error(result.error)
        if (result.login) {
          const returnTo = `/outfits/${outfit.slug}?start=${encodeURIComponent(startDate)}&end=${encodeURIComponent(endDate)}`
          router.push(`/login?next=${encodeURIComponent(returnTo)}`)
        }
      } else if (result.url) {
        window.location.assign(result.url)
      } else {
        toast.error("Checkout could not be started. Please try again.")
      }
    } catch {
      toast.error("Checkout could not be started. Please try again.")
    } finally {
      setPending(false)
    }
  }

  const selectedLabel = startDate
    ? `${startDate}${endDate ? ` – ${endDate}` : " – choose an end date"}`
    : "Choose rental dates"

  return (
    <Card className="sticky top-24">
      <CardHeader>
        <p className="text-xs uppercase tracking-widest text-accent">Reserve this look</p>
        <CardTitle className="font-serif text-3xl">
          {formatInr(outfit.pricePerDay)} <span className="font-sans text-sm font-normal text-muted-foreground">/ day</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Popover>
          <PopoverTrigger render={<Button variant="outline" className="w-full justify-start" aria-label="Choose rental start and end dates" />}>
            <CalendarDays aria-hidden="true" />
            <span>{selectedLabel}</span>
          </PopoverTrigger>
          <PopoverContent align="start" className="w-auto p-2">
            <Calendar
              mode="range"
              selected={range}
              onSelect={setRange}
              numberOfMonths={2}
              defaultMonth={todayDate}
              disabled={isDisabledDate}
              excludeDisabled
            />
          </PopoverContent>
        </Popover>

        <p className="text-xs text-muted-foreground" aria-live="polite">
          {availabilityLoading ? "Checking booked dates…" : availabilityError || "Dates marked unavailable are already reserved."}
        </p>
        {availabilityError && <Button variant="ghost" size="sm" onClick={() => setAvailabilityAttempt((attempt) => attempt + 1)}>
          Retry availability
        </Button>}
        {unavailableSelection && <p role="alert" className="text-sm text-destructive">Those dates include a reservation. Choose another range.</p>}
        {days > 14 && <p role="alert" className="text-sm text-destructive">Rentals can be up to 14 days.</p>}

        {days > 0 && !unavailableSelection && days <= 14 && (
          <div className="space-y-2 rounded-xl bg-muted p-4" aria-label="Booking summary">
            <p className="font-medium">Booking summary</p>
            <div className="flex justify-between gap-4 text-sm text-muted-foreground"><span>{formatInr(outfit.pricePerDay)} × {days} rental {days === 1 ? "day" : "days"}</span><span>{formatInr(total)}</span></div>
            <div className="flex justify-between gap-4 border-t pt-2 text-sm"><span>Rental subtotal</span><strong>{formatInr(total)}</strong></div>
          </div>
        )}

        <Button size="lg" className="w-full" disabled={!canBook} onClick={book}>
          {pending ? <LoaderCircle className="animate-spin" data-icon="inline-start" /> : <CalendarDays data-icon="inline-start" />}
          {pending ? "Preparing checkout…" : "Continue to secure checkout"}
        </Button>
        <p className="flex items-center gap-2 text-xs leading-relaxed text-muted-foreground">
          <ShieldCheck aria-hidden="true" /> Secure Stripe checkout. Your dates are confirmed after payment succeeds.
        </p>
      </CardContent>
    </Card>
  )
}
