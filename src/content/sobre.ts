/** Página Sobre. Tudo aqui é prévia até a escola revisar. */

export const historia = {
  titulo: 'Uma escola com nome de promessa',
  preview: true,
  paragrafos: [
    'O Colégio Feliz nasceu no Parque do Sol para ser a escola que o bairro precisava: perto de casa, com portão aberto para a família e gente que conhece cada criança pelo nome.',
    'Do berçário ao 5º ano, o que muda é a altura das cadeiras. O cuidado continua o mesmo: escutar, acolher e ensinar com alegria.',
  ],
  marcos: [
    { ano: 'Início', texto: 'Abertura da escola no Parque do Sol.', preview: true },
    { ano: 'Berçário', texto: 'Sala do berçário e turno integral.', preview: true },
    { ano: 'Fundamental', texto: 'Turmas até o 5º ano.', preview: true },
    { ano: '2027', texto: 'Novo fardamento e campanha de matrículas.', preview: false },
  ],
}

export const proposta = {
  titulo: 'Proposta pedagógica',
  preview: true,
  texto:
    'Aprender brincando na Educação Infantil e com propósito no Fundamental. A criança é protagonista: pergunta, testa, erra, tenta de novo e descobre que sabe.',
  pilares: [
    { titulo: 'Afeto', texto: 'Ninguém aprende com medo. Vínculo vem primeiro.' },
    { titulo: 'Rotina', texto: 'Previsibilidade dá segurança para ousar.' },
    { titulo: 'Autonomia', texto: 'Fazer sozinho, no tempo certo de cada um.' },
    { titulo: 'Família junto', texto: 'Casa e escola conversando todo dia.' },
  ],
}

export const valores = {
  preview: true,
  lista: ['Alegria', 'Respeito', 'Cuidado', 'Responsabilidade', 'Amizade', 'Curiosidade'],
}

export type Pessoa = {
  nome: string
  cargo: string
  cor: 'vermelho' | 'azul' | 'amarelo' | 'verde' | 'ciano'
  /** Caminho da foto oficial em /public/equipe, quando a escola enviar. */
  foto?: string
  preview: boolean
}

export const equipe: { titulo: string; texto: string; pessoas: Pessoa[] } = {
  titulo: 'Nossa equipe',
  texto: 'Quem cuida, ensina e abraça todos os dias. Fotos oficiais entram assim que a escola enviar.',
  pessoas: [
    { nome: 'Liara', cargo: 'Diretora', cor: 'vermelho', preview: true },
    { nome: 'Coordenação', cargo: 'Coordenação pedagógica', cor: 'azul', preview: true },
    { nome: 'Professoras', cargo: 'Berçário e Infantil', cor: 'amarelo', preview: true },
    { nome: 'Professoras', cargo: 'Fundamental I', cor: 'verde', preview: true },
    { nome: 'Apoio', cargo: 'Auxiliares e cuidadoras', cor: 'ciano', preview: true },
    { nome: 'Secretaria', cargo: 'Atendimento às famílias', cor: 'vermelho', preview: true },
  ],
}
