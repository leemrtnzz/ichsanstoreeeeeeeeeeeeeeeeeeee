// Logout: hapus session dari internal storage + bersihkan cookie.
export default defineEventHandler(async (event) => {
  await destroySession(event)
  return { sukses: true, pesan: 'Logout berhasil' }
})
