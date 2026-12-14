import Link from 'next/link'
import { numeros, porQue, bercarioDestaque, campanha, instagram } from '@/content/home'
import { atividades } from '@/content/ensino'
import { contato, linkWhats, mensagens } from '@/content/escola'
import { Palavras } from '@/components/motion/Palavras'
import { Botao, IconeWhats, Seta } from '@/components/ui/Botao'
import { Estrela, Rabisco, corVar } from '@/components/ui/Grafismos'
import { Movel } from '@/components/ui/Ilustracoes'
import s from './Home.module.css'

export function Numeros() {
  return (
    <section className={s.numeros} aria-label="O Colégio Feliz em números">
      <ul className={`recipiente ${s.numLista}`}>
        {numeros.map((n, i) => (
          <li key={n.rotulo} className={s.num} data-revelar="quica" data-atraso={String(i * 0.1)} style={{ '--c': Object.values(corVar)[i] } as React.CSSProperties}>
            <span className={s.numValor}>
              <span data-contador={n.valor}>{n.valor}</span>
              {n.sufixo}
            </span>
            <span className={s.numRotulo}>{n.rotulo}</span>
            <span className={s.numDetalhe}>{n.detalhe}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function PorQue() {
  return (
    <section className={`secao ${s.porque}`} aria-labelledby="porque-t">
      <div className="recipiente">
        <div className={s.cabeca}>
          <h2 id="porque-t" className={s.h2} data-palavras="">
            <Palavras texto={porQue.titulo} destaques={['Feliz']} classeDestaque={s.marcaTexto} />
          </h2>
          <p className={s.intro} data-revelar="sobe">
            {porQue.intro}
          </p>
        </div>
        <ul className={s.bilhetes}>
          {porQue.itens.map((it, i) => (
            <li
              key={it.titulo}
              className={s.bilhete}
              data-revelar="escala"
              data-atraso={String(i * 0.08)}
              style={{ '--c': corVar[it.cor as keyof typeof corVar], '--r': `${[-2.5, 1.8, -1.2, 2.2][i]}deg` } as React.CSSProperties}
            >
              <span className={s.fita} aria-hidden="true" />
              <span className={s.bilheteNum}>0{i + 1}</span>
              <h3>{it.titulo}</h3>
              <p>{it.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function BercarioDestaque() {
  return (
    <section className={`secao ${s.bercario}`} aria-labelledby="bercario-t">
      <div className={`recipiente ${s.bercarioGrade}`}>
        <div className={s.bercarioArte} data-revelar="escala">
          <div className={s.berco}>
            <Movel className={s.movel} />
            <svg className={s.bercoSvg} viewBox="0 0 300 150" aria-hidden="true">
              <rect x="20" y="40" width="260" height="96" rx="16" fill="#fff" stroke="#0b2d6b" strokeWidth="7" />
              {Array.from({ length: 9 }).map((_, i) => (
                <path key={i} d={`M${50 + i * 25} 40 V136`} stroke="#0b2d6b" strokeWidth="5" />
              ))}
              <rect x="34" y="96" width="232" height="30" rx="10" fill="#9fe0f7" />
            </svg>
          </div>
        </div>
        <div className={s.bercarioTexto}>
          <p className="selo">{bercarioDestaque.selo}</p>
          <h2 className={s.h2} data-palavras="">
            <Palavras texto={bercarioDestaque.titulo} destaques={['leve']} classeDestaque={s.marcaTexto} />
          </h2>
          <p data-revelar="sobe">{bercarioDestaque.texto}</p>
          <ul className={s.checks}>
            {bercarioDestaque.itens.map((i, n) => (
              <li key={i} data-revelar="esquerda" data-atraso={String(n * 0.07)}>
                <Estrela className={s.checkEst} cor="var(--vermelho)" /> {i}
              </li>
            ))}
          </ul>
          <div className={s.linhaBotoes} data-revelar="sobe">
            <Botao href={linkWhats(mensagens.bercario)} externo icone={<Seta />}>
              Vagas no Berçário
            </Botao>
            <Botao href="/ensino#bercario" variante="contorno">
              Como funciona
            </Botao>
          </div>
        </div>
      </div>
    </section>
  )
}

const iconesAtividade: Record<string, React.ReactNode> = {
  bale: (
    <g>
      <circle cx="50" cy="20" r="9" />
      <path d="M50 30 L50 58 M50 38 L30 28 M50 38 L72 26 M50 58 L36 84 M50 58 L70 70 L82 64" />
      <path d="M36 54 Q50 46 64 54 Q50 66 36 54Z" className="tutu" />
    </g>
  ),
  judo: (
    <g>
      <circle cx="50" cy="18" r="9" />
      <path d="M36 32 H64 L60 70 H40Z" />
      <path d="M38 48 H62" className="faixa" />
      <path d="M40 70 L34 90 M60 70 L66 90 M36 34 L20 52 M64 34 L80 52" />
    </g>
  ),
  passeios: (
    <g>
      <rect x="14" y="30" width="72" height="40" rx="10" />
      <path d="M14 50 H86 M30 30 V50 M50 30 V50 M70 30 V50" />
      <circle cx="30" cy="74" r="8" className="roda" />
      <circle cx="70" cy="74" r="8" className="roda" />
    </g>
  ),
  festas: (
    <g>
      <path d="M10 20 Q50 40 90 20" />
      <path d="M18 24 L24 42 L32 28 M40 30 L46 48 L54 31 M62 29 L68 46 L76 25" className="bandeira" />
      <circle cx="30" cy="70" r="12" />
      <path d="M30 82 V96" />
      <circle cx="70" cy="66" r="12" />
      <path d="M70 78 V96" />
    </g>
  ),
}

export function Atividades() {
  return (
    <section className={`secao ${s.atividades}`} aria-labelledby="ativ-t">
      <div className="recipiente">
        <div className={s.cabeca}>
          <h2 id="ativ-t" className={s.h2} data-palavras="">
            <Palavras texto="Balé, judô, passeios e festas" destaques={['festas']} classeDestaque={s.marcaTexto} />
          </h2>
          <p className={s.intro} data-revelar="sobe">
            O corpo, a disciplina e a alegria também educam. <span className="marca-preview">a confirmar</span>
          </p>
        </div>
        <ul className={s.ativLista}>
          {atividades.map((a, i) => (
            <li key={a.id} className={s.ativ} data-revelar="giro" data-atraso={String(i * 0.1)} style={{ '--c': corVar[a.cor] } as React.CSSProperties}>
              <svg viewBox="0 0 100 100" className={s.ativIcone} aria-hidden="true">
                {iconesAtividade[a.id]}
              </svg>
              <h3>{a.nome}</h3>
              <p>{a.texto}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function FaixaCampanha() {
  return (
    <section className={s.campanha} aria-labelledby="campanha-t">
      <div className={s.letreiro} aria-hidden="true">
        <div className={s.letreiroTrilho}>
          {Array.from({ length: 2 }).map((_, k) => (
            <span key={k}>
              Matrículas 2027 abertas <Estrela className={s.letreiroEst} /> 16% de desconto <Estrela className={s.letreiroEst} /> Benefício para irmãos{' '}
              <Estrela className={s.letreiroEst} /> Novo fardamento <Estrela className={s.letreiroEst} />{' '}
            </span>
          ))}
        </div>
      </div>
      <div className={`recipiente ${s.campanhaGrade}`}>
        <div>
          <p className="selo">{campanha.selo}</p>
          <h2 id="campanha-t" className={`campanha ${s.campanhaTitulo}`}>
            <span data-revelar="esquerda">{campanha.titulo}</span>
            <span className={s.campanhaDest} data-revelar="quica" data-atraso="0.2">
              {campanha.destaque}
            </span>
          </h2>
          <p className={s.campanhaTexto} data-revelar="sobe">
            {campanha.plantao}
          </p>
          <div className={s.linhaBotoes} data-revelar="sobe">
            <Botao href="/matriculas" variante="amarelo" grande icone={<Seta />}>
              Garantir a vaga
            </Botao>
            <Botao href={linkWhats(mensagens.matricula)} externo variante="whats" grande icone={<IconeWhats />}>
              Chamar no WhatsApp
            </Botao>
          </div>
        </div>
        <ul className={s.beneficios}>
          {campanha.beneficios.map((b, i) => (
            <li key={b.valor} data-revelar="escala" data-atraso={String(0.1 + i * 0.1)} style={{ '--r': `${[-4, 3, -2][i]}deg` } as React.CSSProperties}>
              <strong className="campanha">{b.valor}</strong>
              <span>{b.texto}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const capasDestaque = [
  { cor: '#fff', d: 'M10 22 C 14 34, 30 36, 36 24 M14 14 v2 M28 13 v2', traco: '#111' },
  { cor: '#ffc928', d: 'M23 6 C24.5 17 29 21.5 40 23 C29 24.5 24.5 29 23 40 C21.5 29 17 24.5 6 23 C17 21.5 21.5 17 23 6Z', traco: '#0b2d6b', cheio: true },
  { cor: '#e3262b', d: 'M23 37 C 8 27, 6 16, 14 12 C 19 10, 22 13, 23 16 C 24 13, 27 10, 32 12 C 40 16, 38 27, 23 37Z', traco: '#fff', cheio: true },
  { cor: '#2bb6e8', d: 'M23 14 a9 9 0 1 0 0.1 0 M23 4 v5 M23 37 v5 M4 23 h5 M37 23 h5 M9.5 9.5 l3.5 3.5 M33 33 l3.5 3.5 M9.5 36.5 l3.5 -3.5 M33 13 l3.5 -3.5', traco: '#0b2d6b' },
  { cor: '#2db34a', d: 'M28 8 A15 15 0 1 0 38 30 A12 12 0 1 1 28 8Z', traco: '#fff', cheio: true },
]

export function Instagram() {
  return (
    <section className={`secao ${s.insta}`} aria-labelledby="insta-t">
      <div className={`recipiente ${s.instaGrade}`}>
        <div>
          <h2 id="insta-t" className={s.h2} data-palavras="">
            <Palavras texto={instagram.titulo} destaques={['Instagram']} classeDestaque={s.marcaTexto} />
          </h2>
          <p className={s.intro} data-revelar="sobe">
            {instagram.texto} São {contato.instagram.seguidores} seguidores acompanhando o dia a dia.
          </p>
          <div className={s.linhaBotoes} data-revelar="sobe">
            <Botao href={contato.instagram.href} externo icone={<Seta />}>
              Seguir {contato.instagram.usuario}
            </Botao>
          </div>
        </div>
        <ul className={s.destaques} aria-label="Destaques do Instagram">
          {instagram.destaques.map((d, i) => (
            <li key={d} data-revelar="quica" data-atraso={String(i * 0.08)}>
              <a href={contato.instagram.href} target="_blank" rel="noopener noreferrer" className={s.destaque}>
                <span className={s.anel}>
                  <svg viewBox="0 0 46 46" aria-hidden="true" style={{ background: capasDestaque[i].cor }}>
                    <path
                      d={capasDestaque[i].d}
                      fill={capasDestaque[i].cheio ? capasDestaque[i].traco : 'none'}
                      stroke={capasDestaque[i].traco}
                      strokeWidth={capasDestaque[i].cheio ? 0 : 3.5}
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
                <span>{d}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      <Rabisco className={s.instaRabisco} cor="var(--verde)" variante={2} />
    </section>
  )
}

export function ChamadaFinal() {
  return (
    <section className={`secao ${s.final}`} aria-labelledby="final-t">
      <div className={`recipiente ${s.finalCaixa}`} data-revelar="escala">
        <Estrela className={s.finalEst1} />
        <Estrela className={s.finalEst2} cor="var(--ciano)" />
        <h2 id="final-t" className={s.h2}>
          Vem ser <span className="destaque-amarelo">feliz</span> com a gente!
        </h2>
        <p>Agende uma visita, conheça as salas e a equipe. A gente te espera com café e sorriso.</p>
        <div className={s.linhaBotoes}>
          <Botao href={linkWhats(mensagens.visita)} externo variante="amarelo" grande icone={<IconeWhats />}>
            Agendar visita
          </Botao>
          <Botao href="/contato" variante="contorno" grande>
            Outros contatos
          </Botao>
        </div>
        <p className={s.finalLink}>
          Já é aluno? <Link href="/area-do-aluno">Entre na Área do Aluno</Link>
        </p>
      </div>
    </section>
  )
}
