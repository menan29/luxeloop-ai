import { headers } from "next/headers"
import { redirect } from "next/navigation"
import Link from "next/link"
import { CalendarDays, Heart, History, Sparkles } from "lucide-react"
import { desc, eq } from "drizzle-orm"
import { auth } from "@/lib/auth"
import { db } from "@/lib/db"
import { bookings } from "@/lib/db/schema"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default async function DashboardPage({ searchParams }: { searchParams: Promise<{ booking?: string }> }) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session?.user) redirect("/login")
  const { booking } = await searchParams
  const rentals = await db.select().from(bookings)
    .where(eq(bookings.userId, session.user.id))
    .orderBy(desc(bookings.createdAt))

  return <div className="mx-auto min-h-[75vh] max-w-7xl px-4 py-12 md:px-8">
    <p className="text-xs uppercase tracking-[.2em] text-accent">Your LuxeLoop</p>
    <h1 className="mt-2 font-serif text-6xl">Welcome, {session.user.name.split(" ")[0]}.</h1>
    {booking === "confirmed" && <Card role="status" className="mt-6 border-accent/40">
      <CardContent className="py-5"><h2 className="font-serif text-2xl">Payment received</h2>
        <p className="mt-1 text-sm text-muted-foreground">Your booking is being confirmed. It will appear in your rentals as soon as Stripe finishes processing.</p>
      </CardContent>
    </Card>}
    <div className="mt-10 grid gap-5 md:grid-cols-3">
      <Card><CardHeader><CalendarDays/><CardTitle>Upcoming rentals</CardTitle></CardHeader><CardContent className="text-3xl font-serif">{rentals.filter((r) => r.status === "paid").length}</CardContent></Card>
      <Card><CardHeader><Heart/><CardTitle>Saved pieces</CardTitle></CardHeader><CardContent className="text-3xl font-serif">0</CardContent></Card>
      <Card><CardHeader><Sparkles/><CardTitle>Stylist edits</CardTitle></CardHeader><CardContent className="text-3xl font-serif">0</CardContent></Card>
    </div>
    <Tabs defaultValue="rentals" className="mt-10">
      <TabsList><TabsTrigger value="rentals">Rentals</TabsTrigger><TabsTrigger value="wishlist">Wishlist</TabsTrigger><TabsTrigger value="profile">Profile</TabsTrigger></TabsList>
      <TabsContent value="rentals" className="mt-5">{rentals.length === 0 ? <Card><CardContent className="flex flex-col items-center gap-4 py-14 text-center">
        <History className="text-accent"/><h2 className="font-serif text-3xl">Your next story starts here.</h2><p className="text-muted-foreground">No rentals yet. Discover something unforgettable.</p><Button nativeButton={false} render={<Link href="/collection"/>}>Browse collection</Button>
      </CardContent></Card> : rentals.map((r) => <Card key={r.id} className="mb-3"><CardContent className="flex justify-between py-4"><span>Rental #{r.id} · {r.startDate}—{r.endDate}</span><span className="capitalize">{r.status}</span></CardContent></Card>)}</TabsContent>
      <TabsContent value="wishlist" className="mt-5"><Card><CardContent className="py-12 text-center text-muted-foreground">Pieces you save will appear here.</CardContent></Card></TabsContent>
      <TabsContent value="profile" className="mt-5"><Card><CardHeader><CardTitle>{session.user.name}</CardTitle></CardHeader><CardContent>{session.user.email}</CardContent></Card></TabsContent>
    </Tabs>
  </div>
}
