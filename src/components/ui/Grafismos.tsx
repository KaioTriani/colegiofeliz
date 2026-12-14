/** Grafismos da marca: estrela de 4 pontas, onda ciano e rabiscos de fita. */

export function Estrela({ className, cor = 'var(--amarelo)', style }: { className?: string; cor?: string; style?: React.CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M20 0 C21.6 12.4 27.6 18.4 40 20 C27.6 21.6 21.6 27.6 20 40 C18.4 27.6 12.4 21.6 0 20 C12.4 18.4 18.4 12.4 20 0Z" fill={cor} />
    </svg>
  )
}

export function OndaFaixa({ className, cor = 'var(--ciano)' }: { className?: string; cor?: string }) {
  return (
    <svg className={className} viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 96 C 240 20, 420 150, 720 84 S 1200 10, 1440 70 L1440 160 L0 160 Z" fill={cor} />
    </svg>
  )
}

export function Rabisco({ className, cor = 'var(--amarelo)', variante = 1 }: { className?: string; cor?: string; variante?: 1 | 2 | 3 }) {
  const d =
    variante === 1
      ? 'M4 30 C 30 4, 44 52, 70 24 S 112 8, 136 30'
      : variante === 2
        ? 'M6 40 C 20 10, 40 10, 44 30 C 48 50, 70 50, 78 26 C 84 8, 108 8, 116 34'
        : 'M8 20 Q 40 44 72 20 T 136 20'
  return (
    <svg className={className} viewBox="0 0 142 56" fill="none" aria-hidden="true">
      <path d={d} stroke={cor} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Sublinhado à mão para palavras de destaque. */
export function Sublinhado({ className, cor = 'var(--amarelo)' }: { className?: string; cor?: string }) {
  return (
    <svg className={className} viewBox="0 0 300 24" preserveAspectRatio="none" fill="none" aria-hidden="true">
      <path d="M4 16 C 70 6, 150 4, 296 12" stroke={cor} strokeWidth="7" strokeLinecap="round" data-traco="" />
    </svg>
  )
}

export const corVar = {
  vermelho: 'var(--vermelho)',
  azul: 'var(--azul)',
  amarelo: 'var(--amarelo)',
  verde: 'var(--verde)',
  ciano: 'var(--ciano)',
} as const
