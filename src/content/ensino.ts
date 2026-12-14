/**
 * Segmentos e ensino. Os segmentos, turnos e materiais citados vêm da escola
 * ou de resumos de busca; detalhes de rotina e faixa etária são prévia.
 */

export type CorMarca = 'vermelho' | 'azul' | 'amarelo' | 'verde' | 'ciano'

export type Segmento = {
  id: 'bercario' | 'infantil' | 'fundamental'
  nome: string
  faixa: string
  faixaPreview: boolean
  cor: CorMarca
  chamada: string
  verso: string[]
  ilustracao: 'movel' | 'blocos' | 'lapis'
}

export const segmentos: Segmento[] = [
  {
    id: 'bercario',
    nome: 'Berçário',
    faixa: 'de 4 meses a 1 ano e 11 meses',
    faixaPreview: true,
    cor: 'vermelho',
    chamada: 'Colo, rotina e olhar atento nos primeiros passos.',
    verso: ['Agenda diária de sono, mamadas e trocas', 'Fotos do dia no app', 'Equipe dedicada por sala'],
    ilustracao: 'movel',
  },
  {
    id: 'infantil',
    nome: 'Educação Infantil',
    faixa: 'do Maternal ao Pré II, de 2 a 5 anos',
    faixaPreview: true,
    cor: 'azul',
    chamada: 'Brincar é coisa séria: é assim que a criança aprende.',
    verso: ['Projetos por campos de experiência', 'Coordenação motora e linguagem', 'Relatório de desenvolvimento'],
    ilustracao: 'blocos',
  },
  {
    id: 'fundamental',
    nome: 'Fundamental I',
    faixa: 'do 1º ao 5º ano',
    faixaPreview: false,
    cor: 'verde',
    chamada: 'Alfabetização firme e gosto por aprender, até o 5º ano.',
    verso: ['Turmas com acompanhamento próximo', 'Material didático FTD e Saber Mais', 'Notas e tarefas no app'],
    ilustracao: 'lapis',
  },
]

export type BlocoEnsino = {
  id: string
  titulo: string
  cor: CorMarca
  resumo: string
  itens: { titulo: string; texto: string; preview?: boolean }[]
  preview: boolean
}

export const ensino: BlocoEnsino[] = [
  {
    id: 'bercario',
    titulo: 'Berçário',
    cor: 'vermelho',
    resumo:
      'Um espaço calmo, seguro e cheio de afeto para os bebês. A rotina respeita o ritmo de cada um e a família acompanha tudo de perto.',
    preview: true,
    itens: [
      { titulo: 'Faixa etária', texto: 'De 4 meses a 1 ano e 11 meses (a confirmar com a escola).', preview: true },
      { titulo: 'Rotina', texto: 'Acolhida, banho de sol, estímulos sensoriais, sono, alimentação e troca nos horários de cada bebê.', preview: true },
      { titulo: 'Cuidados', texto: 'Higiene das mãos e dos brinquedos, berços individuais e registro de cada troca e cochilo.', preview: true },
      { titulo: 'Alimentação', texto: 'Papinhas e lanches conforme a orientação da família e do pediatra, com atenção a alergias.', preview: true },
      { titulo: 'Comunicação com os pais', texto: 'Agenda diária na Área do Aluno: sono, mamadas, trocas, humor, fotos e recados da professora.', preview: true },
    ],
  },
  {
    id: 'infantil',
    titulo: 'Educação Infantil',
    cor: 'azul',
    resumo:
      'A partir do Maternal, a criança aprende brincando: linguagem, números, movimento, artes e convivência, sempre com propósito.',
    preview: true,
    itens: [
      { titulo: 'Turmas', texto: 'Maternal I, Maternal II, Pré I e Pré II.', preview: true },
      { titulo: 'Como aprende', texto: 'Projetos, histórias, música, jogos e experiências com as mãos na massa.', preview: true },
      { titulo: 'Acompanhamento', texto: 'Relatório de desenvolvimento por etapa, em vez de notas.', preview: true },
    ],
  },
  {
    id: 'fundamental',
    titulo: 'Ensino Fundamental I',
    cor: 'verde',
    resumo:
      'Do 1º ao 5º ano, com alfabetização bem feita, leitura todo dia, matemática com sentido e autonomia crescente.',
    preview: false,
    itens: [
      { titulo: 'Séries', texto: '1º, 2º, 3º, 4º e 5º ano.' },
      { titulo: 'Avaliação', texto: 'Notas por bimestre, tarefas e frequência visíveis para a família na Área do Aluno.', preview: true },
      { titulo: 'Foco', texto: 'Leitura, escrita, raciocínio lógico e convivência em grupo.', preview: true },
    ],
  },
  {
    id: 'integral',
    titulo: 'Ensino Integral',
    cor: 'amarelo',
    resumo:
      'Para quem precisa de um dia inteiro bem cuidado: das 6h45 às 17h30, com aula, almoço, descanso, oficinas e atividades.',
    preview: false,
    itens: [
      { titulo: 'Horário', texto: 'Segunda a sexta, das 6h45 às 17h30.' },
      { titulo: 'Dia completo', texto: 'Aula, almoço, descanso, tarefa orientada, oficinas, balé e judô.', preview: true },
      { titulo: 'Para quem', texto: 'Berçário, Infantil e Fundamental I (a confirmar por turma).', preview: true },
    ],
  },
  {
    id: 'atividades',
    titulo: 'Atividades extracurriculares',
    cor: 'ciano',
    resumo: 'Balé, judô, passeios e festas que viram memória: o corpo, a disciplina e a alegria também educam.',
    preview: true,
    itens: [
      { titulo: 'Balé', texto: 'Postura, musicalidade e expressão.', preview: true },
      { titulo: 'Judô', texto: 'Respeito, equilíbrio e autoconfiança.', preview: true },
      { titulo: 'Passeios', texto: 'Saídas pedagógicas com autorização dos pais pelo app.', preview: true },
      { titulo: 'Festas', texto: 'Datas comemorativas com a família por perto.', preview: true },
    ],
  },
  {
    id: 'material',
    titulo: 'Material didático',
    cor: 'vermelho',
    resumo: 'Coleções reconhecidas, escolhidas por etapa, para casa e escola falarem a mesma língua.',
    preview: true,
    itens: [
      { titulo: 'Saber Mais e Quero Saber Mais', texto: 'Na Educação Infantil.', preview: true },
      { titulo: 'FTD', texto: 'No Ensino Fundamental I.', preview: true },
    ],
  },
]

/** Rotina do Integral, usada na linha do tempo com relógio. Horários intermediários são prévia. */
export type Momento = { hora: string; minutos: number; titulo: string; texto: string; icone: string }

export const rotinaIntegral: { preview: boolean; momentos: Momento[] } = {
  preview: true,
  momentos: [
    { hora: '6h45', minutos: 6 * 60 + 45, titulo: 'Chegada', texto: 'Acolhida no portão, com abraço e bom-dia.', icone: 'chegada' },
    { hora: '8h30', minutos: 8 * 60 + 30, titulo: 'Lanche', texto: 'Lanche da manhã, sem pressa.', icone: 'lanche' },
    { hora: '9h00', minutos: 9 * 60, titulo: 'Aula', texto: 'Projetos, leitura e descobertas na sala.', icone: 'aula' },
    { hora: '11h30', minutos: 11 * 60 + 30, titulo: 'Almoço', texto: 'Comida de verdade e bons hábitos à mesa.', icone: 'almoco' },
    { hora: '12h30', minutos: 12 * 60 + 30, titulo: 'Descanso', texto: 'Soninho ou momento calmo, cada um no seu ritmo.', icone: 'descanso' },
    { hora: '14h00', minutos: 14 * 60, titulo: 'Oficinas', texto: 'Tarefa orientada, artes e brincadeiras.', icone: 'oficinas' },
    { hora: '15h30', minutos: 15 * 60 + 30, titulo: 'Balé e judô', texto: 'Movimento, música e disciplina.', icone: 'bale' },
    { hora: '17h30', minutos: 17 * 60 + 30, titulo: 'Saída', texto: 'Hora de contar tudo para a família.', icone: 'saida' },
  ],
}

export const atividades = [
  { id: 'bale', nome: 'Balé', texto: 'Postura, música e delicadeza na ponta do pé.', cor: 'vermelho' as CorMarca, preview: true },
  { id: 'judo', nome: 'Judô', texto: 'Respeito ao colega, equilíbrio e muita confiança.', cor: 'azul' as CorMarca, preview: true },
  { id: 'passeios', nome: 'Passeios', texto: 'Aprender fora da sala, com autorização pelo app.', cor: 'verde' as CorMarca, preview: true },
  { id: 'festas', nome: 'Festas', texto: 'São João, Dia das Crianças e a família junto.', cor: 'amarelo' as CorMarca, preview: true },
]
