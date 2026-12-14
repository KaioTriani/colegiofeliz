// "npm run build" na Hostinger: não compila nada (o servidor de build de lá não aguenta o
// compilador do Next). Pega o site já gerado em out/ (com "npm run gerar" no computador)
// e monta a pasta .next no formato que a Hostinger reconhece:
//   .next/standalone/server.js  servidor Node (cópia de server.mjs) + o site em standalone/out
//   .next/index.html ...        o mesmo site como saída estática
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, statSync, writeFileSync, copyFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

if (!existsSync('out/index.html')) {
  console.error('A pasta out/ não está no repositório. No computador, rode "npm run gerar" e envie a pasta out/ para o GitHub.')
  process.exit(1)
}

rmSync('.next', { recursive: true, force: true })
mkdirSync('.next', { recursive: true })

// saída estática
cpSync('out', '.next', { recursive: true })
cpSync('out/_next/static', '.next/static', { recursive: true })

// o Next grava o prefetch como "__next.A/B/__PAGE__.txt" mas o navegador pede
// "__next.A.B.__PAGE__.txt": cria as cópias com pontos para servidores só de arquivos
function arquivos(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n)
    return statSync(p).isDirectory() ? arquivos(p) : [p]
  })
}
for (const f of arquivos('.next')) {
  const partes = relative('.next', f).split(sep)
  const i = partes.findIndex((p) => p.startsWith('__next.') && !p.endsWith('.txt'))
  if (i === -1 || i === partes.length - 1) continue
  const pontuado = [...partes.slice(0, i), partes.slice(i).join('.')].join(sep)
  copyFileSync(f, join('.next', pontuado))
}

// servidor standalone
mkdirSync('.next/standalone', { recursive: true })
cpSync('out', '.next/standalone/out', { recursive: true })
copyFileSync('server.mjs', '.next/standalone/server.js')
writeFileSync('.next/standalone/package.json', JSON.stringify({ name: 'colegio-feliz-standalone', private: true, type: 'module' }, null, 2))

console.log('Site pronto encontrado em out/. Nada a compilar. Saída montada em .next/ (estática e standalone).')
