// Gera o site estático em out/ (roda no computador, nunca na Hostinger).
// Uso: npm run gerar
import { spawnSync } from 'node:child_process'
import { createRequire } from 'node:module'

const require = createRequire(import.meta.url)
const bin = require.resolve('next/dist/bin/next')
const r = spawnSync(process.execPath, [bin, 'build', '--webpack'], { stdio: 'inherit' })
process.exit(r.status ?? 1)
