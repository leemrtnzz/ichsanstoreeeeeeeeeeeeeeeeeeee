// Daftar brand untuk katalog: ikon, harga mulai, jumlah produk, kategori.
export default defineEventHandler(async () => {
  const brands = await prisma.brand.findMany({
    select: {
      slug: true,
      name: true,
      products: {
        where: { status: 'published' },
        select: {
          iconUrl: true,
          priceSell: true,
          badge: true,
          rating: true,
        },
        orderBy: { priceSell: 'asc' as const },
        take: 1,
      },
      _count: {
        select: { products: { where: { status: 'published' } } },
      },
    },
    orderBy: { name: 'asc' },
  })

  return brands.map((b) => {
    const first = b.products[0]
    return {
      slug: b.slug,
      name: b.name,
      iconUrl: first?.iconUrl ?? null,
      hargaMulai: first ? Number(first.priceSell) : null,
      badge: first?.badge ?? null,
      rating: first ? Number(first.rating) : null,
      productCount: b._count.products,
    }
  })
})
