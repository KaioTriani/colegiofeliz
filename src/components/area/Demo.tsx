'use client'

import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { autorizacoes as autorizacoesIniciais, filhos, tarefas as tarefasIniciais, type Autorizacao } from '@/data/area-aluno'

/**
 * Estado da demonstração. Fica só no navegador (sessionStorage/localStorage):
 * nada é enviado, nenhuma credencial é lida.
 */
type Estado = {
  logado: boolean
  filhoId: string
  autorizacoes: Autorizacao[]
  tarefasFeitas: Record<string, boolean>
}

type Ctx = Estado & {
  pronto: boolean
  entrar: () => void
  sair: () => void
  trocarFilho: (id: string) => void
  autorizar: (id: string) => void
  alternarTarefa: (id: string) => void
}

const Contexto = createContext<Ctx | null>(null)
const CHAVE = 'cf-demo-area'

const inicial: Estado = {
  logado: false,
  filhoId: filhos[0].id,
  autorizacoes: autorizacoesIniciais,
  tarefasFeitas: Object.fromEntries(Object.values(tarefasIniciais).flat().map((t) => [t.id, t.feita])),
}

export function DemoProvider({ children }: { children: React.ReactNode }) {
  const [estado, setEstado] = useState<Estado>(inicial)
  const [pronto, setPronto] = useState(false)
  const params = useSearchParams()

  useEffect(() => {
    let salvo: Partial<Estado> = {}
    try {
      salvo = JSON.parse(sessionStorage.getItem(CHAVE) ?? '{}')
    } catch {}
    const demo = params.get('demo') === '1'
    setEstado((e) => ({ ...e, ...salvo, logado: Boolean(salvo.logado) || demo }))
    setPronto(true)
  }, [params])

  useEffect(() => {
    if (pronto) sessionStorage.setItem(CHAVE, JSON.stringify(estado))
  }, [estado, pronto])

  const entrar = useCallback(() => setEstado((e) => ({ ...e, logado: true })), [])
  const sair = useCallback(() => setEstado({ ...inicial }), [])
  const trocarFilho = useCallback((id: string) => setEstado((e) => ({ ...e, filhoId: id })), [])
  const autorizar = useCallback(
    (id: string) => setEstado((e) => ({ ...e, autorizacoes: e.autorizacoes.map((a) => (a.id === id ? { ...a, status: 'autorizado' } : a)) })),
    [],
  )
  const alternarTarefa = useCallback((id: string) => setEstado((e) => ({ ...e, tarefasFeitas: { ...e.tarefasFeitas, [id]: !e.tarefasFeitas[id] } })), [])

  return <Contexto.Provider value={{ ...estado, pronto, entrar, sair, trocarFilho, autorizar, alternarTarefa }}>{children}</Contexto.Provider>
}

export function useDemo() {
  const c = useContext(Contexto)
  if (!c) throw new Error('useDemo fora do DemoProvider')
  return c
}

export function useFilho() {
  const { filhoId } = useDemo()
  return filhos.find((f) => f.id === filhoId) ?? filhos[0]
}
