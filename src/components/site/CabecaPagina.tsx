import { Palavras } from '@/components/motion/Palavras'
import { Estrela } from '@/components/ui/Grafismos'
import s from './CabecaPagina.module.css'

type Props = {
  selo: string
  titulo: string
  destaques?: string[]
  texto?: string
  cor?: 'vermelho' | 'amarelo' | 'verde' | 'ciano'
  children?: React.ReactNode
}

/** Cabeça das páginas internas: marinho, onda ciano, título palavra por palavra. */
export function CabecaPagina({ selo, titulo, destaques = [], texto, cor = 'amarelo', children }: Props) {
  return (
    <header className={s.cabeca} data-cor={cor}>
      <Estrela className={s.e1} />
      <Estrela className={s.e2} cor="var(--ciano)" />
      <div className={`recipiente ${s.conteudo}`}>
        <p className="selo" data-revelar="escala" data-intro="">
          {selo}
        </p>
        <h1 className={s.titulo} data-palavras="" data-intro="">
          <Palavras texto={titulo} destaques={destaques} />
        </h1>
        {texto ? (
          <p className={s.texto} data-revelar="sobe" data-intro="" data-atraso="0.2">
            {texto}
          </p>
        ) : null}
        {children}
      </div>
      <svg className={s.onda} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
        <path className={s.ondaC} d="M0 50 C 280 0, 560 110, 860 56 S 1280 10, 1440 40 L1440 120 L0 120 Z" />
        <path d="M0 88 C 320 40, 600 130, 900 84 S 1300 50, 1440 80 L1440 120 L0 120 Z" fill="var(--creme)" />
      </svg>
    </header>
  )
}
