export type ItemNav = { rotulo: string; href: string }

export const menu: ItemNav[] = [
  { rotulo: 'Início', href: '/' },
  { rotulo: 'Sobre', href: '/sobre' },
  { rotulo: 'Ensino', href: '/ensino' },
  { rotulo: 'Estrutura', href: '/estrutura' },
  { rotulo: 'Matrículas 2027', href: '/matriculas' },
  { rotulo: 'Localização', href: '/localizacao' },
  { rotulo: 'Contato', href: '/contato' },
]

/** Barra inferior do celular. O WhatsApp é tratado à parte (abre o app). */
export const barraInferior = [
  { rotulo: 'Início', href: '/', icone: 'casa' },
  { rotulo: 'Ensino', href: '/ensino', icone: 'livro' },
  { rotulo: 'Matrícula', href: '/matriculas', icone: 'estrela' },
  { rotulo: 'Área do Aluno', href: '/area-do-aluno', icone: 'mochila' },
] as const
