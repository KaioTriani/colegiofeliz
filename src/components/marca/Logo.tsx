/**
 * Logo do Colégio Feliz redesenhado em SVG a partir das artes do Instagram:
 * círculo branco, sorriso preto desenhado à mão à esquerda, "Colégio" pequeno
 * e "Feliz" em letras coloridas, com a faixa vermelha do slogan.
 *
 * PREVIEW: troque pelo arquivo oficial em alta quando a escola enviar
 * (coloque em /public/brand/logo-oficial.svg e use <LogoOficial />).
 */

export const coresFeliz = ['#e3262b', '#1f63d6', '#ffc928', '#2db34a', '#e3262b'] as const
export const letrasFeliz = ['F', 'e', 'l', 'i', 'z'] as const

/** Traço do sorriso, também usado no loading. */
export const caminhoSorriso = 'M22 86 C 30 120, 70 138, 104 118 C 112 113, 117 106, 120 99'
export const caminhoOlhoE = 'M44 62 C 44 52, 54 52, 54 62'
export const caminhoOlhoD = 'M80 58 C 80 48, 90 48, 90 58'

type Props = {
  className?: string
  /** "completo" = selo redondo com faixa; "horizontal" = marca + palavra, para o menu */
  variante?: 'completo' | 'horizontal'
  titulo?: string
}

export function Logo({ className, variante = 'completo', titulo = 'Colégio Feliz' }: Props) {
  if (variante === 'horizontal') {
    return (
      <svg className={className} viewBox="0 0 230 64" role="img" aria-label={titulo}>
        <circle cx="32" cy="32" r="30" fill="#fff" stroke="#0b2d6b" strokeWidth="3" />
        <g transform="translate(9 9) scale(0.36)" fill="none" stroke="#111" strokeLinecap="round" strokeWidth="11">
          <path d={caminhoOlhoE} />
          <path d={caminhoOlhoD} />
          <path d={caminhoSorriso} />
        </g>
        <text x="72" y="25" fontFamily="var(--font-titulo)" fontWeight="700" fontSize="17" fill="currentColor">
          Colégio
        </text>
        <text x="70" y="56" fontFamily="var(--font-titulo)" fontWeight="800" fontSize="36" letterSpacing="-0.5">
          {letrasFeliz.map((l, i) => (
            <tspan key={i} fill={coresFeliz[i]} stroke="#fff" strokeWidth="0" dy={i % 2 ? -1.5 : 1.5}>
              {l}
            </tspan>
          ))}
        </text>
      </svg>
    )
  }

  return (
    <svg className={className} viewBox="0 0 240 240" role="img" aria-label={`${titulo}: Vem ser feliz com a gente!`}>
      <defs>
        <path id="arco-faixa" d="M40 186 Q120 216 200 186" />
      </defs>
      <circle cx="120" cy="120" r="114" fill="#fff" stroke="#0b2d6b" strokeWidth="6" />
      {/* sorriso à mão */}
      <g transform="translate(26 38)" fill="none" stroke="#111" strokeLinecap="round" strokeLinejoin="round">
        <path d={caminhoOlhoE} strokeWidth="8" />
        <path d={caminhoOlhoD} strokeWidth="8" />
        <path d={caminhoSorriso} strokeWidth="9" />
      </g>
      <text x="138" y="84" fontFamily="var(--font-titulo)" fontWeight="700" fontSize="24" fill="#111">
        Colégio
      </text>
      <text x="120" y="160" textAnchor="middle" fontFamily="var(--font-titulo)" fontWeight="800" fontSize="66" letterSpacing="-1">
        {letrasFeliz.map((l, i) => (
          <tspan key={i} fill={coresFeliz[i]} dy={i === 0 ? 0 : i % 2 ? -4 : 4}>
            {l}
          </tspan>
        ))}
      </text>
      {/* faixa do slogan */}
      <path d="M22 176 L44 170 Q120 202 196 170 L218 176 L206 190 L218 204 Q120 238 22 204 L34 190 Z" fill="#e3262b" />
      <path d="M40 182 Q120 214 200 182 L200 198 Q120 230 40 198 Z" fill="#c81d22" opacity="0.25" />
      <text fontFamily="var(--font-titulo)" fontWeight="800" fontSize="15" fill="#fff" letterSpacing="0.3">
        <textPath href="#arco-faixa" startOffset="50%" textAnchor="middle">
          Vem ser feliz com a gente!
        </textPath>
      </text>
    </svg>
  )
}
