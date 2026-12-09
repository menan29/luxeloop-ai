import { Output, generateText } from "ai"
import { z } from "zod"
import { getCatalog } from "@/lib/catalog-data"

const schema = z.object({
  intro: z.string(),
  recommendations: z.array(
    z.object({
      outfitId: z.number().int(),
      reason: z.string(),
      stylingTip: z.string(),
    }),
  ).min(1).max(3),
})

export async function POST(request: Request) {
  const body = await request.json()
  const prompt = String(body.prompt || "").slice(0, 600)
  if (prompt.length < 5) {
    return Response.json({ error: "Tell us a little more about your occasion." }, { status: 400 })
  }

  const catalog = await getCatalog()
  const catalogContext = catalog.map(
    ({ id, name, designer_house, category, gender, occasions, vibe_tags, color_palette, fabric, daily_rate, security_deposit, sizes }) => ({
      id,
      name,
      designer_house,
      category,
      gender,
      occasions,
      vibe_tags,
      color_palette,
      fabric,
      daily_rate,
      security_deposit,
      sizes,
    }),
  )

  try {
    const { output } = await generateText({
      model: "google/gemini-3.6-flash",
      output: Output.object({ schema }),
      system:
        "You are LuxeLoop AI, an expert luxury fashion stylist for young adults in India. Recommend only outfit IDs in the supplied catalog. Respect occasion, climate, dress code, gender expression and budget when mentioned. Be warm, specific and concise. Never invent products or prices.",
      prompt: `Client request: ${prompt}\nAvailable catalog: ${JSON.stringify(catalogContext)}`,
    })
    const outfitsById = new Map(catalog.map((outfit) => [outfit.id, outfit]))
    const recommendations = output.recommendations.map((recommendation) => {
      const outfit = outfitsById.get(recommendation.outfitId)
      if (!outfit) {
        throw new Error(`Stylist returned unknown outfit ID: ${recommendation.outfitId}`)
      }
      return { ...recommendation, outfit }
    })

    return Response.json({ intro: output.intro, recommendations })
  } catch (error) {
    console.error("Stylist recommendation failed", error)
    return Response.json({ error: "Your stylist is taking a moment. Please try again." }, { status: 500 })
  }
}
