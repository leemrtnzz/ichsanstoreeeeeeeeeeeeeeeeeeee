// Buat order (checkout) — dipanggil dari PurchasePanel.
// Body: { productId, fields: Record<string, string> }
// - Produk AUTO  → kirim ke provider (preflix) dengan body form_* sesuai requiredFields;
//   simpan transaction + transaction_identity_fields.
// - Produk MANUAL → simpan transaction (status pending, menunggu admin) +
//   transaction_identity_fields (data form yang diisi user).
// Mengembalikan nomor invoice.
import { preflixOrder } from '../providers/preflix'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  if (!body?.productId) {
    throw createError({ statusCode: 400, statusMessage: 'productId wajib diisi' })
  }

  const product = await prisma.product.findUnique({
    where: { id: body.productId },
    include: {
      variants: {
        include: { sources: { where: { isActive: true } } },
      },
      requiredFields: { include: { fieldType: true } },
    },
  })
  if (!product) {
    throw createError({ statusCode: 404, statusMessage: 'Produk tidak ditemukan' })
  }

  const fields: Record<string, string> = body.fields ?? {}
  const source = product.variants[0]?.sources[0] ?? null
  const invoice = `INV-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${crypto.randomUUID().slice(0, 8).toUpperCase()}`

  // ---- Order ke provider (produk auto) ----
  let providerStatus: string | null = null
  let providerOrderId: string | null = null
  if (product.sourceType === 'auto' && source && source.provider !== 'manual') {
    const auth = await getPreflixAuth()
    if (!auth) {
      throw createError({ statusCode: 401, statusMessage: 'Provider belum terhubung' })
    }

    // Body order preflix: koneksi order + field form (email/otp/catatan/durasi) yang aktif.
    const payload: Record<string, unknown> = {
      koneksi: 'order',
      id_produk: source.providerProductId,
      harga: source.priceBuy ? Number(source.priceBuy) : 0,
      nama_produk: product.name,
      form_otp: 0,
    }
    for (const rf of product.requiredFields) {
      const key = rf.fieldType.fieldKey
      const val = fields[key]
      if (val) {
        if (key === 'otp') payload.form_otp = 1
        else payload[key] = val
      }
    }

    try {
      const res = await preflixOrder(auth, payload)
      if (res?.status === 'error') {
        throw createError({ statusCode: 502, statusMessage: res.message || 'Order provider gagal' })
      }
      providerStatus = 'success'
      providerOrderId = res?.ref_id ? String(res.ref_id) : null
    } catch (e: any) {
      if (/token|auth|login/i.test(e.message || '')) {
        await setAppConfig('provider.preflix.token', '')
      }
      throw e
    }
  }

  // ---- Simpan transaksi + identity fields (auto & manual) ----
  const total = body.amount != null ? Number(body.amount) : Number(product.priceSell)
  const txn = await prisma.transaction.create({
    data: {
      id: crypto.randomUUID(),
      productId: product.id,
      invoice,
      uniqueCodeBuy: 0,
      amountBuy: total,
      totalAmount: total,
      paymentStatus: 'pending',
      provider: source?.provider ?? null,
      providerProductId: source?.providerProductId ?? null,
      providerOrderId,
      providerStatus,
    },
  })

  if (Object.keys(fields).length > 0) {
    for (const [key, value] of Object.entries(fields)) {
      if (!value) continue
      const fieldType = await prisma.productFieldType.findUnique({ where: { fieldKey: key } })
      if (!fieldType) continue
      await prisma.transactionIdentityField.create({
        data: {
          transactionId: txn.id,
          fieldTypeId: fieldType.id,
          value,
        },
      })
    }
  }

  return { status: 'success', invoice }
})
