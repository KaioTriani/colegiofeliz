// Servidor de produção do site do Colégio Feliz (Hostinger, Node.js).
// Serve a pasta `out/`, gerada por `npm run build:site`, sem nenhuma dependência.
import { createServer } from 'node:http'
import { createReadStream } from 'node:fs'
import { stat, readFile } from 'node:fs/promises'
import { extname, join, normalize, resolve, sep } from 'node:path'
import { createGzip } from 'node:zlib'
import { fileURLToPath } from 'node:url'

const raiz = resolve(fileURLToPath(new URL('.', import.meta.url)), 'out')
const argPorta = process.argv.indexOf('-p')
const porta = Number(argPorta > -1 ? process.argv[argPorta + 1] : process.env.PORT) || 3000

const tipos = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.pdf': 'application/pdf',
  '.mp4': 'video/mp4',
}
const compactaveis = /^(text\/|application\/(json|xml|manifest\+json)|image\/svg)/

async function arquivo(caminho) {
  try {
    const s = await stat(caminho)
    return s.isFile() ? s : null
  } catch {
    return null
  }
}

/** /ensino -> ensino.html, /area-do-aluno/painel -> area-do-aluno/painel.html, / -> index.html */
async function localizar(urlPath) {
  let p
  try {
    p = decodeURIComponent(urlPath)
  } catch {
    return null
  }
  const limpo = normalize(p).replace(/^([/\\])+/, '')
  const base = join(raiz, limpo)
  if (base !== raiz && !base.startsWith(raiz + sep)) return null
  const candidatos = [base, `${base.replace(/[/\\]$/, '')}.html`, join(base, 'index.html')]
  // prefetch do Next: "__next.A.B.__PAGE__.txt" fica gravado como "__next.A/B/__PAGE__.txt"
  const nome = limpo.split(/[/\\]/).pop() ?? ''
  if (nome.startsWith('__next.') && nome.endsWith('.txt')) {
    const partes = nome.slice('__next.'.length, -'.txt'.length).split('.')
    if (partes.length > 1) {
      const aninhado = `__next.${partes[0]}/${partes.slice(1).join('/')}.txt`
      candidatos.push(join(base, '..', aninhado))
    }
  }
  for (const c of candidatos) {
    if (!resolve(c).startsWith(raiz + sep)) continue
    const s = await arquivo(c)
    if (s) return { caminho: c, tamanho: s.size }
  }
  return null
}

function tipoDe(caminho) {
  const ext = extname(caminho).toLowerCase()
  if (tipos[ext]) return tipos[ext]
  if (caminho.endsWith(`${sep}opengraph-image`)) return 'image/png'
  return 'application/octet-stream'
}

const servidor = createServer(async (req, res) => {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { Allow: 'GET, HEAD' }).end()
    return
  }
  const url = new URL(req.url ?? '/', 'http://localhost')
  let alvo = await localizar(url.pathname)
  let status = 200
  if (!alvo) {
    alvo = await localizar('/404.html')
    status = 404
  }
  if (!alvo) {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }).end('Página não encontrada')
    return
  }

  const tipo = tipoDe(alvo.caminho)
  const cabecalhos = {
    'Content-Type': tipo,
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': url.pathname.startsWith('/_next/static/')
      ? 'public, max-age=31536000, immutable'
      : tipo.startsWith('text/html')
        ? 'public, max-age=0, must-revalidate'
        : 'public, max-age=3600',
  }
  const gzip = compactaveis.test(tipo) && /\bgzip\b/.test(String(req.headers['accept-encoding'] ?? '')) && alvo.tamanho > 1024
  if (gzip) {
    cabecalhos['Content-Encoding'] = 'gzip'
    cabecalhos.Vary = 'Accept-Encoding'
  } else {
    cabecalhos['Content-Length'] = alvo.tamanho
  }
  res.writeHead(status, cabecalhos)
  if (req.method === 'HEAD') {
    res.end()
    return
  }
  const fluxo = createReadStream(alvo.caminho)
  fluxo.on('error', () => res.destroy())
  if (gzip) fluxo.pipe(createGzip()).pipe(res)
  else fluxo.pipe(res)
})

// confere na partida se o build existe, para o erro ficar claro no log da Hostinger
readFile(join(raiz, 'index.html'))
  .then(() => servidor.listen(porta, () => console.log(`Colégio Feliz no ar na porta ${porta}`)))
  .catch(() => {
    console.error('Pasta out/ não encontrada. Rode "npm run build:site" e envie a pasta out/ para o GitHub.')
    process.exit(1)
  })
