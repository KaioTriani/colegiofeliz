import * as escolaMod from './escola'
import * as ensinoMod from './ensino'
import * as homeMod from './home'
import * as sobreMod from './sobre'
import * as estruturaMod from './estrutura'
import * as matriculasMod from './matriculas'
import * as depoimentosMod from './depoimentos'

/**
 * Varre o conteúdo e lista tudo que está marcado com `preview: true`
 * (ou com um campo terminado em `Preview`). Alimenta a página /preview-checklist.
 */
export type ItemPreview = { origem: string; caminho: string; rotulo: string }

const fontes: Record<string, Record<string, unknown>> = {
  'escola.ts': escolaMod,
  'ensino.ts': ensinoMod,
  'home.ts': homeMod,
  'sobre.ts': sobreMod,
  'estrutura.ts': estruturaMod,
  'matriculas.ts': matriculasMod,
  'depoimentos.ts': depoimentosMod,
}

const camposRotulo = ['titulo', 'nome', 'p', 'valor', 'texto', 'faixa', 'resumo', 'cargo']

function rotuloDe(obj: Record<string, unknown>, chave: string) {
  for (const c of camposRotulo) {
    const v = obj[c]
    if (typeof v === 'string' && v.trim()) return v.length > 110 ? `${v.slice(0, 107)}...` : v
  }
  return chave
}

function varrer(valor: unknown, caminho: string, origem: string, saida: ItemPreview[], vistos: Set<unknown>) {
  if (!valor || typeof valor !== 'object' || vistos.has(valor)) return
  vistos.add(valor)
  if (Array.isArray(valor)) {
    valor.forEach((v, i) => varrer(v, `${caminho}[${i}]`, origem, saida, vistos))
    return
  }
  const obj = valor as Record<string, unknown>
  if (obj.preview === true) saida.push({ origem, caminho, rotulo: rotuloDe(obj, caminho) })
  for (const [k, v] of Object.entries(obj)) {
    if (k.endsWith('Preview') && v === true) {
      const base = k.replace(/Preview$/, '')
      const alvo = obj[base]
      saida.push({ origem, caminho: `${caminho}.${base}`, rotulo: typeof alvo === 'string' ? alvo : base })
    }
    if (typeof v === 'object') varrer(v, `${caminho}.${k}`, origem, saida, vistos)
  }
}

export function itensPreview(): ItemPreview[] {
  const saida: ItemPreview[] = []
  for (const [origem, mod] of Object.entries(fontes)) {
    const vistos = new Set<unknown>()
    for (const [nome, valor] of Object.entries(mod)) {
      if (typeof valor === 'function') continue
      if (nome === 'turmasPreview' && valor === true) {
        saida.push({ origem, caminho: 'turmas', rotulo: 'Nomes das turmas e mensalidades ilustrativas' })
        continue
      }
      varrer(valor, nome, origem, saida, vistos)
    }
  }
  return saida
}

/** O que a escola precisa enviar para o site sair da prévia. */
export const materiaisPendentes = [
  'Logo em alta resolução (SVG, PDF ou PNG com fundo transparente)',
  'Fotos autorizadas dos espaços e das turmas (com termo de uso de imagem das famílias)',
  'Nomes, cargos e fotos da equipe, a começar pela direção',
  'Mensalidades 2027 por turma e turno, e regra do benefício para irmãos',
  'Prazo e regras da campanha de 16% de desconto',
  'Lista oficial de documentos para matrícula',
  'E-mail oficial da escola',
  'Link da ficha no Google (Place ID) para avaliações e mapa',
  'Faixa etária do berçário e nomes oficiais das turmas',
  'Rotina real do integral (horários de lanche, almoço, descanso e oficinas)',
  'História da escola, proposta pedagógica e valores',
  'Domínio do site (ex.: colegiofeliz.com.br)',
]
