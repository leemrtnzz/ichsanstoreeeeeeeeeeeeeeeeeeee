// Preflix: list categories (koneksi = get_kategori).
import { preflixTransaksi } from '../../../providers/preflix'

export default defineEventHandler(async () => {
  return await preflixTransaksi({ koneksi: 'get_kategori' })
})
