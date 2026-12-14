import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'
import { contato, escola } from '@/content/escola'
import './globals.css'

const baloo = localFont({ src: '../assets/fonts/baloo2.woff2', variable: '--fonte-baloo', weight: '400 800', display: 'swap' })
const nunito = localFont({ src: '../assets/fonts/nunito.woff2', variable: '--fonte-nunito', weight: '200 1000', display: 'swap' })
const barlow = localFont({
  src: [
    { path: '../assets/fonts/barlow-condensed-600.woff2', weight: '600' },
    { path: '../assets/fonts/barlow-condensed-800.woff2', weight: '800' },
  ],
  variable: '--fonte-barlow',
  display: 'swap',
})

const titulo = 'Colégio Feliz | Berçário, Infantil e Fundamental I no Parque do Sol, João Pessoa'
const descricao =
  'Colégio Feliz: Berçário, Educação Infantil e Ensino Fundamental I até o 5º ano no Parque do Sol (Gramame), João Pessoa. Manhã, tarde e integral das 6h45 às 17h30. Matrículas 2027 abertas com 16% de desconto.'

export const metadata: Metadata = {
  metadataBase: new URL(escola.siteUrl),
  title: { default: titulo, template: '%s | Colégio Feliz' },
  description: descricao,
  keywords: [
    'Colégio Feliz',
    'escola Parque do Sol',
    'escola Gramame',
    'berçário João Pessoa',
    'educação infantil João Pessoa',
    'escola integral João Pessoa',
    'matrículas 2027',
  ],
  openGraph: { type: 'website', locale: 'pt_BR', siteName: 'Colégio Feliz', title: 'Colégio Feliz | Matrículas 2027 abertas', description: descricao },
  twitter: { card: 'summary_large_image', title: titulo, description: descricao },
  alternates: { canonical: '/' },
}

export const viewport: Viewport = {
  themeColor: '#0b2d6b',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
}

const endereco = {
  '@type': 'PostalAddress',
  streetAddress: contato.endereco.rua,
  addressLocality: contato.endereco.cidade,
  addressRegion: contato.endereco.uf,
  postalCode: contato.endereco.cep,
  addressCountry: 'BR',
}
const horario = {
  '@type': 'OpeningHoursSpecification',
  dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
  opens: '06:45',
  closes: '17:30',
}
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['School', 'Preschool', 'ElementarySchool'],
      '@id': `${escola.siteUrl}/#escola`,
      name: escola.nome,
      slogan: escola.slogan,
      url: escola.siteUrl,
      logo: `${escola.siteUrl}/icon.svg`,
      telephone: '+55-83-98861-1291',
      address: endereco,
      sameAs: [contato.instagram.href, contato.linktree],
    },
    {
      '@type': 'LocalBusiness',
      '@id': `${escola.siteUrl}/#local`,
      name: escola.nome,
      url: escola.siteUrl,
      telephone: '+55-83-98861-1291',
      address: endereco,
      openingHoursSpecification: [horario],
      areaServed: 'Parque do Sol, Gramame, João Pessoa, PB',
    },
  ],
}

// Liga as animações só com JS e sem pedido de menos movimento.
// Trava de segurança: se algo falhar, o conteúdo volta a aparecer em 4 s.
const scriptMovimento = `(function(){try{var d=document.documentElement;if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches){d.classList.add('js-motion');setTimeout(function(){if(!d.classList.contains('motion-ok'))d.classList.remove('js-motion')},4000)}}catch(e){}})();`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${baloo.variable} ${nunito.variable} ${barlow.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: scriptMovimento }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
