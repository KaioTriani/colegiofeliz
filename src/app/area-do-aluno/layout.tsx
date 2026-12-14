import type { Metadata } from 'next'
import { Suspense } from 'react'
import { DemoProvider } from '@/components/area/Demo'

export const metadata: Metadata = {
  title: { default: 'Área do Aluno', template: '%s | Área do Aluno | Colégio Feliz' },
  description: 'Demonstração da Área do Aluno do Colégio Feliz: agenda, diário, boletim, financeiro e rematrícula 2027.',
  robots: { index: false, follow: true },
}

export default function AreaLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      <DemoProvider>{children}</DemoProvider>
    </Suspense>
  )
}
