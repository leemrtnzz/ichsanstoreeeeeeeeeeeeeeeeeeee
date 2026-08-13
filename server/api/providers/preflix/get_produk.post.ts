// Preflix: list products in a category (koneksi = get_produk).
// Body: { id_kategori: number }
import { preflixTransaksi } from '../../../providers/preflix'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  if (!body?.id_kategori) {
    throw createError({ statusCode: 400, statusMessage: 'id_kategori wajib diisi' })
  }
  return await preflixTransaksi({ koneksi: 'get_produk', id_kategori: body.id_kategori })
})
