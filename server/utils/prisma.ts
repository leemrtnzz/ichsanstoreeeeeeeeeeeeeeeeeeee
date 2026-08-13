// Prisma client singleton — auto-imported in Nitro.
// Prisma 7 memakai driver adapter (bukan engine query tradisional).
import { PrismaClient } from '../generated/prisma/client'
import { PrismaMariaDb } from '@prisma/adapter-mariadb'

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }

function createClient() {
  const url =
    process.env.DATABASE_URL ||
    `mysql://${process.env.NUXT_DB_USER || 'root'}:${process.env.NUXT_DB_PASSWORD || ''}@${process.env.NUXT_DB_HOST || '127.0.0.1'}:${process.env.NUXT_DB_PORT || 3306}/${process.env.NUXT_DB_NAME || 'ichsanstore'}`
  const adapter = new PrismaMariaDb(url)
  return new PrismaClient({ adapter })
}

export const prisma = globalForPrisma.prisma ?? createClient()

if (process.env.NODE_ENV !== 'production') {
  globalForPrisma.prisma = prisma
}
