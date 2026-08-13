// Backfill brand slugs — one-time script (node scripts/backfill-brand-slug.mjs)
import { createPool } from 'mysql2/promise'

const pool = createPool({
  host: process.env.NUXT_DB_HOST || '127.0.0.1',
  port: Number(process.env.NUXT_DB_PORT || 3306),
  user: process.env.NUXT_DB_USER || 'root',
  password: process.env.NUXT_DB_PASSWORD || '',
  database: process.env.NUXT_DB_NAME || 'ichsanstore',
})

function slugify(text) {
  return (text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'item'
}

const [rows] = await pool.execute('SELECT id, name FROM brands')
let updated = 0
for (const row of rows) {
  let base = slugify(row.name)
  let slug = base
  let i = 2
  while (true) {
    const [existing] = await pool.execute('SELECT id FROM brands WHERE slug = ? AND id <> ? LIMIT 1', [slug, row.id])
    if (!existing.length) break
    slug = `${base}-${i++}`
  }
  await pool.execute('UPDATE brands SET slug = ? WHERE id = ?', [slug, row.id])
  updated++
}
console.log(`Updated ${updated} brands`)
await pool.end()
