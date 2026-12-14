// Config em JavaScript puro: o servidor de build da Hostinger tem GLIBC antiga,
// então o compilador nativo do Next não carrega lá. O build usa webpack (veja package.json).

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
}

export default nextConfig
