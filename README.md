# Colégio Feliz · site de prévia

Prévia comercial criada pela ZionHub para o Colégio Feliz (Parque do Sol, João Pessoa, PB).
Next.js (App Router) + TypeScript, CSS Modules, React Three Fiber, GSAP + ScrollTrigger e Lenis.

## Rodar no computador

Requisitos: Node.js 20 ou mais novo.

```bash
npm install
npm run dev        # http://localhost:3120
```

Versão de produção local:

```bash
npm run build:site # gera o site estático em out/ (next build --webpack)
npm run start      # serve out/ com server.mjs em http://localhost:3000
```

Checagem de tipos: `npm run typecheck`.

## Publicar na Hostinger (Node.js)

O servidor de build da Hostinger tem GLIBC antiga: o compilador do Next roda lá em modo
WASM e o build é interrompido por falta de recurso. Por isso **o site é compilado no
computador** e a pasta `out/` vai junto para o GitHub. Na Hostinger nada é compilado:

- `npm run build` só confere se `out/` está no repositório (`scripts/build-hostinger.mjs`)
- `npm run start` serve `out/` com `server.mjs` (Node puro, sem dependências)

Fluxo de cada atualização:

```bash
npm run typecheck
npm run build:site
git add -A
git commit -m "Atualiza o site"
git push
```

Cada push na `main` gera um deploy novo. Configuração no hPanel (site Node.js):

- Versão do Node: 20 ou 22
- Comando de build: `npm run build`
- Comando de início: `npm run start`
- Diretório raiz: `./`

Variáveis entram no build feito no computador:

- `NEXT_PUBLIC_SITE_URL` fica em `.env.production` (endereço público, sem segredo). Ao trocar de
  domínio, altere ali e rode `npm run build:site` de novo.
- `GOOGLE_PLACES_API_KEY` e `GOOGLE_PLACE_ID` (avaliações do Google): coloque em `.env.local`
  (fora do Git) antes do `build:site`. As avaliações ficam gravadas no HTML; gere de novo para
  atualizar.

## Onde editar o conteúdo

Todo o texto do site fica em `src/content/*.ts`:

| Arquivo | O que tem |
| --- | --- |
| `escola.ts` | nome, contatos, endereço, horário, links do mapa e mensagens prontas do WhatsApp |
| `home.ts` | textos da página inicial |
| `ensino.ts` | segmentos, integral (rotina), atividades e material didático |
| `sobre.ts` | história, proposta, valores e equipe |
| `estrutura.ts` | espaços da escola |
| `matriculas.ts` | campanha 2027, documentos, FAQ, turmas, idades e valores |
| `depoimentos.ts` | depoimentos de demonstração e selo |
| `nav.ts` | menu e barra inferior do celular |

Os dados fictícios da Área do Aluno ficam em `src/data/area-aluno.ts`.

### Regra do `preview: true`

Tudo o que ainda não foi confirmado pela escola está marcado com `preview: true` (ou em um campo
que termina com `Preview`). A página `/preview-checklist` (fora do menu e fora do Google) lista
todos esses itens automaticamente. Quando a escola confirmar um dado, troque o texto e remova a marca.

Regras de texto: português do Brasil e nunca usar travessão.

## Avaliações do Google

A escola ainda não tem avaliações no Google. Por isso a seção mostra depoimentos de demonstração
com aviso de prévia e um botão "Avalie o Colégio Feliz no Google".
Quando houver avaliações, preencha `GOOGLE_PLACES_API_KEY` e `GOOGLE_PLACE_ID`: o componente
`src/lib/google-avaliacoes.ts` busca as avaliações no servidor (a chave nunca vai para o navegador)
e atualiza a cada 12 horas.

## Área do Aluno e Rematrícula

São demonstrações só de front-end:

- O login não lê nem envia matrícula ou senha. Os dois botões apenas abrem a demonstração.
- Os dados vêm de `src/data/area-aluno.ts`. As funções `obter*` no fim do arquivo são os pontos
  de integração: troque por chamadas à API do sistema escolar quando houver um.
- A Rematrícula salva o progresso no navegador (localStorage), consulta o CEP no ViaCEP,
  gera o PDF no próprio aparelho (gerador próprio em `src/lib/pdf.ts`, sem bibliotecas) e abre o WhatsApp com o protocolo. Nenhum arquivo enviado
  sai do aparelho.

## Logo e fotos

- O logo foi redesenhado em SVG (`src/components/marca/Logo.tsx`). Para usar o arquivo oficial,
  coloque-o em `public/brand/` (veja `public/brand/LEIA-ME.txt`).
- Não há fotos de crianças. As cenas são ilustrações. Fotos reais só com autorização das famílias,
  enviadas pela escola; os espaços e a equipe já têm o campo `foto` pronto no conteúdo.

## O que a escola precisa enviar

- Logo em alta resolução (SVG, PDF ou PNG com fundo transparente)
- Fotos autorizadas dos espaços e das turmas (com termo de uso de imagem das famílias)
- Nomes, cargos e fotos da equipe, a começar pela direção
- Mensalidades 2027 por turma e turno, e regra do benefício para irmãos
- Prazo e regras da campanha de 16% de desconto
- Lista oficial de documentos para matrícula
- E-mail oficial da escola
- Link da ficha no Google (Place ID) para avaliações e mapa
- Faixa etária do berçário e nomes oficiais das turmas
- Rotina real do integral (horários de lanche, almoço, descanso e oficinas)
- História da escola, proposta pedagógica e valores
- Confirmação de atividades (balé, judô, passeios, festas), material didático e acessibilidade
- Domínio do site (ex.: colegiofeliz.com.br)

## Estrutura

```
src/
  app/            rotas (site em (site)/, área do aluno em area-do-aluno/), SEO, ícone e OG
  components/     marca, ui, motion, site, home, three (cena 3D), area
  content/        todo o texto do site
  data/           dados fictícios da Área do Aluno
  lib/            gsap, carregamento, máscaras, pdf, avaliações do Google
public/brand/     espaço para o logo oficial
```
