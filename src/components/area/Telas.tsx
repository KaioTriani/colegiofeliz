'use client'

import Link from 'next/link'
import { useState } from 'react'
import {
  agendaDia,
  avisos,
  calendario,
  cardapio,
  cardapioAviso,
  desenvolvimento,
  diarios,
  documentos,
  eventos,
  financeiro,
  frequencia,
  galeria,
  hojeDemo,
  notas,
  responsavel,
  tarefas,
} from '@/data/area-aluno'
import { moeda } from '@/content/matriculas'
import { Cena } from '@/components/ui/Ilustracoes'
import { baixarPdf } from '@/lib/pdf'
import { useDemo, useFilho } from './Demo'
import type { SecaoId } from './secoes'
import s from './area.module.css'

export function Tela({ secao }: { secao: SecaoId }) {
  switch (secao) {
    case 'painel':
      return <Painel />
    case 'diario':
      return <DiarioTela />
    case 'boletim':
      return <Boletim />
    case 'frequencia':
      return <Frequencia />
    case 'tarefas':
      return <Tarefas />
    case 'calendario':
      return <Calendario />
    case 'cardapio':
      return <Cardapio />
    case 'galeria':
      return <Galeria />
    case 'autorizacoes':
      return <Autorizacoes />
    case 'financeiro':
      return <Financeiro />
    case 'documentos':
      return <Documentos />
  }
}

/* ---------- Painel ---------- */
function Painel() {
  const filho = useFilho()
  const { autorizacoes, tarefasFeitas } = useDemo()
  const pend = autorizacoes.filter((a) => a.filho === filho.id && a.status === 'pendente').length
  const tarefasAbertas = tarefas[filho.id].filter((t) => !tarefasFeitas[t.id]).length
  const aberto = financeiro.find((m) => m.filho === filho.id && m.status !== 'pago')
  return (
    <div className={s.pilha}>
      <p className={s.data}>{hojeDemo.texto}</p>

      <Link href="/area-do-aluno/rematricula" className={s.bannerRenova}>
        <span>
          <strong>Rematrícula 2027 aberta</strong>
          Renove a vaga de {filho.apelido} em poucos minutos, com o desconto da campanha.
        </span>
        <span className={s.bannerSeta} aria-hidden="true">
          →
        </span>
      </Link>

      <div className={s.resumos}>
        <Link href="/area-do-aluno/autorizacoes" className={`${s.resumo} ${pend ? s.resumoAlerta : ''}`}>
          <strong>{pend}</strong>
          <span>{pend === 1 ? 'autorização pendente' : 'autorizações pendentes'}</span>
        </Link>
        <Link href="/area-do-aluno/tarefas" className={s.resumo}>
          <strong>{tarefasAbertas}</strong>
          <span>tarefas para fazer</span>
        </Link>
        <Link href="/area-do-aluno/frequencia" className={s.resumo}>
          <strong>{frequencia[filho.id].percentual}%</strong>
          <span>de frequência</span>
        </Link>
        <Link href="/area-do-aluno/financeiro" className={s.resumo}>
          <strong>{aberto ? moeda(aberto.valor) : 'Em dia'}</strong>
          <span>{aberto ? `${aberto.mes}, ${aberto.status}` : 'financeiro'}</span>
        </Link>
      </div>

      <section className={s.cartao} aria-labelledby="avisos-t">
        <h2 id="avisos-t">Avisos da escola</h2>
        <ul className={s.avisos}>
          {avisos.map((a) => (
            <li key={a.id} data-tipo={a.tipo}>
              <span className={s.avisoData}>{a.data}</span>
              <span>
                <strong>
                  {a.titulo} {a.novo ? <span className={s.novo}>novo</span> : null}
                </strong>
                <span>{a.texto}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <div className={s.duasCol}>
        <section className={s.cartao} aria-labelledby="agenda-t">
          <h2 id="agenda-t">Agenda de hoje · {filho.apelido}</h2>
          <ol className={s.agenda}>
            {agendaDia[filho.id].map((i) => (
              <li key={i.hora}>
                <span>{i.hora}</span>
                {i.atividade}
              </li>
            ))}
          </ol>
        </section>
        <section className={s.cartao} aria-labelledby="eventos-t">
          <h2 id="eventos-t">Próximos eventos</h2>
          <ul className={s.eventos}>
            {eventos.map((e) => (
              <li key={e.titulo}>
                <span className={s.eventoData}>
                  <strong>{e.data.split('/')[0]}</strong>
                  <span>{e.dia}</span>
                </span>
                <span>
                  <strong>{e.titulo}</strong>
                  <span>{e.turma}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

/* ---------- Diário ---------- */
const humores = { feliz: '😄', calmo: '🙂', cansado: '🥱', choroso: '🥺' }

function DiarioTela() {
  const filho = useFilho()
  const d = diarios[filho.id]
  const ehPequeno = filho.segmento !== 'Fundamental I'
  return (
    <div className={s.pilha}>
      <p className={s.data}>
        {hojeDemo.texto} · {filho.turma}
      </p>
      <div className={s.recado}>
        <span className={s.recadoDe}>Recado de {d.recado.de}</span>
        <p>“{d.recado.texto}”</p>
        <span className={s.recadoHora}>{d.recado.hora}</span>
      </div>
      <div className={s.diarioGrade}>
        <section className={s.cartao}>
          <h2>Alimentação</h2>
          <ul className={s.listaLinhas}>
            {d.alimentacao.map((a) => (
              <li key={a.refeicao}>
                <span>{a.refeicao}</span>
                <span className={s.pilula} data-nivel={a.aceitou}>
                  {a.aceitou}
                </span>
              </li>
            ))}
          </ul>
        </section>
        {ehPequeno && d.sono ? (
          <section className={s.cartao}>
            <h2>Sono</h2>
            <p className={s.grande}>
              {d.sono.inicio} <span aria-hidden="true">→</span> {d.sono.fim}
            </p>
            <p className={s.suave}>Dormiu 1h30 depois do almoço.</p>
          </section>
        ) : null}
        {ehPequeno && d.fraldas.length ? (
          <section className={s.cartao}>
            <h2>Trocas de fralda</h2>
            <ul className={s.listaLinhas}>
              {d.fraldas.map((f) => (
                <li key={f.hora}>
                  <span>{f.hora}</span>
                  <span>{f.tipo}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        <section className={s.cartao}>
          <h2>Humor do dia</h2>
          <p className={s.humor}>
            <span aria-hidden="true">{humores[d.humor.emoji]}</span>
            {d.humor.texto}
          </p>
        </section>
      </div>
      <section className={s.cartao}>
        <h2>Fotos do dia</h2>
        <ul className={s.fotos}>
          {d.fotos.map((f) => (
            <li key={f.legenda}>
              <Cena tipo={f.cena} className={s.fotoCena} />
              <span role="img" aria-label={`Ilustração: ${f.legenda}`} />
              <span>{f.legenda}</span>
            </li>
          ))}
        </ul>
        <p className={s.suave}>Na versão real, aqui entram as fotos enviadas pela professora.</p>
      </section>
    </div>
  )
}

/* ---------- Boletim ---------- */
function Boletim() {
  const filho = useFilho()
  if (filho.avaliacao === 'desenvolvimento') {
    return (
      <div className={s.pilha}>
        <p className={s.data}>Relatório de desenvolvimento · {desenvolvimento.periodo}</p>
        <section className={s.cartao}>
          <h2>Como {filho.apelido} está se desenvolvendo</h2>
          <ul className={s.areas}>
            {desenvolvimento.areas.map((a) => (
              <li key={a.area}>
                <span className={s.areaTopo}>
                  <strong>{a.area}</strong>
                  <span>{a.nivel === 3 ? 'Alcançado' : 'Em desenvolvimento'}</span>
                </span>
                <span className={s.trilhoNivel} aria-hidden="true">
                  <span style={{ width: `${(a.nivel / 3) * 100}%` }} />
                </span>
                <span className={s.suave}>{a.texto}</span>
              </li>
            ))}
          </ul>
        </section>
        <section className={s.cartao}>
          <h2>Parecer da professora</h2>
          <p>{desenvolvimento.parecer}</p>
        </section>
      </div>
    )
  }
  return (
    <div className={s.pilha}>
      <p className={s.data}>Notas de 2026 · média para aprovação {notas.media.toFixed(1).replace('.', ',')}</p>
      <section className={s.cartao}>
        <div className={s.tabelaRolagem}>
          <table className={s.tabela}>
            <caption className="sr-only">Notas de {filho.nome} por bimestre</caption>
            <thead>
              <tr>
                <th scope="col">Disciplina</th>
                {notas.bimestres.map((b) => (
                  <th key={b} scope="col">
                    {b}
                  </th>
                ))}
                <th scope="col">Média</th>
              </tr>
            </thead>
            <tbody>
              {notas.disciplinas.map((d) => {
                const media = d.notas.reduce((a, b) => a + b, 0) / d.notas.length
                return (
                  <tr key={d.nome}>
                    <th scope="row">{d.nome}</th>
                    {d.notas.map((n, i) => (
                      <td key={i}>{n.toFixed(1).replace('.', ',')}</td>
                    ))}
                    <td>
                      <span className={s.media} data-ok={media >= notas.media}>
                        {media.toFixed(1).replace('.', ',')}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}

/* ---------- Frequência ---------- */
function Frequencia() {
  const filho = useFilho()
  const f = frequencia[filho.id]
  const ang = (f.percentual / 100) * 360
  return (
    <div className={s.pilha}>
      <section className={`${s.cartao} ${s.freq}`}>
        <div className={s.rosca} style={{ background: `conic-gradient(var(--verde) ${ang}deg, #e7e2d6 0)` }} role="img" aria-label={`${f.percentual}% de frequência`}>
          <span>{f.percentual}%</span>
        </div>
        <div>
          <h2>{filho.apelido} veio em {f.percentual}% das aulas</h2>
          <p className={s.suave}>
            {f.aulas} dias letivos até agora, {f.faltas.length} {f.faltas.length === 1 ? 'falta' : 'faltas'}. O mínimo exigido é 75%.
          </p>
        </div>
      </section>
      <section className={s.cartao}>
        <h2>Faltas</h2>
        <ul className={s.listaLinhas}>
          {f.faltas.map((x) => (
            <li key={x.data}>
              <span>{x.data}</span>
              <span>{x.motivo}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

/* ---------- Tarefas ---------- */
function Tarefas() {
  const filho = useFilho()
  const { tarefasFeitas, alternarTarefa } = useDemo()
  return (
    <div className={s.pilha}>
      <ul className={s.tarefas}>
        {tarefas[filho.id].map((t) => {
          const feita = Boolean(tarefasFeitas[t.id])
          return (
            <li key={t.id} className={feita ? s.feita : undefined}>
              <label>
                <input type="checkbox" checked={feita} onChange={() => alternarTarefa(t.id)} />
                <span className={s.caixinha} aria-hidden="true" />
                <span>
                  <span className={s.materia}>{t.materia}</span>
                  <strong>{t.titulo}</strong>
                  <span className={s.suave}>Entregar até {t.prazo}</span>
                </span>
              </label>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/* ---------- Calendário ---------- */
function Calendario() {
  const [sel, setSel] = useState<number | null>(18)
  const vazios = calendario.primeiroDiaSemana
  return (
    <div className={s.pilha}>
      <section className={s.cartao}>
        <h2>{calendario.mes}</h2>
        <div className={s.semana} aria-hidden="true">
          {['D', 'S', 'T', 'Q', 'Q', 'S', 'S'].map((d, i) => (
            <span key={i}>{d}</span>
          ))}
        </div>
        <div className={s.mes}>
          {Array.from({ length: vazios }).map((_, i) => (
            <span key={`v${i}`} />
          ))}
          {Array.from({ length: calendario.dias }).map((_, i) => {
            const dia = i + 1
            const m = calendario.marcados[dia]
            return (
              <button
                key={dia}
                type="button"
                className={`${s.dia} ${m ? s.diaMarcado : ''} ${sel === dia ? s.diaSel : ''} ${dia === 11 ? s.hoje : ''}`}
                data-cor={m?.cor}
                onClick={() => setSel(dia)}
                aria-label={`${dia} de dezembro${m ? `: ${m.titulo}` : ''}`}
                aria-pressed={sel === dia}
              >
                {dia}
              </button>
            )
          })}
        </div>
        <p className={s.diaInfo} aria-live="polite">
          {sel ? (calendario.marcados[sel] ? `${sel}/12: ${calendario.marcados[sel].titulo}` : `${sel}/12: dia letivo normal`) : 'Toque num dia.'}
        </p>
      </section>
      <section className={s.cartao}>
        <h2>Datas importantes</h2>
        <ul className={s.listaLinhas}>
          {Object.entries(calendario.marcados).map(([d, m]) => (
            <li key={d}>
              <span>{d}/12</span>
              <span>{m.titulo}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}

/* ---------- Cardápio ---------- */
function Cardapio() {
  const [dia, setDia] = useState(4)
  const c = cardapio[dia]
  return (
    <div className={s.pilha}>
      <div className={s.diasSemana} role="tablist" aria-label="Dias da semana">
        {cardapio.map((d, i) => (
          <button key={d.dia} type="button" role="tab" aria-selected={i === dia} className={i === dia ? s.diaSemanaSel : undefined} onClick={() => setDia(i)}>
            {d.dia.slice(0, 3)}
          </button>
        ))}
      </div>
      <section className={s.cartao} role="tabpanel" key={dia}>
        <h2>{c.dia}</h2>
        <ul className={s.refeicoes}>
          <li>
            <span>Lanche da manhã</span>
            <strong>{c.manha}</strong>
          </li>
          <li>
            <span>Almoço (integral)</span>
            <strong>{c.almoco}</strong>
          </li>
          <li>
            <span>Lanche da tarde</span>
            <strong>{c.tarde}</strong>
          </li>
        </ul>
      </section>
      <p className={s.suave}>{cardapioAviso}</p>
    </div>
  )
}

/* ---------- Galeria ---------- */
function Galeria() {
  const filho = useFilho()
  const [aberta, setAberta] = useState<number | null>(null)
  const fotos = galeria[filho.id]
  return (
    <div className={s.pilha}>
      <ul className={s.galeria}>
        {fotos.map((f, i) => (
          <li key={i}>
            <button type="button" onClick={() => setAberta(i)} aria-label={`Abrir: ${f.legenda}`}>
              <Cena tipo={f.cena} className={s.fotoCena} />
              <span>{f.data}</span>
            </button>
          </li>
        ))}
      </ul>
      <p className={s.suave}>Ilustrações no lugar das fotos reais, que só entram com autorização das famílias.</p>
      {aberta !== null ? (
        <div className={s.lightbox} role="dialog" aria-label={fotos[aberta].legenda} onClick={() => setAberta(null)}>
          <figure onClick={(e) => e.stopPropagation()}>
            <Cena tipo={fotos[aberta].cena} className={s.lightCena} />
            <figcaption>
              {fotos[aberta].legenda} · {fotos[aberta].data}
            </figcaption>
            <div className={s.lightBotoes}>
              <button type="button" onClick={() => setAberta((aberta - 1 + fotos.length) % fotos.length)} aria-label="Foto anterior">
                ←
              </button>
              <button type="button" onClick={() => setAberta(null)}>
                Fechar
              </button>
              <button type="button" onClick={() => setAberta((aberta + 1) % fotos.length)} aria-label="Próxima foto">
                →
              </button>
            </div>
          </figure>
        </div>
      ) : null}
    </div>
  )
}

/* ---------- Autorizações ---------- */
function Autorizacoes() {
  const filho = useFilho()
  const { autorizacoes, autorizar } = useDemo()
  const lista = autorizacoes.filter((a) => a.filho === filho.id)
  return (
    <div className={s.pilha}>
      {lista.length === 0 ? <p>Nenhuma autorização para {filho.apelido} agora.</p> : null}
      <ul className={s.autorizacoes}>
        {lista.map((a) => (
          <li key={a.id} className={a.status === 'autorizado' ? s.autorizado : undefined}>
            <div>
              <strong>{a.titulo}</strong>
              <span>{a.data}</span>
              <span className={s.suave}>{a.detalhe}</span>
            </div>
            {a.status === 'pendente' ? (
              <button type="button" className={s.btnAutorizar} onClick={() => autorizar(a.id)}>
                Autorizar
              </button>
            ) : (
              <span className={s.selado} role="status">
                ✓ Autorizado por {responsavel.nome.split(' ')[0]}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

/* ---------- Financeiro ---------- */
function Financeiro() {
  const filho = useFilho()
  const lista = financeiro.filter((m) => m.filho === filho.id)
  const [aviso, setAviso] = useState(false)
  return (
    <div className={s.pilha}>
      <ul className={s.mensalidades}>
        {lista.map((m) => (
          <li key={m.mes} data-status={m.status}>
            <span>
              <strong>{m.mes}</strong>
              <span className={s.suave}>Vence {m.vencimento}</span>
            </span>
            <span className={s.valor}>{moeda(m.valor)}</span>
            <span className={s.status}>{m.status === 'pago' ? 'Pago' : m.status === 'aberto' ? 'Em aberto' : 'A vencer'}</span>
            {m.status !== 'pago' ? (
              <button type="button" className={s.btnSecundario} onClick={() => setAviso(true)}>
                Ver boleto
              </button>
            ) : null}
          </li>
        ))}
      </ul>
      {aviso ? (
        <p className={s.alerta} role="status">
          Na demonstração não há cobrança real. Na versão oficial, o boleto ou Pix vem do sistema financeiro da escola.
        </p>
      ) : null}
    </div>
  )
}

/* ---------- Documentos ---------- */
function Documentos() {
  const filho = useFilho()
  const [baixando, setBaixando] = useState<string | null>(null)
  const baixar = async (id: string, titulo: string) => {
    setBaixando(id)
    await baixarPdf(`${id}-${filho.apelido.toLowerCase()}`, titulo, [
      { rotulo: 'Aluno(a)', valor: filho.nome },
      { rotulo: 'Matrícula', valor: filho.matricula },
      { rotulo: 'Turma', valor: `${filho.turma} (${filho.segmento}), turno ${filho.turno.toLowerCase()}` },
      { rotulo: 'Responsável', valor: responsavel.nome },
      { valor: ' ' },
      {
        valor:
          id === 'declaracao'
            ? `Declaramos, para os devidos fins, que ${filho.nome} está regularmente matriculado(a) no Colégio Feliz no ano letivo de 2026.`
            : 'Conteúdo ilustrativo da demonstração da Área do Aluno.',
      },
    ])
    setBaixando(null)
  }
  return (
    <ul className={s.documentos}>
      {documentos.map((d) => (
        <li key={d.id}>
          <span className={s.docIcone} aria-hidden="true">
            {d.tipo}
          </span>
          <strong>{d.titulo}</strong>
          <button type="button" className={s.btnSecundario} onClick={() => baixar(d.id, d.titulo)} disabled={baixando === d.id}>
            {baixando === d.id ? 'Gerando...' : 'Baixar'}
          </button>
        </li>
      ))}
    </ul>
  )
}
