import type { Metadata } from 'next'
import { matriculas } from '@/content/matriculas'
import { linkWhats, mensagens } from '@/content/escola'
import { CabecaPagina } from '@/components/site/CabecaPagina'
import { Simulador } from '@/components/site/Simulador'
import { PreMatricula } from '@/components/site/PreMatricula'
import { Botao, IconeWhats } from '@/components/ui/Botao'
import { corVar } from '@/components/ui/Grafismos'
import s from '../paginas.module.css'

export const metadata: Metadata = {
  title: 'Matrículas 2027 abertas',
  description:
    'Matrículas 2027 abertas no Colégio Feliz: 16% de desconto na matrícula, benefício para irmãos, novo fardamento, documentos, perguntas frequentes e pré-matrícula pelo WhatsApp.',
  alternates: { canonical: '/matriculas' },
}

export default function Matriculas() {
  return (
    <>
      <CabecaPagina selo="Campanha 2027" titulo="Matrículas 2027 abertas" destaques={['abertas']} texto={matriculas.intro}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 8 }} data-revelar="sobe" data-intro="" data-atraso="0.35">
          <Botao href="#pre-matricula" variante="amarelo" grande>
            Fazer pré-matrícula
          </Botao>
          <Botao href={linkWhats(mensagens.visita)} externo variante="contorno" grande>
            Agendar visita
          </Botao>
        </div>
      </CabecaPagina>

      <section className="secao" aria-labelledby="ben-t" style={{ paddingTop: 30 }}>
        <div className="recipiente">
          <div className={s.pilha} style={{ marginBottom: 28 }}>
            <h2 id="ben-t" className={s.h2g} data-palavras="">
              O que a campanha oferece
            </h2>
            <p className={s.intro}>
              {matriculas.regraDesconto.texto} <span className="marca-preview">a confirmar</span>
            </p>
          </div>
          <ul className={s.beneficios}>
            {matriculas.beneficios.map((b, i) => (
              <li key={b.titulo} data-revelar="escala" data-atraso={String(i * 0.08)} style={{ '--c': corVar[b.cor] } as React.CSSProperties}>
                <h3>{b.titulo}</h3>
                <p>{b.texto}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="secao" aria-labelledby="sim-t" style={{ paddingTop: 0 }}>
        <div className={`recipiente ${s.duas}`}>
          <div className={s.pilha}>
            <h2 id="sim-t" className={s.h2g} data-palavras="">
              Como funciona
            </h2>
            <ol className={s.passos}>
              {matriculas.passos.map((p, i) => (
                <li key={p.titulo} data-revelar="esquerda" data-atraso={String(i * 0.08)}>
                  <strong>{p.titulo}</strong>
                  <span>{p.texto}</span>
                </li>
              ))}
            </ol>
          </div>
          <div data-revelar="escala">
            <Simulador />
          </div>
        </div>
      </section>

      <section className="secao" aria-labelledby="doc-t" style={{ paddingTop: 0 }}>
        <div className="recipiente">
          <div className={s.pilha} style={{ marginBottom: 24 }}>
            <h2 id="doc-t" className={s.h2g}>
              Documentos necessários <span className="marca-preview">lista de prévia</span>
            </h2>
          </div>
          <div className={s.docs}>
            <div data-revelar="sobe">
              <h3>Da criança</h3>
              <ul>
                {matriculas.documentos.aluno.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
            <div data-revelar="sobe" data-atraso="0.1">
              <h3>Do responsável</h3>
              <ul>
                {matriculas.documentos.responsavel.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="secao" aria-labelledby="faq-t" style={{ paddingTop: 0 }}>
        <div className={`recipiente ${s.duas}`}>
          <div className={s.pilha}>
            <h2 id="faq-t" className={s.h2g}>
              Perguntas frequentes
            </h2>
            <p className={s.intro}>Não achou sua dúvida? Chama a gente no WhatsApp.</p>
            <Botao href={linkWhats(mensagens.matricula)} externo variante="whats" icone={<IconeWhats />}>
              Falar com a secretaria
            </Botao>
          </div>
          <div className={s.faq}>
            {matriculas.faq.map((f) => (
              <details key={f.p} data-revelar="sobe">
                <summary>{f.p}</summary>
                <p>
                  {f.r} {f.preview ? <span className="marca-preview">a confirmar</span> : null}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="pre-matricula" className="secao" aria-labelledby="pm-t" style={{ paddingTop: 0, scrollMarginTop: 80 }}>
        <div className={`recipiente ${s.duas}`}>
          <div className={s.pilha}>
            <p className="selo">Pré-matrícula</p>
            <h2 id="pm-t" className={s.h2g}>
              Garanta a vaga com o desconto
            </h2>
            <p className={s.intro}>Preencha e a mensagem chega pronta no WhatsApp da escola. A secretaria confirma a vaga e agenda a visita.</p>
          </div>
          <PreMatricula />
        </div>
      </section>
    </>
  )
}
