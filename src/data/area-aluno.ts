/**
 * DADOS FICTÍCIOS da Área do Aluno (demonstração). Nenhum dado real.
 * Os tipos imitam um sistema de gestão escolar: para integrar, troque as funções
 * `obter*` no fim do arquivo por chamadas à API da escola, mantendo os tipos.
 */

export type Cor = 'vermelho' | 'azul' | 'amarelo' | 'verde' | 'ciano'

export type Filho = {
  id: string
  nome: string
  apelido: string
  nascimento: string
  matricula: string
  turma: string
  segmento: 'Berçário' | 'Educação Infantil' | 'Fundamental I'
  turno: 'Manhã' | 'Tarde' | 'Integral'
  professora: string
  cor: Cor
  avaliacao: 'desenvolvimento' | 'notas'
}

export type Responsavel = {
  nome: string
  cpf: string
  telefone: string
  email: string
  cep: string
  endereco: string
  numero: string
  bairro: string
  cidade: string
  parentesco: string
}

export const hojeDemo = { iso: '2026-12-11', texto: 'Sexta-feira, 11 de dezembro' }

export const responsavel: Responsavel = {
  nome: 'Mariana Souza',
  cpf: '529.982.247-25',
  telefone: '(83) 99999-0000',
  email: 'mariana.exemplo@email.com',
  cep: '58067-102',
  endereco: 'Rua das Acácias',
  numero: '45',
  bairro: 'Parque do Sol',
  cidade: 'João Pessoa',
  parentesco: 'Mãe',
}

export const filhos: Filho[] = [
  {
    id: 'bia',
    nome: 'Beatriz Souza',
    apelido: 'Bia',
    nascimento: '2022-06-14',
    matricula: '2026-0142',
    turma: 'Maternal II',
    segmento: 'Educação Infantil',
    turno: 'Integral',
    professora: 'Tia Carla',
    cor: 'vermelho',
    avaliacao: 'desenvolvimento',
  },
  {
    id: 'theo',
    nome: 'Theo Souza',
    apelido: 'Theo',
    nascimento: '2017-05-02',
    matricula: '2026-0087',
    turma: '3º ano',
    segmento: 'Fundamental I',
    turno: 'Manhã',
    professora: 'Prof.ª Renata',
    cor: 'azul',
    avaliacao: 'notas',
  },
]

export const avisos = [
  { id: 'a1', titulo: 'Festa de encerramento', texto: 'Dia 18/12, às 16h, no pátio. Traje: camisa do colégio.', data: '10/12', tipo: 'evento' as const, novo: true },
  { id: 'a2', titulo: 'Rematrícula 2027 aberta', texto: 'Renove pela Área do Aluno até 20/12 e garanta o desconto.', data: '08/12', tipo: 'importante' as const, novo: true },
  { id: 'a3', titulo: 'Recesso escolar', texto: 'De 22/12 a 01/02. Volta às aulas em 02/02/2027.', data: '05/12', tipo: 'geral' as const, novo: false },
]

export const eventos = [
  { data: '15/12', dia: 'Ter', titulo: 'Passeio ao Parque Zoobotânico', turma: 'Infantil' },
  { data: '17/12', dia: 'Qui', titulo: 'Apresentação de balé', turma: 'Todas' },
  { data: '18/12', dia: 'Sex', titulo: 'Festa de encerramento', turma: 'Todas' },
  { data: '02/02', dia: 'Ter', titulo: 'Início do ano letivo 2027', turma: 'Todas' },
]

type ItemAgenda = { hora: string; atividade: string }
export const agendaDia: Record<string, ItemAgenda[]> = {
  bia: [
    { hora: '7h00', atividade: 'Acolhida e roda de música' },
    { hora: '8h30', atividade: 'Lanche: banana e cuscuz' },
    { hora: '9h00', atividade: 'Pintura com as mãos' },
    { hora: '11h30', atividade: 'Almoço' },
    { hora: '12h30', atividade: 'Soninho' },
    { hora: '15h30', atividade: 'Balé' },
  ],
  theo: [
    { hora: '7h00', atividade: 'Português: leitura do livro do mês' },
    { hora: '8h40', atividade: 'Matemática: frações' },
    { hora: '9h30', atividade: 'Recreio' },
    { hora: '10h00', atividade: 'Ciências: ciclo da água' },
    { hora: '11h00', atividade: 'Judô' },
  ],
}

export type Diario = {
  alimentacao: { refeicao: string; aceitou: 'Tudo' | 'Metade' | 'Pouco' }[]
  sono: { inicio: string; fim: string } | null
  fraldas: { hora: string; tipo: string }[]
  humor: { emoji: 'feliz' | 'calmo' | 'cansado' | 'choroso'; texto: string }
  fotos: { cena: string; legenda: string }[]
  recado: { de: string; texto: string; hora: string }
}

export const diarios: Record<string, Diario> = {
  bia: {
    alimentacao: [
      { refeicao: 'Lanche da manhã', aceitou: 'Tudo' },
      { refeicao: 'Almoço', aceitou: 'Metade' },
      { refeicao: 'Lanche da tarde', aceitou: 'Tudo' },
    ],
    sono: { inicio: '12h35', fim: '14h05' },
    fraldas: [
      { hora: '9h10', tipo: 'Xixi' },
      { hora: '13h20', tipo: 'Xixi e cocô' },
      { hora: '16h00', tipo: 'Xixi' },
    ],
    humor: { emoji: 'feliz', texto: 'Muito animada, brincou bastante com os amigos.' },
    fotos: [
      { cena: 'patio', legenda: 'Escorregador no pátio' },
      { cena: 'sala', legenda: 'Pintura com as mãos' },
      { cena: 'danca', legenda: 'Aula de balé' },
    ],
    recado: { de: 'Tia Carla', texto: 'Mãe, a Bia pediu para trazer o livrinho dos bichos amanhã. Ela contou a história para a turma toda!', hora: '15h48' },
  },
  theo: {
    alimentacao: [
      { refeicao: 'Lanche (trouxe de casa)', aceitou: 'Tudo' },
    ],
    sono: null,
    fraldas: [],
    humor: { emoji: 'calmo', texto: 'Participativo na aula de Ciências.' },
    fotos: [
      { cena: 'sala', legenda: 'Experiência do ciclo da água' },
      { cena: 'danca', legenda: 'Treino de judô' },
    ],
    recado: { de: 'Prof.ª Renata', texto: 'Theo foi muito bem na leitura em voz alta. Lembrar de revisar a tabuada do 7.', hora: '11h20' },
  },
}

export const desenvolvimento = {
  periodo: '2º semestre de 2026',
  areas: [
    { area: 'Linguagem oral', nivel: 3, texto: 'Conta histórias com começo, meio e fim.' },
    { area: 'Coordenação motora', nivel: 2, texto: 'Segura o giz com firmeza, recorta com ajuda.' },
    { area: 'Convivência', nivel: 3, texto: 'Divide brinquedos e espera a vez.' },
    { area: 'Números e formas', nivel: 2, texto: 'Conta até 10 e reconhece círculo e quadrado.' },
    { area: 'Artes e música', nivel: 3, texto: 'Adora cantar e inventar coreografias.' },
    { area: 'Autonomia', nivel: 2, texto: 'Come sozinha, está aprendendo a calçar o sapato.' },
  ],
  parecer:
    'A Bia chegou tímida e hoje é uma das primeiras a cumprimentar os colegas. Está curiosa, faz muitas perguntas e mostra grande interesse por histórias e música.',
}

export const notas = {
  bimestres: ['1º', '2º', '3º', '4º'],
  disciplinas: [
    { nome: 'Português', notas: [8.5, 9.0, 8.8, 9.2] },
    { nome: 'Matemática', notas: [7.0, 7.8, 8.2, 8.5] },
    { nome: 'Ciências', notas: [9.0, 9.5, 9.0, 9.8] },
    { nome: 'História', notas: [8.0, 8.5, 8.0, 8.7] },
    { nome: 'Geografia', notas: [8.2, 8.0, 8.6, 9.0] },
    { nome: 'Inglês', notas: [9.5, 9.0, 9.5, 9.5] },
    { nome: 'Educação Física', notas: [10, 10, 10, 10] },
  ],
  media: 7,
}

export const frequencia: Record<string, { percentual: number; aulas: number; faltas: { data: string; motivo: string }[] }> = {
  bia: { percentual: 96, aulas: 186, faltas: [{ data: '12/09', motivo: 'Consulta médica (atestado)' }, { data: '03/10', motivo: 'Febre' }] },
  theo: { percentual: 98, aulas: 190, faltas: [{ data: '21/08', motivo: 'Viagem em família' }] },
}

export const tarefas: Record<string, { id: string; materia: string; titulo: string; prazo: string; feita: boolean }[]> = {
  bia: [
    { id: 't1', materia: 'Projeto', titulo: 'Trazer foto de um animal de estimação', prazo: '14/12', feita: false },
    { id: 't2', materia: 'Artes', titulo: 'Caixa de sapato para a maquete', prazo: '15/12', feita: true },
  ],
  theo: [
    { id: 't3', materia: 'Matemática', titulo: 'Livro FTD, páginas 112 e 113', prazo: '14/12', feita: false },
    { id: 't4', materia: 'Português', titulo: 'Ler o capítulo 5 do livro do mês', prazo: '15/12', feita: false },
    { id: 't5', materia: 'Ciências', titulo: 'Desenhar o ciclo da água', prazo: '11/12', feita: true },
  ],
}

export const calendario = {
  mes: 'Dezembro de 2026',
  primeiroDiaSemana: 2, // 1º/12/2026 é terça
  dias: 31,
  marcados: {
    8: { titulo: 'Início da rematrícula', cor: 'ciano' as Cor },
    15: { titulo: 'Passeio ao Zoobotânico', cor: 'verde' as Cor },
    17: { titulo: 'Apresentação de balé', cor: 'vermelho' as Cor },
    18: { titulo: 'Festa de encerramento', cor: 'amarelo' as Cor },
    20: { titulo: 'Fim da rematrícula com desconto', cor: 'azul' as Cor },
    22: { titulo: 'Início do recesso', cor: 'azul' as Cor },
    25: { titulo: 'Natal', cor: 'vermelho' as Cor },
  } as Record<number, { titulo: string; cor: Cor }>,
}

export const cardapio = [
  { dia: 'Segunda', manha: 'Cuscuz com ovo e suco de acerola', almoco: 'Arroz, feijão, frango desfiado e salada de cenoura', tarde: 'Banana com aveia' },
  { dia: 'Terça', manha: 'Pão com queijo e vitamina de banana', almoco: 'Macarrão à bolonhesa e salada de alface', tarde: 'Mamão' },
  { dia: 'Quarta', manha: 'Tapioca com queijo e suco de goiaba', almoco: 'Arroz, feijão verde, carne moída e abóbora', tarde: 'Bolo de cenoura caseiro' },
  { dia: 'Quinta', manha: 'Inhame com manteiga e leite', almoco: 'Arroz, feijão, peixe assado e purê', tarde: 'Melancia' },
  { dia: 'Sexta', manha: 'Bolo de milho e suco de caju', almoco: 'Baião de dois, frango e salada de tomate', tarde: 'Iogurte natural com fruta' },
]
export const cardapioAviso = 'Cardápio de demonstração. Restrições alimentares registradas na ficha de saúde são respeitadas.'

export const galeria: Record<string, { cena: string; legenda: string; data: string }[]> = {
  bia: [
    { cena: 'patio', legenda: 'Brincadeira no parquinho', data: '11/12' },
    { cena: 'sala', legenda: 'Pintura com as mãos', data: '11/12' },
    { cena: 'danca', legenda: 'Ensaio do balé', data: '10/12' },
    { cena: 'refeitorio', legenda: 'Almoço com a turma', data: '09/12' },
    { cena: 'bercario', legenda: 'Hora da história', data: '08/12' },
    { cena: 'entrada', legenda: 'Chegada animada', data: '05/12' },
  ],
  theo: [
    { cena: 'sala', legenda: 'Experiência de Ciências', data: '11/12' },
    { cena: 'danca', legenda: 'Treino de judô', data: '10/12' },
    { cena: 'patio', legenda: 'Recreio', data: '09/12' },
    { cena: 'refeitorio', legenda: 'Feira de frutas', data: '04/12' },
  ],
}

export type Autorizacao = { id: string; titulo: string; data: string; detalhe: string; filho: string; status: 'pendente' | 'autorizado' }
export const autorizacoes: Autorizacao[] = [
  { id: 'p1', titulo: 'Passeio ao Parque Zoobotânico', data: '15/12, das 8h às 11h', detalhe: 'Ônibus escolar, monitoras e lanche inclusos.', filho: 'bia', status: 'pendente' },
  { id: 'p2', titulo: 'Apresentação de balé (fotos e vídeo)', data: '17/12', detalhe: 'Autoriza uso de imagem nas redes do colégio.', filho: 'bia', status: 'pendente' },
  { id: 'p3', titulo: 'Visita ao Centro Cultural', data: '16/12, das 8h às 10h30', detalhe: 'Passeio a pé com a turma do 3º ano.', filho: 'theo', status: 'autorizado' },
]

export type Mensalidade = { mes: string; vencimento: string; valor: number; status: 'pago' | 'aberto' | 'a vencer'; filho: string }
export const financeiro: Mensalidade[] = [
  { mes: 'Outubro', vencimento: '10/10/2026', valor: 1090, status: 'pago', filho: 'bia' },
  { mes: 'Novembro', vencimento: '10/11/2026', valor: 1090, status: 'pago', filho: 'bia' },
  { mes: 'Dezembro', vencimento: '10/12/2026', valor: 1090, status: 'aberto', filho: 'bia' },
  { mes: 'Outubro', vencimento: '10/10/2026', valor: 740, status: 'pago', filho: 'theo' },
  { mes: 'Novembro', vencimento: '10/11/2026', valor: 740, status: 'pago', filho: 'theo' },
  { mes: 'Dezembro', vencimento: '10/12/2026', valor: 740, status: 'a vencer', filho: 'theo' },
]

export const documentos = [
  { id: 'declaracao', titulo: 'Declaração de matrícula', tipo: 'PDF' },
  { id: 'boletim', titulo: 'Boletim / relatório do semestre', tipo: 'PDF' },
  { id: 'calendario', titulo: 'Calendário escolar 2027', tipo: 'PDF' },
  { id: 'lista', titulo: 'Lista de material 2027', tipo: 'PDF' },
]

/* ---------- pontos de integração (trocar por API real) ---------- */
export const obterFilhos = () => filhos
export const obterResponsavel = () => responsavel
export const obterDiario = (id: string) => diarios[id]
