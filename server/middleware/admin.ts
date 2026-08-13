export default defineEventHandler(async (event) => {
  const url = getRequestURL(event)

  if (url.pathname.startsWith('/dashboard') || url.pathname.startsWith('/api/dashboard')) {
    const user = await getSessionUser(event)

    if (!user || user.role !== 'admin') {
      if (url.pathname.startsWith('/api/dashboard')) {
        throw createError({ statusCode: 403, statusMessage: 'Akses ditolak. Membutuhkan hak akses admin.' })
      }
      return sendRedirect(event, '/login', 302)
    }
  } else if (url.pathname.startsWith('/login') || url.pathname.startsWith('/signup')) {
    const user = await getSessionUser(event)

    if (user && user.role === 'admin') {
      return sendRedirect(event, '/dashboard', 302)
    }
  }
})
