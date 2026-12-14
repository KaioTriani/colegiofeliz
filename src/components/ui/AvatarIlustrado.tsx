/**
 * Avatar ilustrado no estilo da marca (sem rosto realista): carinha sorridente
 * com a cor da pessoa. Troque pela foto oficial preenchendo `foto` em sobre.ts.
 */
const cores = { vermelho: '#e3262b', azul: '#1f63d6', amarelo: '#ffc928', verde: '#2db34a', ciano: '#2bb6e8' }

export function AvatarIlustrado({ cor, indice = 0, className }: { cor: keyof typeof cores; indice?: number; className?: string }) {
  const cabelos = [
    'M30 44 C 28 20, 72 14, 72 44 C 66 30, 40 28, 30 44Z',
    'M26 50 C 22 18, 78 16, 74 52 L70 40 C 62 30, 38 30, 30 40Z',
    'M28 44 C 30 22, 70 22, 72 44 C 72 40, 50 22, 28 44Z M66 30 a8 8 0 1 1 10 -6',
  ]
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="50" r="48" fill={cores[cor]} />
      <path d="M20 100 C 22 76, 78 76, 80 100Z" fill="#0b2d6b" />
      <path d="M40 78 L50 88 L60 78" fill="#fff" />
      <circle cx="50" cy="48" r="22" fill="#f6d2b0" />
      <path d={cabelos[indice % cabelos.length]} fill="#3a2414" />
      <circle cx="42" cy="48" r="2.6" fill="#111" />
      <circle cx="58" cy="48" r="2.6" fill="#111" />
      <path d="M40 56 C 44 63, 56 63, 60 56" fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}
