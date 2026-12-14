// Config em JavaScript puro: o servidor de build da Hostinger tem GLIBC antiga,
// então o compilador nativo do Next não carrega lá e ele usa a versão WASM, que é
// mais lenta e gasta mais memória. Por isso o build lá é enxuto:
// - webpack (veja "build" no package.json), um só processo de trabalho
// - otimizações de memória do webpack ligadas
// - checagem de tipos fora do build (rode `npm run typecheck` antes de subir)

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  typescript: { ignoreBuildErrors: true },
  experimental: {
    cpus: 1,
    workerThreads: false,
    webpackMemoryOptimizations: true,
  },
}

export default nextConfig
