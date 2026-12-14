import { notFound } from 'next/navigation'
import { secoes, type SecaoId } from '@/components/area/secoes'
import { Shell } from '@/components/area/Shell'
import { Tela } from '@/components/area/Telas'

export function generateStaticParams() {
  return secoes.map((s) => ({ secao: s.id }))
}

export async function generateMetadata({ params }: { params: Promise<{ secao: string }> }) {
  const { secao } = await params
  const s = secoes.find((x) => x.id === secao)
  return { title: s?.titulo ?? 'Área do Aluno' }
}

export default async function SecaoArea({ params }: { params: Promise<{ secao: string }> }) {
  const { secao } = await params
  if (!secoes.some((s) => s.id === secao)) notFound()
  return (
    <Shell secao={secao as SecaoId}>
      <Tela secao={secao as SecaoId} />
    </Shell>
  )
}
