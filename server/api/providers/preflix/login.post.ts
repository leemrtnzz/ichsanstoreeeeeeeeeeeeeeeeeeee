// Dashboard admin login form → calls preflix login, stores token+id_user in app_config.
// Body: { email, password }
import { preflixLogin } from '../../../providers/preflix'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  if (!body?.email || !body?.password) {
    throw createError({ statusCode: 400, statusMessage: 'Email dan password wajib diisi' })
  }

  const result = await preflixLogin(body.email, body.password)
  if (result.status !== 'success' || !result.data) {
    throw createError({ statusCode: 401, statusMessage: result.message || 'Login gagal' })
  }

  // Persist only token + id_user (+ optional email for reference).
  await setAppConfig('provider.preflix.token', result.data.token)
  await setAppConfig('provider.preflix.id_user', result.data.id_user)
  await setAppConfig('provider.preflix.email', result.data.email, false)

  return { status: 'success', message: 'Token preflix berhasil diperbarui' }
})
