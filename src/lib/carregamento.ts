'use client'

/**
 * Registro simples de tarefas de carregamento para a tela de loading mostrar
 * a porcentagem real. Cada parte (fontes, imagens, cena 3D) informa seu progresso 0..1.
 */
type Ouvinte = () => void

const tarefas = new Map<string, number>()
const ouvintes = new Set<Ouvinte>()
let pronto = false

export function registrarTarefa(nome: string) {
  if (pronto || tarefas.has(nome)) return
  tarefas.set(nome, 0)
  ouvintes.forEach((o) => o())
}

export function atualizarTarefa(nome: string, progresso: number) {
  if (!tarefas.has(nome)) tarefas.set(nome, 0)
  tarefas.set(nome, Math.max(tarefas.get(nome) ?? 0, Math.min(1, progresso)))
  ouvintes.forEach((o) => o())
}

export function progressoTotal() {
  if (tarefas.size === 0) return 0
  let soma = 0
  tarefas.forEach((v) => (soma += v))
  return soma / tarefas.size
}

export function ouvir(o: Ouvinte) {
  ouvintes.add(o)
  return () => {
    ouvintes.delete(o)
  }
}

export function marcarPronto() {
  pronto = true
  if (typeof window !== 'undefined') {
    ;(window as unknown as { __cfPronto?: boolean }).__cfPronto = true
    window.dispatchEvent(new Event('cf:pronto'))
  }
}

export function jaPronto() {
  return typeof window !== 'undefined' && Boolean((window as unknown as { __cfPronto?: boolean }).__cfPronto)
}

/** Executa quando a tela de carregamento terminar (ou na hora, se já terminou). */
export function quandoPronto(fn: () => void) {
  if (jaPronto()) {
    fn()
    return () => {}
  }
  const h = () => fn()
  window.addEventListener('cf:pronto', h, { once: true })
  return () => window.removeEventListener('cf:pronto', h)
}
