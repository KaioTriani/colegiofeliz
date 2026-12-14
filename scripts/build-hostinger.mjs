// "npm run build" na Hostinger: não compila nada (o servidor de build de lá não aguenta o
// compilador do Next). Só confere se a pasta out/, gerada no computador com
// "npm run build:site", veio junto no repositório.
import { existsSync, mkdirSync, writeFileSync } from 'node:fs'

if (!existsSync('out/index.html')) {
  console.error('A pasta out/ não está no repositório. No computador, rode "npm run build:site" e envie a pasta out/ para o GitHub.')
  process.exit(1)
}
// a Hostinger espera um diretório de saída; deixamos um marcador em .next/
mkdirSync('.next', { recursive: true })
writeFileSync('.next/LEIA-ME.txt', 'O site é servido da pasta out/ por server.mjs.\n')
console.log('Build pronto encontrado em out/. Nada a compilar.')
