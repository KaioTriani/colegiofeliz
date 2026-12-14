/**
 * ATENÇÃO, PREVIEW: a escola ainda não tem avaliações no Google.
 * Os depoimentos abaixo são de DEMONSTRAÇÃO, escritos para mostrar o layout.
 * Troque por depoimentos reais e autorizados antes de publicar o site.
 */
export type Depoimento = {
  nome: string
  relacao: string
  texto: string
  estrelas: number
  cor: 'vermelho' | 'azul' | 'amarelo' | 'verde' | 'ciano'
  preview: true
}

export const depoimentos: Depoimento[] = [
  {
    nome: 'Ana P.',
    relacao: 'mãe do Lucas, Infantil',
    texto: 'O Lucas chorava para ir e hoje chora para voltar para casa. A agenda com fotos me deixa tranquila no trabalho.',
    estrelas: 5,
    cor: 'azul',
    preview: true,
  },
  {
    nome: 'Rafael M.',
    relacao: 'pai da Helena, Berçário',
    texto: 'Saber a hora que ela dormiu e o que comeu faz toda a diferença. A equipe trata a Helena como se fosse delas.',
    estrelas: 5,
    cor: 'vermelho',
    preview: true,
  },
  {
    nome: 'Juliana S.',
    relacao: 'mãe da Sofia e do Davi, Fundamental',
    texto: 'Tenho dois filhos lá e o benefício para irmãos ajudou muito. A Sofia aprendeu a ler rapidinho.',
    estrelas: 5,
    cor: 'verde',
    preview: true,
  },
  {
    nome: 'Carla T.',
    relacao: 'mãe do Miguel, Integral',
    texto: 'O integral salvou nossa rotina. Ele almoça bem, descansa e ainda faz judô.',
    estrelas: 5,
    cor: 'amarelo',
    preview: true,
  },
  {
    nome: 'Patrícia L.',
    relacao: 'avó da Alice, Infantil',
    texto: 'Escola pertinho de casa, portão sempre aberto para conversar. Me sinto parte da escola.',
    estrelas: 4,
    cor: 'ciano',
    preview: true,
  },
]

/** Nota de DEMONSTRAÇÃO do selo "Pais que recomendam". Não é nota do Google. */
export const seloRecomendam = { nota: 4.9, total: 'famílias da demonstração', preview: true as const }
