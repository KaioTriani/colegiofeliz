import 'server-only'

/**
 * Avaliações reais do Google (Places API, versão nova).
 * Só roda no servidor e só quando GOOGLE_PLACES_API_KEY e GOOGLE_PLACE_ID existem.
 * Sem chave (caso atual: a escola ainda não tem avaliações), devolve null e o site
 * mostra os depoimentos de demonstração.
 */
export type AvaliacaoGoogle = { autor: string; nota: number; texto: string; quando: string }
export type ResumoGoogle = { nota: number; total: number; avaliacoes: AvaliacaoGoogle[] }

type RespostaPlaces = {
  rating?: number
  userRatingCount?: number
  reviews?: { rating: number; relativePublishTimeDescription: string; text?: { text: string }; authorAttribution?: { displayName: string } }[]
}

export async function buscarAvaliacoesGoogle(): Promise<ResumoGoogle | null> {
  const chave = process.env.GOOGLE_PLACES_API_KEY
  const lugar = process.env.GOOGLE_PLACE_ID
  if (!chave || !lugar) return null
  try {
    const r = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(lugar)}?languageCode=pt-BR`, {
      headers: { 'X-Goog-Api-Key': chave, 'X-Goog-FieldMask': 'rating,userRatingCount,reviews' },
      next: { revalidate: 60 * 60 * 12 },
    })
    if (!r.ok) return null
    const d = (await r.json()) as RespostaPlaces
    if (!d.rating || !d.reviews?.length) return null
    return {
      nota: d.rating,
      total: d.userRatingCount ?? d.reviews.length,
      avaliacoes: d.reviews.map((a) => ({
        autor: a.authorAttribution?.displayName ?? 'Responsável',
        nota: a.rating,
        texto: a.text?.text ?? '',
        quando: a.relativePublishTimeDescription,
      })),
    }
  } catch {
    return null
  }
}
