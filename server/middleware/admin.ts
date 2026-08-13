export default defineEventHandler(async (event) => {
  const url = getRequestURL(event)
  
  if (url.pathname.startsWith('/dashboard') || url.pathname.startsWith('/api/dashboard')) {
    const sessionConfig = {
      password: process.env.NUXT_SESSION_PASSWORD || 'ICHSANSTORE_SECURE_SESSION_PASSWORD_123456789!'
    }
    const session = await useSession(event, sessionConfig)
    const user = session.data.user
    
    if (!user || user.role !== 'admin') {
      if (url.pathname.startsWith('/api/dashboard')) {
        throw createError({ statusCode: 403, statusMessage: 'Akses ditolak. Membutuhkan hak akses admin.' })
      }
      return sendRedirect(event, '/login', 302)
    }
  }
})
