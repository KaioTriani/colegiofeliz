/**
 * Dados institucionais do Colégio Feliz.
 * Tudo que veio do Instagram / Linktree da escola é real.
 * Itens com `preview: true` vieram de resumos de busca ou foram criados para a prévia:
 * a escola precisa confirmar (aparecem em /preview-checklist).
 */

export const escola = {
  nome: 'Colégio Feliz',
  slogan: 'Vem ser feliz com a gente!',
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.colegiofeliz.com.br',
  siteUrlPreview: true,
  segmentosResumo: 'Berçário, Educação Infantil e Ensino Fundamental I (1º ao 5º ano)',
  turnos: ['Manhã', 'Tarde', 'Integral'],
} as const

const numeroWhats = '5583988611291'

export const contato = {
  whatsapp: {
    exibicao: '(83) 98861-1291',
    numero: numeroWhats,
    href: `https://wa.me/${numeroWhats}`,
    tel: 'tel:+5583988611291',
  },
  email: { valor: 'colegiofelizjp@gmail.com', preview: true },
  instagram: { usuario: '@colegiofeliz', href: 'https://www.instagram.com/colegiofeliz/', seguidores: '3,3 mil' },
  linktree: 'https://linktr.ee/colegiofeliz',
  endereco: {
    rua: 'Rua João Eufrázio Ribeiro, 196',
    bairro: 'Parque do Sol',
    regiao: 'região de Gramame',
    cidade: 'João Pessoa',
    uf: 'PB',
    cep: '58067-102',
    linha: 'Rua João Eufrázio Ribeiro, 196, Parque do Sol, João Pessoa (PB), CEP 58067-102',
  },
  horario: {
    texto: 'Segunda a sexta, das 6h45 às 17h30',
    dias: [1, 2, 3, 4, 5],
    abre: { h: 6, m: 45 },
    fecha: { h: 17, m: 30 },
    fuso: 'America/Fortaleza',
  },
  acessibilidade: { texto: 'Entrada acessível para cadeirantes', preview: true },
  diretora: { nome: 'Liara', cargo: 'Diretora', preview: true },
} as const

const enderecoBusca = encodeURIComponent(`Colégio Feliz, ${contato.endereco.linha}`)

export const mapa = {
  embed: `https://www.google.com/maps?q=${enderecoBusca}&output=embed`,
  googleMaps: `https://www.google.com/maps/dir/?api=1&destination=${enderecoBusca}`,
  waze: `https://waze.com/ul?q=${encodeURIComponent(contato.endereco.linha)}&navigate=yes`,
  /** Link para avaliar. Troque pelo link "Escrever avaliação" da ficha oficial quando a escola enviar. */
  avaliarGoogle: `https://www.google.com/maps/search/?api=1&query=${enderecoBusca}`,
  avaliarGooglePreview: true,
  referencia: 'No Parque do Sol, na região de Gramame, zona sul de João Pessoa.',
  referenciaPreview: true,
}

/** Monta um link do WhatsApp da escola já com a mensagem preenchida. */
export function linkWhats(mensagem: string) {
  return `${contato.whatsapp.href}?text=${encodeURIComponent(mensagem)}`
}

export const mensagens = {
  geral: 'Olá, Colégio Feliz! Vim pelo site e gostaria de mais informações.',
  matricula: 'Olá, Colégio Feliz! Quero saber sobre as Matrículas 2027 e o desconto da campanha.',
  visita: 'Olá, Colégio Feliz! Gostaria de agendar uma visita para conhecer a escola.',
  bercario: 'Olá, Colégio Feliz! Quero saber sobre vagas no Berçário para 2027.',
  integral: 'Olá, Colégio Feliz! Quero saber como funciona o turno Integral.',
  fardamento: 'Olá, Colégio Feliz! Quero saber sobre o novo fardamento 2027.',
} as const
