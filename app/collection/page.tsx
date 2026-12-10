import CollectionBrowser from "@/components/collection-browser"
import { getCollectionCatalog } from "@/lib/catalog-data"

export const dynamic = "force-dynamic"

export default async function CollectionPage({ searchParams }: { searchParams: Promise<Record<string, string | string[] | undefined>> }) {
  const catalog = await getCollectionCatalog()
  const params = await searchParams
  const initialSearch = new URLSearchParams(
    Object.entries(params).flatMap(([key, value]) => value === undefined ? [] : [[key, Array.isArray(value) ? value[0] : value]])
  ).toString()
  return <CollectionBrowser catalog={catalog} initialSearch={initialSearch} />
}
