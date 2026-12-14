import type { MetadataRoute } from 'next'
import { escola } from '@/content/escola'

export const dynamic = 'force-static'

const rotas = ['', '/sobre', '/ensino', '/estrutura', '/matriculas', '/localizacao', '/contato']

export default function sitemap(): MetadataRoute.Sitemap {
  return rotas.map((r) => ({
    url: `${escola.siteUrl}${r}`,
    changeFrequency: r === '/matriculas' ? 'weekly' : 'monthly',
    priority: r === '' ? 1 : r === '/matriculas' ? 0.9 : 0.7,
  }))
}
