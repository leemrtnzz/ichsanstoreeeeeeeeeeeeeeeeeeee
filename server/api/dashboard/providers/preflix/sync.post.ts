// Admin: sync katalog preflix → database lokal.
// Setiap produk preflix menjadi: 1 products (source_type=auto) + 1 product_variants + 1 provider_sources.
// Brand = BRAND PRODUK (diambil dari nama_kategori preflix: Netflix, Spotify, Canva, ...),
//         bukan seller (seller = kolom provider di provider_sources).
// Harga jual = harga preflix × 1.10 ; harga member = harga preflix × 1.02.
// Idempotent: di-key oleh slug unik `preflix-{id_produk}`; varian & source di-recreate tiap sync.
import { preflixTransaksi } from '../../../../providers/preflix'

interface PreflixKategori {
  id_kategori: number
  nama_kategori: string
  total_produk?: number
  deskripsi?: string
}

interface PreflixProduk {
  id_produk: number
  nama_produk: string
  id_kategori: number
  harga: number
  deskripsi?: string
  icon?: string
  form_email?: number
  form_durasi?: number
  form_catatan?: number
  form_otp?: number
  stok?: number
  nama_kategori?: string
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'item'
}

async function getOrCreateBrand(name: string) {
  const nama = (name || '').trim()
  if (!nama) throw createError({ statusCode: 400, statusMessage: 'Brand kosong' })
  const slug = slugify(nama)
  let brand = await prisma.brand.findFirst({ where: { name: nama } })
  if (!brand) {
    // pastikan slug unik
    let base = slug
    let i = 2
    while (await prisma.brand.findUnique({ where: { slug: base }, select: { id: true } })) {
      base = `${slug}-${i++}`
    }
    brand = await prisma.brand.create({
      data: { id: crypto.randomUUID(), name: nama, slug: base },
    })
  }
  return brand
}

export default defineEventHandler(async () => {
  // 1. Ambil katalog dari preflix
  const kategoriList = await preflixTransaksi({ koneksi: 'get_kategori' }) as PreflixKategori[]
  const hasil: { brand: number; produk: number } = { brand: 0, produk: 0 }

  for (const kat of kategoriList) {
    // 2. Brand = nama kategori preflix (Netflix, Spotify, Canva, ...)
    const brand = await getOrCreateBrand(kat.nama_kategori)
    hasil.brand++

    // 3. Produk per kategori
    const produkList = await preflixTransaksi({ koneksi: 'get_produk', id_kategori: kat.id_kategori }) as PreflixProduk[]

    for (const p of produkList) {
      const buy = p.harga
      const sell = Math.round(buy * 1.10)
      const member = Math.round(buy * 1.02)
      const prodSlug = `preflix-${p.id_produk}`
      const isPublished = (p.stok ?? 0) > 0

      // Product (upsert by slug)
      const product = await prisma.product.upsert({
        where: { slug: prodSlug },
        update: {
          name: p.nama_produk,
          brandId: brand.id,
          publisher: kat.nama_kategori,
          description: p.deskripsi ?? '',
          iconUrl: p.icon ?? null,
          sourceType: 'auto',
          priceSell: sell,
          priceMember: member,
          marginSellPercent: 10,
          marginMemberPercent: 2,
          status: isPublished ? 'published' : 'draft',
        },
        create: {
          id: crypto.randomUUID(),
          brandId: brand.id,
          slug: prodSlug,
          name: p.nama_produk,
          publisher: kat.nama_kategori,
          description: p.deskripsi ?? '',
          iconUrl: p.icon ?? null,
          sourceType: 'auto',
          priceSell: sell,
          priceMember: member,
          marginSellPercent: 10,
          marginMemberPercent: 2,
          status: isPublished ? 'published' : 'draft',
        },
      })

      // Varian lama dihapus (cascade ke provider_sources) lalu dibuat ulang.
      await prisma.productVariant.deleteMany({ where: { productId: product.id } })

      const variant = await prisma.productVariant.create({
        data: {
          id: crypto.randomUUID(),
          productId: product.id,
          label: p.nama_produk,
          price: sell,
          sortOrder: 0,
        },
      })

      await prisma.providerSource.create({
        data: {
          id: crypto.randomUUID(),
          productVariantId: variant.id,
          provider: 'preflix',
          providerProductId: String(p.id_produk),
          priceBuy: buy,
          stock: p.stok ?? null,
          failoverPriority: 1,
          syncStatus: 'success',
          lastSyncedAt: new Date(),
        },
      })

      // Required fields dari flag form_* preflix (1 → wajib isi, 0/null → skip).
      // form_email → email, form_otp → otp, form_catatan → catatan, form_durasi → durasi.
      await prisma.productRequiredField.deleteMany({ where: { productId: product.id } })
      const formFlags: { aktif: boolean; key: string }[] = [
        { aktif: p.form_email === 1, key: 'email' },
        { aktif: p.form_otp === 1, key: 'otp' },
        { aktif: p.form_catatan === 1, key: 'catatan' },
        { aktif: p.form_durasi === 1, key: 'durasi' },
      ]
      let sort = 1
      for (const f of formFlags) {
        if (!f.aktif) continue
        const fieldType = await prisma.productFieldType.findUnique({ where: { fieldKey: f.key } })
        if (!fieldType) continue
        await prisma.productRequiredField.create({
          data: {
            productId: product.id,
            fieldTypeId: fieldType.id,
            isRequired: true,
            sortOrder: sort++,
          },
        })
      }

      hasil.produk++
    }
  }

  return {
    status: 'success',
    message: `Sync selesai: ${hasil.brand} brand, ${hasil.produk} produk`,
    ...hasil,
  }
})
