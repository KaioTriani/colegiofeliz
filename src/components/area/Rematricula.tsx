'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { filhos, responsavel } from '@/data/area-aluno'
import { anoLetivo, matriculas, moeda, sugerirTurma, turmas } from '@/content/matriculas'
import { linkWhats } from '@/content/escola'
import { buscarCEP, cpfValido, mascaraCEP, mascaraCPF, mascaraTelefone, telefoneValido } from '@/lib/mascaras'
import { baixarPdf } from '@/lib/pdf'
import { Estrela } from '@/components/ui/Grafismos'
import { Assinatura } from './Assinatura'
import { useFilho } from './Demo'
import s from './rematricula.module.css'

type Turno = 'manha' | 'tarde' | 'integral'
type Arquivo = { campo: string; nome: string; progresso: number }
type Estado = {
  etapa: number
  aluno: { nome: string; nascimento: string; cpf: string }
  resp: { nome: string; cpf: string; telefone: string; email: string; cep: string; endereco: string; numero: string; bairro: string; cidade: string }
  turma: string
  turno: Turno
  saude: { alergias: string; restricoes: string; medicamentos: string; autorizados: { nome: string; parentesco: string }[] }
  arquivos: Arquivo[]
  farda: Record<string, { tam: string; qtd: number }>
  aceite: boolean
  assinatura: string | null
  protocolo: string | null
}

const ETAPAS = ['Dados', 'Turma', 'Saúde', 'Fardamento', 'Contrato', 'Pronto']
const PECAS = [
  { id: 'camisa', nome: 'Camisa manga curta', preco: 49.9 },
  { id: 'bermuda', nome: 'Bermuda ou short-saia', preco: 54.9 },
  { id: 'calca', nome: 'Calça', preco: 69.9 },
  { id: 'casaco', nome: 'Casaco', preco: 99.9 },
]
const TAMANHOS = ['2', '4', '6', '8', '10', '12', '14', 'P', 'M']
const DOCS = [
  { campo: 'vacina', rotulo: 'Cartão de vacinação atualizado' },
  { campo: 'residencia', rotulo: 'Comprovante de residência' },
  { campo: 'foto', rotulo: 'Foto 3x4 recente' },
]

function estadoInicial(filhoId: string): Estado {
  const f = filhos.find((x) => x.id === filhoId) ?? filhos[0]
  const [a, m, d] = f.nascimento.split('-').map(Number)
  const sug = sugerirTurma(new Date(a, m - 1, d))
  return {
    etapa: 0,
    aluno: { nome: f.nome, nascimento: f.nascimento, cpf: '' },
    resp: { nome: responsavel.nome, cpf: responsavel.cpf, telefone: responsavel.telefone, email: responsavel.email, cep: responsavel.cep, endereco: responsavel.endereco, numero: responsavel.numero, bairro: responsavel.bairro, cidade: responsavel.cidade },
    turma: sug.tipo === 'turma' ? sug.turma.nome : turmas[0].nome,
    turno: f.turno === 'Integral' ? 'integral' : f.turno === 'Tarde' ? 'tarde' : 'manha',
    saude: { alergias: '', restricoes: '', medicamentos: '', autorizados: [{ nome: 'Carlos Souza', parentesco: 'Pai' }] },
    arquivos: [],
    farda: { camisa: { tam: '4', qtd: 2 }, bermuda: { tam: '4', qtd: 1 }, calca: { tam: '4', qtd: 0 }, casaco: { tam: '4', qtd: 0 } },
    aceite: false,
    assinatura: null,
    protocolo: null,
  }
}

export function Rematricula() {
  const filho = useFilho()
  const chave = `cf-rematricula-${filho.id}`
  const [e, setE] = useState<Estado>(() => estadoInicial(filho.id))
  const [carregado, setCarregado] = useState(false)
  const [retomado, setRetomado] = useState(false)
  const [erros, setErros] = useState<Record<string, string>>({})
  const [dir, setDir] = useState(1)
  const topo = useRef<HTMLDivElement>(null)

  // progresso salvo no navegador
  useEffect(() => {
    try {
      const salvo = localStorage.getItem(chave)
      if (salvo) {
        const s = JSON.parse(salvo) as Estado
        setE(s)
        setRetomado(s.etapa > 0 && !s.protocolo)
      } else setE(estadoInicial(filho.id))
    } catch {
      setE(estadoInicial(filho.id))
    }
    setCarregado(true)
  }, [chave, filho.id])

  useEffect(() => {
    if (carregado) localStorage.setItem(chave, JSON.stringify({ ...e, arquivos: e.arquivos.map((a) => ({ ...a, progresso: 100 })) }))
  }, [e, carregado, chave])

  const upd = <K extends keyof Estado>(k: K, v: Estado[K]) => setE((x) => ({ ...x, [k]: v }))
  const turmaSel = turmas.find((t) => t.nome === e.turma) ?? turmas[0]
  const temIrmao = filhos.length > 1
  const precos = useMemo(() => {
    const base = turmaSel.mensalidade[e.turno]
    const descIrmao = temIrmao ? (base * matriculas.regraDesconto.descontoIrmaoPercentual) / 100 : 0
    const mensal = base - descIrmao
    const matricula = mensal * 0.84
    const farda = PECAS.reduce((t, p) => t + p.preco * (e.farda[p.id]?.qtd ?? 0), 0)
    return { base, descIrmao, mensal, matricula, farda }
  }, [turmaSel, e.turno, e.farda, temIrmao])

  const validar = (): boolean => {
    const er: Record<string, string> = {}
    if (e.etapa === 0) {
      if (e.resp.nome.trim().length < 3) er.respNome = 'Informe o nome do responsável.'
      if (!cpfValido(e.resp.cpf)) er.respCpf = 'CPF inválido.'
      if (e.aluno.cpf && !cpfValido(e.aluno.cpf)) er.alunoCpf = 'CPF da criança inválido.'
      if (!telefoneValido(e.resp.telefone)) er.telefone = 'Telefone com DDD.'
      if (e.resp.cep.replace(/\D/g, '').length !== 8) er.cep = 'CEP com 8 números.'
      if (!e.resp.numero.trim()) er.numero = 'Número da casa.'
    }
    if (e.etapa === 4) {
      if (!e.aceite) er.aceite = 'É preciso aceitar o contrato.'
      if (!e.assinatura) er.assinatura = 'Assine no quadro acima.'
    }
    setErros(er)
    if (Object.keys(er).length) {
      requestAnimationFrame(() => document.querySelector<HTMLElement>('[aria-invalid="true"], [data-erro]')?.focus())
      return false
    }
    return true
  }

  const ir = (n: number) => {
    setDir(n > e.etapa ? 1 : -1)
    upd('etapa', n)
    setRetomado(false)
    topo.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
  const avancar = () => {
    if (!validar()) return
    if (e.etapa === 4) {
      const protocolo = `CF-${anoLetivo}-${Math.floor(10000 + Math.random() * 89999)}`
      setE((x) => ({ ...x, protocolo, etapa: 5 }))
      setDir(1)
      return
    }
    ir(e.etapa + 1)
  }

  const recomecar = () => {
    localStorage.removeItem(chave)
    setE(estadoInicial(filho.id))
    setErros({})
  }

  const progresso = (e.etapa / (ETAPAS.length - 1)) * 100

  if (!carregado) return <p>Carregando...</p>

  return (
    <div className={s.fluxo} ref={topo}>
      <div className={s.progresso}>
        <div className={s.progressoTopo}>
          <span>
            Etapa {e.etapa + 1} de {ETAPAS.length}: <strong>{ETAPAS[e.etapa]}</strong>
          </span>
          <span>{Math.round(progresso)}%</span>
        </div>
        <div className={s.trilho} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progresso)} aria-label="Progresso da rematrícula">
          <div className={s.barra} style={{ transform: `scaleX(${Math.max(0.04, progresso / 100)})` }} />
        </div>
        <ol className={s.passos}>
          {ETAPAS.map((n, i) => (
            <li key={n} className={i < e.etapa ? s.passoFeito : i === e.etapa ? s.passoAtual : undefined}>
              <span>{i < e.etapa ? '✓' : i + 1}</span>
              <em>{n}</em>
            </li>
          ))}
        </ol>
      </div>

      {retomado ? (
        <div className={s.retomar} role="status">
          Você parou na etapa {e.etapa + 1}. Seu progresso ficou salvo neste aparelho.
          <button type="button" onClick={recomecar}>
            Começar de novo
          </button>
        </div>
      ) : null}

      <div key={e.etapa} className={s.etapa} style={{ '--dir': dir } as React.CSSProperties}>
        {e.etapa === 0 ? (
          <Etapa titulo="Confira os dados" sub={`Do(a) aluno(a) ${filho.apelido} e do responsável. Corrija o que mudou.`}>
            <fieldset className={s.grupo}>
              <legend>Aluno(a)</legend>
              <Campo rotulo="Nome completo" valor={e.aluno.nome} aoMudar={(v) => upd('aluno', { ...e.aluno, nome: v })} />
              <div className={s.duas}>
                <Campo rotulo="Data de nascimento" tipo="date" valor={e.aluno.nascimento} aoMudar={(v) => upd('aluno', { ...e.aluno, nascimento: v })} />
                <Campo rotulo="CPF da criança (opcional)" valor={e.aluno.cpf} modo="numeric" erro={erros.alunoCpf} aoMudar={(v) => upd('aluno', { ...e.aluno, cpf: mascaraCPF(v) })} />
              </div>
            </fieldset>
            <fieldset className={s.grupo}>
              <legend>Responsável financeiro</legend>
              <Campo rotulo="Nome completo" valor={e.resp.nome} erro={erros.respNome} aoMudar={(v) => upd('resp', { ...e.resp, nome: v })} />
              <div className={s.duas}>
                <Campo rotulo="CPF" valor={e.resp.cpf} modo="numeric" erro={erros.respCpf} aoMudar={(v) => upd('resp', { ...e.resp, cpf: mascaraCPF(v) })} />
                <Campo rotulo="Telefone (WhatsApp)" valor={e.resp.telefone} modo="tel" erro={erros.telefone} aoMudar={(v) => upd('resp', { ...e.resp, telefone: mascaraTelefone(v) })} />
              </div>
              <Campo rotulo="E-mail" tipo="email" valor={e.resp.email} aoMudar={(v) => upd('resp', { ...e.resp, email: v })} />
              <CampoCEP
                valor={e.resp.cep}
                erro={erros.cep}
                aoMudar={(cep) => upd('resp', { ...e.resp, cep })}
                aoEncontrar={(end) => setE((x) => ({ ...x, resp: { ...x.resp, endereco: end.logradouro || x.resp.endereco, bairro: end.bairro || x.resp.bairro, cidade: `${end.localidade} (${end.uf})` } }))}
              />
              <div className={s.duas}>
                <Campo rotulo="Rua" valor={e.resp.endereco} aoMudar={(v) => upd('resp', { ...e.resp, endereco: v })} />
                <Campo rotulo="Número" valor={e.resp.numero} erro={erros.numero} aoMudar={(v) => upd('resp', { ...e.resp, numero: v })} />
              </div>
              <div className={s.duas}>
                <Campo rotulo="Bairro" valor={e.resp.bairro} aoMudar={(v) => upd('resp', { ...e.resp, bairro: v })} />
                <Campo rotulo="Cidade" valor={e.resp.cidade} aoMudar={(v) => upd('resp', { ...e.resp, cidade: v })} />
              </div>
            </fieldset>
          </Etapa>
        ) : null}

        {e.etapa === 1 ? (
          <Etapa titulo={`Turma e turno em ${anoLetivo}`} sub="Sugerimos a turma pela idade. Você pode trocar se a escola orientou outra.">
            <label className={s.campo}>
              <span>Turma {anoLetivo}</span>
              <select value={e.turma} onChange={(ev) => upd('turma', ev.target.value)}>
                {turmas.map((t) => (
                  <option key={t.nome} value={t.nome}>
                    {t.nome} ({t.segmento})
                  </option>
                ))}
              </select>
            </label>
            <fieldset className={s.turnos}>
              <legend>Turno</legend>
              {(
                [
                  ['manha', 'Manhã', '7h às 11h30'],
                  ['tarde', 'Tarde', '13h às 17h30'],
                  ['integral', 'Integral', '6h45 às 17h30'],
                ] as const
              ).map(([id, nome, hora]) => (
                <label key={id} className={`${s.turno} ${e.turno === id ? s.turnoSel : ''}`}>
                  <input type="radio" name="turno" checked={e.turno === id} onChange={() => upd('turno', id)} />
                  <strong>{nome}</strong>
                  <span>{hora}</span>
                  <span className={s.turnoValor}>{moeda(turmaSel.mensalidade[id])}</span>
                </label>
              ))}
            </fieldset>
            <div className={s.conta} aria-live="polite">
              <p>
                <span>Mensalidade {e.turma}</span>
                <span>{moeda(precos.base)}</span>
              </p>
              {temIrmao ? (
                <p className={s.desconto}>
                  <span>
                    <Estrela className={s.estDesc} cor="var(--verde)" /> Desconto de irmãos ({matriculas.regraDesconto.descontoIrmaoPercentual}%) aplicado
                  </span>
                  <span>− {moeda(precos.descIrmao)}</span>
                </p>
              ) : null}
              <p className={s.total}>
                <span>Mensalidade 2027</span>
                <span>{moeda(precos.mensal)}</span>
              </p>
              <p>
                <span>Matrícula com 16% de desconto da campanha</span>
                <span>{moeda(precos.matricula)}</span>
              </p>
              <p className={s.nota}>Valores ilustrativos da demonstração.</p>
            </div>
          </Etapa>
        ) : null}

        {e.etapa === 2 ? (
          <Etapa titulo="Documentos e ficha de saúde" sub="Atualize o que mudou. Os arquivos não saem do seu aparelho nesta demonstração.">
            <fieldset className={s.grupo}>
              <legend>Ficha de saúde</legend>
              <Campo rotulo="Alergias" valor={e.saude.alergias} placeholder="Ex.: dipirona, amendoim. Deixe vazio se não tiver." aoMudar={(v) => upd('saude', { ...e.saude, alergias: v })} />
              <Campo rotulo="Restrições alimentares" valor={e.saude.restricoes} placeholder="Ex.: intolerância à lactose" aoMudar={(v) => upd('saude', { ...e.saude, restricoes: v })} />
              <Campo rotulo="Medicamentos de uso contínuo" valor={e.saude.medicamentos} aoMudar={(v) => upd('saude', { ...e.saude, medicamentos: v })} />
            </fieldset>
            <fieldset className={s.grupo}>
              <legend>Pessoas autorizadas a buscar</legend>
              <ul className={s.autorizados}>
                {e.saude.autorizados.map((p, i) => (
                  <li key={i}>
                    <input aria-label={`Nome da pessoa ${i + 1}`} value={p.nome} placeholder="Nome" onChange={(ev) => upd('saude', { ...e.saude, autorizados: e.saude.autorizados.map((x, j) => (j === i ? { ...x, nome: ev.target.value } : x)) })} />
                    <input aria-label={`Parentesco da pessoa ${i + 1}`} value={p.parentesco} placeholder="Parentesco" onChange={(ev) => upd('saude', { ...e.saude, autorizados: e.saude.autorizados.map((x, j) => (j === i ? { ...x, parentesco: ev.target.value } : x)) })} />
                    <button type="button" aria-label={`Remover ${p.nome || 'pessoa'}`} onClick={() => upd('saude', { ...e.saude, autorizados: e.saude.autorizados.filter((_, j) => j !== i) })}>
                      ×
                    </button>
                  </li>
                ))}
              </ul>
              <button type="button" className={s.adicionar} onClick={() => upd('saude', { ...e.saude, autorizados: [...e.saude.autorizados, { nome: '', parentesco: '' }] })}>
                + Adicionar pessoa
              </button>
            </fieldset>
            <fieldset className={s.grupo}>
              <legend>Documentos</legend>
              <div className={s.uploads}>
                {DOCS.map((d) => (
                  <Upload key={d.campo} rotulo={d.rotulo} arquivo={e.arquivos.find((a) => a.campo === d.campo)} aoEnviar={(nome) => setE((x) => ({ ...x, arquivos: [...x.arquivos.filter((a) => a.campo !== d.campo), { campo: d.campo, nome, progresso: 100 }] }))} />
                ))}
              </div>
            </fieldset>
          </Etapa>
        ) : null}

        {e.etapa === 3 ? (
          <Etapa titulo="Fardamento 2027" sub="O novo uniforme. Escolha tamanho e quantidade de cada peça.">
            <ul className={s.pecas}>
              {PECAS.map((p) => {
                const v = e.farda[p.id]
                return (
                  <li key={p.id}>
                    <div className={s.pecaTopo}>
                      <strong>{p.nome}</strong>
                      <span>{moeda(p.preco)}</span>
                    </div>
                    <div className={s.tamanhos} role="radiogroup" aria-label={`Tamanho: ${p.nome}`}>
                      {TAMANHOS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          role="radio"
                          aria-checked={v.tam === t}
                          className={v.tam === t ? s.tamSel : undefined}
                          onClick={() => upd('farda', { ...e.farda, [p.id]: { ...v, tam: t } })}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    <div className={s.qtd}>
                      <button type="button" aria-label={`Menos ${p.nome}`} onClick={() => upd('farda', { ...e.farda, [p.id]: { ...v, qtd: Math.max(0, v.qtd - 1) } })}>
                        −
                      </button>
                      <span aria-live="polite">{v.qtd}</span>
                      <button type="button" aria-label={`Mais ${p.nome}`} onClick={() => upd('farda', { ...e.farda, [p.id]: { ...v, qtd: Math.min(9, v.qtd + 1) } })}>
                        +
                      </button>
                    </div>
                  </li>
                )
              })}
            </ul>
            <p className={s.totalFarda}>
              Total do fardamento: <strong>{moeda(precos.farda)}</strong> <span className="marca-preview">preços de exemplo</span>
            </p>
          </Etapa>
        ) : null}

        {e.etapa === 4 ? (
          <Etapa titulo="Contrato de prestação de serviços" sub="Texto de exemplo para a demonstração. Leia e assine com o dedo.">
            <div className={s.contrato} tabIndex={0} aria-label="Texto do contrato de exemplo">
              <h3>Contrato de prestação de serviços educacionais {anoLetivo} (EXEMPLO)</h3>
              <p>
                <strong>Contratante:</strong> {e.resp.nome}, CPF {e.resp.cpf}. <strong>Aluno(a):</strong> {e.aluno.nome}, turma {e.turma}, turno {e.turno === 'manha' ? 'manhã' : e.turno}.
              </p>
              <p>1. O Colégio Feliz prestará os serviços educacionais referentes ao ano letivo de {anoLetivo}, conforme calendário escolar e proposta pedagógica.</p>
              <p>
                2. O valor anual será pago em 12 parcelas de {moeda(precos.mensal)}, com vencimento todo dia 10. A matrícula, no valor de {moeda(precos.matricula)}, já considera o desconto da campanha.
              </p>
              <p>3. O contratante compromete-se a manter os dados cadastrais e a ficha de saúde atualizados.</p>
              <p>4. O material didático e o fardamento não estão incluídos na mensalidade.</p>
              <p>5. Este texto é apenas ilustrativo e não tem validade jurídica. O contrato oficial será fornecido pela escola.</p>
            </div>
            <label className={s.aceite} data-erro={erros.aceite ? '' : undefined} tabIndex={-1}>
              <input type="checkbox" checked={e.aceite} onChange={(ev) => upd('aceite', ev.target.checked)} aria-invalid={Boolean(erros.aceite)} />
              <span>Li e aceito o contrato de {anoLetivo}.</span>
            </label>
            {erros.aceite ? <p className={s.erro}>{erros.aceite}</p> : null}
            <Assinatura valor={e.assinatura} aoMudar={(png) => upd('assinatura', png)} />
            {erros.assinatura ? (
              <p className={s.erro} data-erro="" tabIndex={-1}>
                {erros.assinatura}
              </p>
            ) : null}
          </Etapa>
        ) : null}

        {e.etapa === 5 && e.protocolo ? <Confirmacao e={e} precos={precos} filhoApelido={filho.apelido} aoRecomecar={recomecar} /> : null}
      </div>

      {e.etapa < 5 ? (
        <div className={s.navegacao}>
          {e.etapa > 0 ? (
            <button type="button" className={s.voltar} onClick={() => ir(e.etapa - 1)}>
              ← Voltar
            </button>
          ) : (
            <span />
          )}
          <button type="button" className={s.avancar} onClick={avancar}>
            {e.etapa === 4 ? 'Confirmar rematrícula' : 'Continuar →'}
          </button>
        </div>
      ) : null}
    </div>
  )
}

function Etapa({ titulo, sub, children }: { titulo: string; sub: string; children: React.ReactNode }) {
  return (
    <section className={s.cartao}>
      <h2>{titulo}</h2>
      <p className={s.sub}>{sub}</p>
      <div className={s.corpo}>{children}</div>
    </section>
  )
}

function Campo({
  rotulo,
  valor,
  aoMudar,
  tipo = 'text',
  modo,
  erro,
  placeholder,
}: {
  rotulo: string
  valor: string
  aoMudar: (v: string) => void
  tipo?: string
  modo?: 'numeric' | 'tel' | 'email'
  erro?: string
  placeholder?: string
}) {
  const id = `c-${rotulo.replace(/\W+/g, '-').toLowerCase()}`
  return (
    <label className={s.campo} htmlFor={id}>
      <span>{rotulo}</span>
      <input id={id} type={tipo} inputMode={modo} value={valor} placeholder={placeholder} onChange={(ev) => aoMudar(ev.target.value)} aria-invalid={Boolean(erro)} aria-describedby={erro ? `${id}-e` : undefined} />
      {erro ? (
        <span id={`${id}-e`} className={s.erro}>
          {erro}
        </span>
      ) : null}
    </label>
  )
}

function CampoCEP({ valor, erro, aoMudar, aoEncontrar }: { valor: string; erro?: string; aoMudar: (v: string) => void; aoEncontrar: (e: { logradouro: string; bairro: string; localidade: string; uf: string }) => void }) {
  const [status, setStatus] = useState<'' | 'buscando' | 'ok' | 'erro'>('')
  const mudar = async (v: string) => {
    const m = mascaraCEP(v)
    aoMudar(m)
    if (m.replace(/\D/g, '').length === 8) {
      setStatus('buscando')
      const r = await buscarCEP(m)
      if (r) {
        aoEncontrar(r)
        setStatus('ok')
      } else setStatus('erro')
    } else setStatus('')
  }
  return (
    <label className={s.campo} htmlFor="c-cep">
      <span>CEP</span>
      <input id="c-cep" inputMode="numeric" value={valor} onChange={(ev) => mudar(ev.target.value)} aria-invalid={Boolean(erro)} aria-describedby="c-cep-status" />
      <span id="c-cep-status" className={erro || status === 'erro' ? s.erro : s.dica} aria-live="polite">
        {erro ?? (status === 'buscando' ? 'Buscando endereço...' : status === 'ok' ? 'Endereço encontrado pelo ViaCEP.' : status === 'erro' ? 'CEP não encontrado. Preencha o endereço.' : 'Digite o CEP e o endereço se completa.')}
      </span>
    </label>
  )
}

function Upload({ rotulo, arquivo, aoEnviar }: { rotulo: string; arquivo?: Arquivo; aoEnviar: (nome: string) => void }) {
  const [prog, setProg] = useState<number | null>(null)
  const escolher = (f: File | undefined) => {
    if (!f) return
    setProg(0)
    let p = 0
    const id = window.setInterval(() => {
      p += 12 + Math.random() * 18
      if (p >= 100) {
        clearInterval(id)
        setProg(null)
        aoEnviar(f.name)
      } else setProg(p)
    }, 140)
  }
  return (
    <div className={`${s.upload} ${arquivo ? s.uploadOk : ''}`}>
      <span className={s.uploadRotulo}>{rotulo}</span>
      {prog !== null ? (
        <span className={s.uploadBarra} role="progressbar" aria-valuenow={Math.round(prog)} aria-valuemin={0} aria-valuemax={100} aria-label={`Enviando ${rotulo}`}>
          <span style={{ width: `${prog}%` }} />
        </span>
      ) : arquivo ? (
        <span className={s.uploadNome}>✓ {arquivo.nome}</span>
      ) : null}
      <label className={s.uploadBotao}>
        {arquivo ? 'Trocar' : 'Escolher arquivo'}
        <input type="file" accept="image/*,application/pdf" className="sr-only" onChange={(ev) => escolher(ev.target.files?.[0])} />
      </label>
    </div>
  )
}

function Confirmacao({
  e,
  precos,
  filhoApelido,
  aoRecomecar,
}: {
  e: Estado
  precos: { mensal: number; matricula: number; farda: number }
  filhoApelido: string
  aoRecomecar: () => void
}) {
  const [gerando, setGerando] = useState(false)
  const turnoTxt = e.turno === 'manha' ? 'Manhã' : e.turno === 'tarde' ? 'Tarde' : 'Integral'
  const pdf = async () => {
    setGerando(true)
    await baixarPdf(
      `rematricula-${e.protocolo}`,
      `Rematrícula ${anoLetivo}: comprovante`,
      [
        { rotulo: 'Protocolo', valor: e.protocolo ?? '' },
        { titulo: 'Aluno(a)' },
        { rotulo: 'Nome', valor: e.aluno.nome },
        { rotulo: 'Turma', valor: `${e.turma}, turno ${turnoTxt.toLowerCase()}` },
        { titulo: 'Responsável' },
        { rotulo: 'Nome', valor: e.resp.nome },
        { rotulo: 'CPF', valor: e.resp.cpf },
        { rotulo: 'Telefone', valor: e.resp.telefone },
        { rotulo: 'Endereço', valor: `${e.resp.endereco}, ${e.resp.numero}, ${e.resp.bairro}, ${e.resp.cidade}, CEP ${e.resp.cep}` },
        { titulo: 'Valores (ilustrativos)' },
        { rotulo: 'Mensalidade 2027', valor: moeda(precos.mensal) },
        { rotulo: 'Matrícula', valor: moeda(precos.matricula) },
        { rotulo: 'Fardamento', valor: moeda(precos.farda) },
        { titulo: 'Saúde e segurança' },
        { rotulo: 'Alergias', valor: e.saude.alergias || 'Nenhuma informada' },
        { rotulo: 'Restrições', valor: e.saude.restricoes || 'Nenhuma informada' },
        { rotulo: 'Autorizados', valor: e.saude.autorizados.filter((p) => p.nome).map((p) => `${p.nome} (${p.parentesco})`).join(', ') || 'Nenhum' },
      ],
      e.assinatura,
    )
    setGerando(false)
  }
  const msg = `Olá, Colégio Feliz! Fiz a rematrícula ${anoLetivo} de ${e.aluno.nome} pelo site. Protocolo ${e.protocolo}. Turma ${e.turma}, turno ${turnoTxt}. Vou enviar o comprovante em PDF.`
  return (
    <section className={`${s.cartao} ${s.confirmacao}`}>
      <div className={s.confete} aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <Estrela key={i} className={s.confeteEst} cor={['var(--amarelo)', 'var(--ciano)', 'var(--vermelho)', 'var(--verde)'][i % 4]} style={{ '--i': i } as React.CSSProperties} />
        ))}
      </div>
      <div className={s.selo}>✓</div>
      <h2>Rematrícula confirmada!</h2>
      <p className={s.sub}>
        {filhoApelido} está garantido(a) em {anoLetivo} na turma {e.turma}, turno {turnoTxt.toLowerCase()}.
      </p>
      <p className={s.protocolo}>
        Protocolo <strong>{e.protocolo}</strong>
      </p>
      <div className={s.acoesFinais}>
        <button type="button" className={s.avancar} onClick={pdf} disabled={gerando}>
          {gerando ? 'Gerando PDF...' : 'Baixar resumo em PDF'}
        </button>
        <a className={s.whats} href={linkWhats(msg)} target="_blank" rel="noopener noreferrer">
          Enviar comprovante no WhatsApp
        </a>
        <button type="button" className={s.voltar} onClick={aoRecomecar}>
          Fazer de novo (demonstração)
        </button>
      </div>
      <p className={s.nota}>Demonstração: nada foi enviado à escola. No WhatsApp, anexe o PDF baixado.</p>
    </section>
  )
}
