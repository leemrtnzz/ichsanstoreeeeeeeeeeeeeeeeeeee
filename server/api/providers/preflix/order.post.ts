// Place an order through preflix using the stored token (failover-ready).
// Body: { ...provider-specific payload } e.g. { koneksi: 'order', ... }
import { preflixOrder } from '../../../providers/preflix'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const auth = await getPreflixAuth()
  if (!auth) {
    throw createError({ statusCode: 401, statusMessage: 'Preflix belum terhubung' })
  }

  try {
    return await preflixOrder(auth, body)
  } catch (e: any) {
    // Token mungkin kedaluwarsa — tandai agar dashboard bisa re-login.
    if (/token|auth|login/i.test(e.message || '')) {
      await setAppConfig('provider.preflix.token', '')
    }
    throw createError({ statusCode: e.statusCode || 502, statusMessage: e.message || 'Order preflix gagal' })
  }
})
