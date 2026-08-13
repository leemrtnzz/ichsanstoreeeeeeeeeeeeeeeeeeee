// Prisma client singleton — auto-imported in Nitro.
// Prisma 7 memakai driver adapter (bukan engine query tradisional).
// CATATAN: adapter-mariadb butuh `dateStrings: true` — tanpa ini kolom
// TIMESTAMP dibaca sebagai Date dan adapter gagal parse (Invalid time value).
import { PrismaClient } from '../generated/prisma/client'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'
import type { PoolConfig } from 'mariadb'

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }

function createClient() {
  const url = new URL(
    process.env.DATABASE_URL ||
      `mysql://${process.env.NUXT_DB_USER || 'root'}:${encodeURIComponent(process.env.NUXT_DB_PASSWORD || '')}@${process.env.NUXT_DB_HOST || '127.0.0.1'}:${process.env.NUXT_DB_PORT || 3306}/${process.env.NUXT_DB_NAME || 'ichsanstore'}`,
  )

  const config: PoolConfig = {
    host: url.hostname,
    port: Number(url.port || 3306),
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database: url.pathname.replace(/^\//, '') || undefined,
    // Penting: tanggal dibaca sebagai string biar adapter Prisma bisa parse.
    dateStrings: true,
    // Konversi besar sebagai string agar DECIMAL tidak lossy.
    supportBigNumbers: true,
    bigNumberStrings: true,
  }

  const adapter = new PrismaMariaDb(config)
  return new PrismaClient({ adapter })
}

export const prisma = globalForPrisma.prisma ?? createClient()

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
