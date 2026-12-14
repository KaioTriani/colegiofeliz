export const secoes = [
  { id: 'painel', rotulo: 'Início', titulo: 'Painel', icone: 'casa' },
  { id: 'diario', rotulo: 'Diário', titulo: 'Agenda e diário do dia', icone: 'diario' },
  { id: 'boletim', rotulo: 'Boletim', titulo: 'Boletim e desenvolvimento', icone: 'boletim' },
  { id: 'frequencia', rotulo: 'Frequência', titulo: 'Frequência', icone: 'check' },
  { id: 'tarefas', rotulo: 'Tarefas', titulo: 'Tarefas', icone: 'lapis' },
  { id: 'calendario', rotulo: 'Calendário', titulo: 'Calendário escolar', icone: 'calendario' },
  { id: 'cardapio', rotulo: 'Cardápio', titulo: 'Cardápio da semana', icone: 'prato' },
  { id: 'galeria', rotulo: 'Fotos', titulo: 'Fotos da turma', icone: 'foto' },
  { id: 'autorizacoes', rotulo: 'Autorizar', titulo: 'Autorizações de passeio', icone: 'assinatura' },
  { id: 'financeiro', rotulo: 'Financeiro', titulo: 'Financeiro', icone: 'moeda' },
  { id: 'documentos', rotulo: 'Documentos', titulo: 'Documentos', icone: 'pasta' },
] as const

export type SecaoId = (typeof secoes)[number]['id']

/** As 4 primeiras abas da barra do celular; o resto fica em "Mais". */
export const abasCelular: SecaoId[] = ['painel', 'diario', 'boletim', 'autorizacoes']

export const iconesArea: Record<string, string> = {
  casa: 'M4 11.5 12 4l8 7.5V20a1 1 0 0 1-1 1h-4.5v-6h-5v6H5a1 1 0 0 1-1-1z',
  diario: 'M6 3h11a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zM8 8h6M8 12h6M8 16h3',
  boletim: 'M5 20V10M10 20V4M15 20v-7M20 20v-4',
  check: 'M4 12.5 9.5 18 20 6',
  lapis: 'M4 20l4-1L19 8l-3-3L5 16zM14 6l3 3',
  calendario: 'M4 6h16v14H4zM4 10h16M8 3v5M16 3v5',
  prato: 'M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  foto: 'M4 7h3l2-3h6l2 3h3v12H4zM12 16a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z',
  assinatura: 'M3 17c3-1 4-9 6-9s0 9 3 9 3-5 5-5 2 3 4 3M3 21h18',
  moeda: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15 9c-.5-1-1.6-1.5-3-1.5-1.8 0-3 .9-3 2.2 0 3 6 1.6 6 4.6 0 1.3-1.2 2.2-3 2.2-1.4 0-2.6-.5-3.1-1.6M12 6v1.5M12 16.5V18',
  pasta: 'M3 6h6l2 2h10v11H3z',
  mais: 'M5 12h.01M12 12h.01M19 12h.01',
  renovar: 'M4 12a8 8 0 0 1 14-5.3M20 4v4h-4M20 12a8 8 0 0 1-14 5.3M4 20v-4h4',
}
