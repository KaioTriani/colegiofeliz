import type { Metadata } from 'next'
import Image from 'next/image'
import { historia, proposta, valores, equipe } from '@/content/sobre'
import { CabecaPagina } from '@/components/site/CabecaPagina'
import { AvatarIlustrado } from '@/components/ui/AvatarIlustrado'
import { Botao } from '@/components/ui/Botao'
import { linkWhats, mensagens } from '@/content/escola'
import s from '../paginas.module.css'

export const metadata: Metadata = {
  title: 'Sobre o Colégio Feliz',
  description: 'História, proposta pedagógica, valores e equipe do Colégio Feliz, escola de Berçário, Infantil e Fundamental I no Parque do Sol, João Pessoa.',
  alternates: { canonical: '/sobre' },
}

export default function Sobre() {
  return (
    <>
      <CabecaPagina selo="Sobre nós" titulo="Uma escola com cara de casa" destaques={['casa']} texto="Conheça a nossa história, o jeito de ensinar e quem cuida das crianças todos os dias." />

      <section className="secao" aria-labelledby="hist-t">
        <div className={`recipiente ${s.duas}`}>
          <div className={s.pilha}>
            <h2 id="hist-t" className={s.h2g} data-palavras="">
              {historia.titulo}
            </h2>
            {historia.paragrafos.map((p) => (
              <p key={p} className={s.intro} data-revelar="sobe">
                {p}
              </p>
            ))}
            <span className="marca-preview">texto de prévia, a escola vai revisar</span>
          </div>
          <ol className={s.marcos}>
            {historia.marcos.map((m, i) => (
              <li key={m.ano} data-revelar="direita" data-atraso={String(i * 0.08)}>
                <strong>{m.ano}</strong>
                {m.texto}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="secao" aria-labelledby="prop-t" style={{ paddingTop: 0 }}>
        <div className="recipiente">
          <div className={s.caixaMarinho}>
            <div className={s.pilha}>
              <p className="selo">Proposta pedagógica</p>
              <h2 id="prop-t" className={s.h2g}>
                {proposta.titulo}
              </h2>
              <p style={{ maxWidth: '60ch', opacity: 0.9 }}>{proposta.texto}</p>
              <ul className={s.pilares} style={{ width: '100%' }}>
                {proposta.pilares.map((p, i) => (
                  <li key={p.titulo} data-revelar="escala" data-atraso={String(i * 0.08)}>
                    <h3>{p.titulo}</h3>
                    <p>{p.texto}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="secao" aria-labelledby="val-t" style={{ paddingTop: 0 }}>
        <div className={`recipiente ${s.pilha}`}>
          <h2 id="val-t" className={s.h2g}>
            Nossos valores <span className="marca-preview">a confirmar</span>
          </h2>
          <ul className={s.valores}>
            {valores.lista.map((v, i) => (
              <li key={v} data-revelar="quica" data-atraso={String(i * 0.06)} style={{ '--r': `${[-3, 2, -1, 3, -2, 1][i]}deg` } as React.CSSProperties}>
                {v}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="secao" aria-labelledby="eq-t" style={{ paddingTop: 0 }}>
        <div className="recipiente">
          <div className={s.pilha} style={{ marginBottom: 32 }}>
            <h2 id="eq-t" className={s.h2g}>
              {equipe.titulo}
            </h2>
            <p className={s.intro}>{equipe.texto}</p>
          </div>
          <ul className={s.equipe}>
            {equipe.pessoas.map((p, i) => (
              <li key={`${p.nome}-${i}`} className={s.pessoa} data-revelar="escala" data-atraso={String(i * 0.06)}>
                {p.foto ? (
                  <Image src={p.foto} alt={`Foto de ${p.nome}, ${p.cargo}`} width={96} height={96} className={s.avatar} style={{ borderRadius: '50%' }} />
                ) : (
                  <AvatarIlustrado cor={p.cor} indice={i} className={s.avatar} />
                )}
                <strong>{p.nome}</strong>
                <span>{p.cargo}</span>
                {p.preview ? <span className="marca-preview">a confirmar</span> : null}
              </li>
            ))}
          </ul>
          <div style={{ marginTop: 36 }}>
            <Botao href={linkWhats(mensagens.visita)} externo>
              Venha conhecer a equipe
            </Botao>
          </div>
        </div>
      </section>
    </>
  )
}
