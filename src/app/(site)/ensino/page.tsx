import type { Metadata } from 'next'
import { ensino, rotinaIntegral } from '@/content/ensino'
import { linkWhats, mensagens } from '@/content/escola'
import { CabecaPagina } from '@/components/site/CabecaPagina'
import { Botao, IconeWhats } from '@/components/ui/Botao'
import { corVar } from '@/components/ui/Grafismos'
import s from '../paginas.module.css'

export const metadata: Metadata = {
  title: 'Ensino: Berçário, Infantil, Fundamental I e Integral',
  description:
    'Berçário, Educação Infantil, Ensino Fundamental I (1º ao 5º ano), turno integral das 6h45 às 17h30, balé, judô, passeios e material didático no Colégio Feliz, Parque do Sol, João Pessoa.',
  alternates: { canonical: '/ensino' },
}

export default function Ensino() {
  return (
    <>
      <CabecaPagina
        selo="Ensino"
        titulo="Cada fase no seu tempo"
        destaques={['tempo']}
        texto="Do berçário ao 5º ano, manhã, tarde ou integral. Veja como funciona cada etapa no Colégio Feliz."
      />
      <nav className={s.indice} aria-label="Etapas do ensino">
        {ensino.map((b) => (
          <a key={b.id} href={`#${b.id}`}>
            {b.titulo}
          </a>
        ))}
      </nav>
      <div className="recipiente">
        {ensino.map((b, i) => (
          <section key={b.id} id={b.id} className={s.bloco} aria-labelledby={`${b.id}-t`} style={{ '--c': corVar[b.cor] } as React.CSSProperties}>
            <div className={s.blocoTopo}>
              <span className={s.blocoNum} aria-hidden="true" data-revelar="quica">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div className={s.pilha}>
                <h2 id={`${b.id}-t`} className={s.blocoTitulo} data-revelar="esquerda">
                  {b.titulo} {b.preview ? <span className="marca-preview">prévia</span> : null}
                </h2>
                <p className={s.blocoResumo} data-revelar="sobe">
                  {b.resumo}
                </p>
              </div>
            </div>
            <ul className={s.itens}>
              {b.itens.map((it, n) => (
                <li key={it.titulo} data-revelar="sobe" data-atraso={String(n * 0.06)}>
                  <h3>{it.titulo}</h3>
                  <p>{it.texto}</p>
                </li>
              ))}
            </ul>
            {b.id === 'integral' ? (
              <ol className={s.itens} aria-label="Rotina do integral">
                {rotinaIntegral.momentos.map((m) => (
                  <li key={m.titulo} data-revelar="sobe">
                    <h3>
                      {m.hora} · {m.titulo}
                    </h3>
                    <p>{m.texto}</p>
                  </li>
                ))}
              </ol>
            ) : null}
            {b.id === 'bercario' || b.id === 'integral' ? (
              <div>
                <Botao href={linkWhats(b.id === 'bercario' ? mensagens.bercario : mensagens.integral)} externo variante="whats" icone={<IconeWhats />}>
                  Tirar dúvidas sobre {b.titulo}
                </Botao>
              </div>
            ) : null}
          </section>
        ))}
      </div>
    </>
  )
}
