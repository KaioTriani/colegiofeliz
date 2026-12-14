// O site é todo estático: o build gera HTML, CSS e JS prontos na pasta `out/`.
//
// Por que assim: o servidor de build da Hostinger tem GLIBC antiga, o compilador do Next
// roda lá na versão WASM e o processo é interrompido por falta de recurso. Então o site é
// compilado no computador (`npm run build:site`), a pasta `out/` vai para o GitHub e a
// Hostinger só instala e serve os arquivos com `server.mjs`, sem compilar nada.

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
}

export default nextConfig
