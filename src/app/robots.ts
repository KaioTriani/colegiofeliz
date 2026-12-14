import type { MetadataRoute } from 'next'
import { escola } from '@/content/escola'

export const dynamic = 'force-static'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/area-do-aluno', '/preview-checklist'] }],
    sitemap: `${escola.siteUrl}/sitemap.xml`,
  }
}
