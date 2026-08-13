// Detail brand untuk halaman /produk/[slug] — slug = slug BRAND.
// Mengembalikan brand + semua produk-nya sebagai `varian` (setiap produk punya
// provider_sources utk failover order, dan requiredFields per varian).
export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')
  if (!slug) {
    throw createError({ statusCode: 400, statusMessage: 'Slug brand diperlukan' })
  }

  const brand = await prisma.brand.findUnique({
    where: { slug },
    include: {
      products: {
        where: { status: 'published' },
        include: {
          variants: {
            include: {
              sources: { where: { isActive: true }, orderBy: { failoverPriority: 'asc' } },
            },
          },
          requiredFields: { include: { fieldType: true }, orderBy: { sortOrder: 'asc' } },
          steps: { orderBy: { sortOrder: 'asc' } },
          payments: { include: { paymentMethod: true } },
        },
        orderBy: { priceSell: 'asc' },
      },
    },
  })

  if (!brand) {
    throw createError({ statusCode: 404, statusMessage: 'Brand tidak ditemukan' })
  }

  // Varian = produk-produk brand (harga jual non-member).
  const varian = brand.products.map((p) => {
    const source = p.variants[0]?.sources[0] ?? null
    return {
      id: p.id,
      label: p.name,
      harga: Number(p.priceSell),
      hargaMember: Number(p.priceMember),
      populer: p.badge === 'HOT' || undefined,
      imageUrl: p.iconUrl || undefined,
      // info provider utk order (server-side; providerProductId = SKU preflix)
      provider: source?.provider ?? null,
      providerProductId: source?.providerProductId ?? null,
      priceBuy: source ? Number(source.priceBuy) : null,
      // field input utk varian ini (dari product_required_fields)
      requiredFields: p.requiredFields.map(r => ({
        id: r.fieldType.fieldKey,
        label: r.labelOverride || r.fieldType.label,
        placeholder: r.fieldType.placeholder,
        type: r.fieldType.inputType,
      })),
    }
  })

  return {
    slug: brand.slug,
    nama: brand.name,
    penerbit: brand.name,
    kategori: '',
    rating: 0,
    jumlahUlasan: 0,
    terjualLabel: '',
    badge: '',
    deskripsi: `Produk resmi brand ${brand.name} — diproses otomatis.`,
    iconUrl: brand.products[0]?.iconUrl ?? null,
    imageUrl: brand.products[0]?.imageUrl ?? null,
    caraTopUp: brand.products[0]?.steps.map(s => ({ judul: s.title, detail: s.detail })) ?? [],
    varian,
    metodeBayar: brand.products[0]?.payments.map(p => ({
      id: p.paymentMethod.code,
      label: p.paymentMethod.label,
      ket: p.paymentMethod.description || '',
    })) ?? [],
    ulasan: [],
    terkait: [],
    requiredFields:
      brand.products[0]?.requiredFields.map(r => ({
        id: r.fieldType.fieldKey,
        label: r.labelOverride || r.fieldType.label,
        placeholder: r.fieldType.placeholder,
        type: r.fieldType.inputType,
      })) ?? [],
  }
})
