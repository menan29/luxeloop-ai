import CollectionBrowser from "@/components/collection-browser"
import { getCatalog } from "@/lib/catalog-data"

export const dynamic = "force-dynamic"

export default async function CollectionPage() {
  const catalog = await getCatalog()
  return <CollectionBrowser catalog={catalog} />
}
