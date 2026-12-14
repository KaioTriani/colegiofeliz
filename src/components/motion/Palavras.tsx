import { Fragment } from 'react'

/**
 * Título que entra palavra por palavra (máscara). As palavras em `destaques`
 * recebem a classe de destaque (amarelo nas áreas escuras).
 */
export function Palavras({
  texto,
  destaques = [],
  classeDestaque = 'destaque-amarelo',
}: {
  texto: string
  destaques?: string[]
  classeDestaque?: string
}) {
  const palavras = texto.split(' ')
  return (
    <>
      <span className="sr-only">{texto}</span>
      <span aria-hidden="true">
        {palavras.map((p, i) => (
          <Fragment key={i}>
            <span className="palavra-mask">
              <span className={destaques.some((d) => p.toLowerCase().startsWith(d.toLowerCase())) ? classeDestaque : undefined}>{p}</span>
            </span>
            {i < palavras.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </span>
    </>
  )
}
