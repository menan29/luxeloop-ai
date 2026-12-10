import { headers } from "next/headers"
import { redirect } from "next/navigation"
import { AuthForm } from "@/components/auth-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { auth } from "@/lib/auth"
import { getSafeReturnTo } from "@/lib/safe-next"

export default async function SignupPage({ searchParams }: {
  searchParams: Promise<{ next?: string | string[] }>
}) {
  const [{ next }, session] = await Promise.all([
    searchParams,
    auth.api.getSession({ headers: await headers() }),
  ])
  const redirectTo = getSafeReturnTo(Array.isArray(next) ? next[0] : next)
  if (session?.user) redirect(redirectTo)

  return <div className="mx-auto flex min-h-[70vh] max-w-7xl items-center justify-center px-4 py-16">
    <Card className="w-full max-w-md"><CardHeader><p className="text-xs uppercase tracking-[.2em] text-accent">Membership</p><CardTitle className="font-serif text-4xl">A wardrobe without limits.</CardTitle></CardHeader>
      <CardContent><AuthForm mode="sign-up" redirectTo={redirectTo}/></CardContent>
    </Card>
  </div>
}
