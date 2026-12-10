"use client"

import { useCallback, useEffect, useMemo, useState } from "react"
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react"
import { OutfitCard } from "@/components/outfit-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import type { Outfit } from "@/lib/catalog-types"

type Filters = { q: string; category: string; occasion: string; size: string; color: string; designer: string; min: string; max: string; availability: string; sort: string; page: number }
const defaults: Filters = { q: "", category: "", occasion: "", size: "", color: "", designer: "", min: "", max: "", availability: "", sort: "featured", page: 1 }
const pageSize = 24
const paramsToFilters = (params: URLSearchParams): Filters => ({
  q: params.get("q") ?? "", category: params.get("category") ?? "", occasion: params.get("occasion") ?? "",
  size: params.get("size") ?? "", color: params.get("color") ?? "", designer: params.get("designer") ?? "",
  min: params.get("min") ?? "", max: params.get("max") ?? "", availability: params.get("availability") ?? "",
  sort: params.get("sort") ?? "featured", page: Math.max(1, Number(params.get("page")) || 1),
})
const normalize = (value: string) => value.toLocaleLowerCase().replaceAll("-", " ").trim()
const uniqueOptions = (values: string[]) => [...new Map(
  values.filter(Boolean).map((value) => [normalize(value), value]),
).values()].sort((left, right) => left.localeCompare(right))

function SelectFilter({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return <label className="flex min-w-0 flex-col gap-2 text-sm"><span className="font-medium">{label}</span><select value={value} onChange={(event) => onChange(event.target.value)} className="h-10 w-full rounded-lg border border-input bg-background px-3 outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label={label}>
    <option value="">Any {label.toLowerCase()}</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}
  </select></label>
}

export default function CollectionBrowser({ catalog, initialSearch = "" }: { catalog: Outfit[]; initialSearch?: string }) {
  const [filters, setFilters] = useState<Filters>(() => paramsToFilters(new URLSearchParams(initialSearch)))
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const params = new URLSearchParams()
    for (const [key, value] of Object.entries(filters)) {
      if (value && !(key === "page" && value === 1) && !(key === "sort" && value === "featured")) params.set(key, String(value))
    }
    const query = params.toString()
    window.history.replaceState(null, "", query ? `${window.location.pathname}?${query}` : window.location.pathname)
  }, [filters])

  useEffect(() => {
    const restoreFromUrl = () => setFilters(paramsToFilters(new URLSearchParams(window.location.search)))
    window.addEventListener("popstate", restoreFromUrl)
    return () => window.removeEventListener("popstate", restoreFromUrl)
  }, [])

  const update = useCallback((key: keyof Filters, value: string | number) => {
    setFilters((current) => ({ ...current, [key]: value, ...(key === "page" ? {} : { page: 1 }) }))
  }, [])
  const clear = useCallback(() => setFilters(defaults), [])
  const categories = useMemo(() => uniqueOptions(catalog.map((item) => item.category)), [catalog])
  const occasions = useMemo(() => uniqueOptions(catalog.flatMap((item) => [item.occasion, ...item.occasions])), [catalog])
  const colors = useMemo(() => uniqueOptions(catalog.map((item) => item.color)), [catalog])
  const sizes = useMemo(() => uniqueOptions(catalog.flatMap((item) => item.sizes)), [catalog])
  const designers = useMemo(() => uniqueOptions(catalog.map((item) => item.designer_house || item.brand)), [catalog])
  const maxPrice = useMemo(() => Math.max(0, ...catalog.map((item) => item.pricePerDay)), [catalog])

  const results = useMemo(() => {
    const query = normalize(filters.q)
    const filtered = catalog.filter((item) => {
      const text = normalize([item.name, item.brand, item.designer_house, item.category, item.occasion, item.color, item.fabric, ...item.occasions, ...item.vibe_tags].join(" "))
      return (!query || text.includes(query)) && (!filters.category || normalize(item.category) === normalize(filters.category)) &&
        (!filters.occasion || normalize(item.occasion) === normalize(filters.occasion) || item.occasions.some((tag) => normalize(tag) === normalize(filters.occasion))) &&
        (!filters.size || item.sizes.some((size) => normalize(size) === normalize(filters.size))) &&
        (!filters.color || normalize(item.color) === normalize(filters.color)) &&
        (!filters.designer || normalize(item.designer_house || item.brand) === normalize(filters.designer)) &&
        (!filters.min || item.pricePerDay >= Number(filters.min)) && (!filters.max || item.pricePerDay <= Number(filters.max)) &&
        (!filters.availability || filters.availability === "available")
    })
    switch (filters.sort) {
      case "newest": return filtered.reverse()
      case "price-asc": return filtered.sort((a, b) => a.pricePerDay - b.pricePerDay)
      case "price-desc": return filtered.sort((a, b) => b.pricePerDay - a.pricePerDay)
      case "popular": return filtered.sort((a, b) => Number(b.rating) - Number(a.rating))
      case "rated": return filtered.sort((a, b) => Number(b.rating) - Number(a.rating))
      default: return filtered.sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)))
    }
  }, [catalog, filters])

  const totalPages = Math.max(1, Math.ceil(results.length / pageSize))
  const page = Math.min(filters.page, totalPages)
  const pageResults = results.slice((page - 1) * pageSize, page * pageSize)
  const activeCount = Object.entries(filters).filter(([key, value]) => value && key !== "page" && key !== "sort").length

  const filterControls = <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
    <SelectFilter label="Category" value={filters.category} options={categories} onChange={(value) => update("category", value)} />
    <SelectFilter label="Occasion" value={filters.occasion} options={occasions} onChange={(value) => update("occasion", value)} />
    <SelectFilter label="Size" value={filters.size} options={sizes} onChange={(value) => update("size", value)} />
    <SelectFilter label="Color" value={filters.color} options={colors} onChange={(value) => update("color", value)} />
    <SelectFilter label="Designer" value={filters.designer} options={designers} onChange={(value) => update("designer", value)} />
    <SelectFilter label="Availability" value={filters.availability} options={["Available"]} onChange={(value) => update("availability", value ? "available" : "")} />
    <label className="flex flex-col gap-2 text-sm"><span className="font-medium">Minimum rental per day (₹)</span><Input type="number" min="0" value={filters.min} onChange={(event) => update("min", event.target.value)} placeholder="No minimum" aria-label="Minimum rental price" /></label>
    <label className="flex flex-col gap-2 text-sm"><span className="font-medium">Maximum rental per day (₹)</span><Input type="number" min="0" max={maxPrice} value={filters.max} onChange={(event) => update("max", event.target.value)} placeholder={`Up to ₹${maxPrice.toLocaleString("en-IN")}`} aria-label="Maximum rental price" /></label>
  </div>

  return <main className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-14">
    <header className="border-b pb-9"><p className="text-xs uppercase tracking-[.25em] text-accent">The full wardrobe</p><h1 className="mt-3 font-serif text-5xl md:text-7xl">Find your moment.</h1><p className="mt-3 max-w-xl text-muted-foreground">Designer pieces selected for celebrations, boardrooms and nights worth remembering.</p></header>
    <section aria-label="Catalog controls" className="sticky top-16 z-20 -mx-4 border-b bg-background/95 px-4 py-4 backdrop-blur md:static md:mx-0 md:px-0">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="relative min-w-0 flex-1"><span className="sr-only">Search by outfit, designer, category, color or occasion</span><Search aria-hidden="true" className="absolute left-3 top-3 size-4 text-muted-foreground"/><Input value={filters.q} onChange={(event) => update("q", event.target.value)} placeholder="Search designer, style, color or occasion" className="h-10 pl-10" /></label>
        <div className="flex gap-2"><Button variant="outline" className="md:hidden" aria-expanded={mobileOpen} onClick={() => setMobileOpen(true)}><SlidersHorizontal aria-hidden="true"/>Filters{activeCount > 0 && <span className="ml-1 rounded-full bg-accent px-2 text-xs text-white">{activeCount}</span>}</Button><label className="sr-only" htmlFor="collection-sort">Sort collection</label><select id="collection-sort" value={filters.sort} onChange={(event) => update("sort", event.target.value)} className="h-10 rounded-lg border border-input bg-background px-3 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"><option value="featured">Featured</option><option value="newest">Newest</option><option value="price-asc">Price: low to high</option><option value="price-desc">Price: high to low</option><option value="popular">Most popular</option><option value="rated">Best rated</option></select></div>
      </div>
      <div className="mt-4 hidden md:block"><div className="grid gap-4 lg:grid-cols-4">{filterControls}</div></div>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}><SheetContent side="right" className="w-[min(92vw,30rem)] overflow-y-auto p-5"><SheetTitle className="font-serif text-2xl">Refine the edit</SheetTitle><div className="mt-5">{filterControls}</div><div className="mt-6 flex gap-3"><Button className="flex-1" onClick={() => setMobileOpen(false)}>Show {results.length} pieces</Button><Button variant="outline" onClick={clear}>Clear</Button></div></SheetContent></Sheet>
    </section>
    <div className="mb-5 mt-5 flex items-center justify-between gap-4"><p className="text-sm text-muted-foreground" aria-live="polite">{results.length} {results.length === 1 ? "piece" : "pieces"}{results.length > 0 && ` · Showing ${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, results.length)}`}</p>{activeCount > 0 && <Button variant="ghost" size="sm" onClick={clear}><RotateCcw className="size-4"/>Clear filters</Button>}</div>
    {activeCount > 0 && <div className="mb-5 flex flex-wrap gap-2">{Object.entries(filters).filter(([key, value]) => value && key !== "page" && key !== "sort").map(([key, value]) => <Button key={key} variant="secondary" size="sm" onClick={() => update(key as keyof Filters, "")} aria-label={`Remove ${key} filter`}><span className="capitalize">{key}: {String(value)}</span><X className="size-3"/></Button>)}</div>}
    {pageResults.length ? <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 md:gap-x-6 lg:grid-cols-4">{pageResults.map((outfit) => <OutfitCard key={outfit.id} outfit={outfit}/>)}</div> : <div className="flex min-h-64 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed p-8 text-center"><h2 className="font-serif text-3xl">No pieces found</h2><p className="max-w-md text-sm text-muted-foreground">Try a different search or loosen your filters to explore more of the collection.</p><Button variant="outline" onClick={clear}><RotateCcw className="size-4"/>Clear filters</Button></div>}
    {totalPages > 1 && <nav aria-label="Collection pages" className="mt-10 flex items-center justify-center gap-4"><Button variant="outline" disabled={page <= 1} onClick={() => update("page", page - 1)}>Previous</Button><span className="text-sm" aria-live="polite">Page {page} of {totalPages}</span><Button variant="outline" disabled={page >= totalPages} onClick={() => update("page", page + 1)}>Next</Button></nav>}
  </main>
}
