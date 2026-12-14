import type { CorMarca } from './ensino'

export const matriculas = {
  titulo: 'Matrículas 2027',
  intro:
    'As matrículas 2027 estão abertas, com plantão de matrículas, desconto na matrícula e benefício para irmãos. Venha conhecer a escola.',
  beneficios: [
    { titulo: '16% de desconto', texto: 'na matrícula, dentro da campanha 2027.', cor: 'vermelho' as CorMarca, preview: false },
    { titulo: 'Benefício para irmãos', texto: 'condição especial para quem matricula mais de um filho.', cor: 'azul' as CorMarca, preview: false },
    { titulo: 'Novo fardamento', texto: 'uniforme 2027 renovado, branco com azul-marinho e vermelho.', cor: 'verde' as CorMarca, preview: false },
    { titulo: 'Plantão de matrículas', texto: 'atendimento presencial para tirar dúvidas e garantir a vaga.', cor: 'amarelo' as CorMarca, preview: false },
  ],
  regraDesconto: {
    texto: 'Percentual do benefício para irmãos e prazo da campanha a confirmar com a secretaria.',
    descontoIrmaoPercentual: 10,
    preview: true,
  },
  passos: [
    { titulo: 'Converse com a gente', texto: 'Chame no WhatsApp ou preencha a pré-matrícula abaixo.' },
    { titulo: 'Visite a escola', texto: 'Conheça as salas, a equipe e tire as dúvidas.' },
    { titulo: 'Traga os documentos', texto: 'Lista completa logo abaixo.' },
    { titulo: 'Vaga garantida', texto: 'Assinou, está matriculado. Bem-vindo à família Feliz!' },
  ],
  documentos: {
    preview: true,
    aluno: [
      'Certidão de nascimento',
      'CPF da criança',
      'Cartão de vacinação atualizado',
      'Declaração de transferência ou histórico (Fundamental)',
      '2 fotos 3x4',
      'Cartão do SUS ou do plano de saúde',
    ],
    responsavel: ['RG e CPF', 'Comprovante de residência recente', 'Telefone e e-mail de contato'],
  },
  faq: [
    {
      p: 'A partir de que idade o berçário recebe bebês?',
      r: 'A partir de 4 meses. Confirme a disponibilidade de vagas pelo WhatsApp.',
      preview: true,
    },
    {
      p: 'Qual o horário do integral?',
      r: 'De segunda a sexta, das 6h45 às 17h30, com almoço, descanso e atividades.',
      preview: false,
    },
    {
      p: 'Como funciona o desconto da campanha?',
      r: 'A campanha 2027 dá 16% de desconto na matrícula. Irmãos têm benefício especial. Condições e prazo com a secretaria.',
      preview: false,
    },
    {
      p: 'Quais materiais didáticos vocês usam?',
      r: 'Coleções Saber Mais e Quero Saber Mais na Educação Infantil e FTD no Fundamental I.',
      preview: true,
    },
    {
      p: 'A escola é acessível para cadeirantes?',
      r: 'Sim, a entrada é acessível. Na visita mostramos todos os espaços.',
      preview: true,
    },
    {
      p: 'Posso visitar antes de matricular?',
      r: 'Claro. Agende pelo WhatsApp e venha conhecer a escola com calma.',
      preview: false,
    },
  ],
}

/** Turmas por idade completa até a data de corte (31 de março do ano letivo). */
export type Turma = {
  nome: string
  segmento: 'Berçário' | 'Educação Infantil' | 'Fundamental I'
  idadeMin: number
  idadeMax: number
  mensalidade: { manha: number; tarde: number; integral: number }
}

export const anoLetivo = 2027
export const dataCorte = { mes: 3, dia: 31 }
export const turmasPreview = true

export const turmas: Turma[] = [
  { nome: 'Berçário I', segmento: 'Berçário', idadeMin: 0, idadeMax: 0, mensalidade: { manha: 690, tarde: 690, integral: 1190 } },
  { nome: 'Berçário II', segmento: 'Berçário', idadeMin: 1, idadeMax: 1, mensalidade: { manha: 690, tarde: 690, integral: 1190 } },
  { nome: 'Maternal I', segmento: 'Educação Infantil', idadeMin: 2, idadeMax: 2, mensalidade: { manha: 620, tarde: 620, integral: 1090 } },
  { nome: 'Maternal II', segmento: 'Educação Infantil', idadeMin: 3, idadeMax: 3, mensalidade: { manha: 620, tarde: 620, integral: 1090 } },
  { nome: 'Pré I', segmento: 'Educação Infantil', idadeMin: 4, idadeMax: 4, mensalidade: { manha: 640, tarde: 640, integral: 1110 } },
  { nome: 'Pré II', segmento: 'Educação Infantil', idadeMin: 5, idadeMax: 5, mensalidade: { manha: 640, tarde: 640, integral: 1110 } },
  { nome: '1º ano', segmento: 'Fundamental I', idadeMin: 6, idadeMax: 6, mensalidade: { manha: 720, tarde: 720, integral: 1220 } },
  { nome: '2º ano', segmento: 'Fundamental I', idadeMin: 7, idadeMax: 7, mensalidade: { manha: 720, tarde: 720, integral: 1220 } },
  { nome: '3º ano', segmento: 'Fundamental I', idadeMin: 8, idadeMax: 8, mensalidade: { manha: 740, tarde: 740, integral: 1240 } },
  { nome: '4º ano', segmento: 'Fundamental I', idadeMin: 9, idadeMax: 9, mensalidade: { manha: 740, tarde: 740, integral: 1240 } },
  { nome: '5º ano', segmento: 'Fundamental I', idadeMin: 10, idadeMax: 10, mensalidade: { manha: 760, tarde: 760, integral: 1260 } },
]

/** Idade completa na data de corte do ano letivo. */
export function idadeNoCorte(nascimento: Date, ano = anoLetivo) {
  const corte = new Date(ano, dataCorte.mes - 1, dataCorte.dia)
  let idade = corte.getFullYear() - nascimento.getFullYear()
  const m = corte.getMonth() - nascimento.getMonth()
  if (m < 0 || (m === 0 && corte.getDate() < nascimento.getDate())) idade--
  return idade
}

export type Sugestao =
  | { tipo: 'turma'; turma: Turma; idade: number }
  | { tipo: 'cedo'; meses: number }
  | { tipo: 'fora'; idade: number }

export function sugerirTurma(nascimento: Date, ano = anoLetivo): Sugestao {
  const idade = idadeNoCorte(nascimento, ano)
  if (idade < 0 || (idade === 0 && mesesAte(nascimento, new Date(ano, 1, 1)) < 4)) {
    return { tipo: 'cedo', meses: Math.max(0, mesesAte(nascimento, new Date(ano, 1, 1))) }
  }
  const turma = turmas.find((t) => idade >= t.idadeMin && idade <= t.idadeMax)
  if (!turma) return { tipo: 'fora', idade }
  return { tipo: 'turma', turma, idade }
}

function mesesAte(de: Date, ate: Date) {
  return (ate.getFullYear() - de.getFullYear()) * 12 + (ate.getMonth() - de.getMonth())
}

export const moeda = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
