import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Colégio Feliz',
    short_name: 'Colégio Feliz',
    description: 'Berçário, Educação Infantil e Fundamental I no Parque do Sol, João Pessoa.',
    start_url: '/',
    display: 'standalone',
    background_color: '#fff8ec',
    theme_color: '#0b2d6b',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  }
}
