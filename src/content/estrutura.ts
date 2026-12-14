/**
 * Espaços da escola. Sem fotos reais ainda: cada espaço usa uma ilustração da marca
 * e tem `foto` vazia para receber a foto autorizada da escola em /public/estrutura.
 */
export type Espaco = {
  id: string
  nome: string
  texto: string
  cena: 'sala' | 'bercario' | 'patio' | 'refeitorio' | 'danca' | 'entrada'
  cor: 'vermelho' | 'azul' | 'amarelo' | 'verde' | 'ciano'
  foto?: string
  alt: string
  preview: boolean
}

export const espacos: Espaco[] = [
  {
    id: 'entrada',
    nome: 'Entrada acessível',
    texto: 'Acesso sem degraus para cadeirantes e carrinhos de bebê.',
    cena: 'entrada',
    cor: 'verde',
    alt: 'Ilustração da entrada da escola com rampa de acesso para cadeirantes',
    preview: true,
  },
  {
    id: 'bercario',
    nome: 'Sala do berçário',
    texto: 'Berços individuais, tapete de estímulos e cantinho da mamada.',
    cena: 'bercario',
    cor: 'vermelho',
    alt: 'Ilustração de uma sala de berçário com berços e um móbile',
    preview: true,
  },
  {
    id: 'sala',
    nome: 'Salas de aula',
    texto: 'Mesas na altura certa, cantinho da leitura e muita cor.',
    cena: 'sala',
    cor: 'azul',
    alt: 'Ilustração de uma sala de aula infantil com quadro, mesas e livros',
    preview: true,
  },
  {
    id: 'patio',
    nome: 'Pátio e parquinho',
    texto: 'Espaço para correr, brincar e fazer amigos no intervalo.',
    cena: 'patio',
    cor: 'amarelo',
    alt: 'Ilustração de um pátio com escorregador e balanço',
    preview: true,
  },
  {
    id: 'refeitorio',
    nome: 'Refeitório',
    texto: 'Lanche e almoço do Integral com calma e bons hábitos.',
    cena: 'refeitorio',
    cor: 'ciano',
    alt: 'Ilustração de um refeitório com mesa, pratos e frutas',
    preview: true,
  },
  {
    id: 'danca',
    nome: 'Sala de balé e judô',
    texto: 'Piso adequado, espelho e tatame para as atividades.',
    cena: 'danca',
    cor: 'vermelho',
    alt: 'Ilustração de uma sala com espelho, barra de balé e tatame',
    preview: true,
  },
]
